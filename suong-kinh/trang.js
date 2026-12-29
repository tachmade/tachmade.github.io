/* Nối mọi thứ: cuộn → cảnh sau kính, chữ viết tay, thực đơn, khay rang, giữ chỗ. */
(function (chay) { // cho chữ hiện ra trước, rồi mới dựng kính
  var xong = false, mot = function () { if (!xong) { xong = true; chay(); } };
  requestAnimationFrame(function () { setTimeout(mot, 0); }); setTimeout(mot, 1200);
})(function () {
  'use strict';
  var goc = document.documentElement, S = window.SITE, $ = function (q) { return document.querySelector(q); }, $$ = function (q) { return [].slice.call(document.querySelectorAll(q)); };
  var yen = matchMedia('(prefers-reduced-motion: reduce)').matches, nho = matchMedia('(max-width: 820px)');
  var kep = function (v, a, b) { return Math.max(a, Math.min(b, v)); }, tron = function (a, b, x) { x = kep((x - a) / (b - a), 0, 1); return x * x * (3 - 2 * x); };

  /* ------------------------------------------------------------- kính -- */
  var K = null, W, H;
  try { K = Kinh.tao($('#kinh')); } catch (e) { console.warn('Kính sương:', e.message); }
  if (!K) goc.classList.add('khong-gl');
  var m = nho.matches ? '-m' : '', tietKiem = navigator.connection && navigator.connection.saveData;
  if (K) {
    K.them('doi', { anh: 'media/doi' + m + '.webp', video: 'media/doi' + m + '.mp4', nen: [92, 112, 104, 255], tam: [.5, .4], xong: function () { bat(); if (!yen && !tietKiem) setTimeout(function () { K.napVideo('doi'); }, 900); } });
    K.them('chin', { anh: 'media/chin' + m + '.webp', nen: [40, 60, 44, 255] });
    K.them('lua', { anh: 'media/lua' + m + '.webp', video: 'media/lua' + m + '.mp4', nen: [26, 18, 14, 255], tam: [.4, .8] });
    K.them('rot', { anh: 'media/rot' + m + '.webp', video: 'media/rot' + m + '.mp4', nen: [34, 22, 17, 255] });
    K.them('pho', { anh: 'media/pho' + m + '.webp', nen: [170, 165, 155, 255], tam: [.72, .5] });
  }

  /* chữ "Sương" bằng nét ngón tay, một nét liền mỗi con chữ */
  var NET = ['M98-130C78-164 22-160 20-120C18-80 96-86 96-38C96 8 28 12 4-24', 'M134-90C128-46 128-2 160-2C192-2 206-42 208-92', 'M208-92C206-50 206-6 230-4', 'M208-86C228-86 238-100 234-120',
    'M322-84C290-106 258-82 258-46C258-12 282 2 304 0C334-4 348-32 344-58C340-80 326-90 306-90', 'M340-74C360-78 368-96 362-114', 'M388-90C392-60 390-30 390 0', 'M390-48C402-82 424-96 442-90C468-82 456-40 462-14C464-2 476-2 486-10',
    'M574-76C552-102 504-94 504-48C504-6 544-2 562-28C570-42 576-70 578-92C580-40 584 8 574 40C562 78 514 78 502 46'];
  var chu = $('.chu'), net = NET.map(function (d) { var p = document.createElementNS('http://www.w3.org/2000/svg', 'path'); p.setAttribute('d', d); chu.appendChild(p); return p; });
  function diem() { // các điểm trên màn hình, tính như khi trang ở đầu
    var b = chu.getBoundingClientRect(), k = b.width / 690, y0 = b.top + scrollY;
    return { r: (nho.matches ? 12.5 : 9.5) * k, nets: net.map(function (p) { var L = p.getTotalLength(), n = Math.ceil(L / 7), a = []; for (var i = 0; i <= n; i++) { var q = p.getPointAtLength(L * i / n); a.push([b.left + (q.x + 30) * k, y0 + (q.y + 190) * k + (q.x - 300) * k * -.035]); } a.L = L; return a; }) };
  }
  var viet = null, che = '', tenViet = '';
  function vietHero(ngay) {
    if (!K) return; var d = diem(); K.xoaChu(); che = 'hero'; viet = null;
    if (ngay) { d.nets.forEach(function (a) { for (var i = 1; i < a.length; i++) K.vet(a[i - 1][0], a[i - 1][1], a[i][0], a[i][1], d.r, 1, 1); }); return; }
    viet = { d: d, n: 0, i: 0, le: 0, nghi: .35 };
  }
  function buocViet(dt) {
    if (!viet) return; if (viet.nghi > 0) { viet.nghi -= dt; return; }
    var a = viet.d.nets[viet.n]; viet.le += dt * 118;
    while (viet.le >= 1 && viet.i < a.length - 1) { var p = a[viet.i], q = a[viet.i + 1]; K.vet(p[0], p[1], q[0], q[1], viet.d.r * (.92 + .13 * Math.sin(viet.i * .4)), 1, 1); viet.i++; viet.le--; Am.kin(12); }
    if (viet.i >= a.length - 1) {
      var thap = a.reduce(function (x, y) { return y[1] > x[1] ? y : x; }); if (!yen && a.L > 60) K.nho(thap[0] + (Math.random() - .5) * viet.d.r, thap[1] + viet.d.r * .7, viet.d.r * (.17 + Math.random() * .12));
      viet.n++; viet.i = 0; viet.le = 0; viet.nghi = a.L > 100 ? .10 : .05; if (viet.n >= viet.d.nets.length) viet = null;
    }
  }
  /* tên khách viết lên kính ở phần giữ chỗ */
  var cv2 = document.createElement('canvas'), c2 = cv2.getContext('2d');
  function vietTen(t, giot) {
    if (!K) return; che = 'ghe'; viet = null; tenViet = t;
    cv2.width = Math.round(W * .75); cv2.height = Math.round(H * .75); c2.setTransform(.75, 0, 0, .75, 0, 0);
    var o = nho.matches ? { x: W * .06, y: 74, w: W * .88, h: H * .30 } : { x: W * .05, y: H * .16, w: W * .44, h: H * .66 };
    var tu = t.split('\n'), co = Math.min(o.h / (tu.length * 1.25), 190); c2.textAlign = 'center'; c2.textBaseline = 'middle';
    c2.font = co + 'px Ngontay'; var rong = Math.max.apply(0, tu.map(function (x) { return c2.measureText(x).width; })); if (rong > o.w) co *= o.w / rong;
    c2.font = co + 'px Ngontay'; c2.lineWidth = co * .075; c2.lineJoin = 'round'; c2.save(); c2.translate(o.x + o.w / 2, o.y + o.h / 2); c2.rotate(-.045);
    tu.forEach(function (x, i) { var y = (i - (tu.length - 1) / 2) * co * 1.22; c2.fillText(x, 0, y); c2.strokeText(x, 0, y); }); c2.restore();
    K.dongChu(cv2);
    if (giot && !yen) { var rr = Math.min(rong, o.w); K.nho(o.x + o.w / 2 + rr * .46, o.y + o.h / 2 + co * (.3 + (tu.length - 1) * .6), 3 + Math.random() * 2.5); Am.giot(); }
  }

  /* ---------------------------------------------------------- thực đơn -- */
  var ds = $('.mon'), chon = -1, doi = null;
  function khungMon() { return nho.matches ? [0, 0, 1, .56] : [.47, 0, .53, 1]; }
  function tenCanh(i) { var d = S.menu[i]; return d && d.image ? 'mon:' + d.image : 'rot'; }
  function dungCanhMon() { if (!K) return; (S.menu || []).forEach(function (d) { if (d.image && !K.canh['mon:' + d.image]) K.them('mon:' + d.image, { anh: d.image, nen: [150, 140, 128, 255], tam: [.5, .55] }); }); Object.keys(K.canh).forEach(function (k) { if (k.indexOf('mon:') === 0) K.canh[k].r = khungMon(); }); }
  function chonMon(i, ngay) {
    var li = ds.children; if (!li.length) return; i = kep(i, 0, li.length - 1);
    [].forEach.call(li, function (n, j) { n.classList.toggle('dang', j === i); n.querySelector('button').setAttribute('aria-expanded', j === i); });
    if (i === chon) return; var cu = chon; chon = i; if (!K) return;
    if (!ngay) K.nap(tenCanh(i)); if (cu >= 0 && !ngay && !yen) doi = { A: tenCanh(cu), t: 0 };
  }
  ds.addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) chonMon([].indexOf.call(ds.children, b.closest('li'))); });
  if (matchMedia('(hover: hover) and (pointer: fine)').matches) { var hen; ds.addEventListener('pointerover', function (e) { var b = e.target.closest('button'); clearTimeout(hen); if (b) hen = setTimeout(function () { chonMon([].indexOf.call(ds.children, b.closest('li'))); }, 170); }); }
  dungCanhMon(); chonMon(0, true);
  document.addEventListener('site:updated', function () { var i = Math.max(0, chon); chon = -1; dungCanhMon(); chonMon(i, true); giongMo(); doDac(); });

  /* ------------------------------------------------------ cuộn → cảnh -- */
  var phan = $$('[data-canh]').map(function (n) { return { n: n, canh: n.dataset.canh, nen: +n.dataset.nen, mau: n.dataset.mau.split(',').map(Number), muc: n.dataset.muc, om: n.querySelector('[data-om]') || n.querySelector('.chuyen') }; });
  var rang = $('.rang'), rangO = {}, khungGhe;
  function doDac() { phan.forEach(function (p) { var b = p.n.getBoundingClientRect(); p.tren = b.top + scrollY; p.cao = b.height; }); var b = rang.getBoundingClientRect(); rangO = { a: b.top + scrollY, b: b.bottom + scrollY }; }
  function canhCua(p) { return p.canh === 'mon' ? tenCanh(Math.max(0, chon)) : p.canh; }
  var tyle = Math.min(devicePixelRatio || 1, nho.matches ? 1.6 : 1.5), rongCu = 0;
  function coLai() {
    var w = goc.clientWidth, h = K ? $('#kinh').clientHeight || innerHeight : innerHeight;
    if (w === rongCu && Math.abs(h - H) < 140) { doDac(); return; } // thanh địa chỉ điện thoại co giãn: bỏ qua
    rongCu = W = w; H = h; doDac(); if (!K) return;
    K.doLai(W, H, tyle); dungCanhMon(); var c = che; che = ''; if (c === 'hero') vietHero(true); else if (c === 'ghe') vietTen(tenViet); if (khay) khay.doLai();
  }
  addEventListener('resize', coLai); if (window.ResizeObserver) new ResizeObserver(doDac).observe($('main'));

  var batRoi = false;
  function bat() { if (batRoi) return; batRoi = true; goc.classList.add('san'); if (scrollY < innerHeight * .6) vietHero(yen); }

  /* lau kính */
  var tay = null;
  function lau(x, y, r, id) {
    if (!K) return; if (tay && tay.id === id && performance.now() - tay.t < 160) { var l = Math.hypot(x - tay.x, y - tay.y); K.vet(tay.x, tay.y, x, y, r, 1); Am.kin(l); tay.di += l; if (tay.di > 420 && !yen) { tay.di = 0; K.nho(x, y + r * .8, 2.4 + Math.random() * 2.4); } tay.x = x; tay.y = y; tay.t = performance.now(); } else tay = { x: x, y: y, id: id, t: performance.now(), di: 0 };
  }
  addEventListener('pointermove', function (e) { if (e.pointerType === 'mouse') lau(e.clientX, e.clientY, 25, 0); }, { passive: true });
  ['touchstart', 'touchmove'].forEach(function (k) { addEventListener(k, function (e) { var t = e.touches[0]; lau(t.clientX, t.clientY, 24, t.identifier + 1); }, { passive: true }); });

  /* ---------------------------------------------------------- vòng vẽ -- */
  var luc = 0, gio = 0, cham = 0, soK = 0, tongK = 0, mucCu = '', amCu = '', yCu = 0;
  function vong(now) {
    requestAnimationFrame(vong); var dt = Math.min(.05, (now - luc) / 1000 || .016); luc = now; gio += yen ? 0 : dt;
    var y = scrollY, vh = innerHeight, i;
    goc.classList.toggle('quadau', y > vh * .55);
    if (!xinKhay && y + vh * 1.6 > rangO.a) taoKhay();
    if (khay && y + vh > rangO.a - 50 && y < rangO.b) { chayRang(dt); khay.khung(dt); }
    var cur = 0; for (i = 1; i < phan.length; i++) if (phan[i].tren - y < vh * .78) cur = i;
    var q = phan[cur], p = phan[Math.max(0, cur - 1)], t = cur ? tron(vh * .78, vh * .22, phan[cur].tren - y) : 1; // t: 0 cảnh trước, 1 cảnh này
    var tRaw = cur ? kep((vh * .78 - (phan[cur].tren - y)) / (vh * .56), 0, 1) : 1;
    // màu chữ thanh trên cùng
    var giua = phan[0]; phan.forEach(function (s) { if (s.tren <= y + 50) giua = s; }); var muc = y + 40 > rangO.a && y + 40 < rangO.b ? 'toi' : giua.muc; if (muc !== mucCu) { mucCu = muc; goc.style.setProperty('--muc', muc === 'sang' && K ? '#F4ECE2' : '#0E2B28'); goc.style.setProperty('--dai', muc === 'sang' && K ? '#17100D' : '#D6E0DD'); }
    if (Math.abs(y - yCu) > 6) { goc.classList.toggle('andau', y > yCu && y > vh * .9); yCu = y; }
    var am = q.canh; if (y + vh * .5 > rangO.a && y + vh * .5 < rangO.b) am = 'rang'; if (am !== amCu) { amCu = am; tiengCanh(); }
    if (!K) return;
    for (i = cur; i < Math.min(phan.length, cur + 2); i++) K.nap(canhCua(phan[i]));
    if (batRoi && !yen && !tietKiem) for (i = cur; i < Math.min(phan.length, cur + 2); i++) if (cur || i) K.napVideo(canhCua(phan[i]));
    if (y > rangO.a && y + vh < rangO.b || document.hidden) return; // khay rang đang che kín kính
    var A = canhCua(p), B = canhCua(q), tt = tRaw, nen = p.nen + (q.nen - p.nen) * t;
    if (A === B) tt = 1;
    if (doi) { doi.t += dt / .85; if (doi.t >= 1) doi = null; else if (q.canh === 'mon' && tRaw >= 1) { A = doi.A; tt = doi.t; } }
    // chữ trên kính
    var g = phan[phan.length - 1], cHero = 1 - tron(vh * .12, vh * .62, y), cGhe = tron(vh * .62, vh * .12, g.tren - y) * (nho.matches ? 1 - tron(vh * .04, vh * .22, y - g.tren) : 1), c = Math.max(cHero, cGhe);
    if (cGhe > 0 && che !== 'ghe') vietTen(tenViet && tenViet !== 'Hẹn\nsáng mai' ? tenViet : 'Hẹn\nsáng mai', true); else if (cHero > 0 && che !== 'hero' && batRoi) vietHero(true);
    buocViet(dt);
    // sương luôn đọng dưới chữ để dễ đọc
    var om = []; [p, q].forEach(function (s) { if (!s.om) return; var b = s.om.getBoundingClientRect(); if (s.om.classList.contains('chuyen')) { var dau = s.om.firstElementChild.getBoundingClientRect(), cuoi = s.om.lastElementChild.getBoundingClientRect(); b = { left: b.left, top: dau.top, width: b.width, height: cuoi.bottom - dau.top }; } if (b.top > vh || b.top + b.height < 0) return; om.push([b.left, b.top, b.width, b.height, 1, s.mau]); });
    if (nen > .5 && !yen && !viet && !nho.matches && Math.random() < dt * .3) K.nho(W * (Math.random() < .5 ? Math.random() * .12 : .84 + Math.random() * .15), Math.random() * H * .5, 2.2 + Math.random() * 2);
    var mau = [0, 1, 2].map(function (k) { return p.mau[k] + (q.mau[k] - p.mau[k]) * t; });
    K.khungHinh({ A: A, B: B, t: tt, nen: nen, mau: mau, duc: .66, chu: c, mua: 1, om: om, gio: gio, yen: yen }, dt);
    // máy yếu thì giảm độ nét của kính
    if (dt < .05 && batRoi) { tongK += dt; if (++soK >= 70) { var tb = tongK / soK; soK = tongK = 0; if (tb > .024 && tyle > .6 && cham < 4) { cham++; tyle *= .78; rongCu = 0; coLai(); } } }
  }

  /* --------------------------------------------------------- khay rang -- */
  var khay = null, xinKhay = false, keo = $('.keo input'), dich = null, phut = 0;
  function taoKhay() { if (xinKhay) return; xinKhay = true; try { khay = Khay.tao($('#khay'), { so: nho.matches ? 260 : 400, no: function (n) { Am.no(n); }, khuay: function (v) { Am.xao(v); } }); } catch (e) { console.warn('Khay rang:', e.message); } if (khay && phut) khay.datPhut(phut); }
  (function (f) { if (document.readyState === 'complete') f(); else addEventListener('load', f); })(function () { setTimeout(function () { (window.requestIdleCallback || setTimeout)(taoKhay, { timeout: 2500 }); }, 2600); });
  var MN = [[0, 200], [1.3, 96], [4.5, 152], [9, 196], [12, 224]], MAU = [[0, [128, 143, 92]], [4.5, [199, 163, 84]], [7.4, [153, 94, 46]], [9.8, [92, 48, 24]], [12, [32, 17, 11]]];
  function noi(b, t) { for (var i = 0; i < b.length - 2; i++) if (t <= b[i + 1][0]) break; var k = kep((t - b[i][0]) / (b[i + 1][0] - b[i][0]), 0, 1), a = b[i][1], c = b[i + 1][1]; return a.map ? a.map(function (v, j) { return Math.round(v + (c[j] - v) * k); }) : a + (c - a) * k; }
  var VI = { light: 'Sáng: chua thanh, thơm hoa và cam. Hợp rót tay.', medium: 'Vừa: ngọt như caramel, hậu sô cô la sữa. Hợp phin và bạc xỉu.', dark: 'Đậm: sô cô la đắng, mật mía, chút khói. Hợp phin đen uống với đá.' };
  function rangTai(t) {
    phut = t; if (khay) khay.datPhut(t); var n = Math.round(noi(MN, t));
    var g = t < .3 ? 'Hạt còn xanh, vừa đổ vào lồng rang' : t < 4.5 ? 'Hạt mất nước, ngả từ xanh sang vàng' : t < 9 ? 'Đường trong hạt bắt đầu thành caramel' : t < 9.7 ? 'Nghe tách tách: hạt nổ lần một' : t < 11.5 ? 'Từ đây, mỗi giây đổi một vị' : 'Hạt nổ lần hai, dầu tươm ra ngoài vỏ';
    $('[data-nhiet]').textContent = n + '°'; $('[data-giai]').textContent = g; keo.style.setProperty('--hat', 'rgb(' + noi(MAU, t) + ')');
    var r = t < 9.7 ? null : t < 10.4 ? 'light' : t < 11.4 ? 'medium' : 'dark';
    $('[data-loi]').textContent = r ? VI[r] + ' Thực đơn bên dưới đã đổi vị theo mẻ này.' : t < 4.5 ? 'Uống lúc này chỉ có vị cỏ. Rang tiếp đi.' : t < 9 ? 'Thơm mùi bánh mì nướng rồi, nhưng vẫn chưa thành cà phê.' : 'Sắp được. Chờ thêm chừng một phút nữa.';
    keo.setAttribute('aria-valuetext', Math.floor(t) + ' phút, ' + n + ' độ. ' + g);
    if (r) datRang(r); $$('.moc button').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.r === r); });
  }
  function datRang(r) { if (goc.dataset.roast === r) return; goc.dataset.roast = r; $$('.mon [data-medium]').forEach(function (n) { n.textContent = n.getAttribute('data-' + r); }); }
  function chayRang(dt) { if (dich == null) return; var d = dich - phut, b = Math.max(1.6, Math.abs(d) * 1.9) * dt; if (Math.abs(d) <= b) { phut = dich; dich = null; } else phut += Math.sign(d) * b; keo.value = phut; rangTai(phut); }
  keo.addEventListener('input', function () { dich = null; rangTai(+keo.value); });
  $$('.moc button').forEach(function (b) { b.addEventListener('click', function () { if (yen || !khay) { keo.value = b.dataset.t; rangTai(+b.dataset.t); } else dich = +b.dataset.t; }); });
  rangTai(0);

  /* ------------------------------------------------------------- tiếng -- */
  var nutT = $('.tieng');
  function tiengCanh() { var c = { doi: [1, 0], chin: [.7, 0], lua: [.12, .8], rang: [.10, .45], rot: [.25, .10], mon: [.35, 0], pho: [.6, 0], tuong: [.6, 0] }[amCu] || [.3, 0]; Am.canh(c[0], c[1]); }
  nutT.addEventListener('click', function () { var b = Am.doi(); nutT.setAttribute('aria-pressed', b); nutT.querySelector('span').textContent = b ? 'Tắt tiếng' : 'Bật tiếng'; tiengCanh(); });

  /* ----------------------------------------------------------- giữ chỗ -- */
  var form = $('.reserve'), out = $('.reserve__out'), gui = form.querySelector('[type=submit]'), f = form.elements;
  function esc(v) { return String(v).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function so(v) { return String(v || '').replace(/[^\d+]/g, ''); }
  function goiQuan() { var b = []; if (S.phone) b.push('gọi <a href="tel:' + so(S.phone) + '">' + esc(S.phone) + '</a>'); if (S.zalo) b.push('<a href="https://zalo.me/' + so(S.zalo) + '" target="_blank" rel="noopener">nhắn Zalo</a>'); return b.length ? ' Cần gấp, hãy ' + b.join(' hoặc ') + '.' : ''; }
  function tenGon(v) { var a = v.trim().split(/\s+/); return a[a.length - 1].slice(0, 12); }
  function sai(el, s) { el.setAttribute('aria-invalid', 'true'); out.textContent = s; el.focus(); }
  if (document.fonts) setTimeout(function () { document.fonts.load('40px Ngontay', 'Hẹn sáng').catch(function () { }).then(function () { if (che === 'ghe') vietTen(tenViet); }); }, 2500);
  f.name.addEventListener('input', function () { var t = f.name.value.trim(); vietTen(t ? 'Chào\n' + tenGon(t) : 'Hẹn\nsáng mai', !!t); });
  form.addEventListener('input', function (e) { e.target.removeAttribute('aria-invalid'); });
  form.addEventListener('submit', function (e) {
    e.preventDefault(); var R = S.reservation || {}, ten = f.namedItem('name').value.trim(), sdt = f.phone.value.replace(/[\s.\-]/g, '');
    if (!ten) return sai(f.namedItem('name'), 'Cho quán biết tên bạn nhé.');
    if (!/^(0|\+84)\d{9,10}$/.test(sdt)) return sai(f.phone, 'Số điện thoại chưa đúng. Ví dụ: 0912 345 678.');
    if (!f.date.value || f.date.value < f.date.min || f.date.value > f.date.max) return sai(f.date, 'Chọn một ngày trong ' + (R.daysAhead || 14) + ' ngày tới nhé.');
    if (!f.consent.checked) return sai(f.consent, 'Bạn cần đồng ý để quán dùng số điện thoại cho việc giữ chỗ.');
    if (f._gotcha.value) return;
    var ng = f.date.value.split('-'), tt = 'bàn ' + f.guests.value + ' người, ' + f.time.value + ' ngày ' + ng[2] + '/' + ng[1], xong = function () { vietTen('Hẹn ' + tenGon(ten) + '\n' + f.time.value, true); };
    if (!R.formEndpoint) { xong(); out.innerHTML = 'Cảm ơn ' + esc(ten) + ', ' + esc(tt) + '.' + (S.demo ? ' (Trang mẫu: yêu cầu chưa được gửi đi.)' : ' Form chưa được kết nối.') + goiQuan(); return; }
    gui.disabled = true; out.textContent = 'Đang gửi...'; var d = new FormData(form); d.set('phone', sdt); d.append('_subject', 'Giữ chỗ: ' + ten + ', ' + tt);
    fetch(R.formEndpoint, { method: 'POST', body: d, headers: { Accept: 'application/json' } }).then(function (r) { if (!r.ok) throw r; xong(); out.innerHTML = 'Đã nhận: ' + esc(tt) + '. Quán sẽ gọi hoặc nhắn lại để xác nhận.'; }).catch(function () { out.innerHTML = 'Chưa gửi được, có thể do mạng. Thử lại sau ít phút nhé.' + goiQuan(); }).then(function () { gui.disabled = false; });
  });
  function giongMo() {
    var el = $('[data-open-now]'), n = new Date(Date.now() + 7 * 3600e3), d = n.getUTCDay() || 7, ph = n.getUTCHours() * 60 + n.getUTCMinutes(), p = function (x) { x = x.split(':'); return +x[0] * 60 + +x[1]; };
    if (!S.hours || !S.hours.length) return; var c = S.hours.filter(function (h) { return h.days.indexOf(d) > -1 && ph >= p(h.open) && ph < p(h.close); })[0]; el.hidden = false;
    el.textContent = c ? 'Đang mở, tới ' + c.close.replace(/^0/, '') : 'Đang đóng, mở lại lúc ' + S.hours[0].open.replace(/^0/, '');
  }
  giongMo(); setInterval(giongMo, 60000);
  coLai(); if (K) K.nap('doi'); requestAnimationFrame(vong);
  window.__suong = { K: K, viet: vietHero, dangViet: function () { return !!viet; } };
});
