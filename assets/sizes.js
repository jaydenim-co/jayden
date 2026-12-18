/* JAYDEN size charts: shows the brand's own size chart (in cm) under each product's sizes.
   Data: data/sizecharts.json = { charts: {id: {t, h:[], r:[[]], n?}}, map: {brandSlug: {catId|g:num|g:txt|*: chartId|@alias}}, br: {@alias: {brandName|*: chartId}} } */
(function () {
  var D = null, L = null, FA = '۰۱۲۳۴۵۶۷۸۹';
  function fa(s) { return String(s).replace(/\d/g, function (d) { return FA[d]; }); }
  function load() {
    if (!L) L = fetch('data/sizecharts.json?v=' + (window.JSZV || ''), { cache: 'no-cache' }).then(function (r) { return r.json(); }).then(function (d) { D = d; }).catch(function () { D = {}; });
    return L;
  }
  function pick(p, slug) {
    var m = (D.map || {})[slug]; if (!m) return null;
    var c = p._c || {}, g = c.g || '', num = p.z && /^\d/.test(p.z[0]);
    var v = p.sc || m[c.id], rl = m['~' + g] || m['~'];
    if (!v && rl) for (var i = 0; i < rl.length; i++) if (new RegExp(rl[i][0], 'i').test(p.b || '')) { v = rl[i][1]; break; }
    v = v || m[g + ':' + (num ? 'num' : 'txt')] || m['*'];
    if (v && v.charAt(0) === '@') { var b = (D.br || {})[v] || {}; v = b[p.br] || b['*']; }
    return v && D.charts && D.charts[v] ? D.charts[v] : null;
  }
  function css() {
    if (document.getElementById('jsz-css')) return;
    var s = document.createElement('style'); s.id = 'jsz-css';
    s.textContent = '.jsz-btn{display:inline-flex;align-items:center;gap:6px;margin:10px 0 2px;padding:8px 14px;border:1px solid #c9a227;border-radius:999px;background:#fffaf0;color:#15130f;font:inherit;font-size:13px;font-weight:700;cursor:pointer}' +
      '.jsz-ov{position:fixed;inset:0;background:rgba(0,0,0,.55);z-index:2147483000;display:flex;align-items:flex-end;justify-content:center}' +
      '.jsz-sh{background:#fff;color:#15130f;width:100%;max-width:720px;max-height:86vh;overflow:auto;border-radius:18px 18px 0 0;padding:18px 14px 24px;direction:rtl;box-shadow:0 -8px 30px rgba(0,0,0,.25)}' +
      '@media(min-width:760px){.jsz-ov{align-items:center}.jsz-sh{border-radius:18px}}' +
      '.jsz-hd{display:flex;align-items:flex-start;justify-content:space-between;gap:10px;margin-bottom:6px}.jsz-hd b{font-size:15px;line-height:1.6}' +
      '.jsz-x{border:0;background:#f2efe8;border-radius:50%;width:32px;height:32px;font-size:18px;cursor:pointer;flex:none}' +
      '.jsz-u{font-size:12px;color:#7a6a3a;margin-bottom:10px}' +
      '.jsz-tw{overflow-x:auto;-webkit-overflow-scrolling:touch;border:1px solid #eee;border-radius:10px}' +
      '.jsz-t{border-collapse:collapse;width:100%;font-size:13px;direction:ltr;text-align:center;white-space:nowrap}' +
      '.jsz-t th{background:#15130f;color:#f1d27a;padding:9px 8px;font-weight:700;position:sticky;top:0}' +
      '.jsz-t td{padding:8px;border-top:1px solid #f0ece2}.jsz-t tr:nth-child(even) td{background:#faf8f3}.jsz-t td:first-child{font-weight:700}' +
      '.jsz-t tr.on td{background:#fff3cf}' +
      '.jsz-n{font-size:12px;color:#555;margin-top:10px;line-height:1.8}';
    document.head.appendChild(s);
  }
  function open(ch, p) {
    css();
    var ov = document.createElement('div'); ov.className = 'jsz-ov';
    var sh = document.createElement('div'); sh.className = 'jsz-sh'; ov.appendChild(sh);
    var hd = document.createElement('div'); hd.className = 'jsz-hd';
    var t = document.createElement('b'); t.textContent = ch.t; hd.appendChild(t);
    var x = document.createElement('button'); x.className = 'jsz-x'; x.type = 'button'; x.textContent = '×'; x.setAttribute('aria-label', 'بستن'); hd.appendChild(x);
    sh.appendChild(hd);
    var u = document.createElement('div'); u.className = 'jsz-u'; u.textContent = ch.u || 'همهٔ اندازه‌ها به سانتی‌متر است · جدول رسمی خود برند'; sh.appendChild(u);
    var tw = document.createElement('div'); tw.className = 'jsz-tw';
    var tb = document.createElement('table'); tb.className = 'jsz-t';
    var tr = document.createElement('tr'); ch.h.forEach(function (h) { var th = document.createElement('th'); th.textContent = h; tr.appendChild(th); });
    var th0 = document.createElement('thead'); th0.appendChild(tr); tb.appendChild(th0);
    var bd = document.createElement('tbody'), zs = {};
    (p.z || []).forEach(function (z) { z = String(z).trim().toUpperCase(); zs[z] = 1; var f = z.split(/[\s(]/)[0]; zs[f] = 1; zs[f.replace(/^(\d+(\.\d+)?)(M|W|US)$/, '$1')] = 1; zs[z.replace(/^(\d+(\.\d+)?)\s*(M|W|US)$/, '$1')] = 1; });
    ch.r.forEach(function (r) {
      var row = document.createElement('tr');
      if (zs[String(r[0]).toUpperCase()]) row.className = 'on';
      r.forEach(function (v) { var td = document.createElement('td'); td.textContent = v; row.appendChild(td); });
      bd.appendChild(row);
    });
    tb.appendChild(bd); tw.appendChild(tb); sh.appendChild(tw);
    if (ch.n) { var n = document.createElement('div'); n.className = 'jsz-n'; n.textContent = ch.n; sh.appendChild(n); }
    var n2 = document.createElement('div'); n2.className = 'jsz-n'; n2.textContent = 'ردیف‌های رنگی = سایزهای موجود این محصول. اگر بین دو سایز هستید، قبل از سفارش در دایرکت یا واتساپ بپرسید.'; sh.appendChild(n2);
    function close() { ov.remove(); document.removeEventListener('keydown', esc); }
    function esc(e) { if (e.key === 'Escape') close(); }
    x.onclick = close; ov.onclick = function (e) { if (e.target === ov) close(); }; document.addEventListener('keydown', esc);
    document.body.appendChild(ov);
    try { clarity('event', 'size_chart'); } catch (e) {}
  }
  window.jaydenSZ = function (p, slug) {
    var w = document.getElementById('szwrap'); if (!w) return;
    var old = document.getElementById('jsz-b'); if (old) old.remove();
    w._jp = p; if (!p || !p.z || !p.z.length) return;
    load().then(function () {
      if (w._jp !== p) return;
      var ch = pick(p, slug); if (!ch) return;
      var o = document.getElementById('jsz-b'); if (o) o.remove();
      css();
      var b = document.createElement('button'); b.type = 'button'; b.id = 'jsz-b'; b.className = 'jsz-btn';
      b.textContent = '📏 جدول سایز (سانتی‌متر)';
      b.onclick = function () { open(ch, p); };
      w.appendChild(b);
    });
  };
})();
