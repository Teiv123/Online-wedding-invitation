// Dán toàn bộ file này vào Google Apps Script (xem HUONG-DAN-LOI-CHUC.md)
var MAX_NAME = 60, MAX_MSG = 400;

function sheet_(name, head) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sh = ss.getSheetByName(name);
  if (!sh) { sh = ss.insertSheet(name); sh.appendRow(head); sh.setFrozenRows(1); }
  return sh;
}
function safe_(s, max) {
  s = String(s || '').replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '').trim().slice(0, max);
  return /^[=+\-@]/.test(s) ? "'" + s : s;   // chặn công thức độc hại trong Sheet
}
function doPost(e) {
  var lock = LockService.getScriptLock(); lock.waitLock(10000);
  try {
    var d = JSON.parse(e.postData.contents || '{}');
    if (d.type === 'wish') {
      var n = safe_(d.name, MAX_NAME), m = safe_(d.msg, MAX_MSG);
      if (n && m) sheet_('LoiChuc', ['Thời gian', 'Tên', 'Lời chúc', 'Hiện']).appendRow([new Date(), n, m, 'x']);
    } else if (d.type === 'rsvp') {
      var n2 = safe_(d.name, MAX_NAME);
      if (n2) sheet_('XacNhan', ['Thời gian', 'Tên', 'Tham dự', 'Khách mời (link)']).appendRow([new Date(), n2, d.ans === 'yes' ? 'Có đến' : 'Không đến', safe_(d.guest, MAX_NAME)]);
    }
    return ContentService.createTextOutput('{"ok":true}').setMimeType(ContentService.MimeType.JSON);
  } finally { lock.releaseLock(); }
}
function doGet() {
  var sh = sheet_('LoiChuc', ['Thời gian', 'Tên', 'Lời chúc', 'Hiện']);
  var v = sh.getDataRange().getValues(), out = [];
  for (var i = v.length - 1; i >= 1 && out.length < 100; i--) {
    if (String(v[i][3]).toLowerCase() === 'x') out.push({ t: new Date(v[i][0]).getTime(), n: v[i][1], m: v[i][2] });
  }
  return ContentService.createTextOutput(JSON.stringify({ ok: true, wishes: out })).setMimeType(ContentService.MimeType.JSON);
}
