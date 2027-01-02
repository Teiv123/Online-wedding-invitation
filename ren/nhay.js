/* Cặp đôi nhảy trong phần Dress Code khi không dùng được <video> (Zalo, Messenger, iPhone).
   Mỗi màu là một file dress-N.bin gồm 144 khung hình WebP cắt từ video gốc (24 khung/giây, dài 6 giây).
   Khung nào được vẽ là tính theo ĐỒNG HỒ: máy yếu thì bỏ bớt khung chứ điệu nhảy không bao giờ chậm lại.
   File: số khung (4 byte), độ dài từng khung (mỗi số 4 byte), rồi tới dữ liệu các khung. */
window.DressDance = function (box) {
  var FPS = 24, AHEAD = 6, W = 600, H = 800, files = {}, run = 0, still = null, bms = {}, seen = true;
  var cv = document.createElement('canvas'), cx = cv.getContext('2d'); cv.width = W; cv.height = H; cv.className = 'dimg dtop';
  /* viền mờ dần ra nền giấy, chỉ vẽ một lần */
  var mask = document.createElement('canvas'); mask.width = W; mask.height = H;
  (function () {
    var m = mask.getContext('2d');
    function band(x0, y0, x1, y1, a, b) {
      var g = m.createLinearGradient(x0, y0, x1, y1), i, t;
      for (i = 0; i <= 10; i++) { t = i / 10; t = t * t * (3 - 2 * t); g.addColorStop(a * i / 10, 'rgba(0,0,0,' + t + ')'); g.addColorStop(1 - b * i / 10, 'rgba(0,0,0,' + t + ')'); }
      m.fillStyle = g; m.fillRect(0, 0, W, H);
    }
    band(0, 0, W, 0, .14, .07); m.globalCompositeOperation = 'destination-in'; band(0, 0, 0, H, .05, .05);
  })();
  function pic(src) { var im = new Image(); im.className = 'dimg'; im.alt = ''; im.src = src; return im; }
  function load(url) {
    if (!files[url]) {
      files[url] = fetch(url).then(function (r) { if (!r.ok) throw r.status; return r.arrayBuffer(); }).then(function (b) {
        var d = new DataView(b), n = d.getUint32(0, true), p = 4 + 4 * n, a = [], i, l;
        for (i = 0; i < n; i++) { l = d.getUint32(4 + 4 * i, true); a.push(new Blob([new Uint8Array(b, p, l)], { type: 'image/webp' })); p += l; }
        return a;
      });
      files[url].catch(function () { delete files[url]; });
    }
    return files[url];
  }
  function decode(blob) {
    if (window.createImageBitmap) return createImageBitmap(blob);
    return new Promise(function (ok, no) { var im = new Image(), u = URL.createObjectURL(blob); im.onload = function () { URL.revokeObjectURL(u); ok(im); }; im.onerror = no; im.src = u; });
  }
  function drop(i) { if (bms[i] && bms[i].close) bms[i].close(); delete bms[i]; }
  function play(fr, id) {
    var n = fr.length, t = 0, last = 0, shown = -1, busy = false, cost = 20, next = 0, first = true;
    function fill(f) {                                   /* f: khung đang tới lượt, đếm liên tục qua các vòng */
      if (busy) return;
      var step = Math.max(1, Math.ceil(cost * 1.25 / (1000 / FPS)));   /* máy giải nén chậm: cách 2, 3… khung mới lấy một */
      if (next <= f) next = f + step; if (next > f + AHEAD * step) return;
      var k = next, s = performance.now(); busy = true; next += step;
      decode(fr[k % n]).then(function (b) {
        busy = false; cost = cost * .8 + (performance.now() - s) * .2;
        if (id !== run) { if (b.close) b.close(); return; }
        bms[k] = b;
      }, function () { busy = false; });
    }
    function tick(now) {
      if (id !== run) return; requestAnimationFrame(tick);
      if (!seen || document.hidden) { last = 0; return; }
      if (last) t += now - last; last = now;
      var f = Math.floor(t * FPS / 1000), best = -1;
      Object.keys(bms).forEach(function (k) { k = +k; if (k <= f && k > best) best = k; });
      if (best > shown) {
        cx.globalCompositeOperation = 'copy'; cx.drawImage(bms[best], 0, 0, W, H);
        cx.globalCompositeOperation = 'destination-in'; cx.drawImage(mask, 0, 0); shown = best;
        if (first) { first = false; box.appendChild(cv); if (still) still.style.visibility = 'hidden'; }
      }
      Object.keys(bms).forEach(function (k) { if (+k <= shown) drop(k); });
      fill(f);
    }
    requestAnimationFrame(tick);
  }
  if ('IntersectionObserver' in window) new IntersectionObserver(function (e) { seen = e[e.length - 1].isIntersecting; }, { rootMargin: '100px 0px' }).observe(box);
  /* name: đường dẫn chưa có đuôi, ví dụ /ren/img/dress-1 */
  return function (name, ready) {
    var id = ++run, im = pic(name + '-tinh.webp');
    im.onerror = function () { im.onerror = null; im.src = name + '.jpg'; };
    im.onload = function () {
      if (id !== run) return; im.onload = null;
      Object.keys(bms).forEach(drop); box.innerHTML = ''; still = im; box.appendChild(im); if (ready) ready();
      load(name + '.bin').then(function (fr) { if (id === run) play(fr, id); }).catch(function () {});
    };
  };
};
