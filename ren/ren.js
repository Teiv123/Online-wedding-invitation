/* ===== CHỈNH NỘI DUNG THIỆP TẠI ĐÂY ===== */
var C = {
  n1: 'Thu Thảo',
  n2: 'Đức Anh',
  date: '2027-01-17T10:30:00+07:00',          // dùng cho đếm ngược
  dateBig: '17 · 01 · 2027',                    // ngày ở đầu thiệp
  dateEnd: '17.01.2027',                        // ngày ở cuối thiệp, dưới tên
  intro: 'Gia đình chúng tôi trân trọng kính mời bạn tới dự bữa cơm thân mật mừng lễ Vu Quy của hai con chúng tôi. Sự hiện diện của bạn là niềm hạnh phúc lớn nhất của gia đình.',
  quote: '“Trăm năm tình viễn, một đời yêu thương.”',
  /* ----- TIỆC HAI NHÀ: mỗi bên một tab. time: giờ tiệc, hai dòng cách nhau bằng <br>; map: từ khóa tìm trên Google Maps ----- */
  partyOpen: 'gai',     // tab mở sẵn: 'trai' hoặc 'gai'
  parties: [
    { id: 'trai', tab: 'Tiệc nhà trai', title: 'Khai tiệc sau lễ đón dâu',
      time: '10 giờ 30', d: '17', m: '01', y: '27', dow: 'Chủ Nhật', lunar: 'Tức ngày 10 tháng 12 năm Bính Ngọ',
      place: 'Tư gia nhà trai', addr: 'SN 3 Ngõ 1 Đường ĐT510B<br>Xã Hoằng Thanh, tỉnh Thanh Hóa', fam: 'Ông Đỗ Đức Dũng<br>Bà Lương Thị Luyên', map: 'Xã Hoằng Thanh, Thanh Hóa' },
    { id: 'gai', tab: 'Tiệc nhà gái', title: 'Bữa cơm thân mật',
      time: '16 giờ 30', d: '16', m: '01', y: '27', dow: 'Thứ Bảy', lunar: 'Tức ngày 09 tháng 12 năm Bính Ngọ',
      place: 'Tư gia nhà gái', addr: 'SN 10A – 707 Lý Bôn<br>Phường Trần Lãm, tỉnh Hưng Yên', fam: 'Ông Lê Minh Diên<br>Bà Trần Thị Lan', map: '707 Lý Bôn, Phường Trần Lãm, Hưng Yên' }
  ],
  /* ----- TIMELINE: icon có sẵn: gift, car, home, glass, camera, rings ----- */
  timeline: {
    sub: 'Lễ Vu Quy & Thành Hôn<br>Chủ Nhật, 17.01.2027<small>Tức ngày 10 tháng 12 năm Bính Ngọ</small>',
    photo: 'album/timeline.jpg',   // ảnh nền (để '' nếu không dùng)
    items: [
      { t: '06:05', text: 'Lễ Ăn hỏi và Lễ\u00a0Vu\u00a0Quy', icon: 'gift' },
      { t: '07:35', text: 'Đón dâu về tư\u00a0gia nhà\u00a0trai', icon: 'car' },
      { t: '10:30', text: 'Lễ Thành Hôn', icon: 'rings' },
      { t: 'Sau đó', text: 'Khai tiệc', icon: 'glass' }
    ]
  },
  /* ----- ẢNH: bỏ file vào thư mục /ren/img/album/ rồi đổi tên ở đây, cả hai mẫu cùng đổi.
     Mỗi ảnh có 3 file: TÊN.jpg (khung 4:5), TÊN-s.jpg (nhỏ), TÊN-l.jpg (nguyên ảnh, khi xem lớn) ----- */
  photoDir: '/ren/img/',
  cover: ['album/cover.jpg'],                             // ảnh khung vòm đầu thiệp
  photos: ['album/05049.jpg', 'album/04755.jpg', 'album/05377.jpg',                            // dải 3 ảnh
    'album/04568.jpg', 'album/vows.jpg', 'album/05205.jpg', 'album/05731.jpg'],                // lưới 4 ảnh
  album: ['album/memorios 01.jpg', 'album/04486.jpg', 'album/memorios 02.jpg', 'album/05646.jpg', 'album/memorios 03.jpg'],  // phần "Chạm vào ảnh để xem lớn": 5 ảnh
  swatches: ['#f2e6d3', '#e3cf9f', '#7f95ad', '#2f4663'],
  rsvpText: 'Bạn vui lòng xác nhận tham dự giúp gia đình trước ngày 10/01/2027 nhé.',
  thanks: 'Sự hiện diện của Quý vị là niềm vinh hạnh cho gia đình chúng tôi!',
  /* Chúc phúc online: điền ngân hàng + số tài khoản và/hoặc đặt ảnh QR vào thư mục img (qr-codau.png, qr-chure.png). Chưa điền thì phần này tự ẩn */
  gift: {
    title: 'Chúc phúc online',
    text: 'Nếu chưa thể đến chung vui, bạn có thể gửi lời chúc và mừng cưới tới hai bạn qua mã QR dưới đây. Xin chân thành cảm ơn!',
    cards: [
      { who: 'CÔ DÂU', name: 'Thu Thảo', bank: 'BIDV · CN Hồng Hà PGD Tam Trinh', acc: '1990609681', qr: 'qr-codau' },
      { who: 'CHÚ RỂ', name: 'Đức Anh', bank: 'Vietcombank', acc: '0541000315175', qr: 'qr-chure' } 
    ]
  },
  /* Lời chúc + danh sách xác nhận: dán địa chỉ Google Apps Script (xem file HUONG-DAN-LOI-CHUC.md). Để trống thì phần Gửi lời chúc tự ẩn */
  wishApi: 'https://script.google.com/macros/s/AKfycby_zro5F6q34JmiJXBDIfQl-aGM8v9Uyi_AobigQjpRvz1QgO8a7avg9xT893ysiSCa/exec',
  zalo: '',                                     // số Zalo nhận phản hồi, ví dụ 0912345678 (để trống nếu chưa có)
  music: '/nhac/thiep.mp3',   // đã cắt sẵn từ giây 15 của wedding.mp3 và nén nhẹ. Đổi bài: thay file này (hoặc sửa thẻ <audio> trong hai file index.html)
  sealY: 52,       // vị trí con dấu theo % chiều cao màn hình (đỉnh chữ V của nắp thư). Khi dùng ảnh phong thư riêng, chỉnh số này cho khớp
  vTopY: 24        // % chiều cao nơi hai cạnh nắp thư chạm mép màn hình (để vẽ ánh sáng chạy dọc mép)
};
/* ========================================= */

