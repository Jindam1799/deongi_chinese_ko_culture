/* 덩이 간판 제보함 · JINDAM LANGUAGE LAB (WONJU)
   앱에서 보낸 간판 사진을 내 구글 드라이브 폴더에 모으고, 표에 한 줄씩 적어 줌.
   쓰는 법: script.google.com 에서 새 프로젝트 → 이 글을 모두 붙여 넣기 → 저장 → 위에서 setup 을 골라 실행 → 권한 허용
           → 배포 → 새 배포 → 웹 앱 (실행: 나 / 액세스 권한: 모든 사용자. "Google 계정이 있는 모든 사용자"가 아님) → 나온 주소를 config.js 의 report 에 넣기 */
var NAME = '덩이 간판 제보함';
var KEEP_DAYS = 60;      // 이 날짜가 지난 사진은 휴지통으로(휴지통은 구글이 30일 뒤 완전히 지움 → 90일 안에 사라짐)
var DAY_MAX = 200;       // 하루에 받는 수. 장난으로 많이 보내는 것을 막음
var IMG_MAX = 450000;    // 사진 한 장의 크기(글자 수)

function setup() {
  folder_(); table_();
  ScriptApp.getProjectTriggers().forEach(function (t) { ScriptApp.deleteTrigger(t); });
  ScriptApp.newTrigger('clean').timeBased().everyDays(1).atHour(4).create();
  Logger.log('준비가 끝났어요. 이제 오른쪽 위 배포 → 새 배포 → 웹 앱을 눌러 주세요.');
}

function doGet() { return ContentService.createTextOutput('덩이 간판 제보함이 켜져 있어요.'); }

function doPost(e) {
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(20000);
    var body = e && e.postData && e.postData.contents || '';
    if (!body || body.length > IMG_MAX + 2000) return out_({ ok: false, why: 'size' });
    var m = JSON.parse(body), img = String(m.img || '');
    if (m.v !== 1 || img.length < 400 || img.length > IMG_MAX || img.slice(0, 4) !== '/9j/' || !/^[A-Za-z0-9+\/=]+$/.test(img)) return out_({ ok: false, why: 'image' });
    var P = PropertiesService.getScriptProperties(), now = new Date();
    var day = Utilities.formatDate(now, 'Asia/Seoul', 'yyyy-MM-dd'), old = (P.getProperty('day') || '').split(' ');
    var today = old[0] === day ? Number(old[1]) : 0;
    if (today >= DAY_MAX) return out_({ ok: false, why: 'full' });
    var n = Number(P.getProperty('n') || 0) + 1, name = ('0000' + n).slice(-5) + '_' + day + '.jpg';
    var file = folder_().createFile(Utilities.newBlob(Utilities.base64Decode(img), 'image/jpeg', name));
    table_().appendRow([n, Utilities.formatDate(now, 'Asia/Seoul', 'yyyy-MM-dd HH:mm'), text_(m.z, 30), text_(m.g, 12), text_(m.m, 40), name, file.getUrl(), text_(m.a, 12)]);
    P.setProperty('n', String(n)); P.setProperty('day', day + ' ' + (today + 1));
    return out_({ ok: true, n: n });
  } catch (x) {
    return out_({ ok: false, why: 'error' });
  } finally { lock.releaseLock(); }
}

// 날마다 새벽에 한 번: 오래된 사진 지우기(표의 글은 남음)
function clean() {
  var it = folder_().getFiles(), end = Date.now() - KEEP_DAYS * 864e5;
  while (it.hasNext()) { var f = it.next(); if (/\.jpg$/.test(f.getName()) && f.getDateCreated().getTime() < end) f.setTrashed(true); }
}

// 표에서 식으로 읽히는 글자(=, +, -, @)로 시작하면 글자로만 적음
function text_(s, n) { s = String(s == null ? '' : s).replace(/[\u0000-\u001f]/g, ' ').slice(0, n); return /^[=+\-@]/.test(s) ? "'" + s : s; }
function out_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
function folder_() {
  var P = PropertiesService.getScriptProperties(), id = P.getProperty('folder');
  if (id) return DriveApp.getFolderById(id);
  var f = DriveApp.createFolder(NAME); P.setProperty('folder', f.getId()); return f;
}
function table_() {
  var P = PropertiesService.getScriptProperties(), id = P.getProperty('table');
  if (id) return SpreadsheetApp.openById(id).getSheets()[0];
  var s = SpreadsheetApp.create(NAME + ' 목록'), t = s.getSheets()[0];
  t.appendRow(['번호', '받은 때', '간판 글자', '분류', '본 곳', '사진 이름', '사진 주소', '앱 버전']); t.setFrozenRows(1);
  DriveApp.getFileById(s.getId()).moveTo(folder_()); P.setProperty('table', s.getId()); return t;
}
