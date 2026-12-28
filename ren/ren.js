/* ===== CHỈNH NỘI DUNG THIỆP TẠI ĐÂY ===== */
var C = {
  n1: 'Thu Thảo',
  n2: 'Đức Anh',
  date: '2027-01-16T16:30:00+07:00',          // dùng cho đếm ngược
  dateBig: '16 · 01 · 2027',
  intro: 'Gia đình chúng tôi trân trọng kính mời bạn tới dự bữa cơm thân mật mừng lễ Vu Quy của hai con chúng tôi. Sự hiện diện của bạn là niềm hạnh phúc lớn nhất của gia đình.',
  quote: '“Trăm năm tình viễn, một đời yêu thương.”',
  tlHead: 'NHỮNG NGÀY VUI',
  events: [
    { when: 'THỨ BẢY · 16 · 01 · 2027', title: 'Bữa cơm thân mật', desc: '16 giờ 30 · Tư gia nhà gái<br><small>(Tức ngày 09 tháng 12 năm Bính Ngọ)</small>', icon: 'i-coupes', ill: 'champagne' },
    { when: 'CHỦ NHẬT · 17 · 01 · 2027', title: 'Lễ Vu Quy', desc: '6 giờ 00 · Tư gia nhà gái<br><small>(Tức ngày 10 tháng 12 năm Bính Ngọ)</small><span class="prog"><span><b>6h05</b>Nhà trai đến nhà gái làm lễ xin dâu</span><span><b>7h35</b>Cô dâu theo chồng về nhà trai</span><span><b>10h30</b>Đoàn đón dâu về đến nhà trai</span><span><b>Sau đó</b>Làm lễ bái đường, nhập phòng, rồi tổ chức tiệc mừng</span></span>', icon: 'i-rings', ill: 'rings' }
  ],
  places: [
    { name: 'Tư gia nhà gái', addr: 'SN 10A – 707 Lý Bôn<br>Phường Trần Lãm, tỉnh Hưng Yên<span class="fam">Ông Lê Minh Diên · Bà Trần Thị Lan</span>', map: '707 Lý Bôn, Phường Trần Lãm, Hưng Yên' },   // map: từ khóa tìm trên Google Maps
    { name: 'Nhà trai', addr: 'SN 3 Ngõ 1 Đường ĐT510B<br>Xã Hoằng Thanh, tỉnh Thanh Hóa<span class="fam">Ông Đỗ Đức Dũng · Bà Lương Thị Luyên</span>', map: 'Xã Hoằng Thanh, Thanh Hóa' }
  ],
  dressTitle: 'GỢI Ý DRESS CODE',
  dressText: 'Chúng mình rất vui nếu bạn mặc tông màu kem, vàng champagne, xanh xám nhạt hoặc xanh navy.',
  swatches: ['#f2e6d3', '#e3cf9f', '#7f95ad', '#2f4663'],
  rsvpText: 'Bạn vui lòng xác nhận tham dự giúp gia đình trước ngày 10/01/2027 nhé.',
  thanks: 'Sự hiện diện của Quý vị là niềm vinh hạnh cho gia đình chúng tôi!',
  /* Chúc phúc online: điền ngân hàng + số tài khoản và/hoặc đặt ảnh QR vào thư mục img (qr-codau.png, qr-chure.png). Chưa điền thì phần này tự ẩn */
  gift: {
    title: 'Chúc phúc online',
    text: 'Nếu chưa thể đến chung vui, bạn có thể gửi lời chúc và mừng cưới tới hai bạn qua mã QR dưới đây. Xin chân thành cảm ơn!',
    cards: [
      { who: 'CÔ DÂU', name: 'Thu Thảo', bank: 'BIDV · CN Hồng Hà PGD Tam Trinh', acc: '1990609681', qr: 'qr-codau' },
      { who: 'CHÚ RỂ', name: 'Đức Anh', bank: '', acc: '', qr: 'qr-chure' }
    ]
  },
  /* Lời chúc + danh sách xác nhận: dán địa chỉ Google Apps Script (xem file HUONG-DAN-LOI-CHUC.md). Để trống thì phần Gửi lời chúc tự ẩn */
  wishApi: 'https://script.google.com/macros/s/AKfycby_zro5F6q34JmiJXBDIfQl-aGM8v9Uyi_AobigQjpRvz1QgO8a7avg9xT893ysiSCa/exec',
  zalo: '',                                     // số Zalo nhận phản hồi, ví dụ 0912345678 (để trống nếu chưa có)
  music: '/nhac/wedding.mp3',
  musicStart: 15,  // bắt đầu nhạc từ giây thứ mấy (bỏ qua đoạn đầu)
  sealY: 52,       // vị trí con dấu theo % chiều cao màn hình (đỉnh chữ V của nắp thư). Khi dùng ảnh phong thư riêng, chỉnh số này cho khớp
  vTopY: 24        // % chiều cao nơi hai cạnh nắp thư chạm mép màn hình (để vẽ ánh sáng chạy dọc mép)
};
/* ========================================= */

