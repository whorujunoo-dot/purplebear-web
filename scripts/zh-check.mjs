#!/usr/bin/env node
// 번체 중국어(대만) 문구 관문 검사.
//
//   node scripts/zh-check.mjs              검사 (오류가 있으면 종료 코드 1 → 배포 중단)
//   node scripts/zh-check.mjs --list       파일별 중국어 문구 목록 출력 (감독관 검수용)
//   node scripts/zh-check.mjs --sheet out.csv   원어민 검수표(CSV) 만들기
//   node scripts/zh-check.mjs --record docs/zh-review/reports/<보고서>.md
//                                          감독관 3명이 모두 통과시킨 보고서를 근거로 검수 기록 갱신
//
// 하는 일
//  1) 저장소 안의 모든 중국어 문구를 뽑는다.
//  2) 기계 검사: 간체자, 대륙식 어휘, 반각 문장부호(오류) / 인공지능 상투어, 단정 표현(경고).
//  3) 검수 기록(docs/zh-review/ledger.json)과 대조: 문구가 바뀌었는데 3인 검수 기록이 없으면 오류.
//  4) 원어민 검수가 끝나지 않은 파일은 경고. ZH_REQUIRE_NATIVE=1 이면 오류.
//
// 외부 패키지 없이 동작한다.

import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const LEDGER = path.join(ROOT, "docs/zh-review/ledger.json");
const RULES = JSON.parse(fs.readFileSync(path.join(ROOT, "docs/zh-review/rules.json"), "utf8"));

const SCAN_DIRS = ["app", "components", "lib", "content", "public"];
const EXTS = new Set([".ts", ".tsx", ".md", ".mdx", ".txt", ".json", ".webmanifest"]);
const HAN = /[㐀-䶿一-鿿]/;
const HANGUL = /[가-힣]/;

function walk(dir, out = []) {
  if (!fs.existsSync(dir)) return out;
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, out);
    else if (EXTS.has(path.extname(e.name))) out.push(p);
  }
  return out;
}

