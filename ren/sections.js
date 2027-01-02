/* ===== ALBUM ẢNH: slide, ảnh nhỏ, thả tim, xem lớn (ảnh ở C.photos (dải và lưới phía trên) và C.album (phần chuyển ảnh) trong ren.js) ===== */
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  function full(n) { return /^(\/|https?:)/.test(n) ? n : C.photoDir + n; }
  var A = (C.album || []).map(full), P = (C.photos || []).map(full), N = A.length, sec = $('albumSec');
  /* ảnh trong thư mục album/ có thêm bản nhỏ (-s) cho hàng ảnh nhỏ và bản nguyên khung (-l) khi xem lớn */
  function ver(u, v) { return u.indexOf('/album/') > -1 ? u.replace(/\.jpg$/, '-' + v + '.jpg?v=2') : u; }
  if (!N || !sec) return; sec.hidden = false;
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var alt = function (i) { return C.n1 + ' & ' + C.n2 + ' · ảnh ' + (i + 1); };
  var stage = $('alStage'), box = $('alSlides'), thumbs = $('alThumbs'), cur = 0, touched = false, visible = false;

  function photo(i) {
    var b = document.createElement('button'), im = new Image(); b.type = 'button'; b.className = 'al-ph'; b.setAttribute('aria-label', 'Xem lớn ảnh ' + (i + 1));
    im.alt = alt(i); im.loading = 'lazy'; im.decoding = 'async'; im.src = P[i]; b.appendChild(im);
    b.addEventListener('click', function () { openBox(i, b, P); }); return b;
  }
  if (P.length >= 3) { $('alStrip').hidden = false; [0, 1, 2].forEach(function (i) { $('alStrip').appendChild(photo(i)); }); }
  if (P.length >= 7) { $('alGrid').hidden = false; [3, 4, 5, 6].forEach(function (i) { $('alGrid').appendChild(photo(i)); }); }

  /* slide: chỉ tải ảnh đang xem và hai ảnh bên cạnh */
  var slides = A.map(function (u, i) {
    var b = document.createElement('button'); b.type = 'button'; b.className = 'al-sl'; b.setAttribute('aria-label', 'Xem lớn ảnh ' + (i + 1)); b.tabIndex = -1;
    box.appendChild(b); return b;
  });
  function need(i) {
    i = (i + N) % N; var b = slides[i]; if (b.firstChild) return;
    var im = new Image(); im.alt = alt(i); im.decoding = 'async';
    im.onload = function () { if (im.naturalWidth > im.naturalHeight) b.classList.add('wide'); };
    im.src = ver(A[i], 'l'); b.appendChild(im);
  }
  var ths = [];
  if (N > 1) A.forEach(function (u, i) {
    var b = document.createElement('button'), im = new Image(); b.type = 'button'; b.className = 'al-th'; b.setAttribute('aria-label', 'Xem ảnh ' + (i + 1));
    im.alt = ''; im.loading = 'lazy'; im.decoding = 'async'; im.src = ver(u, 's'); b.appendChild(im); thumbs.appendChild(b); ths.push(b);
    b.addEventListener('click', function () { touched = true; go(i); });
  });
  else { stage.classList.add('one'); thumbs.hidden = true; }
  if (N <= 5) thumbs.classList.add('few');   /* ít ảnh: xếp vừa một hàng, không phải kéo ngang */

  /* thả tim: nhớ trên máy của khách */
  var KEY = 'album_like', liked = {}; try { liked = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) {}
  var like = $('alLike');
  function paintLike() { var on = !!liked[A[cur]]; like.classList.toggle('on', on); like.setAttribute('aria-pressed', on ? 'true' : 'false'); }
  like.addEventListener('click', function () {
    touched = true;
    if (liked[A[cur]]) delete liked[A[cur]];
    else { liked[A[cur]] = 1; if (window.fxBurst) { var r = like.getBoundingClientRect(); fxBurst(r.left + r.width / 2, r.top, 26); } }
    try { localStorage.setItem(KEY, JSON.stringify(liked)); } catch (e) {}
    paintLike();
  });

  function go(i, first) {
    cur = (i + N) % N; if (!first || visible) { need(cur); need(cur + 1); need(cur - 1); }
    slides.forEach(function (b, k) { b.classList.toggle('on', k === cur); b.tabIndex = k === cur ? 0 : -1; });
    ths.forEach(function (b, k) { b.classList.toggle('on', k === cur); });
    if (ths[cur] && !first) { var t = ths[cur], x = t.offsetLeft - thumbs.offsetLeft - (thumbs.clientWidth - t.offsetWidth) / 2; if (thumbs.scrollTo && !reduce) thumbs.scrollTo({ left: x, behavior: 'smooth' }); else thumbs.scrollLeft = x; }
    $('alCount').textContent = (cur + 1) + ' / ' + N; paintLike();
  }
  $('alPrev').addEventListener('click', function () { touched = true; go(cur - 1); });
  $('alNext').addEventListener('click', function () { touched = true; go(cur + 1); });

  /* vuốt ngang; trả về hàm cho biết lần chạm vừa rồi có phải là vuốt không */
  function swipe(el, prev, next) {
    var x0 = null, y0 = 0, last = 0;
    el.addEventListener('touchstart', function (e) { if (e.touches.length > 1) { x0 = null; return; } x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
    el.addEventListener('touchend', function (e) {
      if (x0 === null) return; var dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0; x0 = null;
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.3) { last = Date.now(); if (dx > 0) prev(); else next(); }
    }, { passive: true });
    return function () { return Date.now() - last < 500; };
  }
  var swiped = swipe(box, function () { touched = true; go(cur - 1); }, function () { touched = true; go(cur + 1); });
  box.addEventListener('click', function (e) { if (swiped()) return; touched = true; openBox(cur, e.target.closest('.al-sl')); });

  go(0, true);
  function near() { visible = true; need(cur); need(cur + 1); need(cur - 1); }
  if ('IntersectionObserver' in window) {
    var pre = new IntersectionObserver(function (es) { if (es.some(function (x) { return x.isIntersecting; })) { near(); pre.disconnect(); } }, { rootMargin: '700px 0px' }); pre.observe(stage);
    /* tự chuyển ảnh khi đang nhìn thấy và khách chưa chạm vào album */
    var seen = false; new IntersectionObserver(function (es) { seen = es[es.length - 1].isIntersecting; }, { threshold: .4 }).observe(stage);
    if (N > 1 && !reduce) setInterval(function () { if (seen && !touched && !document.hidden) go(cur + 1); }, 4500);
  } else near();

  /* xem ảnh lớn */
  var lb = $('lbx'), big = $('lbxImg'), at = 0, back = null, L = A;   /* L: nhóm ảnh đang xem, ảnh phía trên hoặc phần chuyển ảnh */
  function show(i) {
    at = (i + L.length) % L.length;
    big.src = ver(L[at], 'l');
    big.alt = alt(at);
    $('lbxCount').textContent = (at + 1) + ' / ' + L.length;
    new Image().src = ver(L[(at + 1) % L.length], 'l');
    new Image().src = ver(L[(at - 1 + L.length) % L.length], 'l');
  }
  function openBox(i, from, list) { L = list || A; back = from || null; lb.classList.toggle('one', L.length === 1); show(i); lb.hidden = false; document.body.classList.add('lbx-open'); $('lbxClose').focus({ preventScroll: true }); }
  function closeBox() { lb.hidden = true; document.body.classList.remove('lbx-open'); if (L === A && at !== cur) go(at); if (back && back.focus) back.focus({ preventScroll: true }); }
  $('lbxClose').addEventListener('click', closeBox);
  $('lbxPrev').addEventListener('click', function () { show(at - 1); });
  $('lbxNext').addEventListener('click', function () { show(at + 1); });
  var lbSwiped = swipe(lb, function () { show(at - 1); }, function () { show(at + 1); });
  lb.addEventListener('click', function (e) { if ((e.target === lb || e.target === big) && !lbSwiped()) closeBox(); });
  document.addEventListener('keydown', function (e) {
    if (lb.hidden) return;
    if (e.key === 'Escape') closeBox(); else if (e.key === 'ArrowLeft') show(at - 1); else if (e.key === 'ArrowRight') show(at + 1);
    else if (e.key === 'Tab') { var f = [].slice.call(lb.querySelectorAll('button')).filter(function (b) { return b.offsetParent; }), k = f.indexOf(document.activeElement); e.preventDefault(); if (f.length) f[(k + (e.shiftKey ? f.length - 1 : 1)) % f.length].focus(); }
  });
})();