(function () {
  var $ = function (id) { return document.getElementById(id); };
  var q = new URLSearchParams(location.search);
  var guest = (q.get('khach') || q.get('k') || '').trim();

  $('n1').textContent = C.n1; $('n2').textContent = C.n2;
  $('dateBig').textContent = C.dateBig; $('dateSmall').textContent = C.dateBig;
  $('introText').textContent = C.intro; $('quoteText').textContent = C.quote;
  $('tlHead').textContent = C.tlHead; $('rsvpText').textContent = C.rsvpText;
  $('dressTitle').textContent = C.dressTitle; $('dressText').textContent = C.dressText;
  $('sign').textContent = C.n1 + ' & ' + C.n2; $('thanks').textContent = C.thanks;
  document.title = 'Thiệp cưới ' + C.n1 + ' & ' + C.n2;
  if (guest) {
    var g = $('guestLine'); g.hidden = false;
    g.textContent = 'Trân trọng kính mời';
    var b = document.createElement('b'); b.textContent = guest; g.appendChild(b);
  }

  /* ảnh cưới (tùy chọn): đặt couple.jpg, couple-2.jpg, couple-3.jpg, couple-4.jpg vào thư mục img */
  (function () {
    var sec = $('photoSec'), base = document.body.getAttribute('data-img') || '', names = ['couple', 'couple-2', 'couple-3', 'couple-4'], figs = [];
    names.forEach(function (n, i) {
      var im = new Image(); im.alt = C.n1 + ' & ' + C.n2; im.decoding = 'async';
      im.onload = function () {
        var f = document.createElement('figure'), w = document.createElement('div'); f.className = 'arch rv'; w.className = 'arch-in'; w.appendChild(im); f.appendChild(w); figs[i] = f;
        sec.innerHTML = ''; figs.forEach(function (x) { if (x) sec.appendChild(x); }); sec.hidden = false;
        if (typeof io !== 'undefined' && io) sec.querySelectorAll('.rv').forEach(function (el) { io.observe(el); }); else sec.querySelectorAll('.rv').forEach(function (el) { el.classList.add('on'); });
      };
      im.src = base + n + '.jpg';
    });
  })();

  var tl = '';
  C.events.forEach(function (e) {
    tl += '<div class="tl rv"><span class="slot" data-ill="' + e.ill + '"><svg viewBox="0 0 130 100"><use href="#' + e.icon + '"/></svg></span><p class="when">' + e.when + '</p><h3>' + e.title + '</h3><p>' + e.desc + '</p></div>';
  });
  $('tlList').innerHTML = tl;

  var pl = '';
  C.places.forEach(function (p) {
    var url = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(p.map);
    pl += '<div class="pl rv"><span class="slot" data-ill="venue"><svg viewBox="0 0 200 110"><use href="#i-venue"/></svg></span><h3>' + p.name + '</h3><p class="addr">' + p.addr + '</p><a class="pill" target="_blank" rel="noopener" href="' + url + '"><svg viewBox="0 0 24 24"><use href="#i-pin"/></svg>Chỉ đường</a></div>';
  });
  $('placeList').innerHTML = pl;

  $('swatches').innerHTML = C.swatches.map(function (c, i) { return '<button type="button" class="sw' + (i === 0 ? ' on' : '') + '" data-c="' + c + '" style="background:' + c + '" aria-label="Màu ' + (i + 1) + '"></button>'; }).join('');
  (function () {
    var dance = $('dance');
    $('swatches').addEventListener('click', function (e) {
      var b = e.target.closest('.sw'); if (!b) return;
      document.querySelectorAll('#swatches .sw').forEach(function (x) { x.classList.remove('on'); });
      b.classList.add('on');
      dance.style.setProperty('--gown', b.dataset.c); dance.style.setProperty('--suit', b.dataset.c);
    });
    /* video người thật (tùy chọn): đặt dress-1.mp4 … dress-5.mp4 (theo thứ tự màu) hoặc dress.mp4 vào thư mục img */
    var base = document.body.getAttribute('data-img') || '', vid = $('dvid'), map = {}, def = null, cur = -1;
    function probe(url, ok) { fetch(url, { method: 'HEAD' }).then(function (r) { if (r.ok && /video|octet/.test(r.headers.get('content-type') || 'video')) ok(url); }).catch(function () {}); }
    function show(i) {
      var u = map[i] || def; if (!u || u === cur) return; cur = u;
      vid.style.opacity = 0;
      setTimeout(function () { vid.src = u; vid.load(); var p = vid.play(); if (p && p.catch) p.catch(function () {}); vid.style.opacity = 1; }, 220);
    }
    var sel = 0;
    C.swatches.forEach(function (c, i) { probe(base + 'dress-' + (i + 1) + '.mp4', function (u) { map[i] = u; if (!def) def = u; dance.classList.add('vid'); if (Object.keys(map).length > 1) dance.classList.add('multi'); show(sel); }); });
    probe(base + 'dress.mp4', function (u) { def = u; dance.classList.add('vid'); show(sel); });
    $('swatches').addEventListener('click', function (e) { var b = e.target.closest('.sw'); if (!b) return; sel = [].indexOf.call(b.parentNode.children, b); show(sel); });
    if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { es.forEach(function (x) { if (!dance.classList.contains('vid') || !vid.src) return; if (x.isIntersecting) { var p = vid.play(); if (p && p.catch) p.catch(function () {}); } else vid.pause(); }); }, { threshold: .2 }).observe(dance);
    var a = $('bgm');
    a.addEventListener('pause', function () { dance.classList.add('still'); });
    a.addEventListener('play', function () { dance.classList.remove('still'); });
  })();

  /* ----- ảnh thay thế: tự bật khi file tồn tại trong thư mục img/ ----- */
  var base = document.body.getAttribute('data-img') || '/ren/img/', exts = ['png', 'webp', 'jpg'];
  function find(name, ok) {
    (function next(i) {
      if (i >= exts.length) return;
      var im = new Image();
      im.onload = function () { ok(im.src); };
      im.onerror = function () { next(i + 1); };
      im.src = base + name + '.' + exts[i];
    })(0);
  }
  var root = document.documentElement;
  find('envelope', function (u) { root.style.setProperty('--img-envelope', 'url(' + u + ')'); root.classList.add('img-envelope'); });
  find('seal', function (u) { $('sealImg').src = u; $('sealImg').hidden = false; root.classList.add('img-seal'); });
  find('paper', function (u) { $('paperImg').src = u; root.style.setProperty('--img-paper', 'url(' + u + ')'); root.classList.add('img-paper'); });
  find('frame-side', function (u) { $('sideImgL').src = u; $('sideImgR').src = u; root.classList.add('img-side'); });
  find('frame-top', function (u) { $('frTopImg').src = u; root.classList.add('img-frtop'); });
  find('frame-bottom', function (u) { $('frBottomImg').src = u; root.classList.add('img-frbottom'); });
  document.querySelectorAll('.slot').forEach(function (sl) {
    var n = sl.getAttribute('data-ill');
    find('ill-' + n, function (u) {
      var im = document.createElement('img'); im.alt = ''; im.src = u; sl.appendChild(im); sl.classList.add('img'); root.classList.add('img-' + n);
    });
  });
  /* vị trí dấu + đường ánh sáng chạy dọc mép nắp thư */
  document.querySelector('.envelope').style.setProperty('--seal-y', C.sealY + '%');
  document.querySelector('.envelope').style.setProperty('--vt', C.vTopY + '%');
  var vp = '0,' + C.vTopY + ' 50,' + C.sealY + ' 100,' + C.vTopY;
  $('vedgeLine').setAttribute('points', vp); $('vedgeGlow').setAttribute('points', vp);
  function edgeLen() {
    var w = innerWidth, h = innerHeight, a = C.vTopY / 100 * h, t = C.sealY / 100 * h;
    var len = 2 * Math.sqrt(Math.pow(w / 2, 2) + Math.pow(t - a, 2));
    var v = $('vedge'); v.style.setProperty('--len', Math.round(len) + 'px'); v.style.setProperty('--dash', Math.round(len * .2) + 'px');
  }
  edgeLen(); addEventListener('resize', edgeLen);

  /* đếm ngược */
  var target = new Date(C.date).getTime();
  function pad(n) { return n < 10 ? '0' + n : '' + n; }
  var cdEls = null;
  function tick() {
    var d = Math.max(0, target - Date.now()), s = Math.floor(d / 1000);
    var vals = [String(Math.floor(s / 86400)), pad(Math.floor(s % 86400 / 3600)), pad(Math.floor(s % 3600 / 60)), pad(s % 60)];
    if (!cdEls) {
      var lb = ['Ngày', 'Giờ', 'Phút', 'Giây'];
      $('cd').innerHTML = vals.map(function (v, i) { return '<div><b>' + v + '</b><small>' + lb[i] + '</small></div>'; }).join('');
      cdEls = $('cd').querySelectorAll('b'); return;
    }
    vals.forEach(function (v, i) {
      if (cdEls[i].textContent !== v) { cdEls[i].textContent = v; cdEls[i].classList.remove('flip'); void cdEls[i].offsetWidth; cdEls[i].classList.add('flip'); }
    });
  }
  tick(); setInterval(tick, 1000);

  /* hiện dần khi cuộn */
  var io = 'IntersectionObserver' in window ? new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('on'); io.unobserve(e.target); } });
  }, { threshold: .18, rootMargin: '0px 0px -6% 0px' }) : null;
  function watch() { document.querySelectorAll('.rv').forEach(function (el, i) {
    if (!io) { el.classList.add('on'); return; }
    if (el.closest('.cover')) { setTimeout(function () { el.classList.add('on'); }, 1500 + i * 420); } else io.observe(el);
  }); }

  /* mở phong thư */
  var env = $('envelope'), opened = false, audio = $('bgm'), mus = $('music');
  function open(fast) {
    if (opened) return; opened = true;
    if (fast) env.classList.add('fast');
    env.classList.add('opening');
    document.body.classList.remove('locked');
    window.scrollTo(0, 0);
    watch();
    if (C.music) {
      audio.src = C.music; audio.volume = .6;
      var st = C.musicStart || 0;
      audio.addEventListener('loadedmetadata', function () { if (st && audio.duration > st) audio.currentTime = st; }, { once: true });
      audio.addEventListener('ended', function () { audio.currentTime = st; audio.play(); });
      audio.play().then(function () { mus.classList.remove('paused'); }).catch(function () { mus.classList.add('paused'); });
      mus.hidden = false;
    }
    setTimeout(function () { env.remove(); }, fast ? 100 : 4000);
  }
  env.addEventListener('click', function (e) { open(e.target.id === 'skip'); });
  env.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(false); } });
  mus.addEventListener('click', function () {
    if (audio.paused) { audio.play(); mus.classList.remove('paused'); } else { audio.pause(); mus.classList.add('paused'); }
  });

  /* RSVP: tạo lời nhắn, sao chép + mở Zalo */
  $('rsvpForm').addEventListener('submit', function (e) {
    e.preventDefault();
    var name = $('rName').value.trim(), yes = document.querySelector('input[name=ans]:checked').value === 'yes';
    var msg = 'Xin chào ' + C.n1 + ' & ' + C.n2 + '! Mình là ' + name + ' – ' + (yes ? 'mình xác nhận sẽ đến dự lễ cưới của hai bạn.' : 'rất tiếc mình không thể đến dự, chúc hai bạn trăm năm hạnh phúc.');
    var st = $('rStatus');
    function done(copied) {
      st.textContent = copied ? 'Đã sao chép lời xác nhận – bạn dán gửi vào Zalo nhé ♡' : 'Bạn hãy gửi lời xác nhận này qua Zalo nhé ♡';
      if (yes && window.fxBurst) { var r = document.querySelector('.send').getBoundingClientRect(); fxBurst(r.left + r.width / 2, r.top); }
      if (C.zalo) window.open('https://zalo.me/' + C.zalo.replace(/\D/g, ''), '_blank');
    }
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(msg).then(function () { done(true); }, function () { done(false); });
    else done(false);
  });
})();
