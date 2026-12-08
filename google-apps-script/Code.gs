/**
 * 퍼플베어 문의·신청 양식 → 구글 시트 저장
 * - 한국 브랜드 문의(type=brand) → '문의' 탭
 * - 대만 인플루언서 신청(type=influencer) → '인플루언서' 탭
 * 설정 방법: docs/google-sheet-setup.md
 */

const SHEETS = {
  brand: {
    name: '문의',
    headers: ['접수 시각', '브랜드·회사명', '담당자', '연락처', '이메일', '제품 분야', '대만 판매 현황', '제품 링크', '문의 내용', '개인정보 동의', '유입 경로', '접수 페이지', '처리 상태'],
    row: (p) => [p.brand, p.name, p.phone, p.email, p.category, p.taiwan, p.link, p.message, p.consent, p.source, p.page],
  },
  influencer: {
    name: '인플루언서',
    headers: ['접수 시각', '이름·닉네임', '이메일', '인스타그램', '스레드', 'LINE', '팔로워', '분야', '메시지', '개인정보 동의', '유입 경로', '접수 페이지', '처리 상태'],
    row: (p) => [p.name, p.email, p.instagram, p.threads, p.line, p.followers, p.fields, p.message, p.consent, p.source, p.page],
  },
};

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const p = (e && e.parameter) || {};
    if (p.website) return json({ ok: true }); // 스팸 방지용 숨은 칸이 채워지면 무시

    const conf = SHEETS[p.type] || SHEETS.brand;
    const sheet = getSheet(conf);
    const clean = (v) => String(v || '').slice(0, 2000).replace(/^[=+\-@]/, "'$&"); // 수식 실행 방지
    sheet.appendRow([new Date()].concat(conf.row(p).map(clean)).concat(['신규']));
    return json({ ok: true });
  } catch (err) {
    return json({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

function doGet() {
  return json({ ok: true, message: '퍼플베어 문의 수집 주소가 정상 작동 중입니다.' });
}

function getSheet(conf) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(conf.name);
  if (!sheet) sheet = ss.insertSheet(conf.name);
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(conf.headers);
    sheet.setFrozenRows(1);
    sheet.getRange(1, 1, 1, conf.headers.length).setFontWeight('bold');
  }
  return sheet;
}

function json(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
