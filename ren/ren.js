/* ===== CHỈNH NỘI DUNG THIỆP TẠI ĐÂY ===== */
var C = {
  n1: 'Thu Thảo',
  n2: 'Đức Anh',
  date: '2027-01-17T10:00:00+07:00',          // dùng cho đếm ngược
  dateBig: '17 · 01 · 2027',
  intro: 'Gia đình hai bên trân trọng kính mời bạn đến chung vui trong ngày vui trọng đại của chúng mình. Sự hiện diện của bạn là niềm hạnh phúc lớn nhất của gia đình.',
  quote: '“Trăm năm tình viễn, một đời yêu thương.”',
  tlHead: 'HAI NGÀY VUI · HAI MIỀN QUÊ',
  events: [
    { when: 'CHỦ NHẬT · 17 · 01 · 2027', title: 'Lễ cưới nhà gái', desc: 'Tại Thái Bình', icon: 'i-rings', ill: 'rings' },
    { when: 'THỨ HAI · 18 · 01 · 2027', title: 'Lễ cưới nhà trai', desc: 'Tại Thanh Hóa', icon: 'i-coupes', ill: 'champagne' }
  ],
  places: [
    { name: 'Nhà gái', addr: 'Thái Bình', map: 'Thái Bình' },            // map: từ khóa tìm trên Google Maps (nên ghi địa chỉ đầy đủ)
    { name: 'Nhà trai', addr: 'Thanh Hóa', map: 'Thanh Hóa' }
  ],
  dressTitle: 'GỢI Ý TRANG PHỤC',
  dressText: 'Chúng mình rất vui nếu bạn mặc tông màu kem, vàng champagne hoặc xanh đậm.',
  swatches: ['#f2e6d3', '#e3cf9f', '#cdbba3', '#7f95ad', '#2f4663'],
  rsvpText: 'Bạn vui lòng xác nhận tham dự giúp gia đình trước ngày 10/01/2027 nhé.',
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
  $('sign').textContent = C.n1 + ' & ' + C.n2;
  document.title = 'Thiệp cưới ' + C.n1 + ' & ' + C.n2;
  if (guest) {
    var g = $('guestLine'); g.hidden = false;
    g.textContent = 'Trân trọng kính mời';
    var b = document.createElement('b'); b.textContent = guest; g.appendChild(b);
  }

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
  find('paper', function (u) { $('paperImg').src = u; root.classList.add('img-paper'); });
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
  function tick() {
    var d = Math.max(0, target - Date.now()), s = Math.floor(d / 1000);
    $('cd').innerHTML =
      '<div><b>' + Math.floor(s / 86400) + '</b><small>Ngày</small></div>' +
      '<div><b>' + pad(Math.floor(s % 86400 / 3600)) + '</b><small>Giờ</small></div>' +
      '<div><b>' + pad(Math.floor(s % 3600 / 60)) + '</b><small>Phút</small></div>' +
      '<div><b>' + pad(s % 60) + '</b><small>Giây</small></div>';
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
      if (C.zalo) window.open('https://zalo.me/' + C.zalo.replace(/\D/g, ''), '_blank');
    }
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(msg).then(function () { done(true); }, function () { done(false); });
    else done(false);
  });
})();
