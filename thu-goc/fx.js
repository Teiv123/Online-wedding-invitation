/* ===== HIỆU ỨNG ĐỘNG: cánh hoa, pháo giấy, tự cuộn, parallax ảnh, chúc phúc online ===== */
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var root = document.documentElement, body = document.body;
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var trang = (body.getAttribute('data-img') || '').indexOf('trang') > -1;
  root.classList.add(trang ? 'theme-trang' : 'theme-hong');
  var rnd = function (a, b) { return a + Math.random() * (b - a); };

  /* sao chép an toàn cho cả trình duyệt trong Zalo/Messenger */
  window.fxCopy = function (text, cb, el) {
    function legacy() {
      try {
        var ta = document.createElement('textarea'); ta.value = text; ta.setAttribute('readonly', ''); ta.style.cssText = 'position:fixed;top:0;left:0;opacity:0;font-size:16px';
        document.body.appendChild(ta); ta.focus(); ta.select(); ta.setSelectionRange(0, text.length);
        var ok = document.execCommand && document.execCommand('copy'); document.body.removeChild(ta); cb(!!ok);
      } catch (e) { cb(false); }
    }
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(function () { cb(true); }, legacy); else legacy();
  };

  /* ---------- canvas: cánh hoa, lấp lánh, pháo giấy ---------- */
  var cv = $('fxc'), ctx = cv && cv.getContext && cv.getContext('2d');
  var W = 0, H = 0, dpr = 1, parts = [], running = false, lastT = 0, slowRun = 0, slowAll = 0, fade = 0, petalsOn = false;
  var PAL = trang
    ? { petal: ['#fffaf0', '#f6e6c8', '#ecd4a2', '#ffffff'], gold: '#e6c27a', conf: ['#e6c27a', '#fff3d6', '#d9c4a0', '#ffffff'] }
    : { petal: ['#f7b8c4', '#fbd3da', '#ee9fb0', '#ffe3a8'], gold: '#e6bf72', conf: ['#f4a9b8', '#e6bf72', '#ffffff', '#ee8fa4'] };
  function size() {
    if (!cv) return;
    dpr = Math.min(window.devicePixelRatio || 1, 1.5); W = innerWidth; H = innerHeight;
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  function mkPetal(top) {
    return { t: 'p', x: rnd(0, W), y: top ? rnd(-H * .25, -10) : rnd(0, H), s: rnd(5, 10), vy: rnd(26, 52), sw: rnd(14, 34), ph: rnd(0, 6.28), sp: rnd(.8, 1.7), rot: rnd(0, 6.28), vr: rnd(-1.2, 1.2), c: PAL.petal[(Math.random() * PAL.petal.length) | 0], a: rnd(.65, .95) };
  }
  function mkSpark() { return { t: 's', x: rnd(0, W), y: rnd(0, H), s: rnd(3, 7), ph: rnd(0, 6.28), sp: rnd(1.2, 2.6), vy: rnd(-3, 8) }; }
  function startPetals() {
    if (petalsOn || reduce || !ctx) return; petalsOn = true; size();
    var n = W < 600 ? 14 : 26, ns = W < 600 ? 7 : 12, i;
    for (i = 0; i < n; i++) parts.push(mkPetal(false));
    for (i = 0; i < ns; i++) parts.push(mkSpark());
    kick();
  }
  function kick() { if (!running) { running = true; lastT = performance.now(); requestAnimationFrame(loop); } }
  function drawPetal(p) {
    var s = p.s, f = Math.cos(p.ph * 1.7);
    ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot); ctx.scale(Math.max(.25, Math.abs(f)), 1);
    ctx.globalAlpha = p.a * fade; ctx.fillStyle = p.c;
    ctx.beginPath(); ctx.moveTo(0, -s); ctx.bezierCurveTo(s * .95, -s * .5, s * .7, s * .8, 0, s); ctx.bezierCurveTo(-s * .7, s * .8, -s * .95, -s * .5, 0, -s); ctx.fill();
    ctx.restore();
  }
  function drawSpark(p) {
    var a = (Math.sin(p.ph) + 1) / 2; if (a < .05) return;
    var s = p.s * (.5 + a * .7);
    ctx.save(); ctx.translate(p.x, p.y); ctx.globalAlpha = a * .95 * fade; ctx.fillStyle = PAL.gold;
    ctx.beginPath(); ctx.moveTo(0, -s); ctx.quadraticCurveTo(0, 0, s, 0); ctx.quadraticCurveTo(0, 0, 0, s); ctx.quadraticCurveTo(0, 0, -s, 0); ctx.quadraticCurveTo(0, 0, 0, -s); ctx.fill();
    ctx.restore();
  }
  function drawHeart(p) {
    var s = p.s; ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot); ctx.globalAlpha = Math.max(0, p.life); ctx.fillStyle = p.c;
    ctx.beginPath(); ctx.moveTo(0, s * .35); ctx.bezierCurveTo(-s, -s * .3, -s * .55, -s, 0, -s * .45); ctx.bezierCurveTo(s * .55, -s, s, -s * .3, 0, s * .35); ctx.fill(); ctx.restore();
  }
  function loop(t) {
    if (!running) return;
    var dt = Math.min(.06, (t - lastT) / 1000); lastT = t;
    if (document.hidden) { requestAnimationFrame(loop); return; }
    if (petalsOn && fade < 1) fade = Math.min(1, fade + dt * .5);
    /* máy yếu: giảm bớt hiệu ứng */
    if (dt > .036) { if (++slowRun > 40) { slowRun = 0; if (++slowAll > 2) { root.classList.add('lite'); petalsOn = false; parts = []; } var k = 0; for (var q = parts.length - 1; q >= 0 && k < 5; q--) if (parts[q].t === 'p' || parts[q].t === 's') { parts.splice(q, 1); k++; } } } else slowRun = Math.max(0, slowRun - 1);
    ctx.clearRect(0, 0, W, H);
    for (var i = parts.length - 1; i >= 0; i--) {
      var p = parts[i];
      if (p.t === 'p') {
        p.ph += p.sp * dt; p.y += p.vy * dt; p.x += Math.sin(p.ph) * p.sw * dt; p.rot += p.vr * dt;
        if (p.y > H + 20) { p.y = -12; p.x = rnd(0, W); } if (p.x < -20) p.x = W + 10; if (p.x > W + 20) p.x = -10;
        drawPetal(p);
      } else if (p.t === 's') {
        p.ph += p.sp * dt; p.y += p.vy * dt; if (p.y > H + 10) p.y = -10; if (p.y < -10) p.y = H + 10; drawSpark(p);
      } else {
        p.vy += 520 * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.vx *= (1 - .6 * dt); p.rot += p.vr * dt; p.life -= dt * .45;
        if (p.life <= 0 || p.y > H + 30) { parts.splice(i, 1); continue; }
        if (p.k === 'h') drawHeart(p);
        else { ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot); ctx.globalAlpha = Math.min(1, p.life * 1.6); ctx.fillStyle = p.c; ctx.fillRect(-p.s / 2, -p.s / 3, p.s, p.s * .6); ctx.restore(); }
      }
    }
    if (!parts.length) { running = false; ctx.clearRect(0, 0, W, H); return; }
    requestAnimationFrame(loop);
  }
  /* pháo giấy + trái tim */
  window.fxBurst = function (x, y, n) {
    if (reduce || !ctx) return; if (!W) size();
    n = n || 70;
    for (var i = 0; i < n; i++) {
      var a = rnd(-Math.PI * .95, -Math.PI * .05), v = rnd(180, 460), heart = Math.random() < .38;
      parts.push({ t: 'b', k: heart ? 'h' : 'c', x: x, y: y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, s: heart ? rnd(7, 13) : rnd(6, 11), rot: rnd(0, 6.28), vr: rnd(-6, 6), life: 1, c: PAL.conf[(Math.random() * PAL.conf.length) | 0] });
    }
    kick();
  };
  addEventListener('resize', function () { if (running || petalsOn) size(); });

  /* ---------- khi mở thiệp xong ---------- */
  var opened = false;
  function onOpen() {
    if (opened) return; opened = true; userMoved = false;
    setTimeout(startPetals, 1800);
    setTimeout(function () { var b = $('autoBtn'); if (b) b.hidden = false; }, 2600);
    if (!reduce) setTimeout(function () { if (window.scrollY < 150 && !userMoved) autoStart(); }, 5200);
  }

  /* ---------- tự cuộn xuống ---------- */
  var btn = $('autoBtn'), auto = false, pos = 0, lt = 0, userMoved = false;
  function step(t) {
    if (!auto) return;
    /* khách đang tự lướt thì nhường ngay, không kéo trang ngược lại */
    if (Math.abs(window.scrollY - pos) > 6) { autoStop(); return; }
    var dt = Math.min(.05, (t - lt) / 1000); lt = t;
    pos += (innerWidth < 600 ? 52 : 68) * dt;
    var max = Math.max(0, document.documentElement.scrollHeight - innerHeight);
    if (pos >= max) { window.scrollTo(0, max); autoStop(); return; }
    window.scrollTo(0, pos); requestAnimationFrame(step);
  }
  function autoStart() { if (auto) return; auto = true; pos = window.scrollY; lt = performance.now(); root.classList.add('autoscrolling'); if (btn) btn.classList.add('on'); requestAnimationFrame(step); }
  function autoStop() { auto = false; root.classList.remove('autoscrolling'); if (btn) btn.classList.remove('on'); }
  ['touchstart', 'wheel', 'mousedown', 'keydown'].forEach(function (ev) {
    addEventListener(ev, function (e) { if (btn && btn.contains(e.target)) return; userMoved = true; if (auto) autoStop(); }, { passive: true });
  });
  addEventListener('touchmove', function () { userMoved = true; if (auto) autoStop(); }, { passive: true });
  document.addEventListener('focusin', function (e) { if (auto && /^(INPUT|TEXTAREA)$/.test(e.target.tagName)) autoStop(); });
  if (btn) btn.addEventListener('click', function () { userMoved = true; auto ? autoStop() : autoStart(); });

  Thiep.onOpen(onOpen);

  /* ---------- parallax ảnh cưới ---------- */
  var imgs = [], ticking = false;
  function collect() { imgs = [].slice.call(document.querySelectorAll('.arch-in img')); par(); }
  function par() {
    ticking = false; var vh = innerHeight;
    imgs.forEach(function (im) {
      var r = im.parentNode.getBoundingClientRect(); if (r.bottom < -60 || r.top > vh + 60) return;
      var ratio = ((r.top + r.height / 2) - vh / 2) / (vh / 2 + r.height / 2); ratio = Math.max(-1, Math.min(1, ratio));
      im.style.setProperty('--py', (ratio * -24).toFixed(1) + 'px');
    });
  }
  addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(par); } }, { passive: true });
  var ps = $('photoSec'); if (ps) new MutationObserver(collect).observe(ps, { childList: true });

  /* viền sáng chỉ chạy khi đang nằm trong màn hình, để máy yếu lướt không khựng */
  if ('IntersectionObserver' in window) {
    var see = new IntersectionObserver(function (es) { es.forEach(function (e) { e.target.classList.toggle('see', e.isIntersecting); }); });
    var seeAll = function () { document.querySelectorAll('.arch,.gc').forEach(function (el) { see.observe(el); }); };
    seeAll(); [$('photoSec'), $('giftCards')].forEach(function (el) { if (el) new MutationObserver(seeAll).observe(el, { childList: true }); });
  } else root.classList.add('lite');

  /* ---------- chúc phúc online ---------- */
  var G = window.C && C.gift, sec = $('giftSec');
  function findImg(name, ok) {
    var base = body.getAttribute('data-img') || '/ren/img/', ex = ['webp', 'png', 'jpg'];
    (function next(i) { if (i >= ex.length) return; var im = new Image(); im.onload = function () { ok(im.src); }; im.onerror = function () { next(i + 1); }; im.src = base + name + '.' + ex[i]; })(0);
  }
  function esc(s) { return String(s || '').replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  if (G && sec) {
    $('giftTitle').textContent = G.title || 'Chúc phúc online'; $('giftText').textContent = G.text || '';
    var wrap = $('giftCards'), io2 = 'IntersectionObserver' in window ? new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('on'); io2.unobserve(e.target); } }); }, { threshold: .15 }) : null;
    (G.cards || []).forEach(function (c) {
      var el = document.createElement('div'); el.className = 'gc rv'; el.hidden = true;
      el.innerHTML = '<p class="gwho">' + esc(c.who) + '</p><h3 class="gname">' + esc(c.name) + '</h3><div class="qr" hidden><img alt="Mã QR ' + esc(c.name) + '"></div>' +
        (c.bank ? '<p class="gbank">' + esc(c.bank) + '</p>' : '') + (c.acc ? '<p class="gacc">STK: <b>' + esc(c.acc) + '</b></p><button type="button" class="pill copy">SAO CHÉP SỐ TÀI KHOẢN</button>' : '');
      wrap.appendChild(el);
      function show() { el.hidden = false; sec.hidden = false; if (io2) io2.observe(el); else el.classList.add('on'); sec.querySelectorAll('.rv').forEach(function (x) { if (io2 && !x.classList.contains('on')) io2.observe(x); else x.classList.add('on'); }); }
      if (c.acc) show();
      if (c.qr) findImg(c.qr, function (u) { var q = el.querySelector('.qr'); q.querySelector('img').src = u; q.hidden = false; show(); });
      var cp = el.querySelector('.copy');
      if (cp) cp.addEventListener('click', function () {
        fxCopy(c.acc, function (ok) {
          cp.textContent = ok ? 'ĐÃ SAO CHÉP ✓' : 'GIỮ SỐ TÀI KHOẢN ĐỂ SAO CHÉP';
          if (ok) { var r = cp.getBoundingClientRect(); window.fxBurst && fxBurst(r.left + r.width / 2, r.top, 30); }
          else { var b = el.querySelector('.gacc b'), sel = window.getSelection && getSelection(); if (b && sel) { var rg = document.createRange(); rg.selectNodeContents(b); sel.removeAllRanges(); sel.addRange(rg); } }
          setTimeout(function () { cp.textContent = 'SAO CHÉP SỐ TÀI KHOẢN'; }, 2500);
        });
      });
    });
  }

  /* ---------- trái tim hạt li ti (giữa hai tên) ---------- */
  (function () {
    var em = document.querySelector('.names em.heart'); if (!em || reduce) return;
    var c = document.createElement('canvas'), x = c.getContext('2d'); if (!x) return;
    var CW = 132, CH = 120, d = Math.min(window.devicePixelRatio || 1, 2);
    c.width = CW * d; c.height = CH * d; c.className = 'hcv'; c.setAttribute('aria-hidden', 'true');
    em.classList.add('pix'); em.appendChild(c); x.setTransform(d, 0, 0, d, 0, 0);
    var cols = trang ? ['#d9a24f', '#e8b867', '#c9854a', '#e9a98a'] : ['#ff5c82', '#ff8fa8', '#e8365f', '#ffc2d0'];
    var N = innerWidth < 600 ? 900 : 1200, P = [], i;
    function hx(t) { return 16 * Math.pow(Math.sin(t), 3); }
    function hy(t) { return -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)); }
    for (i = 0; i < N; i++) {
      var g = (Math.random() + Math.random() + Math.random() - 1.5) / 1.5; /* ~ chuẩn, tụ gần 0 */
      P.push({ t: rnd(0, 6.2832), k: 1 - Math.abs(g) * .55 + (Math.random() < .12 ? rnd(.05, .25) : 0), ph: rnd(0, 6.28), sp: rnd(1.5, 4), s: rnd(1.3, 2.5), c: cols[(Math.random() * cols.length) | 0], w: rnd(0, 6.28) });
    }
    var on = false, t0 = performance.now();
    function frame(now) {
      if (!on) return;
      var tt = (now - t0) / 1000, ph = tt % 1.7, beat = 1 + (ph < .18 ? ph / .18 * .13 : ph < .4 ? .13 * (1 - (ph - .18) / .22) : ph < .55 ? (ph - .4) / .15 * .07 : ph < .8 ? .07 * (1 - (ph - .55) / .25) : 0);
      x.clearRect(0, 0, CW, CH);
      var sc = 3.0 * beat, cx = CW / 2, cy = CH / 2 + 2;
      for (var j = 0; j < P.length; j++) {
        var p = P[j], jit = Math.sin(tt * p.sp + p.ph) * .6, k = p.k + Math.sin(tt * 1.3 + p.w) * .025;
        var px = cx + hx(p.t) * sc * k + Math.cos(p.w + tt * 2) * jit, py = cy + (hy(p.t) + 1.5) * sc * k + Math.sin(p.w + tt * 2) * jit;
        x.globalAlpha = .7 + .3 * ((Math.sin(tt * p.sp * 1.6 + p.ph) + 1) / 2);
        x.fillStyle = p.c; x.fillRect(px, py, p.s, p.s);
      }
      requestAnimationFrame(frame);
    }
    if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { on = es[0].isIntersecting && !document.hidden; if (on) requestAnimationFrame(frame); }).observe(c);
    else { on = true; requestAnimationFrame(frame); }
  })();
})();