/** 파일에서 한자가 들어간 문구 조각을 순서대로 뽑는다(코드 구분자 사이의 텍스트). */
function extract(text) {
  const segs = [];
  const lines = text.split("\n");
  lines.forEach((line, i) => {
    const trimmed = line.trim();
    if (trimmed.startsWith("//") || trimmed.startsWith("/*") || trimmed.startsWith("*")) return; // 코드 주석 제외
    const re = /[^"'`<>{}\n]*[㐀-䶿一-鿿][^"'`<>{}\n]*/g;
    let m;
    while ((m = re.exec(line))) {
      const s = m[0].trim();
      if (s) segs.push({ line: i + 1, text: s });
    }
  });
  return segs;
}

function collect() {
  const files = [];
  for (const d of SCAN_DIRS) {
    for (const f of walk(path.join(ROOT, d))) {
      const rel = path.relative(ROOT, f).split(path.sep).join("/");
      const segs = extract(fs.readFileSync(f, "utf8"));
      if (segs.length) {
        const hash = crypto.createHash("sha256").update(segs.map((s) => s.text).join("\n")).digest("hex").slice(0, 16);
        files.push({ file: rel, segs, hash });
      }
    }
  }
  return files.sort((a, b) => a.file.localeCompare(b.file));
}

/** 한국어가 섞인 조각은 중국어 부분만 검사(한국어 문장부호 오탐 방지). */
function zhOnly(text) {
  return HANGUL.test(text) ? text.replace(/[가-힣][^㐀-䶿一-鿿]*/g, " ") : text;
}

function lint(files) {
  const issues = [];
  const add = (level, f, s, rule, detail) => issues.push({ level, file: f.file, line: s.line, rule, detail, text: s.text });
  const simp = new Set([...RULES.simplifiedChars]);
  const simpWarn = new Set([...RULES.simplifiedCharsWarn]);
  for (const f of files) {
    for (const s of f.segs) {
      let t = zhOnly(s.text);
      for (const ok of RULES.allowPhrases || []) t = t.split(ok).join(" ");
      const bad = [...t].filter((c) => simp.has(c));
      if (bad.length) add("error", f, s, "간체자", [...new Set(bad)].join(" "));
      const warnC = [...t].filter((c) => simpWarn.has(c));
      if (warnC.length) add("warn", f, s, "간체자 의심", [...new Set(warnC)].join(" "));
      for (const [word, fix, level] of RULES.mainlandWords) {
        if (t.includes(word)) add(level || "error", f, s, "대륙식 어휘", `${word} → ${fix}`);
      }
      for (const [pat, why] of RULES.aiPhrases) {
        if (new RegExp(pat).test(t)) add("warn", f, s, "인공지능 상투어", `${pat.replace(/\\/g, "")}: ${why}`);
      }
      for (const [pat, why] of RULES.claimWords) {
        if (new RegExp(pat).test(t)) add("warn", f, s, "단정·과장 표현", `${pat.replace(/\\/g, "")}: ${why}`);
      }
      if (/[一-鿿][,;:?!]|[,;:?!][一-鿿]/.test(t)) add("error", f, s, "반각 문장부호", "중국어 문장에는 ，；：？！ 전각을 씁니다");
      if (/[一-鿿]\.(\s|$)/.test(t)) add("error", f, s, "반각 마침표", "。 를 씁니다");
      if (/[“”]/.test(t)) add("warn", f, s, "따옴표", "대만은 「」 를 주로 씁니다");
      if (/——|—/.test(t)) add("warn", f, s, "긴 줄표", "인공지능 문체 신호로 자주 지적됩니다. 꼭 필요할 때만");
      if ((t.match(/！/g) || []).length >= 2) add("warn", f, s, "느낌표 과다", "한 문장에 ！ 2개 이상");
    }
  }
  return issues;
}

function loadLedger() {
  return fs.existsSync(LEDGER) ? JSON.parse(fs.readFileSync(LEDGER, "utf8")) : { files: {} };
}

function args() {
  const a = process.argv.slice(2);
  const get = (k) => (a.includes(k) ? a[a.indexOf(k) + 1] : undefined);
  return { list: a.includes("--list"), sheet: get("--sheet"), record: get("--record") };
}

const opt = args();
const files = collect();

if (opt.list) {
  for (const f of files) {
    console.log(`\n### ${f.file}  (hash ${f.hash})`);
    for (const s of f.segs) console.log(`L${s.line}\t${s.text}`);
  }
  process.exit(0);
}

if (opt.sheet) {
  const esc = (v) => `"${String(v).replace(/"/g, '""')}"`;
  const rows = [["파일", "줄", "문구", "자연스러움(O/X)", "고칠 표현", "의견"]];
  for (const f of files) for (const s of f.segs) rows.push([f.file, s.line, s.text, "", "", ""]);
  fs.writeFileSync(opt.sheet, "﻿" + rows.map((r) => r.map(esc).join(",")).join("\n"));
  console.log(`원어민 검수표 ${rows.length - 1}줄 → ${opt.sheet}`);
  process.exit(0);
}

if (opt.record) {
  const report = fs.readFileSync(opt.record, "utf8");
  const fm = report.match(/^---\n([\s\S]*?)\n---/);
  if (!fm) throw new Error("보고서 머리말(---)이 없습니다.");
  const head = fm[1];
  const verdict = (k) => (head.match(new RegExp(`^${k}:\\s*(\\S+)`, "m")) || [])[1];
  const need = ["locale", "ai_tone", "brand"];
  const failed = need.filter((k) => verdict(k) !== "pass");
  if (failed.length) {
    console.error(`기록 거부: 감독관 통과가 아닙니다 → ${failed.join(", ")}`);
    process.exit(1);
  }
  const lintErr = lint(files).filter((i) => i.level === "error");
  if (lintErr.length) {
    console.error(`기록 거부: 기계 검사 오류 ${lintErr.length}건이 남아 있습니다.`);
    process.exit(1);
  }
  const ledger = loadLedger();
  const date = (head.match(/^date:\s*(\S+)/m) || [])[1] || new Date().toISOString().slice(0, 10);
  const rel = path.relative(ROOT, path.resolve(opt.record)).split(path.sep).join("/");
  for (const f of files) {
    const prev = ledger.files[f.file];
    if (prev && prev.hash === f.hash) continue;
    ledger.files[f.file] = { hash: f.hash, ai_review: { date, report: rel }, native_review: { status: "pending" } };
    console.log(`기록: ${f.file} (${f.hash})`);
  }
  for (const k of Object.keys(ledger.files)) if (!files.find((f) => f.file === k)) delete ledger.files[k];
  fs.writeFileSync(LEDGER, JSON.stringify(ledger, null, 2) + "\n");
  process.exit(0);
}

// 기본: 검사
const issues = lint(files);
const ledger = loadLedger();
for (const f of files) {
  const rec = ledger.files[f.file];
  if (!rec) issues.push({ level: "error", file: f.file, line: 0, rule: "3인 검수 기록 없음", detail: "새 중국어 문구입니다. 감독관 3명 검수 후 --record 로 기록하세요", text: "" });
  else if (rec.hash !== f.hash) issues.push({ level: "error", file: f.file, line: 0, rule: "검수 후 문구 변경", detail: `기록 ${rec.hash} ≠ 현재 ${f.hash}. 다시 검수하세요`, text: "" });
  else if (rec.native_review?.status !== "done")
    issues.push({ level: process.env.ZH_REQUIRE_NATIVE === "1" ? "error" : "warn", file: f.file, line: 0, rule: "원어민 검수 대기", detail: "대만 현지인 검수 전입니다", text: "" });
}

const errors = issues.filter((i) => i.level === "error");
const warns = issues.filter((i) => i.level === "warn");
for (const i of [...errors, ...warns]) {
  console.log(`${i.level === "error" ? "오류" : "경고"}  ${i.file}${i.line ? ":" + i.line : ""}  [${i.rule}] ${i.detail}${i.text ? `\n      「${i.text}」` : ""}`);
}
const segCount = files.reduce((n, f) => n + f.segs.length, 0);
console.log(`\n중국어 문구 ${segCount}개 / 파일 ${files.length}개 · 오류 ${errors.length} · 경고 ${warns.length}`);
process.exit(errors.length ? 1 : 0);
