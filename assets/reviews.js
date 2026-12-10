(function () {
  var css = '.rv{padding:22px 0 8px}.rv-h{display:flex;align-items:flex-end;justify-content:space-between;gap:10px;margin-bottom:10px}.rv-h h2{font-size:22px;font-weight:800;margin-top:4px}.rv-n{text-align:left;line-height:1.2}.rv-n b{display:block;font-size:26px;font-weight:900;color:#d0101e}.rv-n small{font-size:11.5px;color:#777}' +
    '.rv-row{display:grid;grid-auto-flow:column;grid-template-rows:repeat(2,auto);grid-auto-columns:118px;gap:8px;overflow-x:auto;scrollbar-width:none;padding:4px 2px}.rv-row::-webkit-scrollbar{display:none}' +
    '.rvt{position:relative;border:0;padding:0;border-radius:12px;overflow:hidden;background:#eee;cursor:pointer;aspect-ratio:9/16;box-shadow:0 2px 8px rgba(0,0,0,.08)}.rvt img{width:100%;height:100%;object-fit:cover;display:block}.rvt i{position:absolute;bottom:6px;right:6px;font-style:normal;font-size:10.5px;font-weight:700;background:rgba(0,0,0,.62);color:#fff;padding:2px 7px;border-radius:999px}' +
    '.rv-more{display:flex;gap:8px;justify-content:center;margin-top:12px;flex-wrap:wrap}.rv-more button,.rv-more a{font:inherit;font-size:13px;font-weight:800;border-radius:999px;padding:9px 16px;cursor:pointer;text-decoration:none}.rv-more button{background:#111;color:#fff;border:0}.rv-more a{border:1px solid #ccc;color:#333}' +
    '.rvg{position:fixed;inset:0;z-index:998;background:#fff;overflow:auto;padding:0 12px 30px}.rvg[hidden]{display:none}.rvg-h{position:sticky;top:0;background:#fff;display:flex;justify-content:space-between;align-items:center;padding:14px 2px;z-index:2}.rvg-h b{font-size:17px}.rvg-h button{border:0;background:#eee;width:36px;height:36px;border-radius:50%;font-size:22px;cursor:pointer}' +
    '.rvg-y{display:flex;gap:6px;overflow-x:auto;padding-bottom:10px;position:sticky;top:62px;background:#fff;z-index:2}.rvg-y button{flex:none;font:inherit;font-size:12.5px;font-weight:700;border:1px solid #ddd;background:#fff;border-radius:999px;padding:6px 12px;cursor:pointer}.rvg-y button.on{background:#111;color:#fff;border-color:#111}' +
    '.rvg-l{display:grid;grid-template-columns:repeat(auto-fill,minmax(110px,1fr));gap:8px}.rvg-l h3{grid-column:1/-1;font-size:14px;margin:10px 0 0;color:#555}' +
    '.rvb{position:fixed;inset:0;z-index:999;background:rgba(0,0,0,.93);display:flex;align-items:center;justify-content:center}.rvb[hidden]{display:none}.rvb figure{margin:0;display:flex;flex-direction:column;align-items:center;gap:8px}.rvb img{max-height:86vh;max-width:94vw;border-radius:12px}.rvb figcaption{color:#fff;font-size:13px;font-weight:700;background:rgba(255,255,255,.12);padding:4px 12px;border-radius:999px}' +
    '.rvb>button{position:absolute;background:rgba(255,255,255,.15);color:#fff;border:0;width:44px;height:44px;border-radius:50%;font-size:26px;cursor:pointer;line-height:1;z-index:2}.rvx{top:14px;right:14px}.rvnx{left:10px;top:50%}.rvp{right:10px;top:50%}.rvb>span{position:absolute;top:24px;left:50%;transform:translateX(-50%);direction:ltr;color:#fff;font-size:12px;opacity:.75}' +
    '.rvmt{background:#111;color:#fff;grid-row:span 2;aspect-ratio:auto}.rvmt span{display:flex;flex-direction:column;align-items:center;gap:4px;font-size:22px;font-weight:900}.rvmt small{font-size:12px;font-weight:600;opacity:.8}.rvmt em{font-style:normal;font-size:12px;margin-top:8px;background:#d0101e;padding:5px 10px;border-radius:999px}' +
    '.rv-one{grid-template-rows:auto;grid-auto-columns:168px;gap:10px}.rv-one .rvt{border-radius:16px;box-shadow:0 6px 18px rgba(0,0,0,.12)}' +
    '.rv-grid{display:grid;grid-template-columns:repeat(6,1fr);gap:10px}.rv-grid .rvt{border-radius:14px}.rv2{padding-top:30px;scroll-margin-top:84px}' +
    '.rv-more a.rvgo{background:#111;color:#fff;border:0}' +
    '@media(max-width:900px){.rv-grid{grid-template-columns:repeat(3,1fr);gap:7px}}' +
    '.brv{max-width:1240px;margin:0 auto;padding:16px 14px 6px}.brv .rv-h h2{font-size:19px}' +
    '@media(max-width:700px){.rv-row{grid-auto-columns:98px}.rv-one{grid-auto-columns:142px}.rv-h h2{font-size:18px}.rv-n b{font-size:21px}}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  var fa = function (n) { return String(n).replace(/\d/g, function (d) { return '۰۱۲۳۴۵۶۷۸۹'[d]; }); };
  function ensure() {
    if (document.getElementById('rvb')) return;
    document.body.insertAdjacentHTML('beforeend', '<div class="rvb" id="rvb" role="dialog" aria-modal="true" hidden><button class="rvx" id="rvx" aria-label="بستن">×</button><button class="rvnx" id="rvnx" aria-label="بعدی">‹</button><figure><img id="rvi" alt="رضایت مشتری جایدن"><figcaption id="rvd"></figcaption></figure><button class="rvp" id="rvp" aria-label="قبلی">›</button><span id="rvc"></span></div>');
  }
  var L = [], k = 0;
  function sh(i) { k = (i + L.length) % L.length; var x = L[k]; $('rvi').src = x.u + '.webp'; $('rvd').textContent = x.d; $('rvc').textContent = (k + 1) + ' / ' + L.length; }
  function $(id) { return document.getElementById(id); }
  function open(list, i) { ensure(); L = list; sh(i); $('rvb').hidden = false; document.body.style.overflow = 'hidden'; }
  function close() { $('rvb').hidden = true; if ($('rvg') && !$('rvg').hidden) return; document.body.style.overflow = ''; }
  function wire() {
    ensure(); var b = $('rvb');
    $('rvx').onclick = close; $('rvnx').onclick = function () { sh(k + 1); }; $('rvp').onclick = function () { sh(k - 1); };
    b.addEventListener('click', function (e) { if (e.target === b) close(); });
    document.addEventListener('keydown', function (e) { if (b.hidden) return; if (e.key == 'Escape') close(); if (e.key == 'ArrowLeft') sh(k + 1); if (e.key == 'ArrowRight') sh(k - 1); });
    var x0 = null; b.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true }); b.addEventListener('touchend', function (e) { if (x0 === null) return; var dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 40) sh(dx > 0 ? k + 1 : k - 1); x0 = null; });
  }
  function tile(x, i, list) { var t = document.createElement('button'); t.className = 'rvt'; t.setAttribute('aria-label', 'رضایت مشتری ' + x.d); t.innerHTML = '<img loading="lazy" alt="" src="' + x.u + '.webp"><i>' + x.d + '</i>'; t.onclick = function () { open(list, i); }; return t; }
  function head(n, from, title) { return '<div class="rv-h"><div><span class="eb">HAPPY CUSTOMERS</span><h2>' + title + '</h2></div><div class="rv-n"><b>+' + fa(n) + '</b><small>رضایت ثبت‌شده از ' + fa(from) + '</small></div></div>'; }
  fetch('data/reviews.json?v=3').then(function (r) { return r.json(); }).then(function (D) {
    var all = D.items; wire();
    var row = $('rvrow');
    if (row) {
      if (location.hash === '#reviews') setTimeout(function () { $('rvall').click(); }, 0);
      $('rvn0').textContent = '+' + fa(D.n); $('rvn1').textContent = 'رضایت ثبت‌شده از ' + fa(D.from) + ' تا امروز';
      var byN = {}; all.forEach(function (x) { byN[+x.u.slice(-3)] = x; });
      var pick = function (a) { return (a || []).map(function (n) { return byN[n]; }).filter(Boolean); };
      var h1 = pick(D.h1), h2 = pick(D.h2); if (!h1.length) h1 = all.slice(0, 20);
      row.className = 'rv-row rv-one';
      h1.forEach(function (x, i) { row.appendChild(tile(x, i, h1)); });
      var gr = $('rvgrid'); if (gr) h2.forEach(function (x, i) { gr.appendChild(tile(x, i, h2)); });
      var mo = $('rvmore'); if (mo) mo.onclick = function (e) { e.preventDefault(); var t = $('revs2'); if (t) t.scrollIntoView({ behavior: 'smooth', block: 'start' }); };
      if ($('rvall')) $('rvall').textContent = 'مشاهدهٔ همهٔ ' + fa(D.n) + ' رضایت';
      var g = $('rvg');
      $('rvall').onclick = function () {
        var ys = []; all.forEach(function (x) { if (ys.indexOf(x.y) < 0) ys.push(x.y); });
        var yb = $('rvgy'); yb.innerHTML = '';
        function fill(y) {
          var l = $('rvgl'); l.innerHTML = ''; var cur = null; var list = y ? all.filter(function (x) { return x.y === y; }) : all;
          list.forEach(function (x, i) { var mo = x.d; if (mo !== cur) { cur = mo; var h = document.createElement('h3'); h.textContent = mo; l.appendChild(h); } l.appendChild(tile(x, i, list)); });
          [].forEach.call(yb.children, function (c) { c.classList.toggle('on', +c.dataset.y === (y || 0)); });
        }
        [0].concat(ys).forEach(function (y) { var c = document.createElement('button'); c.dataset.y = y; c.textContent = y ? fa(y) + ' (' + fa(all.filter(function (x) { return x.y === y; }).length) + ')' : 'همه (' + fa(all.length) + ')'; c.onclick = function () { fill(y); }; yb.appendChild(c); });
        fill(0); g.hidden = false; document.body.style.overflow = 'hidden';
      };
      $('rvgx').onclick = function () { g.hidden = true; document.body.style.overflow = ''; };
    }
    // brand pages
    var m = location.search.match(/[?&]b=([^&]+)/) || (window.JB ? [0, window.JB] : null); if (!m) return;
    var slug = decodeURIComponent(m[1]); var list = all.filter(function (x) { return x.b && x.b.indexOf(slug) >= 0; });
    if (!list.length) return;
    var top = slug === 'dyson';
    var sec = document.createElement('section'); sec.className = 'brv'; sec.innerHTML = head(list.length, list[list.length - 1].y, top ? 'رضایت مشتریان دایسون' : 'خریداران ما از جایدن') + '<div class="rv-row" style="grid-template-rows:auto"></div>';
    var r2 = sec.querySelector('.rv-row'); list.forEach(function (x, i) { r2.appendChild(tile(x, i, list)); });
    var tries = 0; (function place() {
      var coll = document.getElementById('coll') || document.getElementById('list');
      if (!coll && tries++ < 40) return setTimeout(place, 150);
      if (top) { var anchor = document.getElementById('setsbox') || coll; anchor && anchor.parentNode.insertBefore(sec, anchor); }
      else { (coll && coll.parentNode || document.body).insertBefore(sec, coll ? coll.nextSibling : null); }
    })();
  }).catch(function () { var s = $('revs'); if (s) s.hidden = true; });
})();
