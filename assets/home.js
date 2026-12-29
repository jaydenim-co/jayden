/* JAYDEN home page sections. Needs shell.js (window.JD). */
(function () {
const { $, $$, esc, fn, fa, ic, T1, G, FL, num, url, bn, burl, src, img, card, rail, sec, more, seenRail, seeIt, ok, calm, M, N, arrows, get, live } = JD;
const pic = p => p ? src(p) : '';
const X = window.JHOME, BY = {}; (JAYDEN.brands || []).forEach(b => BY[b.slug] = b);

/* event banner */
const dep = JD.DEP.filter(d => num(d[0], d[1])[FL.sale[2]]);
$('#h-event').innerHTML = `<section class="j-event"><div><h1>حراج بعد از کریسمس</h1><label class="j-sr" for="evs">خرید بر اساس دسته</label><select class="j-sel" id="evs"><option value="">خرید بر اساس دسته</option>${dep.map(d => `<option value="${url(d[0], d[1], 'sale')}">${d[2]}</option>`).join('')}</select></div><div><p>هدیه‌ای که واقعاً می‌خواستی، تا <span class="j-red">${fn(num('x')[1])}٪ تخفیف</span></p><small>روی مدل‌های منتخب، با قیمت نهایی به تومان</small></div></section>`;
$('#evs').onchange = e => { if (e.target.value) location.href = e.target.value; };

/* hero: X.banners = [slug, file, label, hash, overlay html] */
(function () {
  const B = X.banners, h = $('#h-hero');
  h.innerHTML = `<section class="j-hero" aria-label="بنرها"><button type="button" class="j-ar j-p" data-hr="-1" aria-label="بنر قبلی">${ic.r}</button><div class="j-track" id="hero">${B.map((b, i) => { const c = BY[b[0]], s = c.secs[0], g = c.group && c.group[s]; return `<a class="bn-s" href="brand.html?b=${b[0]}&s=${s}${g ? '&g=' + g : ''}${b[3] || ''}" aria-label="${esc(b[2])}"><picture><source media="(max-width:700px)" srcset="img/bnr/${b[1]}-m.webp"><img src="img/bnr/${b[1]}.webp" alt="${esc(b[2])}" width="1600" height="667" ${i ? 'loading="lazy"' : 'fetchpriority="high"'}></picture>${b[4] || ''}</a>`; }).join('')}</div><button type="button" class="j-ar j-n" data-hr="1" aria-label="بنر بعدی">${ic.l}</button><div class="j-dots"><button type="button" class="j-pz" id="hp" aria-label="توقف یا پخش"></button>${B.map((b, i) => `<button type="button" data-hd="${i}" aria-label="بنر ${fn(i + 1)}"></button>`).join('')}</div></section>`;
  const t = $('#hero'); let i = 0, play = !calm, tm, hold = 0;
  const go = n => { i = (n + B.length) % B.length; t.scrollTo({ left: -i * t.clientWidth, behavior: calm ? 'auto' : 'smooth' }); };
  const mark = () => { i = Math.round(Math.abs(t.scrollLeft) / t.clientWidth); $$('[data-hd]').forEach((b, k) => b.classList.toggle('on', k === i)); };
  const run = () => { clearInterval(tm); $('#hp').innerHTML = play ? ic.ps : ic.pl; if (play) tm = setInterval(() => { if (!document.hidden && Date.now() > hold && scrollY < innerHeight && !$('.j-hero:hover')) go(i + 1); }, 5000); };
  t.onscroll = mark; t.addEventListener('touchstart', () => { hold = Date.now() + 9000; }, { passive: true }); mark(); run(); $('#hp').onclick = () => { play = !play; run(); };
  h.addEventListener('click', e => { const a = e.target.closest('[data-hr]'), d = e.target.closest('[data-hd]'); if (a) go(i + +a.dataset.hr); if (d) go(+d.dataset.hd); });
  const ot = $('.ofb-t', h); if (ot) { const tick = () => { const e = X.offerEnd(); if (!e) { clearInterval(k); ot.innerHTML = '<small>آفر تمام شد</small>'; return; } ot.firstChild.textContent = X.offerExt(e) ? 'تمدید شد · تا پایان آفر' : 'تا پایان آفر'; ot.lastChild.textContent = jaydenCD(e); }; const k = setInterval(tick, 1000); tick(); }
})();

/* luxury strip, lifestyle tiles, new banners, brands, how to order */
$('#h-lux').innerHTML = `<section class="j-lux"><div><h2><span>برندهای لوکس</span> در جایدن</h2><p>کیف، کفش، ساعت و عینک اورجینال</p></div><nav>${['versace', 'fendi', 'offwhite', 'rayban', 'moonswatch'].filter(s => N.b[s] && live(s)).map(s => more(burl(s), bn(s))).join('')}${more('#lux', 'همهٔ لوکس‌ها')}</nav></section>`;
const life = [['women', url('w'), 'استایل کامل زنانه', 'کاپشن، بافت، شلوار و کیف'], ['men', url('m'), 'کمد زمستانی مردانه', 'بافت، پولوشرت و کفش'], ['watch', url('x', 'watch'), 'وقت هدیه دادن', 'ساعت‌های زنانه و مردانه'], ['beauty', url('b'), 'عطر و مراقبت', 'عطر، آرایشی و ابزار مو'], ['kids', url('k'), 'کوچولوهای خوش‌پوش', 'لباس دخترانه، پسرانه و نوزاد'], ['lux', '#lux', 'لوکس', 'ساعت، عینک، کیف و کفش']];
$('#h-life').innerHTML = sec('برای هر سلیقه‌ای', rail(life.map(l => `<a class="j-life" href="${l[1]}"><img src="img/ui/sec-${l[0]}.webp" alt="" loading="lazy"><span><b>${l[2]}</b><span>${l[3]}</span></span></a>`), 'j-t3'));
$('#h-new').innerHTML = sec('تازه در جایدن', `<div class="j-bans">${X.fresh.filter(b => N.b[b[0]] && live(b[0])).slice(0, 4).map(b => `<a href="${b[3] || burl(b[0])}"><picture><source media="(max-width:700px)" srcset="img/bnr/${b[1]}-m.webp"><img src="img/bnr/${b[1]}.webp" alt="${esc(b[2])}" loading="lazy" width="1600" height="667"></picture></a>`).join('')}</div>`);
const A = Object.keys(N.b).filter(s => N.b[s].n && live(s)).sort((a, b) => N.b[a].n.localeCompare(N.b[b].n, 'en')), F = Object.keys(N.b).filter(s => !N.b[s].n && live(s));
$('#h-brands').innerHTML = sec('خرید بر اساس برند', `<div class="j-brs">${A.map(s => `<a href="${burl(s)}">${X.logo(BY[s]) || esc(N.b[s].n)}</a>`).join('')}</div><div class="j-chips" style="margin-top:14px">${F.map(s => `<a href="${burl(s)}">${bn(s)}</a>`).join('')}</div>`, '', 'brandsaz');
$('#h-how').innerHTML = sec('سفارش از جایدن چطوریه؟', `<div class="j-how"><div>${ic.bag}<b>انتخاب کن</b><p>محصول، رنگ و سایزت رو به سبد اضافه کن.</p></div><div>${ic.wa}<b>پیام بده</b><p>متن سفارش خودکار آماده می‌شه؛ توی واتساپ یا دایرکت بفرست.</p></div><div>${ic.box}<b>تحویل بگیر</b><p>امارات و ترکیه ۲۵ روز کاری، آمریکا و آلمان ۴۰ تا ۶۰ روز کاری.</p></div></div>`);
$('#h-seen').innerHTML = seenRail();

/* rails that need product data */
get('pop').then(L => { L = seeIt(L.filter(ok)); if (L.length) $('#h-pop').innerHTML = sec('پرطرفدارهای جایدن', rail(L.map(p => card(p))), ['ralphlauren', 'michaelkors', 'moonswatch', 'dyson'].filter(live).map(s => more(burl(s), bn(s))).join('')); arrows(); }).catch(() => {});
get('home').then(H => {
  const cl = ['#ece4d8', '#eadfe0', '#e2e6e3', '#e4e4ea', '#efe6cf', '#ebe3dd', '#e6e9ea', '#eee0d6'];
  $('#h-deals').innerHTML = sec('بهترین تخفیف‌ها', rail(H.deals.map((d, i) => { const n = num(d.g, d.t); return `<a class="j-deal" style="background:${cl[i % 8]}" href="${url(d.g, d.t, n[1] >= 20 ? 'sale' : '')}">${i % 3 === 1 || n[1] < 20 ? `<span>شروع از</span><b>${fn((Math.floor(n[2] / 1e5) / 10).toString().replace('.', '٫'))} میلیون</b>` : `<b>تا ${fn(n[1])}٪ تخفیف</b>`}<span>${T1[d.t]}${d.g === 'w' || d.g === 'm' ? ' ' + G[d.g] : ''}</span><img src="${esc(pic(d.i))}" alt="" loading="lazy"></a>`; }), 'j-t5'), more(url('x', 'all', 'sale')));
  const half = seeIt(H.half.filter(ok)); if (half.length) $('#h-half').innerHTML = sec('۵۰٪ تخفیف و بیشتر', rail(half.map(p => card(p))), more(url('x', 'all', 'half')));
  const TB = [['pk', 'انتخاب جایدن', url('x', 'all', 'sale')], ['coat', 'کاپشن و پالتو', url('x', 'coat')], ['bag', 'کیف', url('x', 'bag')], ['shoe', 'کفش', url('x', 'shoe')], ['watch', 'ساعت و عینک', url('x', 'watch')], ['k', 'بچگانه', url('k')]];
  Object.keys(H.tabs).forEach(k => H.tabs[k] = seeIt(H.tabs[k].filter(ok)));
  return fetch('data/picks.json', { cache: 'no-cache' }).then(r => r.json()).catch(() => ({})).then(d => {
    const L = [], fix = q => ({ k: q.k, s: q.s, br: q.br || (N.b[q.s] || {}).n || '', b: q.b, c: q.c, g: q.g || 'u', f: q.f, o: q.o > q.f ? q.o : undefined, d: q.o > q.f ? Math.round((1 - q.f / q.o) * 100) : 0, i: [q.i], href: 'brand.html?b=' + q.s + '&s=' + q.sec + (q.ls ? '&ls=' + q.ls : '') + (q.g ? '&g=' + q.g : '') + '#p=' + encodeURIComponent(q.k) });
    (d.home || d.items || []).forEach(q => (q.set || [q]).forEach(x => { if (live(x.s)) L.push(fix(x)); })); H.tabs.pk = L;
    const tabs = TB.filter(t => (H.tabs[t[0]] || []).length), body = t => `<div class="j-promo"><a href="${t[2]}"><b>${t[0] === 'pk' ? 'دست‌چین جایدن' : t[1]}</b><span><span>${fn(H.tabs[t[0]].length)} مدل منتخب</span><br><span class="j-ln">مشاهدهٔ همه</span></span></a>${rail(H.tabs[t[0]].map(p => card(p)))}</div>`;
    if (!tabs.length) return;
    $('#sel').innerHTML = `<section class="j-sec"><h2>انتخاب‌های این فصل</h2><div class="j-tabs" role="tablist">${tabs.map((t, i) => `<button type="button" role="tab" data-tab="${i}" aria-selected="${!i}">${t[1]}</button>`).join('')}</div><div id="tabb">${body(tabs[0])}</div></section>`;
    $('#sel').onclick = e => { const b = e.target.closest('[data-tab]'); if (!b) return; $$('[data-tab]').forEach(x => x.setAttribute('aria-selected', x === b)); $('#tabb').innerHTML = body(tabs[+b.dataset.tab]); arrows(); };
    arrows();
  });
}).then(arrows).catch(() => {});
arrows();
})();
