/* ===== LỜI CHÚC + XÁC NHẬN THAM DỰ (lưu vào Google Sheet qua Apps Script) ===== */
(function () {
  'use strict';
  var API = window.C && C.wishApi; if (!API) return;
  var $ = function (id) { return document.getElementById(id); };
  var sec = $('wishSec'), list = $('wList'), more = $('wMore'), form = $('wishForm');
  if (!sec) return; sec.hidden = false;
  var PAGE = 6, shown = PAGE, wishes = [], sentKey = 'wish_sent_at';

  function ago(t) {
    var s = Math.max(0, (Date.now() - t) / 1000);
    if (s < 60) return 'vừa xong'; if (s < 3600) return Math.floor(s / 60) + ' phút trước';
    if (s < 86400) return Math.floor(s / 3600) + ' giờ trước'; if (s < 86400 * 30) return Math.floor(s / 86400) + ' ngày trước';
    var d = new Date(t); return d.getDate() + '/' + (d.getMonth() + 1) + '/' + d.getFullYear();
  }
  function card(w, fresh) {
    var el = document.createElement('div'); el.className = 'wc' + (fresh ? ' fresh' : '');
    var b = document.createElement('b'); b.textContent = w.n;
    var p = document.createElement('p'); p.textContent = w.m;
    var t = document.createElement('time'); t.textContent = ago(w.t);
    el.appendChild(b); el.appendChild(p); el.appendChild(t); return el;
  }
  function render() {
    list.innerHTML = '';
    if (!wishes.length) { var e = document.createElement('p'); e.className = 'wempty'; e.textContent = 'Hãy là người đầu tiên gửi lời chúc ♡'; list.appendChild(e); more.hidden = true; return; }
    wishes.slice(0, shown).forEach(function (w) { list.appendChild(card(w)); });
    more.hidden = wishes.length <= shown;
  }
  function load() {
    fetch(API + (API.indexOf('?') > -1 ? '&' : '?') + 't=' + Date.now()).then(function (r) { return r.json(); }).then(function (d) {
      if (d && d.wishes) { wishes = d.wishes; render(); }
    }).catch(function () { if (!wishes.length) { list.innerHTML = '<p class="wempty">Chưa tải được lời chúc, bạn thử lại sau nhé.</p>'; } });
  }
  more.addEventListener('click', function () { shown += PAGE; render(); });

  function post(data) {
    return fetch(API, { method: 'POST', mode: 'no-cors', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(data) });
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var st = $('wStatus'), name = $('wName').value.trim(), msg = $('wMsg').value.trim();
    if ($('wTrap').value) return;
    if (!name || !msg) return;
    var last = 0; try { last = +localStorage.getItem(sentKey) || 0; } catch (x) {}
    if (Date.now() - last < 5000) { st.textContent = 'Bạn gửi hơi nhanh, đợi một chút rồi gửi tiếp nhé ♡'; return; }
    var btn = form.querySelector('.send'); btn.disabled = true; st.textContent = 'Đang gửi…';
    post({ type: 'wish', name: name, msg: msg }).then(function () {
      try { localStorage.setItem(sentKey, String(Date.now())); } catch (x) {}
      wishes.unshift({ n: name, m: msg, t: Date.now() }); shown = Math.max(shown, PAGE); render();
      var first = list.querySelector('.wc'); if (first) first.classList.add('fresh');
      $('wMsg').value = ''; st.textContent = 'Cảm ơn bạn! Lời chúc đã được gửi ♡';
      if (window.fxBurst) { var r = btn.getBoundingClientRect(); fxBurst(r.left + r.width / 2, r.top, 50); }
      setTimeout(function () { load(); }, 2500);
    }).catch(function () { st.textContent = 'Chưa gửi được, bạn kiểm tra mạng và thử lại nhé.'; }).then(function () { setTimeout(function () { btn.disabled = false; }, 1500); });
  });

  /* ghi nhận xác nhận tham dự vào sheet, rồi mời viết lời chúc */
  var rf = $('rsvpForm');
  if (rf) rf.addEventListener('submit', function () {
    var name = $('rName').value.trim(); if (!name) return;
    var yes = document.querySelector('input[name=ans]:checked').value === 'yes';
    var q = new URLSearchParams(location.search);
    post({ type: 'rsvp', name: name, ans: yes ? 'yes' : 'no', guest: (q.get('khach') || q.get('k') || '') }).catch(function () {});
    if (!$('wName').value) $('wName').value = name;
    setTimeout(function () { sec.scrollIntoView({ behavior: 'smooth', block: 'start' }); setTimeout(function () { $('wMsg').focus({ preventScroll: true }); }, 900); }, 2200);
  });

  var guest = new URLSearchParams(location.search).get('khach'); if (guest) $('wName').value = guest;
  load();
})();
