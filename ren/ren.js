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
    { when: 'CHỦ NHẬT · 17 · 01 · 2027', title: 'Lễ cưới nhà gái', desc: 'Tại Thái Bình', icon: 'i-rings' },
    { when: 'THỨ HAI · 18 · 01 · 2027', title: 'Lễ cưới nhà trai', desc: 'Tại Thanh Hóa', icon: 'i-coupes' }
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
  music: '/nhac/wedding.mp3'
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
    tl += '<div class="tl rv"><svg viewBox="0 0 130 100"><use href="#' + e.icon + '"/></svg><p class="when">' + e.when + '</p><h3>' + e.title + '</h3><p>' + e.desc + '</p></div>';
  });
  $('tlList').innerHTML = tl;

  var pl = '';
  C.places.forEach(function (p) {
    var url = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(p.map);
    pl += '<div class="pl rv"><svg class="v" viewBox="0 0 200 110"><use href="#i-venue"/></svg><h3>' + p.name + '</h3><p class="addr">' + p.addr + '</p><a class="pill" target="_blank" rel="noopener" href="' + url + '"><svg viewBox="0 0 24 24"><use href="#i-pin"/></svg>Chỉ đường</a></div>';
  });
  $('placeList').innerHTML = pl;

  $('swatches').innerHTML = C.swatches.map(function (c) { return '<i style="background:' + c + '"></i>'; }).join('');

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
    if (el.closest('.cover')) { setTimeout(function () { el.classList.add('on'); }, 500 + i * 260); } else io.observe(el);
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
      audio.play().then(function () { mus.classList.remove('paused'); }).catch(function () { mus.classList.add('paused'); });
      mus.hidden = false;
    }
    setTimeout(function () { env.remove(); }, fast ? 100 : 2200);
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
