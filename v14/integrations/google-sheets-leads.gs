/**
 * Itzik Deutsch · landing-page leads → Google Sheet (+ email alert)
 * Paste this whole file into Extensions → Apps Script of the leads spreadsheet,
 * set NOTIFY_EMAIL, then Deploy → New deployment → Web app
 * (Execute as: Me · Who has access: Anyone). Copy the /exec URL into build.py (LEAD_ENDPOINT).
 */
const NOTIFY_EMAIL = "";          // Itzik's email for an alert on every lead ("" = no email)
const SHEET_NAME = "לידים";

const HEADERS = ["תאריך", "שם", "טלפון", "הכנסה קבועה", "גרסה", "טופס", "עמוד",
  "utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "fbclid", "טופל?"];

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const p = (e && e.parameter) || {};
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    let sh = ss.getSheetByName(SHEET_NAME);
    if (!sh) sh = ss.insertSheet(SHEET_NAME);
    if (sh.getLastRow() === 0) {
      sh.appendRow(HEADERS);
      sh.setFrozenRows(1);
      sh.getRange(1, 1, 1, HEADERS.length).setFontWeight("bold");
      sh.setRightToLeft(true);
    }
    const clean = v => String(v || "").slice(0, 200).replace(/^[=+\-@]/, "'$&"); // no formula injection
    const row = [new Date(), clean(p.name), clean(p.phone), clean(p.income), clean(p.variant), clean(p.form), clean(p.page),
      clean(p.utm_source), clean(p.utm_medium), clean(p.utm_campaign), clean(p.utm_content), clean(p.utm_term), clean(p.fbclid), ""];
    sh.appendRow(row);

    if (NOTIFY_EMAIL) {
      MailApp.sendEmail({
        to: NOTIFY_EMAIL,
        subject: "ליד חדש מדף הנחיתה: " + clean(p.name) + " (" + clean(p.income) + " הכנסה קבועה)",
        body: "שם: " + clean(p.name) + "\nטלפון: " + clean(p.phone) + "\nהכנסה קבועה: " + clean(p.income) +
              "\nגרסת דף: " + clean(p.variant) + "\n\nכל הלידים בגיליון: " + ss.getUrl()
      });
    }
    return ContentService.createTextOutput("ok");
  } finally {
    lock.releaseLock();
  }
}

/* Weekly A/B check: run manually (or add a time trigger) to see leads + "כן" per version. */
function abReport() {
  const sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET_NAME);
  const rows = sh.getDataRange().getValues().slice(1);
  const r = { A: { leads: 0, yes: 0 }, B: { leads: 0, yes: 0 } };
  rows.forEach(x => { const v = x[4]; if (r[v]) { r[v].leads++; if (x[3] === "כן") r[v].yes++; } });
  Logger.log("A: %s לידים, %s עם הכנסה קבועה · B: %s לידים, %s עם הכנסה קבועה", r.A.leads, r.A.yes, r.B.leads, r.B.yes);
  return r;
}