(function () {
  var $ = function (id) { return document.getElementById(id); };
  var q = new URLSearchParams(location.search);
  var guest = (q.get('khach') || q.get('k') || '').trim();

  $('n1').textContent = C.n1; $('n2').textContent = C.n2;
  $('dateBig').textContent = C.dateBig; $('dateSmall').textContent = C.dateEnd;
  $('introText').textContent = C.intro; $('quoteText').textContent = C.quote;
  $('rsvpText').textContent = C.rsvpText;
  $('sign').textContent = C.n1 + ' & ' + C.n2; $('thanks').textContent = C.thanks;
  document.title = 'Thiệp cưới ' + C.n1 + ' & ' + C.n2;
  if (guest) {
    var g = $('guestLine'); g.hidden = false;
    g.textContent = 'Trân trọng kính mời';
    var b = document.createElement('b'); b.textContent = guest; g.appendChild(b);
  }

  /* ảnh khung vòm đầu thiệp (C.cover) */
  (function () {
    var sec = $('photoSec'), figs = [];
    (C.cover || []).forEach(function (n, i) {
      var im = new Image(); im.alt = C.n1 + ' & ' + C.n2; im.decoding = 'async';
      im.onload = function () {
        var f = document.createElement('figure'), w = document.createElement('div'); f.className = 'arch rv'; w.className = 'arch-in'; w.appendChild(im); f.appendChild(w); figs[i] = f;
        sec.innerHTML = ''; figs.forEach(function (x) { if (x) sec.appendChild(x); }); sec.hidden = false;
        if (typeof io !== 'undefined' && io) sec.querySelectorAll('.rv').forEach(function (el) { io.observe(el); }); else sec.querySelectorAll('.rv').forEach(function (el) { el.classList.add('on'); });
      };
      Thiep.afterMusic(function () { im.src = C.photoDir + n; });
    });
  })();

  /* tiệc hai nhà: tab + thẻ thông tin */
  (function () {
    var tabs = $('partyTabs'), box = $('partyPanels'), h = '', p = '';
    C.parties.forEach(function (x) {
      var url = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(x.map);
      h += '<button type="button" role="tab" class="ptab" id="pt-' + x.id + '" aria-controls="pp-' + x.id + '" data-id="' + x.id + '">' + x.tab + '<small>' + x.d + '.' + x.m + '</small></button>';
      p += '<div class="pp" role="tabpanel" id="pp-' + x.id + '" aria-labelledby="pt-' + x.id + '">' +
        '<h3 class="pp-title">' + x.title + '</h3>' +
        '<div class="pd"><span class="pd-s">' + x.time + '</span><span class="pd-c"><b>' + x.d + '</b><b>' + x.m + '</b><b>' + x.y + '</b></span><span class="pd-s">' + x.dow + '</span></div>' +
        '<p class="pp-lunar">(' + x.lunar + ')</p>' +
        '<span class="slot pp-ill" data-ill="venue"><svg viewBox="0 0 200 110"><use href="#i-venue"/></svg></span>' +
        '<p class="kicker small pp-k">Địa điểm</p><h4 class="pp-place">' + x.place + '</h4><p class="addr pp-addr">' + x.addr + '<span class="fam">' + x.fam + '</span></p>' +
        '<div class="pp-btn"><a class="pill" target="_blank" rel="noopener" href="' + url + '"><svg viewBox="0 0 24 24"><use href="#i-pin"/></svg>Chỉ đường</a>' +
        '<button type="button" class="pill go-rsvp">Xác nhận tham dự</button></div></div>';
    });
    tabs.innerHTML = h; box.innerHTML = p;
    var bs = [].slice.call(tabs.children), ps = [].slice.call(box.children);
    function pick(id, focus) {
      bs.forEach(function (b, i) {
        var on = b.getAttribute('data-id') === id;
        b.classList.toggle('on', on); b.setAttribute('aria-selected', on ? 'true' : 'false'); b.tabIndex = on ? 0 : -1;
        ps[i].classList.toggle('on', on); if (on && focus) b.focus();
      });
    }
    bs.forEach(function (b, i) {
      b.addEventListener('click', function () { pick(b.getAttribute('data-id')); });
      b.addEventListener('keydown', function (e) { if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { e.preventDefault(); pick(bs[(i + 1) % bs.length].getAttribute('data-id'), true); } });
    });
    pick(C.partyOpen && $('pt-' + C.partyOpen) ? C.partyOpen : C.parties[0].id);
    box.addEventListener('click', function (e) { if (e.target.closest('.go-rsvp')) document.querySelector('.rsvp').scrollIntoView({ behavior: 'smooth', block: 'start' }); });
  })();

  /* Timeline */
  (function () {
    var I = {
      gift: '<path d="M6 17h28v17H6zM4 11h32v6H4zM20 11v23M20 11c-3-7-11-7-10-2 .5 2 5 2 10 2zM20 11c3-7 11-7 10-2-.5 2-5 2-10 2z"/>',
      car: '<path d="M5 27v-6l4-2 4-7h13l5 7 4 2v6h-4M13 27h13M5 27h2M13 19h16M20 12v7"/><circle cx="10" cy="28" r="3"/><circle cx="29" cy="28" r="3"/><path d="M20 8c-4-3-2-5 0-3 2-2 4 0 0 3z"/>',
      home: '<path d="M5 19L20 7l15 12M9 17v17h22V17"/><path d="M20 30c-9-6-5-11 0-7 5-4 9 1 0 7z"/>',
      glass: '<path d="M7 9l10-2 2 9a5 5 0 0 1-10 2zM15 21l3 11M13 33l9-2M33 9L23 7l-2 9a5 5 0 0 0 10 2zM25 21l-3 11M27 33l-9-2M20 1v3M14 2l1 2M26 2l-1 2"/>',
      camera: '<path d="M5 13h7l3-4h10l3 4h7v19H5z"/><circle cx="20" cy="22" r="6"/>',
      rings: '<circle cx="15" cy="24" r="9"/><circle cx="25" cy="24" r="9"/><path d="M15 15l-3-5 3-3 3 3z"/>'
    }, T = C.timeline;
    $('tlineSub').innerHTML = T.sub;
    $('tlineList').innerHTML = T.items.map(function (x) {
      return '<li class="ti rv"><span class="ti-ic"><svg viewBox="0 0 40 40" aria-hidden="true">' + (I[x.icon] || I.rings) + '</svg></span><div class="ti-b"><p class="ti-t"><i></i><b>' + x.t + '</b></p><p class="ti-x">' + x.text + '</p></div></li>';
    }).join('');
    if (T.photo) { $('tlineBg').style.backgroundImage = 'url(' + C.photoDir + T.photo + ')'; $('tlineSec').classList.add('has-photo'); }
  })();

  $('swatches').innerHTML = C.swatches.map(function (c, i) { return '<button type="button" class="sw' + (i === 0 ? ' on' : '') + '" data-c="' + c + '" style="background:' + c + '" aria-label="Màu ' + (i + 1) + '"></button>'; }).join('');
  (function () {
    var dance = $('dance');
    $('swatches').addEventListener('click', function (e) {
      var b = e.target.closest('.sw'); if (!b) return;
      document.querySelectorAll('#swatches .sw').forEach(function (x) { x.classList.remove('on'); });
      b.classList.add('on');
      dance.style.setProperty('--gown', b.dataset.c); dance.style.setProperty('--suit', b.dataset.c);
    });
    /* video người thật (tùy chọn): đặt dress-1.mp4 … dress-5.mp4 (theo thứ tự màu) hoặc dress.mp4 vào thư mục img,
       kèm ảnh tĩnh cùng tên đuôi .jpg (khung hình đầu của video). Thứ tự hiển thị:
       1. ảnh tĩnh hiện ngay;
       2. video chạy ngầm và được vẽ lên <canvas> (Safari iPhone làm lệch hình nếu đặt viền mờ thẳng lên video);
       3. trình duyệt nào không vẽ được như vậy (một số lần mở trong Zalo, Messenger) thì hiện thẳng video, viền mờ là lớp phủ riêng;
       4. bị chặn hẳn thì giữ ảnh tĩnh, lần chạm kế tiếp sẽ thử phát lại. */
    var base = document.body.getAttribute('data-img') || '', vid = $('dvid'), cv = $('dcv');
    if (!cv) { cv = document.createElement('canvas'); cv.id = 'dcv'; cv.className = 'dcv'; cv.width = 600; cv.height = 800; vid.parentNode.insertBefore(cv, vid.nextSibling); }
    var ctx = cv.getContext && cv.getContext('2d');
    if (ctx) (function () {
      var W = cv.width, H = cv.height, map = {}, def = null, stills = {}, sel = 0, job = 0, url = '', seen = false, raf = 0, last = 0;
      var drawn = false, raw = false, off = false, blankFrom = 0, timer = 0, tries = 0;
      var fade = ctx.createRadialGradient(0, 0, .58, 0, 0, 1);
      fade.addColorStop(0, 'rgba(0,0,0,1)'); fade.addColorStop(1, 'rgba(0,0,0,0)');
      var tiny = document.createElement('canvas'), tx; tiny.width = tiny.height = 4; tx = tiny.getContext('2d');
      var veil = document.createElement('span'); veil.className = 'dveil'; cv.parentNode.insertBefore(veil, cv.nextSibling);

      /* vẽ một khung hình rồi làm mờ dần bốn góc */
      function paint(src, w, h) {
        var k = Math.max(W / w, H / h);
        ctx.clearRect(0, 0, W, H);
        ctx.drawImage(src, (W - w * k) / 2, (H - h * k) / 2, w * k, h * k);
        ctx.globalCompositeOperation = 'destination-in'; ctx.fillStyle = fade;
        ctx.setTransform(W * Math.SQRT1_2, 0, 0, H * Math.SQRT1_2, W / 2, H / 2); ctx.fillRect(-1, -1, 2, 2);
        ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'source-over';
      }
      function still(u, ok) {
        if (stills[u]) return ok(stills[u]);
        var im = new Image();
        im.onload = function () { stills[u] = im; ok(im); }; im.onerror = function () { ok(null); };
        im.src = u.replace(/\.mp4$/, '.jpg');
      }
      /* video đã cho lấy hình ra chưa? thử trên một khung bé xíu, để ảnh tĩnh không bị xóa mất khi hình còn trống */
      function ready() {
        tx.clearRect(0, 0, 4, 4); tx.drawImage(vid, 0, 0, 4, 4);
        var c = tx.getImageData(0, 0, 4, 4).data, i, a = 0, l = 0;
        for (i = 0; i < c.length; i += 4) { a += c[i + 3]; l += c[i] + c[i + 1] + c[i + 2]; }
        return a > 0 && l > 0;
      }
      function loop(t) {
        raf = 0; if (off || raw || !seen || vid.paused) return;
        raf = requestAnimationFrame(loop);
        if (t - last < 30 || vid.readyState < 2 || !vid.videoWidth) return; last = t;
        try {
          if (!drawn && !ready()) { if (!blankFrom) blankFrom = t; else if (t - blankFrom > 1500) direct(); return; }
          drawn = true; paint(vid, vid.videoWidth, vid.videoHeight);
        } catch (e) { direct(); }
      }
      /* hiện thẳng video */
      function direct() { if (raw || off) return; raw = true; dance.classList.add('raw'); play(); }
      function play() {
        if (off || !seen || !url || document.hidden) return;
        var u = url, p; try { p = vid.play(); } catch (e) {}
        if (p && p.catch) p.catch(function (e) {
          if (u !== url || !e || e.name !== 'NotAllowedError') return;
          /* bị từ chối khi chạy ngầm: thử hiện thẳng; vẫn bị từ chối: về ảnh tĩnh, chờ lần chạm */
          if (!raw && tries++ < 2) direct(); else if (raw) { raw = false; dance.classList.remove('raw'); }
        });
        watch();
      }
      /* đã gọi phát mà mãi không có hình thì chuyển sang hiện thẳng video */
      function watch() {
        clearTimeout(timer);
        timer = setTimeout(function () {
          if (off || raw || drawn || !seen || document.hidden) return;
          if (vid.readyState < 3 && !vid.paused) return watch();
          if (!vid.paused && vid.currentTime > 0 && blankFrom) return watch();
          if (tries++ < 2) direct();
        }, 2500);
      }
      function show() {
        var u = map[sel] || def; if (!u || u === url) return;
        var n = ++job, first = !url; url = u; if (!first) { cv.style.opacity = 0; if (raw) vid.style.opacity = 0; }
        setTimeout(function () {
          still(u, function (im) {
            if (n !== job) return;
            vid.pause(); drawn = false; blankFrom = 0;
            if (im) { paint(im, im.naturalWidth, im.naturalHeight); vid.poster = im.src; } else { ctx.clearRect(0, 0, W, H); vid.removeAttribute('poster'); }
            dance.classList.add('vid'); cv.style.opacity = 1; vid.style.opacity = '';
            if (!off) { vid.src = u; vid.load(); play(); }
          });
        }, first ? 0 : 200);
      }
      function probe(u, ok) { fetch(u, { method: 'HEAD' }).then(function (r) { if (r.ok && /video|octet/.test(r.headers.get('content-type') || 'video')) ok(u); }).catch(function () {}); }
      function probeAll() {
        C.swatches.forEach(function (c, i) { probe(base + 'dress-' + (i + 1) + '.mp4', function (u) { map[i] = u; if (!def) def = u; if (Object.keys(map).length > 1) dance.classList.add('multi'); if (i === sel) show(); else setTimeout(function () { if (!url) show(); still(u, function () {}); }, 1200); }); });
        probe(base + 'dress.mp4', function (u) { def = u; show(); });
      }

      vid.muted = true; vid.setAttribute('muted', ''); vid.setAttribute('playsinline', ''); vid.setAttribute('webkit-playsinline', '');
      vid.addEventListener('playing', function () { if (!raf) raf = requestAnimationFrame(loop); });
      /* trình duyệt tự bật video toàn màn hình: thoát ra và chỉ dùng ảnh tĩnh */
      vid.addEventListener('webkitbeginfullscreen', function () { try { vid.webkitExitFullscreen(); } catch (e) {} off = true; raw = false; dance.classList.remove('raw'); vid.pause(); });
      /* bị chặn tự phát hoặc bị ngắt: lần chạm kế tiếp, hoặc khi quay lại trang, sẽ phát tiếp */
      ['touchend', 'click'].forEach(function (ev) { document.addEventListener(ev, function () { if (vid.paused) play(); }, true); });
      document.addEventListener('visibilitychange', function () { if (vid.paused) play(); });
      $('swatches').addEventListener('click', function (e) { var b = e.target.closest('.sw'); if (!b) return; sel = [].indexOf.call(b.parentNode.children, b); show(); });

      if (!('IntersectionObserver' in window)) { seen = true; probeAll(); return; }
      var pre = new IntersectionObserver(function (es) { if (es.some(function (x) { return x.isIntersecting; })) { pre.disconnect(); probeAll(); } }, { rootMargin: '900px 0px' }); pre.observe(dance);
      new IntersectionObserver(function (es) { seen = es[es.length - 1].isIntersecting; if (seen) play(); else vid.pause(); }, { threshold: .2 }).observe(dance);
    })();
    var a = $('bgm');
    a.addEventListener('pause', function () { dance.classList.add('still'); });
    a.addEventListener('play', function () { dance.classList.remove('still'); });
  })();

  /* ----- ảnh thay thế: tự bật khi file tồn tại trong thư mục img/ ----- */
  var base = document.body.getAttribute('data-img') || '/ren/img/', exts = ['webp', 'png', 'jpg'];
  function find(name, ok) {
    (function next(i) {
      if (i >= exts.length) return;
      var im = new Image();
      im.onload = function () { ok(im.src); };
      im.onerror = function () { next(i + 1); };
      im.src = base + name + '.' + exts[i];
    })(0);
  }
  function near(el, f) {
    if (!('IntersectionObserver' in window)) return Thiep.afterMusic(f);
    var o = new IntersectionObserver(function (es) { if (es.some(function (x) { return x.isIntersecting; })) { o.disconnect(); f(); } }, { rootMargin: '900px 0px' });
    Thiep.onOpen(function () { Thiep.afterMusic(function () { o.observe(el); }); });
  }
  var root = document.documentElement;
  find('envelope', function (u) { root.style.setProperty('--img-envelope', 'url(' + u + ')'); root.classList.add('img-envelope'); });
  find('seal', function (u) { $('sealImg').src = u; $('sealImg').hidden = false; root.classList.add('img-seal'); });
  Thiep.afterMusic(function () {
  find('paper', function (u) { $('paperImg').src = u; root.style.setProperty('--img-paper', 'url(' + u + ')'); root.classList.add('img-paper'); });
  find('frame-side', function (u) { $('sideImgL').src = u; $('sideImgR').src = u; root.classList.add('img-side'); });
  find('frame-top', function (u) { $('frTopImg').src = u; root.classList.add('img-frtop'); });
  find('frame-bottom', function (u) { $('frBottomImg').src = u; root.classList.add('img-frbottom'); });
  });
  /* tranh minh họa chỉ tải khi khách lướt gần tới */
  document.querySelectorAll('.slot').forEach(function (sl) {
    var n = sl.getAttribute('data-ill');
    near(sl, function () { find('ill-' + n, function (u) {
      var im = document.createElement('img'); im.alt = ''; im.src = u; sl.appendChild(im); sl.classList.add('img'); root.classList.add('img-' + n);
    }); });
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

  /* phong thư và nhạc: xem đoạn script ngay trong index.html */
  Thiep.onOpen(watch);

  /* RSVP: tạo lời nhắn, sao chép + mở Zalo */
  $('rsvpForm').addEventListener('submit', function (e) {
    e.preventDefault();
    var name = $('rName').value.trim(), yes = document.querySelector('input[name=ans]:checked').value === 'yes';
    var msg = 'Xin chào ' + C.n1 + ' & ' + C.n2 + '! Mình là ' + name + ' – ' + (yes ? 'mình xác nhận sẽ đến dự lễ cưới của hai bạn.' : 'rất tiếc mình không thể đến dự, chúc hai bạn trăm năm hạnh phúc.');
    var st = $('rStatus');
    function done(copied) {
      st.textContent = C.wishApi ? 'Cảm ơn bạn đã xác nhận! Gia đình rất mong được đón bạn ♡' : copied ? 'Đã sao chép lời xác nhận – bạn dán gửi vào Zalo nhé ♡' : 'Bạn hãy gửi lời xác nhận này qua Zalo nhé ♡';
      if (yes && window.fxBurst) { var r = document.querySelector('.send').getBoundingClientRect(); fxBurst(r.left + r.width / 2, r.top); }
      if (C.zalo) window.open('https://zalo.me/' + C.zalo.replace(/\D/g, ''), '_blank');
    }
    if (C.wishApi) done(false);
    else if (window.fxCopy) fxCopy(msg, done);
    else done(false);
  });
  Thiep.ready = true;
})();
