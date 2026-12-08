/**
 * 퍼플베어 문의 양식 → 구글 시트 저장
 * 설정 방법: docs/google-sheet-setup.md
 */

const SHEET_NAME = '문의';
const HEADERS = ['접수 시각', '브랜드·회사명', '담당자', '연락처', '이메일', '제품 분야', '대만 판매 현황', '제품 링크', '문의 내용', '개인정보 동의', '유입 경로', '접수 페이지', '처리 상태'];

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const p = (e && e.parameter) || {};
    if (p.website) return json({ ok: true }); // 스팸 방지용 숨은 칸이 채워지면 무시

    const sheet = getSheet();
    const clean = (v) => String(v || '').slice(0, 2000).replace(/^[=+\-@]/, "'$&"); // 수식 실행 방지
    sheet.appendRow([
      new Date(),
      clean(p.brand), clean(p.name), clean(p.phone), clean(p.email),
      clean(p.category), clean(p.taiwan), clean(p.link), clean(p.message),
      clean(p.consent), clean(p.source), clean(p.page), '신규',
    ]);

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

function getSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) sheet = ss.insertSheet(SHEET_NAME);
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    sheet.setFrozenRows(1);
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold');
  }
  return sheet;
}

function json(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
