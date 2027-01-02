/* Khách mở thiệp ngay trong Zalo trên điện thoại: hiện lời mời chuyển sang trình duyệt của máy.
   Lý do: Zalo trên iPhone tự phóng to mọi video ra toàn màn hình kèm nút điều khiển.
   Nhận ra ứng dụng nhờ dòng giới thiệu mà trình duyệt gửi kèm (userAgent):
     - có chữ "Zalo": Zalo.
     - iPhone mà thiếu chữ Safari, Chrome…: đang ở trong một ứng dụng chưa rõ tên, xử lý như Zalo.
     - Messenger, Facebook, Instagram: không hiện lời mời, chỉ đổi cách vẽ cặp đôi nhảy.
   Nhận nhầm là trình duyệt thường: thiệp vẫn mở, và ren.js tự bỏ video ngay khi nó bị phóng to.
   Trang chỉ thay đổi bằng script này, nên ảnh bìa và chữ khi gửi link (thẻ og:) không bị ảnh hưởng. */
(function () {
  var d = document, u = navigator.userAgent;
  var ios = /iPhone|iPad|iPod/.test(u) || (/Mac/.test(navigator.platform || '') && navigator.maxTouchPoints > 1), android = /Android/.test(u);
  var plain = /CriOS|FxiOS|EdgiOS|OPiOS|OPT\/|GSA\/|DuckDuckGo/.test(u) || (/Version\/[\d.]+/.test(u) && /Safari\//.test(u)) || navigator.standalone;
  var fb = /FBAN|FBAV|FBIOS|FB_IAB|Messenger|Instagram/i.test(u), zalo = /Zalo/i.test(u) && (ios || android), lost = ios && !plain && !fb;
  window.ThiepApp = { noVideo: zalo || fb || lost || /; wv\)/.test(u) };
  if (!zalo && !lost) return;

  /* chỉ mang theo tên khách (?khach=… hoặc ?k=…) */
  var q = new URLSearchParams(location.search), keep = new URLSearchParams();
  ['khach', 'k'].forEach(function (n) { if (q.get(n)) keep.set(n, q.get(n)); });
  var path = location.host + location.pathname + (keep.toString() ? '?' + keep : ''), web = 'https://' + path;
  var go = ios ? 'x-safari-' + web : 'intent://' + path + '#Intent;scheme=https;action=android.intent.action.VIEW;category=android.intent.category.BROWSABLE;end';

  var css = d.createElement('style');
  css.textContent = '.mw{position:fixed;z-index:999;top:0;right:0;bottom:0;left:0;overflow:auto;display:flex;text-align:center;background:var(--mwbg) center/cover}' +
    '.mw>div{margin:auto;width:min(100%,400px);box-sizing:border-box;padding:28px 34px}.mw p{margin:0 0 20px}.mw [hidden]{display:none}' +
    '.mw a,.mw button{display:block;width:100%;box-sizing:border-box;border-radius:999px;font:600 19px/1.3 var(--serif);text-align:center;text-decoration:none;cursor:pointer}' +
    '.mw .mw-go{padding:16px 12px;border:0;background:#2f4663;color:#fff}.mw .mw-cp{padding:12px;border:1px solid #2f4663;background:none;color:#2f4663}' +
    '.mw .mw-in{margin-top:14px;padding:12px;border:0;background:none;color:inherit;font-weight:500;font-size:17px;text-decoration:underline;text-underline-offset:4px}.mw-help{margin-top:20px;font-size:17px}';
  d.head.appendChild(css);
  var box = d.createElement('div'); box.className = 'mw'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-label', 'Mở thiệp bằng trình duyệt');
  box.style.setProperty('--mwbg', '#f8f3eb url(' + (d.body.getAttribute('data-img') || '/ren/img/') + 'paper.webp)');
  box.innerHTML = '<div><h2 class="script big">Thu Thảo<br>&amp; Đức Anh</h2><p>Mời bạn mở thiệp bằng trình duyệt để xem đẹp nhất</p>' +
    '<a class="mw-go">Mở bằng trình duyệt</a>' +
    '<div class="mw-help" hidden><p>Chưa chuyển được? Bấm dấu ba chấm ở góc trên bên phải và tìm mục mở bằng trình duyệt, hoặc sao chép link rồi dán vào Safari hay Chrome.</p><button type="button" class="mw-cp">Sao chép link thiệp</button></div>' +
    '<button type="button" class="mw-in">Xem ngay tại đây</button></div>';
  d.body.appendChild(box);
  var $ = function (c) { return box.querySelector(c); };
  $('.mw-go').href = go;
  $('.mw-go').addEventListener('click', function () {
    var a = d.getElementById('bgm'); if (a) a.pause();
    setTimeout(function () { if (!d.hidden) $('.mw-help').hidden = false; }, 1800);
  });
  $('.mw-in').addEventListener('click', function () { box.remove(); });
  $('.mw-cp').addEventListener('click', function () {
    var b = this; function ok() { b.textContent = 'Đã sao chép'; }
    function old() {
      var t = d.createElement('textarea'), done = false; t.value = web; t.style.cssText = 'position:fixed;top:0;opacity:0'; box.appendChild(t); t.select(); t.setSelectionRange(0, 9999);
      try { done = d.execCommand('copy'); } catch (e) {} t.remove(); if (done) ok(); else { b.textContent = web; b.style.overflowWrap = 'anywhere'; }
    }
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(web).then(ok, old); else old();
  });
})();
