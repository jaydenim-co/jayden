(function(){var s=document.createElement('script');s.src='assets/xmas.js?v=6';s.defer=true;document.head.appendChild(s);})();
(function () {
  var C = window.JAYDEN;
  var FA = '۰۱۲۳۴۵۶۷۸۹';
  var fa = function (n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '٬').replace(/\d/g, function (d) { return FA[d]; }); };
  var fn = function (n) { return String(n).replace(/\d/g, function (d) { return FA[d]; }); };
  var $ = function (id) { return document.getElementById(id); };
  var LQS = location.search + (window.JQ ? (location.search ? '&' : '?') + String(window.JQ).replace(/^\?/, '') : '');
  var slug = new URLSearchParams(LQS).get('b') || window.JB || 'jwpei';
  var DATA, FULL = false, cat = null, colf = null, pmin = null, pmax = null, query = '', shown = 0, pool = [], byCode = {}, byGroup = {};
  var PAGE = 40, io, V2 = false;
  var DMIN = (C.deal && C.deal.min) || 25000000, CART = [], DEAL = false;

  var ICON_WA = '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20l1.3-3.9A8 8 0 1 1 8 19z"/></svg>';
  var ICON_IG = '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".8" fill="currentColor"/></svg>';

  function el(tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }

  var qs = (LQS.match(/[?&]s=([a-z]+)/) || [])[1]; if (qs) { var bk = document.querySelector('.top .back, a.back'); var ls = (LQS.match(/[?&]ls=([a-z]+)/) || [])[1]; if (bk) bk.href = (qs === 'deal' || slug === 'watches') ? './' : './#' + qs; var SC = (C.sections || []).filter(function (x) { return x.id === qs; })[0], sm = document.querySelector('.bar2 small'); if (SC && sm) sm.innerHTML = '<a class="crumb" href="./#' + qs + '">بخش ' + SC.fa + '</a>'; }
  var group = '', sortBy = '', BR = (C.brands || []).filter(function (b) { return b.slug === slug; })[0] || {};

  function getData(n) {
    return fetch('data/' + slug + '.json' + (n ? '?r=' + Date.now() : ''), { cache: n ? 'reload' : 'no-cache' }).then(function (r) { if (!r.ok) throw 0; return r.json(); }).then(function (d) { if (!d || !d.cats) throw 0; return d; })
      .catch(function (e) { if (n >= 3) throw e; $('list').innerHTML = '<div class="empty">در حال بارگذاری… لطفاً چند لحظه صبر کنید</div>'; return new Promise(function (ok) { setTimeout(ok, 1200 * (n + 1)); }).then(function () { return getData(n + 1); }); });
  }
  if ((C.expired || {})[slug]) { $('list').innerHTML = '<div class="empty">⏰ حراج این بخش به پایان رسید.<br><a class="retry" href="./" style="display:inline-flex;align-items:center;text-decoration:none">بازگشت به صفحه اصلی</a></div>'; return; }
  if (slug === 'watches' || slug === 'nordbeauty') document.body.classList.add('iswatch');
  /* a product link carries its own product, so the page is ready before the whole brand file arrives */
  var FIRST = window.JPD && window.JPD.p;
  if (FIRST && window.jaydenLive(FIRST)) setTimeout(function () { if (FULL) return; var c = window.JPD.c; c.items = [FIRST]; FIRST._c = c; FIRST.u = FIRST.u || location.pathname.split('/')[2]; DATA = { brand: window.JPD.n, url: window.JPD.u, cats: [c] }; byCode[FIRST.k] = FIRST; openP(FIRST, true); }, 0);
  getData(0).then(function (d) {
    if (FIRST) delete FIRST._j;
    if (FIRST) d.cats.forEach(function (c) { c.items = c.items.map(function (i) { return i.k === FIRST.k ? Object.assign(FIRST, i) : i; }); });
    FULL = true;
    d.cats.forEach(function (c) { c.items = c.items.filter(window.jaydenLive); });
    var FL = C.flash; if (FL && FL.brand === slug && new Date(FL.end).getTime() > Date.now()) { var FM = {}; FL.items.forEach(function (x) { FM[x.k] = x.f; }); d.cats.forEach(function (c) { c.items.forEach(function (p) { if (FM[p.k]) { p.f2 = p.f; p.f = FM[p.k]; p.fl = 1; } }); }); } d.cats = d.cats.filter(function (c) { return c.items.length; });
    DATA = d;
    if (!window.JB) document.title = 'JAYDEN · ' + d.brand;
    $('bname').textContent = BR.name || d.brand;
    if (BR.font) $('bname').classList.add(BR.font);
    if (BR.tag) $('bname').insertAdjacentHTML('beforeend', '<small class="btag">' + BR.tag + '</small>');
    if (BR.badge) { $('bname').insertAdjacentHTML('beforeend', ' <i class="prem">' + BR.badge + '</i>'); }
    if (BR.note) { $('bnote').textContent = BR.note; $('bnote').hidden = false; }
    if (BR.deal) { document.querySelector('.top').insertAdjacentHTML('beforeend', '<div class="bsticky bdeal">🔥 تخفیف تا ۷۰٪ · فقط <b class="jcd" data-cd="1"></b> مانده<small>حداقل فاکتور این بخش ' + fa(DMIN) + ' تومان · چند محصول را به سبد اضافه کنید</small></div>'); DEAL = true; document.body.classList.add('isdeal'); if ($('fpanel')) { $('fpanel').hidden = false; } if ($('fbtn')) $('fbtn').style.display = 'none'; var ch0 = $('chips'); if (ch0) { ch0.insertAdjacentHTML('beforebegin', '<div class="dl-ask">می‌خواهید تخفیف <b>۷۰٪</b> روی چه چیزی ببینید؟</div>'); ch0.insertAdjacentHTML('afterend', '<div class="dl-min">⚠️ برای ثبت سفارش از بخش «تا ۷۰٪ تخفیف»، جمع فاکتور باید <b>بالای ۲۵ میلیون تومان</b> باشد. محصولات را به سبد اضافه کنید.</div>'); } var cdf = function () { document.querySelectorAll('[data-cd]').forEach(function (e) { e.textContent = window.jaydenCD(); }); }; cdf(); setInterval(cdf, 1000); }
    if (BR.cd && new Date(BR.cd).getTime() > Date.now()) { document.querySelector('.top').insertAdjacentHTML('beforeend', '<div class="bsticky bdeal">🔥 ' + (BR.cdt || 'حراج ویژه') + ' · فقط <b data-bcd="1"></b> مانده</div>'); var cdb = function () { document.querySelectorAll('[data-bcd]').forEach(function (e) { e.textContent = window.jaydenCD(BR.cd); }); }; cdb(); setInterval(cdb, 1000); }
    if (BR.sticky) { document.querySelector('.top').insertAdjacentHTML('beforeend', '<div class="bsticky" id="bsticky"></div>'); $('bsticky').textContent = '✦ ' + BR.sticky; }
    if (BR.promo) document.querySelector('.bar2').insertAdjacentHTML('afterend', '<div class="bpromo">🔥 ' + BR.promo + '</div>');
    if (BR.deal && d.fams) {
      d.cats.forEach(function (c) { c.items.forEach(function (p) { p._c = c; byCode[p.k] = p; }); });
      var FB = new URLSearchParams(LQS).get('fb'), FM = d.fams.filter(function (x) { return x.id === FB; })[0];
      if (!FM) { dealBrands(d); return; }
      d.cats = d.cats.map(function (c) { return { id: c.id, fa: c.fa, g: c.g, items: c.items.filter(function (i) { return i.fm === FB; }) }; }).filter(function (c) { return c.items.length; });
      d.groups = d.groups.filter(function (g) { return d.cats.some(function (c) { return c.g === g.id; }); });
      $('bname').textContent = FM.n; document.title = 'JAYDEN · ' + FM.n + ' · ۷۰٪';
      var bk2 = document.querySelector('.top .back, a.back'); if (bk2) bk2.href = 'brand.html?b=deal70&s=deal';
    }
    d.cats.forEach(function (c) { c.items.forEach(function (p) { p._c = c; byCode[p.k] = p; var gk = (p.br || '') + '|' + p.b; (byGroup[gk] = byGroup[gk] || []).push(p); }); });
    if (DEAL) cartInit();
    var tabs = $('tabs');
    if (d.lines) {
      var qln = (LQS.match(/[?&]ln=([a-z]+)/) || [])[1];
      line = d.lines.some(function (x) { return x.id === qln; }) ? qln : d.lines[0].id;
      var lb = el('div', 'lines'); lb.id = 'lines';
      d.lines.forEach(function (x) {
        var bt = el('button', 'ln-' + x.id); bt.type = 'button'; bt.innerHTML = '<b></b><i></i><small></small>';
        bt.querySelector('b').textContent = x.t; bt.querySelector('i').textContent = x.s; bt.querySelector('small').textContent = x.fa;
        bt.onclick = function () { if (line === x.id) return; line = x.id; lineUI(); tabLabels(); setGroup(group); window.scrollTo({ top: 0 }); try { clarity('event', 'line_' + x.id); } catch (e) {} };
        x.btn = bt; lb.appendChild(bt);
      });
      $('chips2').insertAdjacentElement('afterend', lb); if (d.lines.some(function (x) { return x.hd; })) lb.style.display = 'none'; lineUI();
      if (d.lines.some(function (x) { return x.hd; })) {
        var of = el('div', 'offers'); of.id = 'offers';
        d.lines.forEach(function (x) {
          if (!x.hd) return;
          var o = el('button', 'offer of-' + x.id); o.type = 'button';
          o.innerHTML = '<div class="ot"><i></i><b></b><span></span><em>مشاهده محصولات ←</em></div><div class="oi"></div>';
          o.querySelector('i').textContent = x.t + ' · ' + x.s; o.querySelector('b').textContent = x.hd; o.querySelector('span').textContent = x.sub || '';
          (x.img || []).slice(0, 3).forEach(function (u) { var im = document.createElement('img'); im.loading = 'lazy'; im.alt = ''; im.src = u; o.querySelector('.oi').appendChild(im); });
          o.onclick = function () { line = x.id; lineUI(); tabLabels(); setGroup(group); var L = $('list'); if (L) window.scrollTo({ top: L.getBoundingClientRect().top + window.scrollY - 160, behavior: 'smooth' }); try { clarity('event', 'offer_' + x.id); } catch (e) {} };
          of.appendChild(o);
        });
        var LS = $('list'); LS.parentNode.insertBefore(of, LS);
      }
    }
    (d.groups || []).forEach(function (g) {
      var n = d.cats.filter(function (c) { return c.g === g.id; }).reduce(function (s, c) { return s + c.items.length; }, 0);
      if (!n) return;
      var b = el('button'); b.setAttribute('role', 'tab'); b.dataset.g = g.id;
      b.onclick = function () { setGroup(g.id); };
      g.btn = b; tabs.appendChild(b);
    });
    tabLabels();
    if (BR.ui !== 'v1' && !DEAL) v2Layout();
    var m = location.hash.match(/p=([^&]+)/), hp = (m && byCode[decodeURIComponent(m[1])]) || (window.JP && byCode[window.JP]) || null;
    if (d.url && /brand\.html$/.test(location.pathname)) { try { history.replaceState(null, '', brandURL() + (hp ? '' : location.hash)); } catch (e) {} }
    var qg = (LQS.match(/[?&]g=([a-z]+)/) || [])[1], okg = d.groups && d.groups.some(function (x) { return x.id === qg; });
    if (hp && d.lines && lnOf(hp._c) !== line) { line = lnOf(hp._c); lineUI(); tabLabels(); }
    setGroup(hp && hp._c.g ? hp._c.g : (d.groups ? (okg ? qg : d.groups[0].id) : ''));
    if (hp) { if (cur === hp) extras(hp); else openP(hp, true); var hpp = pPath(hp); if (hpp && location.pathname !== hpp) { try { history.replaceState(null, '', hpp); } catch (e) {} } }
  }).catch(function (e) { try { console.error(e); } catch (x) {} $('list').innerHTML = '<div class="empty">اینترنت ضعیف است و کاتالوگ بارگذاری نشد.<br><button type="button" class="retry" onclick="location.reload()">تلاش دوباره</button></div>'; try { clarity('event', 'load_fail'); } catch (e) {} });

  var line = null;
  function lnOf(c) { return c.ln || (DATA.lines ? DATA.lines[0].id : null); }
  function cats() { return DATA.cats.filter(function (c) { return (!group || c.g === group) && (!line || lnOf(c) === line); }); }
  function lineUI() { (DATA.lines || []).forEach(function (x) { x.btn.classList.toggle('on', x.id === line); x.btn.setAttribute('aria-pressed', x.id === line ? 'true' : 'false'); }); [].forEach.call(document.querySelectorAll('.offer'), function (o) { o.classList.toggle('on', o.classList.contains('of-' + line)); }); document.body.setAttribute('data-ln', line || ''); }
  var GI = {
    f: '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="24" cy="11" r="6"/><path d="M18 9.5c1.5-4 10.5-4 12 0"/><path d="M19.5 20h9l6 16h-21z"/><path d="M21 36v7M27 36v7"/><path d="M19.5 21l-4 9M28.5 21l4 9"/></svg>',
    m: '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="24" cy="10.5" r="6"/><path d="M17.5 19.5h13a3 3 0 0 1 3 3V33h-3.5v11h-12V33h-3.5V22.5a3 3 0 0 1 3-3z"/><path d="M24 33v11"/></svg>',
    k: '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="24" cy="15" r="7"/><path d="M15 44v-9a9 9 0 0 1 18 0v9"/></svg>'
  };
  function gIcon(g) { var id = g.id, t = g.fa || ''; var k = /^(w|f|women|female)$/.test(id) || /زن|دختر|بانو/.test(t) ? 'f' : (/^(m|men|male)$/.test(id) || /مرد|پسر|آقا/.test(t) ? 'm' : 'k'); return '<span class="gi">' + GI[k] + '</span>'; }
  function v2Layout() {
    V2 = true; document.body.classList.add('v2');
    var L = $('list'), co = el('section', 'coll'); co.id = 'coll';
    var sb = el('div', 'setsbox'); sb.id = 'setsbox';
    L.parentNode.insertBefore(sb, L); L.parentNode.insertBefore(co, L);
    var hd = el('div', 'c-h'); var nb = JD.N.b[slug], ttl = el('div', 'j j-in j-bt'), SG = { women: 'w', men: 'm', kids: 'k', beauty: 'b' }[qs];
    ttl.innerHTML = '<nav class="j-crumb" aria-label="مسیر"><a href="/" aria-label="خانه">' + JD.ic.home + '</a>' + (SG ? '/ <a href="' + JD.url(SG) + '">' + JD.G[SG] + '</a>' : '') + '/ <a href="/#brandsaz">برندها</a> / <span>' + (nb ? JD.bn(slug) : JD.esc(BR.fa || BR.name || DATA.brand)) + '</span></nav><div class="j-lh"><h1>' + (nb ? JD.bn(slug) : JD.esc(BR.fa || BR.name || DATA.brand)) + '</h1></div>' + (BR.note ? '<p class="j-mut">' + JD.esc(BR.note) + '</p>' : '') + (BR.sticky ? '<p class="j-note">' + JD.esc(BR.sticky) + '</p>' : '');
    var bnr = { ralphlauren: 'rl2', coach: 'coach', on: 'on2', michaelkors: 'mk4', karllagerfeld: 'karl', dyson: 'dyson', offwhite: 'ow1', versace: 'versace1', fendi: 'fendi1', calvinklein: 'ck1', nike: 'nike2', veja: 'veja2', chiaraferragni: 'cf', luxbrands: 'ow1', stock: 'stock' }[slug];
    if (bnr && !(DATA.feat && DATA.feat.bn)) ttl.insertAdjacentHTML('beforeend', '<picture class="j-lb"><source media="(max-width:700px)" srcset="img/bnr/' + bnr + '-m.webp"><img src="img/bnr/' + bnr + '.webp" alt="" width="1600" height="667"></picture>');
    document.querySelector('.stick').insertAdjacentElement('afterend', ttl);
    hd.appendChild($('tabs')); co.appendChild(hd);
    var useCat = !DATA.types;
    if (useCat) { co.appendChild($('chips')); $('chips').classList.add('ctabs', 'cimg'); $('chips2').style.display = 'none'; document.body.classList.add('v2cat'); } else co.appendChild($('chips2'));
    var t2 = document.querySelector('.tools2'); t2.insertBefore($('fbtn'), t2.firstChild); co.appendChild(t2);
    var SO = $('sort');
    var r2 = el('div', 'c-r'); r2.appendChild($('count')); co.appendChild(r2);
    var sw = el('label', 'sortw'); sw.innerHTML = '<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M7 4v16M7 20l-3-3M7 20l3-3M17 20V4M17 4l-3 3M17 4l3 3"/></svg>'; sw.appendChild(SO); t2.appendChild(sw);
    var gv = el('div', 'j j-gv'); gv.innerHTML = '<button type="button" data-c="4" aria-label="۴ ستون">' + JD.ic.g4 + '</button><button type="button" data-c="6" aria-label="۶ ستون">' + JD.ic.g6 + '</button>'; t2.appendChild(gv);
    var setC = function (n) { document.documentElement.style.setProperty('--c', n); [].forEach.call(gv.children, function (b) { b.classList.toggle('on', +b.dataset.c === n); b.onclick = function () { JD.save('jd-cols', +b.dataset.c); setC(+b.dataset.c); }; }); }; setC(JD.load('jd-cols', 4));
    var so = SO.querySelector('option[value=""]'); if (so) so.textContent = 'مرتب‌سازی';
    [].forEach.call(SO.options, function (o) { if (o.value === 'asc') o.textContent = 'ارزان‌ترین'; if (o.value === 'desc') o.textContent = 'گران‌ترین'; });
    var hasB2 = DATA.cats.some(function (c) { return c.items.some(function (p) { return p.b2; }); });
    co.appendChild(el('div', 'c-note', (hasB2 ? 'قیمت خرید دو محصول روی کارت‌ها مشخص است. ' : '') + 'تأیید قیمت و موجودی از طریق دایرکت یا واتساپ.'));
    var stk = el('div', 'c-stk'); stk.appendChild(t2); stk.appendChild($('fact')); stk.appendChild($('fpanel'));
    co.insertBefore(stk, r2);
    co.appendChild(L); L.classList.add('j');
    var setH = function () { var n = $('nav'), h = n && n.offsetHeight ? n : document.querySelector('.j-top'); document.documentElement.style.setProperty('--sth', (h ? h.offsetHeight : 0) + 'px'); };
    setH(); window.addEventListener('resize', setH); window.addEventListener('scroll', function () { setH(); stk.classList.toggle('stuck', stk.getBoundingClientRect().top <= parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--sth')) + 1); }, { passive: true });
    $('fpanel').insertBefore($('ftyph'), $('fpanel').firstChild); $('ftyph').style.display = 'none';
    (DATA.groups || []).forEach(function (g) { if (g.btn) g.btn.innerHTML = '<span class="gt"></span>', g.btn.querySelector('.gt').textContent = g.fa; });
  }
  function tabLabels() {
    (DATA.groups || []).forEach(function (g) {
      if (!g.btn) return;
      var n = DATA.cats.filter(function (c) { return c.g === g.id && (!line || lnOf(c) === line); }).reduce(function (s, c) { return s + c.items.length; }, 0);
      if (V2) { g.btn.textContent = g.fa; return; }
      g.btn.innerHTML = gIcon(g) + '<span class="gt"></span><small class="gn"></small>'; g.btn.querySelector('.gt').textContent = g.fa; g.btn.querySelector('.gn').textContent = fn(n) + ' محصول';
    });
  }
  function setGroup(g) {
    group = g; cat = null; typ = null; colf = null; pmin = null; pmax = null; szf.length = 0; brf.length = 0;
    (DATA.groups || []).forEach(function (x) { x.btn.setAttribute('aria-selected', x.id === g ? 'true' : 'false'); });
    var chips = $('chips'); chips.innerHTML = '';
    var cs = cats();
    if (cs.length > 1) {
      var total = cs.reduce(function (s, c) { return s + c.items.length; }, 0);
      var all = el('button', 'on'); all.innerHTML = 'همه <small></small>'; all.querySelector('small').textContent = fn(total);
      if (V2) ciCard(all, 'همه', total, cs.map(function (c) { return ciPic(c.items); }));
      all.onclick = function () { pickCat(null, all); }; chips.appendChild(all);
      cs.forEach(function (c) {
        var b = el('button'); b.innerHTML = '<span></span> <small></small>';
        b.firstChild.textContent = c.fa; b.querySelector('small').textContent = fn(c.items.length);
        if (V2) ciCard(b, c.fa, c.items.length, [ciPic(c.items)]);
        b.onclick = function () { pickCat(c, b); fOpen(false); }; chips.appendChild(b);
      });
    }
    render();
  }
  /* category cards with a sample photo (brand pages, v2 layout) */
  function ciPic(items) { var c = items.filter(function (x) { return x.i && x.i.length; }), top = c.filter(function (x) { return !x.oos; }).slice(0, 10); if (!top.length) top = c.slice(0, 1); var p = top.reduce(function (a, x) { return !a || (+x.f || 0) > (+a.f || 0) ? x : a; }, null); return p ? p.i[0] : null; }
  function ciCard(b, name, n, pics) {
    pics = pics.filter(Boolean);
    b.className = (b.className ? b.className + ' ' : '') + 'ci'; b.innerHTML = '';
    var ph = el('span', 'ci-ph' + (pics.length > 1 ? ' ci-4' : ''));
    pics.slice(0, pics.length > 1 ? 4 : 1).forEach(function (u) { var im = document.createElement('img'); im.loading = 'lazy'; im.decoding = 'async'; im.alt = ''; im.src = u; ph.appendChild(im); });
    if (!pics.length) ph.classList.add('ci-0');
    b.appendChild(ph); b.appendChild(el('span', 'ci-nm', name)); b.appendChild(el('small', 'ci-n', fn(n) + ' مدل'));
    b.setAttribute('aria-label', name + ' · ' + fn(n) + ' مدل');
  }
  function pickCat(c, btn) {
    if (/m=/.test(location.hash)) history.replaceState(null, '', location.pathname + location.search);
    cat = c; typ = null;
    try { if (c) { clarity('event', 'category'); clarity('set', 'category', slug + ':' + (btn.textContent || '').replace(/[\d۰-۹\s]+$/, '').trim()); } } catch (e) {}
    [].forEach.call($('chips').children, function (b) { b.classList.toggle('on', b === btn); });
    render(); window.scrollTo({ top: 0 });
  }

  var QSYN = {
    'کیف پول': 'wallet|card case|cardholder|card holder|zip around|billfold', 'کیف دستی': 'tote|satchel|handbag|top handle|top-handle', 'کیف دوشی': 'shoulder|hobo|tote', 'کیف کمری': 'belt bag|waist|sling', 'کیف کراس': 'crossbody|cross body|messenger|camera',
    'کیف': 'bag|tote|crossbody|satchel|backpack|clutch|purse|shoulder|hobo|pouch|wristlet|carryall|messenger|duffle|duffel|bucket', 'کوله': 'backpack|rucksack', 'ساک': 'duffle|duffel|weekender|travel|holdall',
    'کفش': 'shoe|sneaker|trainer|boot|loafer|sandal|pump|flat|mule|slide|heel|clog|slipper|runner|mary jane|oxford|derby', 'کتانی': 'sneaker|trainer|runner|running|shoe|court', 'اسنیکر': 'sneaker|trainer',
    'بوت': 'boot|bootie', 'چکمه': 'boot', 'نیم بوت': 'ankle|bootie|chelsea', 'صندل': 'sandal|slide|thong|espadrille', 'دمپایی': 'slide|flip|slipper|mule|clog', 'پاشنه': 'heel|pump', 'لوفر': 'loafer|moccasin', 'کالج': 'loafer|flat|ballet',
    'ساعت': 'watch', 'عینک': 'sunglass|eyewear|glasses', 'کمربند': 'belt', 'کلاه': 'cap|hat|beanie', 'شال': 'scarf|wrap', 'دستبند': 'bracelet|bangle', 'گردنبند': 'necklace|pendant', 'گوشواره': 'earring', 'انگشتر': 'ring',
    'کاپشن': 'jacket|puffer|down|parka|bomber|coat|gilet|vest', 'پافر': 'puffer|down|quilted', 'پالتو': 'coat|trench|overcoat', 'بارانی': 'trench|rain', 'ژاکت': 'cardigan|sweater|knit', 'بافت': 'knit|sweater|cardigan|jumper|pullover',
    'هودی': 'hoodie|hooded', 'سویشرت': 'sweatshirt|hoodie|crewneck', 'تیشرت': 't-shirt|tee|t shirt', 'پولو': 'polo', 'پیراهن': 'shirt|dress|blouse', 'شومیز': 'blouse|shirt', 'بلوز': 'blouse|top', 'تاپ': 'top|tank|cami',
    'لباس': 'dress|gown', 'شلوار': 'pant|trouser|jean|jogger|chino|legging', 'جین': 'jean|denim', 'گرمکن': 'jogger|track|sweatpant', 'دامن': 'skirt', 'شورت': 'short', 'مایو': 'swim|bikini', 'ست': 'set',
    'مشکی': 'black|noir|nero', 'سیاه': 'black', 'سفید': 'white|optic|chalk|blanc', 'قهوه ای': 'brown|tan|cognac|chocolate|mocha|chestnut|walnut|saddle|caramel|luggage|espresso|coffee', 'قهوه‌ای': 'brown|tan|cognac|chocolate|mocha|chestnut|walnut|saddle|caramel|luggage|espresso|coffee',
    'کرم': 'cream|vanilla|ivory|ecru|beige|bone|off white|off-white|chalk|sand|oat', 'بژ': 'beige|sand|camel|taupe|nude|khaki|oat|stone', 'صورتی': 'pink|blush|rose|fuchsia|magenta|powder', 'قرمز': 'red|scarlet|crimson|cherry', 'زرشکی': 'burgundy|wine|merlot|bordeaux|maroon|oxblood|cherry',
    'آبی': 'blue|navy|denim|cobalt|sky|azure|indigo', 'سرمه ای': 'navy|midnight|marine', 'سرمه‌ای': 'navy|midnight|marine', 'سبز': 'green|olive|khaki|sage|emerald|mint|forest|moss', 'طوسی': 'grey|gray|graphite|charcoal|heather|stone|smoke', 'خاکستری': 'grey|gray|charcoal|graphite|heather',
    'طلایی': 'gold', 'نقره ای': 'silver', 'نقره‌ای': 'silver', 'بنفش': 'purple|lilac|lavender|violet|plum', 'یاسی': 'lilac|lavender', 'زرد': 'yellow|lemon|mustard', 'نارنجی': 'orange|apricot|coral', 'شتری': 'camel|tan', 'چرم': 'leather', 'جیر': 'suede'
  };
  var QKEYS = Object.keys(QSYN).sort(function (a, b) { return b.length - a.length; });
  var QRX = {}; QKEYS.forEach(function (k) { QRX[k] = new RegExp(QSYN[k]); });
  function qMatch(p) {
    var hay = (p.b + ' ' + p.c + ' ' + p.k + ' ' + (p.br || '') + ' ' + (p.x || '') + ' ' + ((p._c && p._c.fa) || '')).toLowerCase();
    var q = query.replace(/[۰-۹]/g, function (d) { return '۰۱۲۳۴۵۶۷۸۹'.indexOf(d); }).replace(/[ي]/g, 'ی').replace(/[ك]/g, 'ک').replace(/\s+/g, ' ').trim();
    var tests = [];
    QKEYS.forEach(function (k) { if (q.indexOf(k) >= 0) { tests.push(QRX[k]); q = q.split(k).join(' '); } });
    q.split(' ').forEach(function (w) { if (w && w.length > 0) tests.push(w); });
    if (!tests.length) return true;
    return tests.every(function (t) { return typeof t === 'string' ? hay.indexOf(t) >= 0 : t.test(hay); });
  }
  $('q').addEventListener('input', function () { query = this.value.trim().toLowerCase(); render(); });
  $('sort').addEventListener('change', function () { sortBy = this.value; render(); });
  function fOpen(v) { var P = $('fpanel'), B = $('fbtn'); if (!P || !B) return; P.hidden = !v; document.body.classList.toggle('fopen', !!v); B.setAttribute('aria-expanded', v ? 'true' : 'false'); B.classList.toggle('on', !!v); }
  if ($('fbtn')) $('fbtn').onclick = function () { fOpen($('fpanel').hidden); try { clarity('event', 'filter_open'); } catch (e) {} };
  if ($('fdone')) $('fdone').onclick = function () { fOpen(false); window.scrollTo({ top: 0, behavior: 'smooth' }); };
  function fState() {
    var B = $('fcnt'), A = $('fact'); if (!B || !A) return;
    var tags = [];
    if (typ && DATA.types) { var t = DATA.types.filter(function (x) { return x.id === typ; })[0]; if (t) tags.push([t.fa, function () { typ = null; render(); }]); }
    if (cat) tags.push([cat.fa, function () { var f = $('chips').firstChild; if (f) f.click(); }]);
    if (colf) { var cx = CF.filter(function (x) { return x[0] === colf; })[0]; tags.push(['رنگ ' + cx[1], function () { colf = null; render(); }]); }
    if (pmin != null || pmax != null) tags.push([(pmin != null ? 'از ' + pfmt(pmin) + ' ' : '') + (pmax != null ? 'تا ' + pfmt(pmax) : ''), function () { pmin = pmax = null; render(); }]);
    [szf, brf].forEach(function (S, n) { S.forEach(function (z) { tags.push([(n ? '' : 'سایز ') + z, function () { S.splice(S.indexOf(z), 1); render(); }]); }); });
    B.hidden = !tags.length; B.textContent = fn(tags.length);
    var pc = [].slice.call($('chips').children).slice(1); var isPB = pc.length && pc.every(function (x) { return /میلیون|هزار|تومان/.test(x.textContent); }); $('chips').style.display = isPB ? 'none' : ''; $('fcath').style.display = (isPB || !pc.length) ? 'none' : ''; var t2 = $('chips2').style.display !== 'none' && $('chips2').children.length > 1; $('ftyph').style.display = (t2 && !V2) ? '' : 'none'; $('fcath').textContent = (t2 && !V2) ? 'بخش‌ها' : 'دسته‌بندی';
    var has = true || $('chips').children.length > 1 || ($('chips2').children.length > 2 && $('chips2').style.display !== 'none'); $('fbtn').style.display = (has && !DEAL) ? '' : 'none';
    A.innerHTML = ''; A.hidden = !tags.length;
    tags.forEach(function (x) { var b = el('button'); b.type = 'button'; b.innerHTML = '<span></span> ✕'; b.firstChild.textContent = x[0]; b.onclick = x[1]; A.appendChild(b); });
  }

  var CF = window.JCF;
  var CFC = {};
  function colFam(c) { c = (c || '').toLowerCase(); if (c in CFC) return CFC[c]; for (var i = 0; i < CF.length; i++) if (CF[i][3].test(c)) return (CFC[c] = CF[i][0]); return (CFC[c] = null); }
  function colorUI(src) {
    var box = $('fcol'); if (!box) return; box.innerHTML = '';
    var cnt = {}; src.forEach(function (p) { var f = colFam(p.c); if (f) cnt[f] = (cnt[f] || 0) + 1; });
    var fams = CF.filter(function (x) { return cnt[x[0]]; });
    var show = fams.length > 1; box.style.display = show ? '' : 'none'; $('fcolh').style.display = show ? '' : 'none';
    fams.forEach(function (x) {
      var b = el('button', colf === x[0] ? 'on' : null); b.type = 'button';
      b.innerHTML = '<i></i><span></span><small></small>'; b.querySelector('i').style.background = x[2]; b.querySelector('span').textContent = x[1]; b.querySelector('small').textContent = fn(cnt[x[0]]);
      b.onclick = function () { colf = colf === x[0] ? null : x[0]; render(); try { clarity('event', 'filter_color'); } catch (e) {} };
      box.appendChild(b);
    });
  }
  /* size and brand filters inside the filter panel */
  var szf = [], brf = [], SZR = ['XXS', 'XS', 'S', 'M', 'L', 'XL', 'XXL', '2XL', '3XL'];
  function pick2(id, title, src, get, sel) {
    var box = $(id); if (!box) { var h = el('div', 'fh', title), w = el('div', 'chips fsel'); w.id = id; $('fpanel').insertBefore(h, $('fdone')); $('fpanel').insertBefore(w, $('fdone')); box = w; }
    var n = {}; src.forEach(function (p) { [].concat(get(p) || []).forEach(function (v) { if (v) n[v] = (n[v] || 0) + 1; }); });
    var ks = Object.keys(n).sort(function (a, b) { return n[b] - n[a]; }).slice(0, 40); if (id === 'fsz') ks.sort(function (a, b) { var x = SZR.indexOf(a), y = SZR.indexOf(b); return x >= 0 || y >= 0 ? (x < 0 ? 99 : x) - (y < 0 ? 99 : y) : (parseFloat(a) || 0) - (parseFloat(b) || 0); });
    box.innerHTML = ''; box.style.display = box.previousElementSibling.style.display = ks.length > 1 || sel.length ? '' : 'none';
    ks.forEach(function (k) { var b = el('button', sel.indexOf(k) >= 0 ? 'on' : null, k); b.type = 'button'; b.dir = 'auto'; b.setAttribute('aria-pressed', sel.indexOf(k) >= 0); b.onclick = function () { var i = sel.indexOf(k); if (i < 0) sel.push(k); else sel.splice(i, 1); render(); }; box.appendChild(b); });
  }
  function szOf(p) { return p.zp ? p.zp.map(function (z) { return z[0]; }) : p.z; }
  var PB = null;
  function pfmt(v) { return v >= 1e6 ? fn(Math.round(v / 1e5) / 10) + ' میلیون' : fn(Math.round(v / 1e3)) + ' هزار'; }
  function priceUI(src) {
    var a = $('fpmin'), b = $('fpmax'); if (!a) return;
    var fs = src.map(function (p) { return p.f; }).filter(function (v) { return v > 0; });
    if (fs.length < 2) { $('fprice').style.display = 'none'; return; } $('fprice').style.display = '';
    var lo = Math.min.apply(null, fs), hi = Math.max.apply(null, fs), st = hi - lo > 2e7 ? 1e6 : 1e5;
    lo = Math.floor(lo / st) * st; hi = Math.ceil(hi / st) * st;
    [a, b].forEach(function (x) { x.min = lo; x.max = hi; x.step = st; });
    a.value = pmin == null ? lo : Math.max(lo, pmin); b.value = pmax == null ? hi : Math.min(hi, pmax);
    PB = [lo, hi]; pLabel();
  }
  function pLabel() {
    var a = $('fpmin'), b = $('fpmax'), lo = +a.min, hi = +a.max, x = +a.value, y = +b.value;
    $('fpv').innerHTML = '<span>از <b></b></span><span>تا <b></b> تومان</span>'; var bs = $('fpv').querySelectorAll('b'); bs[0].textContent = pfmt(x); bs[1].textContent = pfmt(y);
    var L = (x - lo) / (hi - lo || 1) * 100, R = (y - lo) / (hi - lo || 1) * 100; var f = $('fpfill'); f.style.right = L + '%'; f.style.left = (100 - R) + '%';
  }
  (function () {
    var a = $('fpmin'), b = $('fpmax'); if (!a) return; var tm;
    function upd(e) { if (+a.value > +b.value) { if (e.target === a) a.value = b.value; else b.value = a.value; } pLabel(); clearTimeout(tm); tm = setTimeout(function () { pmin = +a.value <= +a.min ? null : +a.value; pmax = +b.value >= +b.max ? null : +b.value; render(); }, 250); }
    a.addEventListener('input', upd); b.addEventListener('input', upd);
  })();
  function render() {
    var src = [];
    var GX = (DATA.feat && DATA.feat.gens && !cat && !query) ? DATA.feat.gens : null;
    (cat ? [cat] : cats()).forEach(function (c) { if (GX && GX.indexOf(c.id) >= 0) return; src = src.concat(c.items); });
    types(src);
    if (typ) src = src.filter(function (p) { return p.t === typ; });
    pick2('fbr', 'برند', src, function (p) { return p.br; }, brf); pick2('fsz', 'سایز', src, szOf, szf);
    if (brf.length) src = src.filter(function (p) { return brf.indexOf(p.br) >= 0; });
    if (szf.length) src = src.filter(function (p) { return (szOf(p) || []).some(function (z) { return szf.indexOf(z) >= 0; }); });
    priceUI(src); colorUI(src);
    if (colf) src = src.filter(function (p) { return colFam(p.c) === colf; });
    if (pmin != null || pmax != null) src = src.filter(function (p) { return (pmin == null || p.f >= pmin) && (pmax == null || p.f <= pmax); });
    pool = src.filter(function (p) { return !query || qMatch(p); });
    if (sortBy) pool = pool.slice().sort(function (a, b) { return sortBy === 'asc' ? a.f - b.f : b.f - a.f; });
    else if (pool.length && pool[0].r != null) pool = pool.slice().sort(function (a, b) { return (a.r == null ? 1e9 : a.r) - (b.r == null ? 1e9 : b.r); });
    pool = pool.filter(function (p) { return !p.oos; }).concat(pool.filter(function (p) { return p.oos; }));
    if (BR.bymodel && !query && !typ && !colf && !szf.length && !brf.length && pmin == null && pmax == null && !sortBy) { famView(pool); return; }
    FAM = null;
    if (V2) { var gm = {}, gl = []; pool.forEach(function (p) { var id = p.pid || p.k; if (!gm[id]) { gm[id] = { rep: p, v: [] }; gl.push(gm[id]); } gm[id].v.push(p); }); pool = gl.map(function (g) { g.rep._v = g.v; return g.rep; }); }
    $('count').textContent = fn(pool.length) + (V2 ? ' مدل' : ' محصول');
    fState();
    $('list').innerHTML = ''; shown = 0; grid = null;
    if (!pool.length) { $('list').innerHTML = '<div class="empty">محصولی پیدا نشد.</div>'; return; }
    SS = (DATA.sets && !query && !cat && !typ) ? DATA.sets.filter(function (s) { return (!group || s.g === group) && s.k.every(function (k) { return byCode[k] && !byCode[k].oos && (!line || lnOf(byCode[k]._c) === line); }); }) : [];
    sIdx = 0; sinceSet = 0; gapRows = 3;
    if ($('setsbox')) $('setsbox').innerHTML = '';
    offerBox();
    nowruzBox();
    if (SS.length) setsRow(true);
    if (DATA.feat && !query && !cat && !typ && !colf && pmin == null && pmax == null && !sortBy) featBox();
    grid = el('div', 'grid'); $('list').appendChild(grid);
    more();
  }
  var grid, typ = null, SS = [], sIdx = 0, sinceSet = 0, gapRows = 3, SETN = 8;
  var ROLE = function (p) { if (p.t === 'shoes') return 'کفش'; if (p.t === 'cloth') return /Vest/i.test(p.b) ? 'جلیقه' : /Coat/i.test(p.b) ? 'پالتو' : 'کاپشن'; if (/Wallet|Wristlet|Card Case|Billfold/i.test(p.b)) return 'کیف پول'; return 'کیف'; };
  function setsRow(first) {
    var ss = SS.slice(sIdx, sIdx + SETN); sIdx += SETN;
    if (!ss.length) return;
    var sec = el('section', 'sets'), h = el('div', 'sets-h');
    h.innerHTML = '<div><b>پیشنهاد ست</b><small>کیف، کفش و … هم‌رنگ · برای دیدن ست‌های بیشتر بکشید</small></div>';
    var nav = el('div', 'sets-nav'); nav.innerHTML = '<button type="button" aria-label="قبلی">›</button><button type="button" aria-label="بعدی">‹</button>';
    var row = el('div', 'sets-row');
    var nb = nav.querySelectorAll('button');
    nb[0].onclick = function () { row.scrollBy({ left: row.clientWidth * .8, behavior: 'smooth' }); };
    nb[1].onclick = function () { row.scrollBy({ left: -row.clientWidth * .8, behavior: 'smooth' }); };
    ss.forEach(function (s) { row.appendChild(setCard(s)); });
    sec.appendChild(h); sec.appendChild(row); sec.appendChild(nav); (first && $('setsbox') ? $('setsbox') : $('list')).appendChild(sec);
  }
  function setCard(s) {
      var ps = s.k.map(function (k) { return byCode[k]; }), tf = 0, to = 0;
      ps.forEach(function (p) { tf += p.f; to += p.o || p.f; });
      var c = el('div', 'set');
      var t = el('div', 'set-t'); t.innerHTML = '<b></b><small></small>'; t.firstChild.textContent = s.n; t.lastChild.textContent = ps.map(ROLE).join(' + ');
      c.appendChild(t);
      var ims = el('div', 'set-ims set-' + ps.length);
      ps.forEach(function (p) {
        var b = el('button', 'set-it'); b.type = 'button'; b.setAttribute('aria-label', p.b + ' ' + p.c);
        b.innerHTML = '<span class="set-ph"><img loading="lazy" decoding="async" alt=""></span><span class="set-r"></span><span class="set-n"></span><span class="set-p"></span>';
        b.querySelector('img').src = p.i[0];
        b.querySelector('.set-r').textContent = ROLE(p);
        b.querySelector('.set-n').textContent = p.b;
        b.querySelector('.set-p').textContent = fa(p.f);
        b.onclick = function () { openP(p); };
        ims.appendChild(b);
      });
      c.appendChild(ims);
      var tot = el('div', 'set-tot'); tot.innerHTML = '<span>جمع ست</span><s></s><b></b>';
      tot.querySelector('s').textContent = to > tf ? fa(to) : '';
      tot.querySelector('b').innerHTML = fa(tf) + ' <small>تومان</small>';
      c.appendChild(tot);
      var act = el('div', 'set-act');
      act.appendChild(setLink('ig', 'سفارش ست · دایرکت', igFor(ps[0]), ICON_IG, s, ps, tf));
      act.appendChild(setLink('wa', 'واتساپ', C.whatsapp, ICON_WA, s, ps, tf));
      c.appendChild(act);
      return c;
  }
  /* Special offer strip: DATA.offer = {t, s, until?, k:[codes]}; p.pm = price after the first discount (o > pm > f) */
  function offerBox() {
    var O = DATA.offer, box = $('setsbox');
    if (!O || !box || query || cat || typ) return;
    var ext = O.until && O.ext && Date.now() >= new Date(O.until).getTime(), until = ext ? O.ext : O.until;
    if (until && Date.now() >= new Date(until).getTime()) return;
    var ps = (O.k || []).map(function (k) { return byCode[k]; }).filter(function (p) { return p && !p.oos; });
    if (!ps.length) return;
    if (group) ps = ps.filter(function (p) { return p._c.g === group; }).concat(ps.filter(function (p) { return p._c.g !== group; }));
    var sec = el('section', 'ofx'); sec.id = 'offer';
    var h = el('div', 'ofx-h'); h.innerHTML = '<div><b></b><span></span></div><div class="ofx-t" role="timer"><small>' + (ext ? 'تمدید شد · تا پایان آفر' : 'تا پایان آفر') + '</small><i></i></div>';
    h.querySelector('b').textContent = O.t || 'آفر ویژه'; h.querySelector('span').textContent = O.s || '';
    var row = el('div', 'ofx-row');
    ps.forEach(function (p) {
      var b = el('button', 'ofx-c'); b.type = 'button'; b.setAttribute('aria-label', p.b + ' ' + (p.c || '') + '، قیمت نهایی ' + fa(p.f) + ' تومان');
      b.innerHTML = '<span class="ofx-ph"><img loading="lazy" decoding="async" alt=""></span><span class="ofx-n"></span><span class="ofx-m"></span><span class="ofx-p"><s class="p-o"></s><s class="p-m"></s><b></b></span>';
      b.querySelector('img').src = p.i[0];
      if (p.d > 0) b.querySelector('.ofx-ph').appendChild(el('i', null, fn(p.d) + '٪ تخفیف'));
      b.querySelector('.ofx-n').textContent = p.b; b.querySelector('.ofx-m').textContent = p.c || '';
      var nc = (byGroup[(p.br || '') + '|' + p.b] || []).filter(function (q) { return !q.oos; }).length; if (nc > 1) b.querySelector('.ofx-m').insertAdjacentElement('afterend', el('span', 'ofx-k', fn(nc) + ' رنگ موجود'));
      [['.p-o', p.o], ['.p-m', p.pm]].forEach(function (x) { var e = b.querySelector(x[0]); if (x[1]) e.textContent = fa(x[1]); else e.remove(); });
      b.querySelector('.ofx-p b').innerHTML = fa(p.f) + ' <small>تومان</small>';
      b.onclick = function () { openP(p); try { clarity('event', 'offer_strip'); } catch (e) {} };
      row.appendChild(b);
    });
    sec.appendChild(h); sec.appendChild(row); box.appendChild(sec);
    var tb = h.querySelector('.ofx-t'); if (!until) { tb.remove(); return; }
    var end = new Date(until).getTime(), tm = 0, tick = function () {
      if (!sec.isConnected || Date.now() >= end) { var on = sec.isConnected; clearInterval(tm); sec.remove(); if (on && !ext && O.ext) { offerBox(); if ($('offer')) box.insertBefore($('offer'), box.firstChild); } return; }
      tb.querySelector('i').textContent = window.jaydenCD(until);
    };
    tick(); tm = setInterval(tick, 1000);
  }
  /* Nowruz sets: DATA.nowruz = {t, s, note:[...], sets:[{g, n, col, k:[codes]}]} */
  var NZC = null, NZJ = false;
  function nowruzBox() {
    var N = DATA.nowruz, box = $('setsbox');
    if (!N || !box || query || cat || typ || (N.until && Date.now() > new Date(N.until).getTime())) return;
    var all = N.sets.filter(function (s) { return (!group || s.g === group) && s.k.every(function (k) { return byCode[k] && !byCode[k].oos; }); });
    if (!all.length) return;
    var sec = el('section', 'sets nz'); sec.id = 'nowruz';
    var h = el('div', 'nz-h'); h.innerHTML = '<div class="nz-t"><small>NOWRUZ EDIT</small><h2></h2><p></p></div><ul class="nz-n"></ul>';
    h.querySelector('h2').textContent = N.t; h.querySelector('p').textContent = N.s || '';
    (N.note || []).forEach(function (t) { h.querySelector('.nz-n').appendChild(el('li', null, t)); });
    var chips = el('div', 'nz-c'), row = el('div', 'sets-row');
    var cols = []; all.forEach(function (s) { if (cols.indexOf(s.n) < 0) cols.push(s.n); });
    if (NZC && cols.indexOf(NZC) < 0) NZC = null;
    function draw() {
      row.innerHTML = ''; all.forEach(function (s) { if (!NZC || s.n === NZC) row.appendChild(setCard(s)); }); row.scrollLeft = 0;
      [].forEach.call(chips.children, function (b) { var on = (b.dataset.n || null) === NZC; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on ? 'true' : 'false'); });
    }
    [null].concat(cols).forEach(function (n) {
      var b = el('button'); b.type = 'button'; if (n) b.dataset.n = n;
      var c = n && all.filter(function (s) { return s.n === n; })[0].col;
      if (c) { var i = el('i'); i.style.background = c; b.appendChild(i); }
      b.appendChild(document.createTextNode(n ? n.replace(/^ست /, '') : 'همه'));
      b.onclick = function () { NZC = n; draw(); }; chips.appendChild(b);
    });
    var nav = el('div', 'sets-nav'); nav.innerHTML = '<button type="button" aria-label="قبلی">›</button><button type="button" aria-label="بعدی">‹</button>';
    var nb = nav.querySelectorAll('button');
    nb[0].onclick = function () { row.scrollBy({ left: row.clientWidth * .8, behavior: 'smooth' }); };
    nb[1].onclick = function () { row.scrollBy({ left: -row.clientWidth * .8, behavior: 'smooth' }); };
    sec.appendChild(h); if (cols.length > 1) sec.appendChild(chips); sec.appendChild(row); sec.appendChild(nav); box.appendChild(sec); draw();
    if (!NZJ && location.hash === '#nowruz') { NZJ = true; setTimeout(function () { var st = $('stick'); window.scrollTo({ top: sec.getBoundingClientRect().top + window.scrollY - (parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--sth')) || 0) - 10 }); }, 350); }
  }
  function setMsg(s, ps, tf) {
    var L = ['سلام، وقتتون بخیر 🌸', 'می‌خواستم این ست رو سفارش بدم:', '', 'برند: ' + (BR.name || DATA.brand), s.n, ''];
    ps.forEach(function (p, i) {
      L.push(fn(i + 1) + ') ' + ROLE(p) + ': ' + p.b + (p.c ? ' — ' + p.c : ''));
      if (p.z && p.z.length) L.push('   سایزهای موجود: ' + p.z.join('، ') + ' — سایز من: ');
      L.push('   قیمت: ' + fa(p.f) + ' تومان · کد: ' + p.k);
    });
    L.push(''); L.push('جمع ست: ' + fa(tf) + ' تومان');
    return L.join('\n');
  }
  function setLink(cls, label, href, icon, s, ps, tf) {
    var a = el('a', cls); a.href = href; a.target = '_blank'; a.rel = 'noopener'; a.innerHTML = icon + '<span></span>'; a.querySelector('span').textContent = label;
    a.onclick = function () { try { navigator.clipboard.writeText(setMsg(s, ps, tf)); toast('متن سفارش ست کپی شد؛ در پیام paste کنید'); } catch (e) {} try { if (window.goatcounter && goatcounter.count) goatcounter.count({ path: 'order-set/' + cls + '/' + (BR.slug || DATA.brand) + '/' + s.k.join('+'), title: 'سفارش ست · ' + s.n, event: true }); } catch (e) {} };
    return a;
  }
  function types(src) {
    var box = $('chips2'); if (!box) return; box.innerHTML = '';
    if (!DATA.types) { box.style.display = 'none'; return; }
    var cnt = {}, tp = {}; src.forEach(function (p) { cnt[p.t] = (cnt[p.t] || 0) + 1; (tp[p.t] = tp[p.t] || []).push(p); });
    var all = el('button', typ ? null : 'on'); all.innerHTML = (V2 ? 'همهٔ محصولات' : 'همه') + ' <small></small>'; all.querySelector('small').textContent = fn(src.length);
    if (V2) { box.classList.add('cimg'); ciCard(all, 'همه', src.length, DATA.types.filter(function (t) { return cnt[t.id]; }).map(function (t) { return ciPic(tp[t.id]); })); }
    all.onclick = function () { typ = null; render(); }; box.appendChild(all);
    DATA.types.forEach(function (t) {
      if (!cnt[t.id]) return;
      var b = el('button', typ === t.id ? 'on' : null); b.innerHTML = '<span></span> <small></small>';
      b.firstChild.textContent = t.fa; b.querySelector('small').textContent = fn(cnt[t.id]);
      if (V2) ciCard(b, t.fa, cnt[t.id], [ciPic(tp[t.id])]);
      b.onclick = function () { typ = t.id; render(); fOpen(false); window.scrollTo({ top: 0 }); }; box.appendChild(b);
    });
  }
  function more() {
    var list = $('list'), end = Math.min(shown + PAGE, pool.length);
    var old = $('morebtn'); if (old) old.remove();
    for (var i = shown; i < end; i++) {
      grid.appendChild(card(pool[i])); sinceSet++;
      if (sIdx < SS.length && i < pool.length - 1) {
        var cols = (getComputedStyle(grid).gridTemplateColumns || '').split(' ').filter(Boolean).length || 2;
        if (sinceSet >= cols * gapRows) { setsRow(); grid = el('div', 'grid'); list.appendChild(grid); sinceSet = 0; gapRows = gapRows === 3 ? 4 : 3; }
      }
    }
    shown = end;
    if (shown < pool.length) {
      var b = el('button', 'more', 'نمایش محصولات بیشتر'); b.id = 'morebtn'; b.onclick = more; list.appendChild(b);
      if ('IntersectionObserver' in window) { if (io) io.disconnect(); io = new IntersectionObserver(function (e) { if (e[0].isIntersecting) more(); }, { rootMargin: '600px' }); io.observe(b); }
    }
  }
  function orderMsg(p) {
    var bn = BR.name || DATA.brand, L = ['سلام، وقتتون بخیر 🌸', 'می‌خواستم این محصول رو سفارش بدم:', ''];
    L.push('برند: ' + (p.br ? p.br + ' (' + bn + ')' : bn));
    L.push('محصول: ' + p.b);
    if (p.c && /[۰-۹]+ رنگ/.test(p.c)) L.push('مشخصات: ' + p.c + ' موجود — رنگ دلخواهم: ');
    else if (p.c) L.push('رنگ / مدل: ' + p.c);
    var zs = p.zp && p._s != null ? p.zp[p._s] : null;
    if (zs) L.push('سایز: ' + zs[0]);
    else if (p._z || (p.z && p.z.length === 1)) L.push('سایز: ' + (p._z || p.z[0]));
    else if (p.z && p.z.length) L.push('سایزهای موجود: ' + p.z.join('، '));
    if (p.x) L.push('توضیح: ' + p.x);
    if (p.pz) L.push('✍️ اسم برای حک روی بند: ');
    if (p.f25) L.push('🔥 با ۲۵٪ تخفیف اضافه: ' + fa(p.f25) + ' تومان'); else if (p.x25) L.push('🔥 مدل منتخب ۲۵٪ تخفیف اضافه');
    if (p.b2) L.push(p.b2w ? '🔥 در صورت خرید ۲ محصول (هر مدل دلخواه): قیمت این محصول ' + fa(p.b2) + ' تومان' : '🔥 با خرید ۲ جفت ' + (BR.name || '') + ' (هر مدل دلخواه): قیمت این جفت ' + fa(p.b2) + ' تومان');
    if (zs) L.push('قیمت: ' + fa(zs[1]) + ' تومان' + (zs[2] ? ' (قیمت قبل: ' + fa(zs[2]) + ' تومان)' : ''));
    else if (p.ask) L.push('قیمت: لطفاً استعلام بفرمایید');
    else L.push('قیمت: ' + (p.zp ? 'از ' : '') + fa(p.f) + ' تومان' + (p.o && !p.zp ? ' (قیمت قبل: ' + fa(p.o) + ' تومان)' : ''));
    if (p.pm) L.push('🔴 آفر ویژه');
    if (p.fl) L.push('⚡ فروش ویژه (زمان‌دار)');
    L.push('کد محصول: ' + p.k);
    return L.join('\n');
  }
  function igFor(p) { var g = p && p._c && p._c.g; if (BR.dmMen && C.instagramMen) return C.instagramMen; return (g === 'm' || (!g && qs === 'men')) && C.instagramMen ? C.instagramMen : C.instagram; }
  function orderLink(cls, label, href, icon, p) {
    var a = el('a', cls); a.href = href; a.target = '_blank'; a.rel = 'noopener'; a.innerHTML = icon + '<span></span>'; a.querySelector('span').textContent = label;
    a.onclick = function (e) { if (needSize(p, e)) return; try { navigator.clipboard.writeText(orderMsg(p)); toast('متن سفارش کپی شد؛ در پیام paste کنید'); } catch (e) {} try { if (window.goatcounter && goatcounter.count) goatcounter.count({ path: 'order/' + cls + '/' + (BR.slug || DATA.brand) + '/' + p.k, title: 'سفارش ' + (cls === 'wa' ? 'واتساپ' : 'دایرکت') + ' · ' + p.b, event: true }); } catch (e) {} };
    return a;
  }
  function needSize(p, e) {
    if (!p.zp || p._s != null) return false;
    e.preventDefault(); toast('اول سایز خود را انتخاب کنید تا قیمت نمایش داده شود');
    (p._ui || []).forEach(function (u) { u.flash(); }); return true;
  }
  function sizePicker(p, onPick) {
    var box = el('div', 'szp');
    (p.zp || []).forEach(function (z, i) {
      var b = el('button', p._s === i ? 'on' : null, z[0]); b.type = 'button';
      b.onclick = function (e) { e.stopPropagation(); p._s = i; (p._ui || []).forEach(function (u) { u.sync(); }); };
      box.appendChild(b);
    });
    var ui = { sync: function () { [].forEach.call(box.children, function (b, i) { b.classList.toggle('on', p._s === i); }); onPick(); },
      flash: function () { box.classList.remove('flash'); void box.offsetWidth; box.classList.add('flash'); } };
    (p._ui = p._ui || []).push(ui); return box;
  }
  var FAM = null, SZO = function (b) { b = ' ' + b.toLowerCase() + ' '; return /\smini\s/.test(b) ? 1 : /\ssmall\s/.test(b) ? 2 : /\smedium\s/.test(b) ? 3 : /\slarge\s/.test(b) ? 5 : /\swide\s/.test(b) ? 6 : /\scolumn\s/.test(b) ? 7 : /wallet|card|strap|chain\s*$/.test(b) ? 8 : 4; };
  var SZF = { 1: 'مینی', 2: 'کوچک', 3: 'متوسط', 5: 'بزرگ', 6: 'عریض' };
  function famKey(p) { var w = p.b.replace(/-/g, ' ').split(/\s+/), k = (w[0] === 'FEI' || w[0] === 'The' || (w[0] === 'Mini' && w[1])) ? w.slice(0, 2).join(' ') : w[0]; return (p._c && p._c.id === 'shoes' ? 'S|' : 'B|') + k; }
  function famName(k) { return k.slice(2); }
  function allItems() { var a = []; (DATA.cats || []).forEach(function (c) { a = a.concat(c.items); }); return a; }
  function families(items) {
    var F = {}, L = [];
    items.forEach(function (p) { var k = famKey(p); if (!F[k]) { F[k] = { k: k, n: famName(k), it: [] }; L.push(F[k]); } F[k].it.push(p); });
    L.forEach(function (f) {
      var ins = f.it.filter(function (p) { return !p.oos; }), base = ins.length ? ins : f.it;
      base.sort(function (a, b) { return (a.r == null ? 1e9 : a.r) - (b.r == null ? 1e9 : b.r); });
      f.rep = base[0]; f.r = base[0].r == null ? 1e9 : base[0].r; f.oos = !ins.length;
      f.min = Math.min.apply(null, base.map(function (p) { return p.f; }));
      var st = {}; f.it.forEach(function (p) { st[p.b] = 1; }); f.ns = Object.keys(st).length;
      var seen = {}; f.sw = base.filter(function (p) { var c = (p.c || '').toLowerCase(); if (seen[c]) return false; seen[c] = 1; return true; }); f.nc = f.sw.length;
    });
    return L;
  }
  function famCard(f, cover) {
    var p = cover || f.rep, a = el('a', 'fcard' + (f.oos ? ' oos' : '')); a.href = location.pathname + location.search + '#m=' + encodeURIComponent(f.k);
    a.innerHTML = '<span class="fc-ph"><img loading="lazy" decoding="async" alt=""><span class="fc-off"></span></span><span class="fc-b"><b class="fc-n"></b><span class="fc-m"></span><span class="fc-sw"></span><span class="fc-p"></span><span class="fc-go">مشاهدهٔ رنگ‌ها و سایزها ‹</span></span>';
    a.querySelector('img').src = p.i[0]; a.querySelector('img').alt = f.n;
    var off = a.querySelector('.fc-off'); if (p.d > 0) off.textContent = 'تا ' + fn(Math.max.apply(null, f.it.map(function (q) { return q.d || 0; }))) + '٪ تخفیف'; else off.remove();
    a.querySelector('.fc-n').textContent = f.n;
    a.querySelector('.fc-m').textContent = [f.ns > 1 ? fn(f.ns) + ' طرح' : (p.x || '').split(' · ')[0], fn(f.nc) + ' رنگ'].filter(Boolean).join(' · ');
    var sw = a.querySelector('.fc-sw'), show = f.sw.slice(0, 5);
    show.forEach(function (q) { var i = el('i'); i.innerHTML = '<img loading="lazy" alt="">'; i.firstChild.src = q.i[0]; i.title = q.c; sw.appendChild(i); });
    if (f.sw.length > 5) sw.appendChild(el('em', null, '+' + fn(f.sw.length - 5)));
    a.querySelector('.fc-p').innerHTML = f.oos ? 'فعلاً ناموجود' : '<small>از</small> ' + fa(f.min) + ' <small>تومان</small>';
    a.onclick = function (e) { e.preventDefault(); openFam(f.k); };
    return a;
  }
  function famView(src) {
    var L = families(src).sort(function (a, b) { return (a.oos ? 1 : 0) - (b.oos ? 1 : 0) || a.r - b.r; });
    var hm = location.hash.match(/m=([^&]+)/);
    if (hm) { var k = decodeURIComponent(hm[1]); if (families(allItems()).some(function (f) { return f.k === k; })) { showFam(k); return; } }
    FAM = null;
    $('count').textContent = fn(L.length) + ' مدل';
    fState();
    var list = $('list'); list.innerHTML = ''; shown = 0; grid = null; pool = [];
    if (!cat) featBox(true);
    var h = el('div', 'fbt', cat ? '' : 'همهٔ مدل‌ها'); if (!cat) list.appendChild(h);
    var g = el('div', 'fgrid'); L.forEach(function (f) { g.appendChild(famCard(f)); }); list.appendChild(g);
  }
  function openFam(k) { history.pushState({ m: k }, '', location.pathname + location.search + '#m=' + encodeURIComponent(k)); showFam(k); }
  var SZN = { 1: ['MINI', 'مینی'], 2: ['SMALL', 'کوچک'], 3: ['MEDIUM', 'متوسط'], 5: ['LARGE', 'بزرگ'], 6: ['WIDE', 'عریض'], 7: ['COLUMN', 'استوانه‌ای'] };
  var TYW = /\b(tote|shoulder|top|handle|handbag|bag|crossbody|clutch|bucket|hobo|satchel|envelope|wallet|mules?|heels?|sandals?|pumps?|flats?|boots?|sneakers?|loafers?|shoes?)\b/i;
  function styleOf(p, fam) {
    var w = p.b.replace(/\s*[-–]\s*.*$/, '').replace(new RegExp('^' + fam.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\s*', 'i'), '').split(/\s+/), out = [];
    for (var i = 0; i < w.length; i++) { if (/^(mini|small|medium|large|wide|column)$/i.test(w[i])) continue; if (TYW.test(w[i])) break; out.push(w[i]); }
    return out.join(' ');
  }
  function tile(p, fam) {
    var a = el('button', 'tl' + (p.oos ? ' oos' : '')); a.type = 'button';
    a.innerHTML = '<span class="tl-ph"><img loading="lazy" decoding="async" alt=""></span><b class="tl-c"></b><span class="tl-s"></span><span class="tl-p"></span>';
    a.querySelector('img').src = p.i[0]; a.querySelector('img').alt = p.b + ' ' + (p.c || '');
    if (p.d > 0 && !p.oos) a.querySelector('.tl-ph').appendChild(el('span', 'tl-off', '-' + fn(p.d) + '٪'));
    if (p.oos) a.querySelector('.tl-ph').appendChild(el('span', 'tl-off tl-na', 'ناموجود'));
    if (p.i.length > 1) a.querySelector('.tl-ph').appendChild(el('span', 'tl-n', fn(p.i.length) + ' عکس'));
    a.querySelector('.tl-c').textContent = p.c || p.b;
    a.querySelector('.tl-s').textContent = styleOf(p, fam) || 'Classic';
    a.querySelector('.tl-p').innerHTML = fa(p.f) + ' <small>تومان</small>';
    a.onclick = function () { openP(p); };
    return a;
  }
  function showFam(k) {
    var f = families(allItems()).filter(function (x) { return x.k === k; })[0]; if (!f) { render(); return; }
    FAM = k; try { clarity('event', 'model_open'); clarity('set', 'model', f.n); } catch (e) {}
    var list = $('list'); list.innerHTML = ''; pool = [];
    $('count').textContent = '';
    var hd = el('div', 'fm-h');
    hd.innerHTML = '<button type="button" class="fm-back">› همهٔ مدل‌ها</button><span class="fm-eb"></span><h2></h2><p></p>';
    hd.querySelector('.fm-eb').textContent = (BR.name || DATA.brand || '') + ' · ' + (f.k[0] === 'S' ? 'SHOES' : 'BAGS');
    hd.querySelector('h2').textContent = f.n;
    hd.querySelector('.fm-back').onclick = function () { if (history.state && history.state.m) history.back(); else { history.replaceState(null, '', location.pathname + location.search); FAM = null; render(); } };
    list.appendChild(hd);
    /* group: size word first, otherwise product type */
    var G = {}, GL = [];
    f.it.forEach(function (p) {
      var z = SZO(p.b), ty = (p.x || '').split(' · ')[0] || 'سایر', key = SZN[z] ? 'z' + z : 't' + ty;
      if (!G[key]) { G[key] = { key: key, z: SZN[z] ? z : 9, ty: ty, it: [] }; GL.push(G[key]); }
      G[key].it.push(p);
    });
    GL.forEach(function (g) {
      var styles = {}; g.it.forEach(function (p) { var st = styleOf(p, f.n) || ''; var rr = p.oos ? 1e9 : (p.r == null ? 1e8 : p.r); if (!(st in styles) || rr < styles[st]) styles[st] = rr; });
      g.it.sort(function (a, b) { var sa = styleOf(a, f.n) || '', sb = styleOf(b, f.n) || ''; return (a.oos ? 1 : 0) - (b.oos ? 1 : 0) || (sa === sb ? 0 : (sa === '' ? -1 : sb === '' ? 1 : styles[sa] - styles[sb])) || (a.r == null ? 1e9 : a.r) - (b.r == null ? 1e9 : b.r); });
      var ins = g.it.filter(function (p) { return !p.oos; });
      g.r = ins.length ? Math.min.apply(null, ins.map(function (p) { return p.r == null ? 1e8 : p.r; })) : 1e9;
      g.min = Math.min.apply(null, (ins.length ? ins : g.it).map(function (p) { return p.f; }));
      g.nst = Object.keys(styles).length; g.nin = ins.length;
      var cls = g.it.filter(function (p) { return !styleOf(p, f.n); })[0] || g.it[0], dm = ((cls.x || '').match(/ابعاد\s*([^·]+)/) || [])[1];
      g.dm = dm ? dm.trim() : ''; g.ty = (cls.x || '').split(' · ')[0] || g.ty;
    });
    GL.sort(function (a, b) { return a.z - b.z || a.r - b.r; });
    var tot = f.it.filter(function (p) { return !p.oos; }).length;
    hd.querySelector('p').textContent = (GL.length > 1 ? fn(GL.length) + ' سایز · ' : '') + fn(tot) + ' رنگ و طرح موجود · از ' + fa(f.min) + ' تومان';
    if (GL.length > 1) {
      var nav = el('div', 'fm-nav');
      GL.forEach(function (g, i) { var b = el('button', null); b.type = 'button'; b.textContent = SZN[g.z] ? SZN[g.z][1] : g.ty; b.onclick = function () { var t = $('fms' + i); if (t) window.scrollTo({ top: t.getBoundingClientRect().top + window.scrollY - 140, behavior: 'smooth' }); }; nav.appendChild(b); });
      list.appendChild(nav);
    }
    GL.forEach(function (g, i) {
      var sec = el('section', 'fz'); sec.id = 'fms' + i;
      var h = el('div', 'fz-h');
      h.innerHTML = '<div class="fz-t"><b></b><span></span></div><div class="fz-m"></div>';
      h.querySelector('b').textContent = SZN[g.z] ? SZN[g.z][0] : g.ty;
      h.querySelector('span').textContent = SZN[g.z] ? 'سایز ' + SZN[g.z][1] + (g.ty ? ' · ' + g.ty : '') : '';
      h.querySelector('.fz-m').innerHTML = '<span></span><span></span>';
      h.querySelector('.fz-m').children[0].textContent = [g.dm ? 'ابعاد ' + g.dm : '', fn(g.nin || g.it.length) + ' رنگ' + (g.nst > 1 ? ' در ' + fn(g.nst) + ' جنس/طرح' : '')].filter(Boolean).join(' · ');
      h.querySelector('.fz-m').children[1].innerHTML = '<small>از</small> ' + fa(g.min) + ' <small>تومان</small>';
      sec.appendChild(h);
      var gr = el('div', 'tgrid'); g.it.forEach(function (p) { gr.appendChild(tile(p, f.n)); });
      sec.appendChild(gr); list.appendChild(sec);
    });
    window.scrollTo({ top: 0 });
  }
  function featBox() {
    var F = DATA.feat, ps = (F.k || []).map(function (k) { return byCode[k]; }).filter(function (p) { return p && !p.oos; });
    var box = el('section', 'fbx');
    if (F.bn) box.innerHTML = '<picture class="fbn"><source media="(max-width:700px)" srcset="img/bnr/' + F.bn + '-m.webp"><img src="img/bnr/' + F.bn + '.webp" alt="" width="1600" height="667" fetchpriority="high"></picture>';
      if (F.gens) { var h0 = el('div', 'fbh'); h0.innerHTML = '<span></span><b></b><small></small>'; h0.children[0].textContent = F.eb || ''; h0.children[1].textContent = F.t || ''; h0.children[2].textContent = F.s || ''; box.appendChild(h0); }
      if (F.gens) { var gw = el('div', 'gens'); F.gens.forEach(function (gid) { var gc = (DATA.cats || []).filter(function (c) { return c.id === gid; })[0]; if (!gc || !gc.items.length) return;
          var ins = gc.items.filter(function (p) { return !p.oos; }), mn = Math.min.apply(null, (ins.length ? ins : gc.items).map(function (p) { return p.f; }));
          var t = el('button', 'gen'); t.type = 'button';
          t.innerHTML = '<span class="gen-ph"><img alt="" loading="lazy"></span><span class="gen-b"><b></b><small></small><span class="gen-m"></span><span class="gen-go">مشاهدهٔ مدل‌ها ‹</span></span>';
          t.querySelector('img').src = (F.gimg && F.gimg[gid]) || gc.items[0].i[0]; t.querySelector('b').textContent = gc.fa;
          t.querySelector('small').textContent = (F.gsub && F.gsub[gid]) || '';
          t.querySelector('.gen-m').innerHTML = fn(gc.items.length) + ' مدل و رنگ · از <b>' + fa(mn) + '</b> تومان';
          if (F.gbadge && F.gbadge[gid]) t.querySelector('.gen-ph').appendChild(el('i', 'gen-bd', F.gbadge[gid]));
          t.onclick = function () { var tb = [].slice.call(($('tabs') || document).querySelectorAll('button')).filter(function (x) { return x.textContent.trim() === gc.fa; })[0]; if (tb) tb.click(); else { cat = gc; render(); } window.scrollTo({ top: Math.max(0, ($('list').getBoundingClientRect().top + window.scrollY) - 160), behavior: 'smooth' }); try { clarity('event', 'gen_' + gid); } catch (e) {} };
          gw.appendChild(t); });
        box.appendChild(gw); box.appendChild(el('div', 'fbt', F.rest || 'همهٔ مدل‌ها')); $('list').appendChild(box); return; }
    if (ps.length) {
      var h = el('div', 'fbh'); h.innerHTML = '<span></span><b></b><small></small>';
      h.children[0].textContent = F.eb || ''; h.children[1].textContent = F.t || 'مدل‌های پیشنهادی'; h.children[2].textContent = F.s || '';
      box.appendChild(h);
      var row = el('div', 'grid fbr2');
      if (ps.length === 1 && !BR.bymodel) { var p1 = ps[0], sp = el('div', 'fsp');
        sp.innerHTML = '<span class="fsp-ph"><img alt=""><i class="fsp-tag">پیشنهاد ویژه</i></span><div class="fsp-b"><small class="fsp-br"></small><b class="fsp-n"></b><span class="fsp-c"></span><ul></ul><div class="fsp-pr"><b></b><s></s><em></em></div><button type="button" class="fsp-go">مشاهده، عکس‌ها و سفارش</button></div>';
        sp.querySelector('img').src = p1.i[0]; sp.querySelector('img').alt = p1.b;
        sp.querySelector('.fsp-br').textContent = p1.br || BR.name || ''; sp.querySelector('.fsp-n').textContent = p1.b; sp.querySelector('.fsp-c').textContent = p1.c || '';
        (p1.ft || []).slice(0, 4).forEach(function (t) { sp.querySelector('ul').appendChild(el('li', null, t)); });
        sp.querySelector('.fsp-pr b').textContent = fa(p1.f) + ' تومان'; if (p1.o) sp.querySelector('.fsp-pr s').textContent = fa(p1.o); if (p1.d) sp.querySelector('.fsp-pr em').textContent = fn(p1.d) + '٪ تخفیف';
        sp.onclick = function () { openP(p1); };
        box.appendChild(sp); var tt = el('div', 'fbt', 'همهٔ مدل‌ها'); box.appendChild(tt); $('list').appendChild(box); return; }
      if (BR.bymodel) { var FL = families(allItems()), seen = {}; ps.forEach(function (p) { var k = famKey(p); if (seen[k]) return; seen[k] = 1; var f = FL.filter(function (x) { return x.k === k; })[0]; if (f) row.appendChild(famCard(f, p)); }); row.className = 'fgrid fbr2'; box.appendChild(row); $('list').appendChild(box); return; }
      ps.forEach(function (p) {
        var vs = [p]; Object.keys(byCode).forEach(function (k) { var q = byCode[k]; if (q !== p && (q.pid || q.k) === (p.pid || p.k)) vs.push(q); });
        vs = [p].concat(vs.slice(1).sort(function (a, b) { return (a.oos ? 1 : 0) - (b.oos ? 1 : 0) || (a.r || 0) - (b.r || 0); }));
        p._v = vs; row.appendChild(card(p));
      });
      box.appendChild(row);
      var t = el('div', 'fbt', 'همهٔ مدل‌ها'); box.appendChild(t);
    }
    $('list').appendChild(box);
  }
  /* ---------- product page: photos, price, sizes, order, then details and suggestions ---------- */
  var cur, back0 = 0;
  /* the shared card / bag / suggestion format of a product of this brand */
  function J(p) {
    if (p._j) return p._j; var c = p._c || {}, nb = JD.N.b[slug] || {};
    return (p._j = { k: p.k, s: slug, u: p.u, br: p.br || nb.n || BR.name || DATA.brand, b: p.b, c: p.c, g: p.dg || c.dg || (c.g === 'm' ? 'm' : c.g === 'w' ? 'w' : 'u'), t: p.ty || c.ty, f: p.f, o: p.o > p.f ? p.o : 0, d: p.d > 0 ? p.d : 0, i: p.i, z: p.zp ? null : (p.z && p.z.length ? p.z : null), zf: p.zp ? 1 : 0, ask: p.ask, pm: p.pm, x: p.x, oos: p.oos, pz: p.pz, note: note(p)[0] || '' });
  }
  function note(p) {
    var N = [];
    if (p.pz) N.push('هر اسمی که بخواهید روی بند ساعت حک می‌شود؛ هنگام سفارش اسم را بفرستید');
    if (p.pc === 'r') N.push('قیمت نهایی با ۲۰٪ تخفیف اضافه');
    if (p.b2) N.push((p.b2w ? 'با خرید ۲ محصول: ' : 'با خرید ۲ جفت، هر جفت ') + '<b>' + fa(p.b2) + '</b> تومان');
    if (p.f25) N.push('با ۲۵٪ تخفیف اضافه: <b>' + fa(p.f25) + '</b> تومان'); else if (p.x25) N.push('منتخب ۲۵٪ تخفیف اضافه');
    if (p.inc && DATA.boldBr) N.push(JD.esc(p.inc));
    return N;
  }
  function card(p) {
    var vs = (p._v || [p]).map(J), h = document.createElement('div'); h.innerHTML = JD.card(J(p), vs); vs.forEach(function (v) { JD.reg[v.k] = v; });
    h.firstElementChild._v = vs; return h.firstElementChild;
  }
  document.addEventListener('click', function (e) {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
    var a = e.target.closest && e.target.closest('.j-card a, .j-look a, .j-cols a'); if (!a || !DATA) return;
    var c = a.closest('[data-k]'), p = c && byCode[c.dataset.k]; if (!p || a.closest('#dlg')) return;
    e.preventDefault(); if (a.closest('.j-cols')) { if (p !== cur) { var y = scrollY; openP(p, true); history.replaceState({ p: p.k }, '', pURL(p)); scrollTo({ top: y, behavior: 'instant' }); } return; }
    openP(p);
  });
  function zNow(p) { return p.zp ? (p._s != null ? p.zp[p._s][0] : null) : (p.z && p.z.length === 1 ? p.z[0] : p._z || null); }
  function lineOf(p) { var j = Object.assign({}, J(p)); if (p.zp && p._s != null) { j.f = p.zp[p._s][1]; j.o = p.zp[p._s][2] || 0; } return { p: j, z: zNow(p) }; }
  function noSize(p) {
    if (!((p.zp || (p.z && p.z.length)) && !zNow(p))) return false;
    $('psizes').classList.add('j-err'); $('serr').hidden = false; $('szwrap').scrollIntoView({ block: 'center', behavior: JD.calm ? 'auto' : 'smooth' }); return true;
  }
  function openP(p, fromHash) {
    var wasOpen = document.body.classList.contains('pv'); if (!wasOpen) back0 = scrollY;
    cur = p; var j = J(p), ic = JD.ic, esc = JD.esc, S = $('sheet'), many = p.i.length > 1, g = j.g, NT = note(p);
    try { clarity('event', 'product_open'); clarity('set', 'product', (p.b || '') + ' ' + (p.c || '')); } catch (e) {}
    var dep = JD.G[g] && g !== 'u' ? '/ <a href="' + JD.url(g) + '">' + JD.G[g] + '</a>' : '', brand = JD.N.b[slug] ? JD.bn(slug) : esc(BR.name || DATA.brand);
    S.innerHTML = '<div class="j-in"><nav class="j-crumb" aria-label="مسیر"><a href="/" aria-label="خانه">' + ic.home + '</a>' + dep + (j.t ? '/ <a href="' + JD.url(g === 'u' ? 'x' : g, j.t) + '">' + JD.T1[j.t] + '</a>' : '') + '/ <a href="' + esc(brandURL()) + '" id="close">' + brand + '</a></nav>' +
      '<div class="j-pd"><div class="j-gal' + (many ? '' : ' j-one') + '">' + (many ? '<div class="j-th">' + p.i.map(function (x, i) { return '<button type="button" data-th="' + i + '" class="' + (i ? '' : 'on') + '" aria-label="عکس ' + fn(i + 1) + '">' + JD.img(j, i) + '</button>'; }).join('') + '</div>' : '') +
      '<div class="j-big">' + JD.heart(j, 'j-rnd') + '<button type="button" class="j-rnd j-zm" data-zm aria-label="بزرگ‌نمایی">' + ic.zm + '</button>' + (p.oos ? '<span class="j-na">ناموجود</span>' : '') + '<div class="j-track" id="gal">' + p.i.map(function (x, i) { return '<div>' + JD.img(j, i, 'data-zm' + (i ? ' loading="lazy"' : ' fetchpriority="high"')) + '</div>'; }).join('') + '</div>' +
      (many ? '<div class="j-dots" id="dots">' + p.i.map(function (x, i) { return '<button type="button" data-th="' + i + '" class="' + (i ? '' : 'on') + '" aria-label="عکس ' + fn(i + 1) + '"></button>'; }).join('') + '</div>' : '') + '<button type="button" class="j-pair" id="pairb" data-to="pair" hidden' + (many ? ' style="bottom:58px"' : '') + '>ستش کن ' + ic.set + '</button></div></div>' +
      '<div class="j-inf"><a class="j-br j-ln" href="' + esc(brandURL()) + '" data-back>' + esc(j.br) + '</a><h1 id="pname">' + esc(p.b) + '</h1><div class="j-ty" id="pmeta">' + [JD.typeName(j), esc(p.x || '')].filter(Boolean).join(' · ') + '</div>' + JD.tag(j) + '<div id="pprice"></div>' + NT.map(function (t) { return '<div class="j-note">' + t + '</div>'; }).join('') +
      (p.x25 && !p.f25 && BR.promoMin ? '<div class="j-note">اگر جمع سفارش از مدل‌های منتخب بالای ' + fa(BR.promoMin) + ' تومان شود، ۲۵٪ تخفیف اضافه می‌گیرد</div>' : '') +
      (p.c ? '<div class="j-lbl"><span>رنگ / مدل: <b dir="auto">' + esc(p.c) + '</b></span></div>' : '') + '<div class="j-cols" id="pcolors"></div>' +
      '<div id="szwrap"><div class="j-lbl"><span><span id="szlbl"></span>: <b id="szn"></b></span></div><div class="j-szs" id="psizes"></div><div class="j-errm" id="serr" role="alert" hidden>اول سایزت رو انتخاب کن.</div></div>' +
      '<div class="j-buy" id="porder"></div>' +
      '<div class="j-ship"><div>' + ic.air + '<b>امارات و ترکیه</b>۲۵ روز کاری</div><div>' + ic.box + '<b>آمریکا و آلمان</b>۴۰ تا ۶۰ روز کاری</div><div>' + ic.bolt + '<b>موجود در ایران</b>۴۸ ساعت</div></div>' +
      '<div class="j-perk">' + (j.d && j.t ? '<a href="' + JD.url(g === 'u' ? 'x' : g, j.t, 'sale') + '">' + ic.tag + '<span>حراج‌های بیشتر از همین دسته</span>' + ic.l + '</a>' : '') + '<div>' + ic.ok + '<span>کالای اورجینال با قیمت نهایی به تومان</span></div><button type="button" id="pshare">' + ic.link + '<span>کپی لینک این محصول</span>' + ic.l + '</button></div></div></div>' +
      '<div id="pfeat"></div><div id="psug"></div></div><div class="j-stk" id="pstk"></div>';
    var gal = $('gal'); gal.onscroll = function () { var k = Math.round(Math.abs(gal.scrollLeft) / gal.clientWidth); [].forEach.call(S.querySelectorAll('[data-th]'), function (b) { b.classList.toggle('on', +b.dataset.th === k); }); };
    /* price and sizes */
    function drawPrice() { var x = lineOf(p).p; if (p._s != null) x.zf = 0; x.d = x.o > x.f ? Math.round((1 - x.f / x.o) * 100) : 0; if (p._s == null) x.d = j.d; $('pprice').innerHTML = JD.price(x); }
    drawPrice();
    var zs = p.zp ? p.zp.map(function (z) { return z[0]; }) : (p.z || []), SU = p.su || BR.szu; $('szwrap').style.display = zs.length ? '' : 'none';
    $('szlbl').textContent = p.zp ? 'سایز (EU)' : (zs.length && /^\d/.test(zs[0]) ? 'سایز (' + (SU || (j.t === 'shoe' && parseFloat(zs[0]) >= 34 ? 'EU' : 'US')) + ')' : 'سایز'); $('szn').textContent = zNow(p) || (p.zp ? 'قیمت هر سایز فرق دارد؛ سایزت را انتخاب کن' : 'انتخاب کن');
    zs.forEach(function (z, i) {
      var b = el('button', zNow(p) === z ? 'on' : '', z); b.type = 'button'; b.dir = 'auto';
      b.onclick = function () { if (p.zp) p._s = i; else p._z = z; [].forEach.call($('psizes').children, function (x) { x.classList.toggle('on', x === b); }); $('szn').textContent = z; $('psizes').classList.remove('j-err'); $('serr').hidden = true; if (p.zp) drawPrice(); };
      $('psizes').appendChild(b);
    });
    if (window.jaydenSZ) window.jaydenSZ(p, slug);
    /* order buttons */
    function buy(box, small) {
      if (p.oos) { box.innerHTML = '<div class="j-nab">این محصول فعلاً ناموجود است</div>'; return; }
      var ad = el('button', 'j-btn j-dk'); ad.type = 'button'; ad.innerHTML = ic.bag + ' افزودن به سبد'; ad.onclick = function () { if (noSize(p)) return; JD.add([lineOf(p)]); JD.added([lineOf(p).p], (LK && LK.k === p.k && LK.l[0]) || null); }; box.appendChild(ad);
      [['wa', small ? 'واتساپ' : 'سفارش واتساپ', C.whatsapp], ['ig', 'سفارش دایرکت', igFor(p)]].slice(0, small ? 1 : 2).forEach(function (x) {
        var a = el('a', 'j-btn j-' + x[0]); a.href = x[2]; a.target = '_blank'; a.rel = 'noopener'; a.innerHTML = ic[x[0]] + ' ' + x[1];
        a.onclick = function (e) { if (noSize(p)) { e.preventDefault(); return; } JD.copy(orderMsg(p), 'متن سفارش کپی شد؛ در پیام paste کنید'); JD.count('order/' + x[0] + '/' + (BR.slug || DATA.brand) + '/' + p.k, 'سفارش ' + (x[0] === 'wa' ? 'واتساپ' : 'دایرکت') + ' · ' + p.b); };
        box.appendChild(a);
      });
    }
    buy($('porder')); buy($('pstk'), true);
    $('pshare').onclick = function () { var u = location.origin + pURL(p), t = j.br + ' · ' + p.b + (p.c ? ' - ' + p.c : ''); try { clarity('event', 'product_share'); } catch (e) {} if (navigator.share && matchMedia('(pointer:coarse)').matches) { navigator.share({ title: t, url: u }).catch(function () {}); return; } JD.copy(u, 'لینک محصول کپی شد'); };
    /* details */
    var det = [['برند', '<span class="j-en">' + esc(j.br) + '</span>'], j.t && ['دسته', JD.typeName(j)], p.c && ['رنگ / مدل', '<span dir="auto">' + esc(p.c) + '</span>'], zs.length && ['سایزهای موجود', '<span dir="auto">' + esc(zs.join('، ')) + '</span>'], ['کد محصول', '<span class="j-en">' + esc(p.k) + '</span>'], ['اصالت', 'اورجینال']].filter(Boolean), inb = p.inc || p.box;
    $('pfeat').innerHTML = JD.sec('مشخصات محصول', '<div class="j-det"><div>' + (p.ds ? '<p style="white-space:pre-line">' + esc(p.ds) + '</p>' : '<p>' + (JD.typeName(j) || 'محصول') + ' از برند <span class="j-en">' + esc(j.br) + '</span>' + (p.x ? '، ' + esc(p.x) : '') + '.</p>') + (inb ? '<p><b>داخل بسته:</b> ' + esc(inb) + '</p>' : '') + (p.ft && p.ft.length ? '<ul style="margin-top:10px">' + p.ft.map(function (f) { return '<li dir="auto">' + esc(f) + '</li>'; }).join('') + '</ul>' : '') + '</div><dl>' + det.map(function (d) { return '<div><dt>' + d[0] + '</dt><dd>' + d[1] + '</dd></div>'; }).join('') + '</dl></div>');
    S.classList.add('open'); document.body.classList.add('pv', 'j-has-stk'); JD.addSeen(j);
    if (!fromHash) history.pushState({ p: p.k }, '', pURL(p));
    scrollTo({ top: 0, behavior: 'instant' }); extras(p);
  }
  /* colours, similar products, complete-the-set, more from the brand: need the brand file, so they can come a moment later */
  var LK = null, sugIO;
  function extras(p) {
    if (p !== cur) return; var j = J(p), ic = JD.ic, grp = byGroup[(p.br || '') + '|' + p.b] || [p], cl = $('pcolors');
    cl.style.display = grp.length > 1 ? '' : 'none';
    cl.innerHTML = grp.slice(0, 40).map(function (q) { return '<a href="' + JD.esc(pURL(q)) + '" data-k="' + JD.esc(q.k) + '" class="' + (q === p ? 'on' : '') + (q.oos ? ' j-off' : '') + '" title="' + JD.esc(q.c) + '" aria-label="' + JD.esc(q.c) + '">' + JD.img(J(q)) + '</a>'; }).join('');
    if (!FULL) return;
    var box = $('psug'); box.innerHTML = '<div id="sg-sim"></div><div id="sg-set"></div><div id="sg-br"></div><div id="sg-ot"></div><div id="sg-pop"></div>' + JD.seenRail(p.k);
    var go = function () {
      if (p !== cur) return; var own = []; DATA.cats.forEach(function (c) { c.items.forEach(function (x) { if (!x.oos && x.i && x.i.length) own.push(J(x)); }); });
      var cards = function (L) { return L.map(function (x) { return JD.card(x, [x]); }); }, mk = function (id, h, L, m, i) { if (p === cur && L.length > 2 && $(id)) { $(id).innerHTML = JD.sec(h, JD.rail(cards(L)), m || '', i || ''); JD.arrows(); } }, G = j.g === 'u' ? 'x' : j.g, link = j.t ? JD.more(JD.url(G, j.t)) : '';
      var oth = own.filter(function (x) { return x.k !== p.k && x.b !== p.b && JD.gOk(x, G); }), seenB = {}, dif = oth.filter(function (x) { if (seenB[x.b]) return false; seenB[x.b] = 1; return true; });
      if (j.t) JD.looks(j, own).then(function (l) {
        LK = { k: p.k, l: l }; if (p !== cur || !l.length) return; $('pairb').hidden = false;
        $('sg-set').innerHTML = JD.sec('ستش کن با', '<div class="j-rw"><button type="button" class="j-ar j-p" data-ar="1" aria-label="ست قبلی" disabled>' + ic.r + '</button><div class="j-looks">' + l.map(function (L, n) { var A = [j].concat(L); return '<div><div class="j-look">' + A.map(function (x, i) { return '<a href="' + JD.esc(JD.purl(x)) + '" data-k="' + JD.esc(x.k) + '"' + (i ? '' : ' tabindex="-1"') + '>' + (x.d ? '<i class="j-pct">' + fn(x.d) + '٪−</i>' : '') + '<span>' + JD.img(x) + '</span><small>' + JD.esc(x.br) + '</small><b class="' + (x.d ? 'j-red' : '') + '">' + (x.ask ? 'استعلام قیمت' : (x.zf ? 'از ' : '') + fa(x.f) + ' تومان') + '</b></a>'; }).join('') + '</div><div class="j-setb"><span>جمع این ست، ' + fn(5) + ' تکه: <b>' + fa(A.reduce(function (s, x) { return s + (x.f || 0); }, 0)) + '</b> تومان</span><button type="button" class="j-btn j-dk j-sm" data-set="' + n + '">' + ic.bag + ' افزودن کل ست به سبد</button></div></div>'; }).join('') + '</div><button type="button" class="j-ar j-n" data-ar="-1" aria-label="ست بعدی">' + ic.l + '</button></div>', '', 'pair'); JD.arrows();
      }).catch(function () {});
      var after = function (L) { var sim = JD.similar(j, L), same = sim.slice(0, 12), sm = {}; same.forEach(function (x) { sm[x.k] = 1; });
        mk('sg-sim', 'محصولات مشابه', same, link);
        mk('sg-br', 'بیشتر از ' + (JD.N.b[slug] ? JD.bn(slug) : JD.esc(DATA.brand)), dif.filter(function (x) { return !sm[x.k]; }).sort(function (a, b) { return (a.t === j.t) - (b.t === j.t) || (b.d || 0) - (a.d || 0); }).slice(0, 14), JD.N.b[slug] ? JD.more(JD.burl(slug, j.g)) : '');
        mk('sg-ot', 'انتخاب‌های بیشتر از برندهای دیگه', JD.mix(sim.filter(function (x) { return x.s !== slug && !sm[x.k]; }), 14), link); };
      if (j.t) JD.list(j.t).then(after).catch(function () { after(own.filter(function (x) { return x.t === j.t; })); }); else after([]);
      JD.pool('pop').then(function (L) { mk('sg-pop', 'پرطرفدارهای جایدن', L.filter(function (x) { return x.k !== p.k; })); }).catch(function () {});
    };
    if (sugIO) sugIO.disconnect(); sugIO = new IntersectionObserver(function (e) { if (e[0].isIntersecting) { sugIO.disconnect(); go(); } }, { rootMargin: '900px' }); sugIO.observe(box);
  }
  $('sheet').addEventListener('click', function (e) {
    var c = function (s) { return e.target.closest(s); }, b;
    if (b = c('[data-th]')) { var t = $('gal'); t.scrollTo({ left: -b.dataset.th * t.clientWidth, behavior: JD.calm ? 'auto' : 'smooth' }); return; }
    if (c('[data-zm]')) { var n = Math.round(Math.abs($('gal').scrollLeft) / $('gal').clientWidth); JD.dlg('<span class="j-en">' + JD.esc(cur.b) + '</span>', JD.img(J(cur), n, ''), 'j-zoom'); return; }
    if (b = c('[data-set]')) { var A = [lineOf(cur)].concat(LK.l[+b.dataset.set].map(function (x) { return { p: x, z: null }; })); JD.add(A); JD.added(A.map(function (x) { return x.p; })); try { clarity('event', 'add_set'); } catch (x) {} return; }
    if (c('#close') || c('[data-back]')) { if (!FULL || e.metaKey || e.ctrlKey) return; e.preventDefault(); if (history.state && history.state.p) history.back(); else { var U = brandURL(); closeP(); history.replaceState(null, '', U + (FAM ? '#m=' + encodeURIComponent(FAM) : '')); } }
  });
  function pPath(p) { return DATA && DATA.url && p && p.u ? '/' + DATA.url + '/' + p.u + '/' : null; }
  function brandURL() { if (!DATA || !DATA.url) return location.pathname + location.search; if (window.jaydenPretty && location.search) { var pr = window.jaydenPretty('brand.html' + location.search + (location.search.indexOf('b=') < 0 ? '&b=' + slug : '')); if (pr) return pr.split('#')[0]; } var q = new URLSearchParams(location.search); q.delete('b'); var x = q.toString(); return '/' + DATA.url + '/' + (window.JS ? window.JS + '/' : '') + (x ? '?' + x : ''); }
  function pURL(p) { var pp = pPath(p); return pp ? pp : location.pathname + location.search + '#p=' + encodeURIComponent(p.k); }
  function closeP() { if (!document.body.classList.contains('pv')) return; cur = null; $('sheet').classList.remove('open'); $('sheet').innerHTML = ''; document.body.classList.remove('pv', 'j-has-stk'); var y = back0; scrollTo({ top: y, behavior: 'instant' }); setTimeout(function () { if (!cur) scrollTo({ top: y, behavior: 'instant' }); }, 60); }
  window.addEventListener('popstate', function () { var m = location.hash.match(/p=([^&]+)/); if (m && byCode[decodeURIComponent(m[1])]) { openP(byCode[decodeURIComponent(m[1])], true); return; } if (DATA && DATA.url) { var pm = location.pathname.match(/^\/[^/]+\/([^/]+)\/$/), pk = pm && Object.keys(byCode).filter(function (k) { return byCode[k].u === pm[1]; })[0]; if (pk && location.pathname.indexOf('/' + DATA.url + '/') === 0) { openP(byCode[pk], true); return; } } var wasOpen = document.body.classList.contains('pv'); closeP(); if (BR.bymodel && !wasOpen) { var mm = location.hash.match(/m=([^&]+)/); if (mm) showFam(decodeURIComponent(mm[1])); else { FAM = null; render(); } } });

  function dealBrands(d) {
    ['tabs', 'chips', 'chips2'].forEach(function (id) { if ($(id)) $(id).style.display = 'none'; });
    var tl = document.querySelector('.tools'); if (tl) tl.style.display = 'none';
    $('count').textContent = 'برند مورد نظر را انتخاب کنید · ' + fn(d.fams.length) + ' برند';
    var g = el('div', 'dbr'); $('list').innerHTML = ''; $('list').appendChild(g);
    d.fams.forEach(function (f) {
      var a = el('a', 'dbr-it'); a.href = 'brand.html?b=deal70&s=deal&fb=' + encodeURIComponent(f.id);
      a.innerHTML = '<span class="dbr-im"><img loading="lazy" alt=""><img loading="lazy" alt=""></span><b></b><small></small><em>تا ۷۰٪</em>';
      var ims = a.querySelectorAll('img'); ims[0].src = f.i[0]; if (f.i[1]) ims[1].src = f.i[1]; else ims[1].remove();
      a.querySelector('b').textContent = f.n;
      a.querySelector('small').textContent = fn(f.c) + ' محصول' + (f.w && f.m ? ' · زنانه و مردانه' : f.m ? ' · مردانه' : ' · زنانه');
      g.appendChild(a);
    });
    if (DEAL) cartInit();
  }

  function cartKey() { return 'jcart_' + (BR.slug || slug); }
  function cartSave() { try { localStorage.setItem(cartKey(), JSON.stringify(CART)); } catch (e) {} }
  function cartInit() {
    DEAL = true;
    try { CART = JSON.parse(localStorage.getItem(cartKey()) || '[]') || []; } catch (e) { CART = []; }
    CART = CART.filter(function (c) { return byCode[c.k]; });
    var b = el('div', 'dcart'); b.id = 'dcart';
    b.innerHTML = '<div class="dc-list" id="dclist" hidden></div><div class="dc-bar"><button type="button" class="dc-sum" id="dcsum"></button><div class="dc-act" id="dcact"></div></div>';
    document.body.appendChild(b);
    $('dcsum').onclick = function () { var l = $('dclist'); l.hidden = !l.hidden; cartDraw(); };
    cartDraw();
  }
  function cartHas(p) { return CART.some(function (c) { return c.k === p.k; }); }
  function cartBtn(p, big) {
    var b = el('button', 'cbtn' + (big ? ' big' : '')); b.type = 'button';
    var upd = function () { var on = cartHas(p); b.classList.toggle('on', on); b.textContent = on ? '✓ در سبد خرید' : '+ افزودن به سبد'; };
    b.onclick = function (e) {
      e.stopPropagation();
      if (cartHas(p)) CART = CART.filter(function (c) { return c.k !== p.k; });
      else { try { clarity('event', 'add_to_cart'); } catch (e) {} CART.push({ k: p.k, s: p.zp && p._s != null ? p.zp[p._s][0] : '' }); toast(cartTot() >= DMIN ? 'به سبد اضافه شد · حالا می‌توانید سفارش دهید' : 'به سبد اضافه شد · ' + fa(DMIN - cartTot()) + ' تومان دیگر تا حداقل فاکتور'); }
      cartSave(); cartDraw(); document.querySelectorAll('.cbtn').forEach(function (x) { if (x._u) x._u(); });
    };
    b._u = upd; upd(); return b;
  }
  function cartTot() { return CART.reduce(function (t, c) { return t + byCode[c.k].f; }, 0); }
  function cartMsg() {
    var L = ['سلام، وقتتون بخیر 🌸', 'می‌خواستم این محصولات رو از بخش «تا ۷۰٪ تخفیف» سفارش بدم:', ''];
    CART.forEach(function (c, i) {
      var p = byCode[c.k];
      L.push(fn(i + 1) + ') ' + (p.br ? p.br + ' — ' : '') + p.b + (p.c ? ' — ' + p.c : ''));
      if (p.z && p.z.length) L.push('   سایزهای موجود: ' + p.z.join('، ') + ' — سایز من: ' + (c.s || ''));
      L.push('   قیمت: ' + fa(p.f) + ' تومان' + (p.o ? ' (قیمت قبل: ' + fa(p.o) + ')' : '') + ' · کد: ' + p.k);
    });
    L.push(''); L.push('جمع فاکتور: ' + fa(cartTot()) + ' تومان');
    return L.join('\n');
  }
  function cartDraw() {
    var box = $('dcart'); if (!box) return;
    var n = CART.length, t = cartTot(), ok = t >= DMIN;
    box.classList.toggle('has', n > 0);
    $('dcsum').innerHTML = '🛍 سبد: <b>' + fn(n) + '</b> محصول · <b>' + fa(t) + '</b> تومان' + (n ? ' <i>▾</i>' : '');
    var act = $('dcact'); act.innerHTML = '';
    if (!n) act.appendChild(el('div', 'dc-need', 'حداقل فاکتور: ' + fa(DMIN) + ' تومان'));
    else if (!ok) act.appendChild(el('div', 'dc-need', fa(DMIN - t) + ' تومان دیگر تا حداقل فاکتور'));
    else [['ig', 'سفارش دایرکت', igFor(byCode[CART[0].k]), ICON_IG], ['wa', 'واتساپ', C.whatsapp, ICON_WA]].forEach(function (x) {
      var a = el('a', x[0]); a.href = x[2]; a.target = '_blank'; a.rel = 'noopener'; a.innerHTML = x[3] + '<span></span>'; a.querySelector('span').textContent = x[1];
      a.onclick = function () { try { navigator.clipboard.writeText(cartMsg()); toast('متن سفارش سبد کپی شد؛ در پیام paste کنید'); } catch (e) {} try { if (window.goatcounter && goatcounter.count) goatcounter.count({ path: 'order-cart/' + x[0] + '/' + CART.map(function (c) { return c.k; }).join('+'), title: 'سفارش سبد ۷۰٪', event: true }); } catch (e) {} };
      act.appendChild(a);
    });
    var l = $('dclist'); if (l.hidden) return; l.innerHTML = '';
    if (!n) { l.appendChild(el('div', 'dc-empty', 'سبد خالی است.')); return; }
    CART.forEach(function (c) {
      var p = byCode[c.k], r = el('div', 'dc-it');
      r.innerHTML = '<img alt=""><div><b></b><small></small></div><button type="button" aria-label="حذف">✕</button>';
      r.querySelector('img').src = p.i[0]; r.querySelector('b').textContent = (p.br ? p.br + ' · ' : '') + p.b; r.querySelector('small').textContent = fa(p.f) + ' تومان';
      r.querySelector('button').onclick = function () { CART = CART.filter(function (x) { return x.k !== c.k; }); cartSave(); cartDraw(); document.querySelectorAll('.cbtn').forEach(function (x) { if (x._u) x._u(); }); };
      l.appendChild(r);
    });
  }

  function toast(t) {
    var x = el('div', null, t);
    x.style.cssText = 'position:fixed;left:50%;bottom:96px;transform:translateX(-50%);background:#15130f;color:#f1d27a;padding:10px 16px;border-radius:10px;font-size:13px;z-index:99';
    document.body.appendChild(x); setTimeout(function () { x.remove(); }, 2500);
  }
})();
