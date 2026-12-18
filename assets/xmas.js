/* JAYDEN — Yalda until 1 Dey, then Christmas until Jan 8: crystal snowfall, lights on the logo, tree + gifts with a greeting card (auto-off after Jan 8) */
(function () {
  if (window.__xmas) return; window.__xmas = 1;
  var NOW = new Date(); if (NOW > new Date('2027-01-08T00:00:00+03:30')) return;
  var YALDA = NOW < new Date('2026-12-22T00:00:00+03:30'); /* until start of 1 Dey, then Christmas */
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var LS = { get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } }, set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} } };
  var COLS = YALDA ? ['#e8203a', '#ffcf4a', '#ff8a2a', '#ffd98a', '#c9102c'] : ['#ff4b4b', '#ffd34d', '#47d17c', '#56b2ff', '#ff7ad9'];

  function go() {
    var css = document.createElement('style');
    css.textContent =
      '.xm-host{position:relative;overflow:visible!important}' +
      '.xm-gar{position:absolute;left:-14%;width:128%;top:calc(100% - 3px);height:16px;pointer-events:none;z-index:2}' +
      '.xm-gar svg{width:100%;height:100%;overflow:visible;display:block}' +
      '.xm-gar circle{animation:xmtw 1.8s ease-in-out infinite}' +
      '@keyframes xmtw{0%,100%{opacity:1}50%{opacity:.35}}' +
      '.xm-snow{position:fixed;inset:0;width:100%;height:100%;z-index:9997;pointer-events:none}' +
      '.xm-tree{position:fixed;left:12px;bottom:calc(16px + env(safe-area-inset-bottom));z-index:9996;width:92px;user-select:none;-webkit-tap-highlight-color:transparent;cursor:pointer}' +
      '.xm-tree svg{width:100%;height:auto;display:block;filter:drop-shadow(0 6px 10px rgba(0,0,0,.18))}' +
      '.xm-tree .orn{animation:xmtw 2.2s ease-in-out infinite}' +
      '.xm-tree .star{transform-origin:50px 9px;animation:xmst 3s ease-in-out infinite}' +
      '@keyframes xmst{0%,100%{transform:scale(1)}50%{transform:scale(1.15)}}' +
      '.xm-tree.new .xm-gift{animation:xmbo 1.6s ease-in-out infinite}' +
      '@keyframes xmbo{0%,100%{transform:translateY(0)}15%{transform:translateY(-4px)}30%{transform:translateY(0)}45%{transform:translateY(-2px)}60%{transform:translateY(0)}}' +
      '.xm-tip{position:absolute;bottom:100%;left:4px;margin-bottom:4px;background:'+(YALDA?'#8a0c21':'#b3121f')+';color:#fff;font:700 11.5px/1.5 Vazirmatn,system-ui,sans-serif;padding:5px 10px;border-radius:12px;white-space:nowrap;box-shadow:0 6px 16px rgba(0,0,0,.2);direction:rtl}' +
      '.xm-tip:after{content:"";position:absolute;top:100%;left:22px;border:6px solid transparent;border-top-color:'+(YALDA?'#8a0c21':'#b3121f')+'}' +
      '@media(max-width:860px){.xm-tree{width:66px;bottom:calc(84px + env(safe-area-inset-bottom));left:8px}}' +
      '.xm-ov{position:fixed;inset:0;z-index:10050;background:rgba(10,8,5,.55);display:flex;align-items:center;justify-content:center;padding:20px;opacity:0;transition:opacity .25s}' +
      '.xm-ov.on{opacity:1}' +
      '.xm-card{position:relative;width:min(380px,100%);border-radius:22px;overflow:hidden;color:#fff;text-align:center;direction:rtl;font-family:Vazirmatn,system-ui,sans-serif;' +
        'background:'+(YALDA?'radial-gradient(circle at 50% 0%,#7a1428 0%,#4a0b1a 55%,#24060e 100%)':'radial-gradient(circle at 50% 0%,#2f7a4b 0%,#14432a 55%,#0b2a19 100%)')+';border:2px solid #d9b25b;box-shadow:0 30px 70px rgba(0,0,0,.45);transform:scale(.85) rotate(-2deg);transition:transform .35s cubic-bezier(.2,1.4,.4,1)}' +
      '.xm-ov.on .xm-card{transform:scale(1) rotate(0)}' +
      '.xm-card .rb{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}' +
      '.xm-card .in{position:relative;padding:30px 24px 24px}' +
      '.xm-card .enx{font-family:Cinzel,serif;letter-spacing:.12em;color:#f3d58a;font-size:24px;line-height:1.25;margin:6px 0 2px}.xm-card .yr{font-family:Cinzel,serif;color:#f3d58a;font-size:44px;letter-spacing:.08em;line-height:1;margin:4px 0 10px}.xm-card h3{font-size:19px;margin:0 0 8px}.xm-card .en{color:#f3d58a;font-size:30px;font-weight:800;line-height:1.3;margin:10px 0 2px}.xm-card .yr2{color:#f3d58a;opacity:.85;font-size:14px;margin-bottom:12px}.xm-card .gf{background:rgba(243,213,138,.12);border:1px dashed #d9b25b;border-radius:14px;padding:12px;margin:0 0 16px}.xm-card .gf b{display:block;color:#f3d58a;font-size:15px;margin-bottom:4px}.xm-card .gf span{font-size:14px}.xm-card .gf strong{color:#ffd34d;font-size:16px}' +
      '.xm-card .yr{font-family:Cinzel,serif;color:#f3d58a;font-size:44px;letter-spacing:.08em;line-height:1;margin:4px 0 10px;text-shadow:0 2px 14px rgba(243,213,138,.35)}' +
      '.xm-card h3{font-size:19px;margin:0 0 8px}' +
      '.xm-card p{font-size:13.5px;line-height:2;opacity:.92;margin:0 0 18px}' +
      '.xm-card .sg{font-family:Cinzel,serif;letter-spacing:.3em;color:#f3d58a;font-size:13px;margin-bottom:16px}' +
      '.xm-card a.bt{display:block;background:'+(YALDA?'#1f9d55':'#b3121f')+';color:#fff;text-decoration:none;font-weight:800;font-size:14px;padding:12px;border-radius:999px;box-shadow:0 8px 20px rgba(179,18,31,.4)}' +
      '.xm-card button.cl{position:absolute;top:10px;left:12px;width:32px;height:32px;border-radius:50%;border:0;background:rgba(255,255,255,.14);color:#fff;font-size:18px;cursor:pointer;z-index:2}' +
      '.xm-card button.lt{margin-top:10px;background:none;border:0;color:#f3d58a;font:600 12.5px Vazirmatn,system-ui,sans-serif;cursor:pointer}' +
      '@media (prefers-reduced-motion:reduce){.xm-gar circle,.xm-tree .orn,.xm-tree .star,.xm-tree.new .xm-gift{animation:none}}';
    document.head.appendChild(css);
    lights(); if (YALDA) tree(); else treeX();
    if (!reduce) snow();
  }

  /* lights draped under the JAYDEN logo */
  function garland() {
    var n = 11, s = '<path d="M0 3 Q50 29 100 3 Q150 29 200 3" fill="none" stroke="#2b2418" stroke-width="1.6" stroke-opacity=".7"/>';
    for (var i = 0; i < n; i++) {
      var t = i / (n - 1), x = t * 200, seg = t < .5 ? t * 2 : (t - .5) * 2, y = 3 + 13 * 4 * seg * (1 - seg), c = COLS[i % COLS.length];
      s += '<rect x="' + (x - 1.6) + '" y="' + (y - 1) + '" width="3.2" height="3" rx=".6" fill="#3a3122"/>' +
        '<circle cx="' + x + '" cy="' + (y + 4.6) + '" r="3.6" fill="' + c + '" style="animation-delay:' + (i * 0.27 % 1.8).toFixed(2) + 's;filter:drop-shadow(0 0 3px ' + c + ') drop-shadow(0 0 6px ' + c + ')"/>';
    }
    var g = document.createElement('span'); g.className = 'xm-gar'; g.setAttribute('aria-hidden', 'true');
    g.innerHTML = '<svg viewBox="0 0 200 22" preserveAspectRatio="none">' + s + '</svg>';
    return g;
  }
  function lights() {
    var done = [];
    [].slice.call(document.querySelectorAll('header .logo, .top .logo, .bar1 .logo')).forEach(function (h) {
      if (!h.offsetWidth || done.some(function (d) { return d.contains(h) || h.contains(d); })) return;
      done.push(h); h.classList.add('xm-host'); h.appendChild(garland());
    });
  }

  /* Yalda: pomegranates + watermelon + gift */
  function tree() {
    var w = document.createElement('div'); w.className = 'xm-tree'; w.setAttribute('role', 'button'); w.setAttribute('tabindex', '0'); w.setAttribute('aria-label', 'هدیهٔ یلدایی جایدن');
    var seeds = '';
    [[30,95],[37,90],[44,96],[33,103],[41,104],[48,101],[37,111],[45,111],[52,107],[28,110]].forEach(function (p) { seeds += '<ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="2.6" ry="3.2" fill="#d1122b" stroke="#ff8a94" stroke-width=".6"/>'; });
    var ws = ''; [[70,116],[78,112],[86,116],[94,113]].forEach(function (p) { ws += '<ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="1.2" ry="2" fill="#222"/>'; });
    w.innerHTML = '<svg viewBox="0 0 100 140"><circle cx="52" cy="92" r="50" fill="#fff8ee" stroke="#e6c98a" stroke-width="1.5"/><ellipse cx="56" cy="128" rx="44" ry="7" fill="#e9d3a6"/>' +
      /* whole pomegranate (back) */
      '<g class="pm"><circle cx="64" cy="66" r="24" fill="#b0102a"/><circle cx="58" cy="60" r="20" fill="#cf1d38" opacity=".55"/><ellipse cx="55" cy="56" rx="6" ry="4" fill="#fff" opacity=".25"/>' +
      '<path d="M57 44 l2-9 3 6 2-7 2 7 3-6 2 9z" fill="#8a0c21"/></g>' +
      /* cut pomegranate */
      '<path d="M18 102 a22 22 0 0 0 44 0 z" fill="#a00d26"/><ellipse cx="40" cy="102" rx="22" ry="12" fill="#f3d9c4"/><ellipse cx="40" cy="102" rx="19" ry="10" fill="#e9b9a3"/>' +
      '<g transform="translate(0,-2)">' + seeds.replace(/cy="(\d+)"/g, function (m, y) { return 'cy="' + (98 + (y - 100) * .45).toFixed(1) + '"'; }) + '</g>' +
      /* watermelon slice */
      '<path d="M60 112 a24 24 0 0 0 46 0 z" transform="translate(-6,0)" fill="#2e8b3e"/><path d="M62 112 a21 21 0 0 0 40 0 z" transform="translate(-6,0)" fill="#f4f1d0"/><path d="M64 112 a18 18 0 0 0 36 0 z" transform="translate(-6,0)" fill="#ef3b4f"/>' +
      '<g transform="translate(-6,4)">' + ws + '</g>' +
      /* gift */
      '<g class="xm-gift"><rect x="2" y="116" width="30" height="22" rx="2" fill="#d4a017"/><rect x="15" y="116" width="4" height="22" fill="#8a0c21"/><rect x="2" y="124" width="30" height="4" fill="#8a0c21"/>' +
      '<path d="M17 116 q-8-9 -12-3 q2 5 12 3 q8-9 12-3 q-2 5-12 3z" fill="#8a0c21"/></g>' +
      '</svg>';
    if (!LS.get('yl_card')) { w.classList.add('new'); var tip = document.createElement('div'); tip.className = 'xm-tip'; tip.textContent = 'هدیهٔ یلدایی داری 🎁'; w.appendChild(tip); }
    function open() { card(); w.classList.remove('new'); var t = w.querySelector('.xm-tip'); if (t) t.remove(); LS.set('yl_card', '1'); try { clarity('event', 'yalda_card'); } catch (e) {} }
    w.addEventListener('click', open);
    w.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); } });
    document.body.appendChild(w);
  }

  /* Yalda card */
  function card() {
    if (document.querySelector('.xm-ov')) return;
    var ov = document.createElement('div'); ov.className = 'xm-ov'; var fl = '';
    for (var i = 0; i < 16; i++) {
      var cx = (Math.random() * 380).toFixed(0), cy = (Math.random() * 560).toFixed(0), r = (3 + Math.random() * 5).toFixed(1), arms = '';
      for (var a = 0; a < 6; a++) arms += '<line x1="0" y1="0" x2="0" y2="-' + r + '" transform="rotate(' + a * 60 + ')"/>';
      fl += '<g transform="translate(' + cx + ' ' + cy + ')" stroke="#fff" stroke-width=".9" stroke-linecap="round" opacity="' + (.2 + Math.random() * .35).toFixed(2) + '">' + arms + '</g>';
    }
    ov.innerHTML = '<div class="xm-card" role="dialog" aria-modal="true" aria-label="کارت تبریک یلدا">' +
      '<svg class="rb" viewBox="0 0 380 560" preserveAspectRatio="none">' + fl + '</svg>' +
      '<button class="cl" type="button" aria-label="بستن">×</button>' +
      '<div class="in">' +
        '<div style="font-size:40px;line-height:1">🍉🌙</div>' +
        '<div class="en">یلدا مبارک</div>' +
        '<div class="yr2">شب یلدا ۱۴۰۵</div>' +
        '<p>بلندترین شب سال، کنار عزیزانت گرم و پر از خاطره باشه.<br>ممنونیم که همراه جایدن هستی ✨</p>' +
        '<div class="gf"><b>🎁 هدیهٔ یلدایی جایدن</b><span>ارسال سفارش‌ها به سراسر ایران <strong>رایگان</strong> است</span></div>' +
        '<div class="sg">— JAYDEN —</div>' +
        '<a class="bt" href="' + 'https://wa.me/message/VYR44CUOAEWGH1' + '" target="_blank" rel="noopener">ثبت سفارش در واتساپ</a>' +
        '<button class="lt" type="button">بستن کارت</button>' +
      '</div></div>';
    document.body.appendChild(ov);
    requestAnimationFrame(function () { ov.classList.add('on'); });
    function close() { ov.classList.remove('on'); setTimeout(function () { ov.remove(); }, 260); }
    ov.addEventListener('click', function (e) { if (e.target === ov) close(); });
    ov.querySelector('.cl').onclick = close; ov.querySelector('.lt').onclick = close;
    document.addEventListener('keydown', function k(e) { if (e.key === 'Escape') { close(); document.removeEventListener('keydown', k); } });
  }

  /* tree + gifts */
  function treeX() {
    var w = document.createElement('div'); w.className = 'xm-tree'; w.setAttribute('role', 'button'); w.setAttribute('tabindex', '0'); w.setAttribute('aria-label', 'کادوی کریسمس جایدن');
    var orn = '';
    [[38, 44], [60, 52], [46, 66], [30, 78], [66, 80], [52, 92], [38, 100], [70, 104], [24, 106], [58, 112]].forEach(function (p, i) {
      orn += '<circle class="orn" cx="' + p[0] + '" cy="' + p[1] + '" r="3.4" fill="' + COLS[i % COLS.length] + '" style="animation-delay:' + (i * .3).toFixed(1) + 's"/>';
    });
    w.innerHTML = '<svg viewBox="0 0 100 140">' +
      '<rect x="44" y="112" width="12" height="14" rx="2" fill="#6b4425"/>' +
      '<path d="M50 14 L82 62 L66 62 L90 96 L70 96 L96 120 L4 120 L30 96 L10 96 L34 62 L18 62 Z" fill="#1f7a43"/>' +
      '<path d="M50 14 L82 62 L66 62 L90 96 L70 96 L96 120 L50 120 Z" fill="#17643a"/>' +
      '<path d="M26 70 Q50 82 74 66 M18 102 Q50 116 84 98" fill="none" stroke="#e8c45a" stroke-width="1.6" stroke-dasharray="2 3"/>' +
      orn +
      '<path class="star" d="M50 2 l3 6.4 7 .8 -5.2 4.8 1.4 7 -6.2-3.6 -6.2 3.6 1.4-7 -5.2-4.8 7-.8 z" fill="#ffd34d" stroke="#e0a800" stroke-width=".6"/>' +
      '<g class="xm-gift">' +
        '<rect x="4" y="116" width="30" height="22" rx="2" fill="#b3121f"/><rect x="17" y="116" width="4" height="22" fill="#ffd34d"/><rect x="4" y="124" width="30" height="4" fill="#ffd34d"/>' +
        '<path d="M19 116 q-8-9 -12-3 q2 5 12 3 q8-9 12-3 q-2 5-12 3z" fill="#ffd34d"/>' +
        '<rect x="62" y="120" width="34" height="18" rx="2" fill="#1d5fb8"/><rect x="77" y="120" width="4" height="18" fill="#f4f4f4"/><rect x="62" y="127" width="34" height="4" fill="#f4f4f4"/>' +
        '<path d="M79 120 q-7-8 -11-2 q2 4 11 2 q7-8 11-2 q-2 4-11 2z" fill="#f4f4f4"/>' +
        '<rect x="36" y="124" width="24" height="14" rx="2" fill="#f2c94c"/><rect x="46" y="124" width="4" height="14" fill="#b3121f"/>' +
        '<path d="M48 124 q-6-6 -9-1 q2 3 9 1 q6-6 9-1 q-2 3-9 1z" fill="#b3121f"/>' +
      '</g></svg>';
    if (!LS.get('xm_card2')) { w.classList.add('new'); var tip = document.createElement('div'); tip.className = 'xm-tip'; tip.textContent = 'یه کادو برات داریم 🎁'; w.appendChild(tip); }
    function open() { cardX(); w.classList.remove('new'); var t = w.querySelector('.xm-tip'); if (t) t.remove(); LS.set('xm_card2', '1'); try { clarity('event', 'xmas_card'); } catch (e) {} }
    w.addEventListener('click', open);
    w.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); } });
    document.body.appendChild(w);
  }

  /* greeting card */
  function cardX() {
    if (document.querySelector('.xm-ov')) return;
    var ov = document.createElement('div'); ov.className = 'xm-ov'; var fl = '';
    for (var i = 0; i < 18; i++) {
      var cx = (Math.random() * 380).toFixed(0), cy = (Math.random() * 520).toFixed(0), r = (3 + Math.random() * 5).toFixed(1), arms = '';
      for (var a = 0; a < 6; a++) arms += '<line x1="0" y1="0" x2="0" y2="-' + r + '" transform="rotate(' + a * 60 + ')"/>';
      fl += '<g transform="translate(' + cx + ' ' + cy + ')" stroke="#fff" stroke-width=".9" stroke-linecap="round" opacity="' + (.25 + Math.random() * .45).toFixed(2) + '">' + arms + '</g>';
    }
    ov.innerHTML = '<div class="xm-card" role="dialog" aria-modal="true" aria-label="کارت تبریک سال نو">' +
      '<svg class="rb" viewBox="0 0 380 520" preserveAspectRatio="none">' + fl + '</svg>' +
      '<button class="cl" type="button" aria-label="بستن">×</button>' +
      '<div class="in">' +
        '<div style="font-size:40px;line-height:1">🎄</div>' +
        '<div class="enx">Merry Christmas</div>' +
        '<div class="yr">2027</div>' +
        '<h3>کریسمس و سال نو میلادی مبارک!</h3>' +
        '<p>سالی پر از عشق، سلامتی و لحظه‌های قشنگ برات آرزو می‌کنیم.<br>ممنونیم که همراه جایدن هستی ✨</p>' +
        '<div class="sg">— JAYDEN —</div>' +
        '<a class="bt" href="jw-pei/">🎁 دیدن تخفیف‌های کریسمسی</a>' +
        '<button class="lt" type="button">بستن کارت</button>' +
      '</div></div>';
    document.body.appendChild(ov);
    requestAnimationFrame(function () { ov.classList.add('on'); });
    function close() { ov.classList.remove('on'); setTimeout(function () { ov.remove(); }, 260); }
    ov.addEventListener('click', function (e) { if (e.target === ov) close(); });
    ov.querySelector('.cl').onclick = close; ov.querySelector('.lt').onclick = close;
    document.addEventListener('keydown', function k(e) { if (e.key === 'Escape') { close(); document.removeEventListener('keydown', k); } });
  }

  /* crystal snowflakes: pre-rendered sprites, rotated while falling */
  function sprite(px) {
    var s = document.createElement('canvas'), d = px * 2 + 6; s.width = s.height = d;
    var g = s.getContext('2d'); g.translate(d / 2, d / 2);
    g.strokeStyle = 'rgba(255,255,255,.95)'; g.lineCap = 'round'; g.lineWidth = Math.max(1, px / 7);
    g.shadowColor = 'rgba(70,95,135,.75)'; g.shadowBlur = 2.5;
    for (var a = 0; a < 6; a++) {
      g.save(); g.rotate(a * Math.PI / 3);
      g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -px);
      var b1 = -px * .45, b2 = -px * .72, l1 = px * .3, l2 = px * .2;
      g.moveTo(0, b1); g.lineTo(-l1, b1 - l1); g.moveTo(0, b1); g.lineTo(l1, b1 - l1);
      g.moveTo(0, b2); g.lineTo(-l2, b2 - l2); g.moveTo(0, b2); g.lineTo(l2, b2 - l2);
      g.stroke(); g.restore();
    }
    g.beginPath(); g.arc(0, 0, Math.max(1, px / 6), 0, 6.283); g.fillStyle = 'rgba(255,255,255,.95)'; g.fill();
    return s;
  }
  function snow() {
    var c = document.createElement('canvas'); c.className = 'xm-snow'; c.setAttribute('aria-hidden', 'true');
    document.body.appendChild(c);
    var x = c.getContext('2d'), W, H, dpr = Math.min(2, window.devicePixelRatio || 1), F = [];
    var S = [sprite(5 * dpr), sprite(8 * dpr), sprite(11 * dpr)];
    function size() { W = innerWidth; H = innerHeight; c.width = W * dpr; c.height = H * dpr; x.setTransform(dpr, 0, 0, dpr, 0, 0); }
    size(); addEventListener('resize', size);
    var count = W < 700 ? 14 : 30;
    function flake(top) { var k = Math.random(); return { x: Math.random() * W, y: top ? -20 : Math.random() * H, sp: S[k < .55 ? 0 : k < .88 ? 1 : 2], s: .35 + Math.random() * .9, w: Math.random() * 6.28, rot: Math.random() * 6.28, vr: (Math.random() - .5) * .02, a: .45 + Math.random() * .35 }; }
    for (var j = 0; j < count; j++) F.push(flake(false));
    var last = 0, run = true;
    document.addEventListener('visibilitychange', function () { run = !document.hidden; if (run) { last = 0; requestAnimationFrame(tick); } });
    function tick(t) {
      if (!run) return;
      var dt = Math.min(50, t - (last || t)) / 16.7; last = t;
      x.clearRect(0, 0, W, H);
      for (var i = 0; i < F.length; i++) {
        var f = F[i]; f.w += .015 * dt; f.y += f.s * dt; f.x += Math.sin(f.w) * .5 * dt; f.rot += f.vr * dt;
        if (f.y > H + 20) { F[i] = flake(true); continue; }
        var sz = f.sp.width / dpr;
        x.save(); x.globalAlpha = f.a; x.translate(f.x, f.y); x.rotate(f.rot); x.drawImage(f.sp, -sz / 2, -sz / 2, sz, sz); x.restore();
      }
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
})();
