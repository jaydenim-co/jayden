/* JAYDEN shop page (/shop/): lists across all brands, search results, favourites and bag. Needs shell.js (window.JD). */
(function () {
const { $, $$, esc, fn, fa, ic, T, T1, G, FL, N, num, url, types, bn, burl, src, img, price, card, rail, sec, seenRail, arrows, lists, pool, all, uniq, mix, gOk, looks, purl, typeName, sum, order, dlg, toast, find, load, save, calm, live, hue, hex } = JD;
const q = new URLSearchParams(location.search), main = $('#main');
let st, cols = load('jd-cols', 4), dirty = false;
const FA = {}; (window.JCF || []).forEach(x => FA[x[0]] = x[1]);
const facets = { br: ['برند', p => p.br], sz: ['سایز', p => p.z || []], co: ['رنگ', p => p.h || (p.h = hue(p.c))], pr: ['قیمت', p => ['u30', 'm50', 'o50'].find(f => FL[f][1](p))] };
const flab = (k, v) => k === 'co' ? FA[v] : k === 'pr' ? FL[v][0] : v;
const pass = (p, not) => Object.keys(facets).every(k => k === not || !st[k].length || [].concat(facets[k][1](p) || []).some(v => st[k].includes(v))) && (!st.sale || p.d > 0);
const title = t => { document.title = t + ' | JAYDEN'; };
const result = () => { let L = uniq(st.base.filter(p => pass(p))); if (st.sort === 'asc') L.sort((a, b) => a.f - b.f); if (st.sort === 'desc') L.sort((a, b) => b.f - a.f); if (st.sort === 'off') L.sort((a, b) => (b.d || 0) - (a.d || 0)); return L; };
const cards = L => L.map(p => card(p)).join('');
function draw(full) {
  const L = result(), act = Object.keys(facets).flatMap(k => st[k].map(v => [k, v]));
  const body = `${act.length ? `<div class="j-act">${act.map(([k, v]) => `<button type="button" data-un="${k}|${esc(v)}" aria-label="حذف ${esc(flab(k, v))}">${esc(flab(k, v))}</button>`).join('')}<button type="button" data-clr>پاک کردن همه</button></div>` : ''}${L.length ? `<div class="j-grid" id="grid" style="--c:${cols}">${cards(L.slice(0, st.n))}</div>${L.length > st.n ? `<button type="button" class="j-btn j-more" data-more>نمایش بیشتر (${fa(L.length - st.n)} مدل دیگر)</button>` : ''}` : st.busy ? '<p class="j-wait">در حال آماده کردن محصولات…</p>' : `<div class="j-none">چیزی پیدا نشد.${act.length || st.sale ? '<br><button type="button" class="j-btn" data-clr>پاک کردن فیلترها</button>' : ''}</div>`}`;
  const total = st.busy && st.total ? st.total : L.length;
  if (!full) { $('#lb').innerHTML = body; $('#lc').textContent = `(${fa(total)} مدل)`; const f = $('#fn'); if (f) { f.textContent = act.length ? `(${fn(act.length)})` : ''; $('#fsale').setAttribute('aria-pressed', st.sale); } bar(); return; }
  main.innerHTML = `<div class="j-in"><nav class="j-crumb" aria-label="مسیر"><a href="/" aria-label="خانه">${ic.home}</a>${(st.cr || []).map(c => `/ <a href="${c[0]}">${c[1]}</a>`).join('')} / <span>${esc(st.h)}</span></nav>
  <div class="j-lh"><h1>${esc(st.h)}</h1><span id="lc">(${fa(total)} مدل)</span></div>
  ${st.bn ? `<div class="j-lb${st.bt ? ' j-rm' : ''}"><picture><source media="(max-width:700px)" srcset="/${st.bn}-m.webp"><img src="/${st.bn}.webp" alt=""></picture>${st.bt ? `<p>${st.bt}</p>` : ''}</div>` : ''}${st.fc ? `<div class="j-fc">${st.fc}</div>` : ''}${st.ch ? `<div class="j-chips">${st.ch}</div>` : ''}
  <div class="j-fb" id="fb"><button type="button" class="j-btn" data-flt="">${ic.f} فیلتر <span id="fn"></span></button><button type="button" class="j-btn" id="fsale" aria-pressed="${st.sale}">${ic.tag} حراج</button><span id="qf"></span><div class="j-gv"><button type="button" data-gv="4" aria-label="۴ ستون" class="${cols === 4 ? 'on' : ''}">${ic.g4}</button><button type="button" data-gv="6" aria-label="۶ ستون" class="${cols === 6 ? 'on' : ''}">${ic.g6}</button></div><label class="j-sr" for="srt">مرتب‌سازی</label><select class="j-sel" id="srt"><option value="">پیشنهاد جایدن</option><option value="asc">ارزان‌ترین</option><option value="desc">گران‌ترین</option><option value="off">بیشترین تخفیف</option></select></div>
  <div id="lb">${body}</div>${st.end || ''}${seenRail()}</div>`;
  $('#srt').onchange = e => { st.sort = e.target.value; st.n = 24; dirty = true; draw(); }; bar();
}
function bar() { const b = $('#qf'); if (b) b.innerHTML = ['br', 'sz', 'co', 'pr'].map(k => cnt(k).length > 1 ? `<button type="button" class="j-btn j-q" data-flt="${k}">${facets[k][0]} ${ic.d}</button>` : '').join(''); }
const SZ = ['XXS', 'XS', 'S', 'M', 'L', 'XL', 'XXL', '2XL', '3XL'];
const cnt = k => { const m = {}; uniq(st.base.filter(p => pass(p, k))).forEach(p => [].concat(facets[k][1](p) || []).forEach(v => m[v] = (m[v] || 0) + 1)); let e = Object.entries(m); if (k === 'sz') { e = e.sort((a, b) => b[1] - a[1]).slice(0, 60); e.sort((a, b) => { const x = SZ.indexOf(a[0]), y = SZ.indexOf(b[0]); return x >= 0 || y >= 0 ? (x < 0 ? 99 : x) - (y < 0 ? 99 : y) : parseFloat(a[0]) - parseFloat(b[0]) || 0; }); } else if (k !== 'pr') e.sort((a, b) => b[1] - a[1]); return e; };
function filters(only) {
  const d = $('#dlg'), keep = d.open ? d.scrollTop : 0, ks = only ? [only] : Object.keys(facets);
  dlg(only ? facets[only][0] : 'فیلترها', ks.map(k => { const e = cnt(k); return e.length ? `<fieldset><legend>${facets[k][0]}</legend><div class="${k === 'sz' ? 'j-two' : ''}">${e.map(([v, n], i) => `<label class="j-ck" for="c-${k}${i}"><input type="checkbox" id="c-${k}${i}" data-k="${k}" data-only="${only || ''}" value="${esc(v)}" ${st[k].includes(v) ? 'checked' : ''}>${k === 'co' ? `<i style="background:${hex(v)}"></i>` : ''}<span dir="auto">${esc(flab(k, v))}</span><small>${fn(n)}</small></label>`).join('')}</div></fieldset>` : ''; }).join(''), 'j-side', `<div class="j-df"><button type="button" class="j-btn" data-clr>پاک کردن</button><button type="button" class="j-btn j-dk" data-cl>نمایش ${fa(uniq(st.base.filter(p => pass(p))).length)} مدل</button></div>`);
  d.scrollTop = keep;
}
const start = o => { st = Object.assign({ br: [], sz: [], co: [], pr: [], sort: '', sale: false, n: 24, base: [] }, o); title(st.h); draw(true); };

/* ---------- category list ---------- */
function category() {
  let g = q.get('g') || 'x', t = q.get('t') || 'all', f = q.get('f') || ''; if (!N.n[g]) g = 'x'; if (t !== 'all' && !num(g, t)) t = 'all'; if (!FL[f]) f = '';
  const nm = t === 'all' ? G[g] : g === 'x' ? T[t] : /^(girl|boy|baby|gear)$/.test(t) ? T[t] : T1[t] + (g === 'b' ? '' : ' ' + G[g]), h = f ? (t === 'all' && g === 'x' ? FL[f][0] : nm + '، ' + FL[f][0]) : nm;
  const cr = t !== 'all' ? [g !== 'x' ? [url(g), G[g]] : null, f ? [url(g, t), nm] : null].filter(Boolean) : f && g !== 'x' ? [[url(g), G[g]]] : [];
  const ts = types(g), has = x => !f || num(g, x)[FL[f][2]];
  const fc = t === 'all' ? ts.filter(x => num(g, x)[0] > 3 && has(x)).slice(0, 12).map(x => `<a href="${url(g, x, f)}"><span><img src="${esc(src(N.t[g][x]))}" alt="" loading="lazy"></span>${T1[x]}</a>`).join('') : '';
  const ch = t !== 'all' ? (g === 'x' ? [['x', 'همه'], ['w', 'زنانه'], ['m', 'مردانه'], ['k', 'بچگانه']].filter(x => num(x[0], t)).map(x => `<a class="${x[0] === g ? 'on' : ''}" href="${url(x[0], t, f)}">${x[1]}</a>`) : ts.map(x => `<a class="${x === t ? 'on' : ''}" href="${url(g, x, f)}">${T1[x]}</a>`)).join('') : '';
  const bi = !f && t === 'all' ? { w: 'ban-women', m: 'ban-men', b: 'ban-beauty', k: 'ban-kids' }[g] : !f && g === 'x' && t === 'watch' ? 'ban-watch' : '', bt = { 'ban-women': 'کاپشن، بافت و کیف<br>برای این زمستون', 'ban-men': 'کمد مردانه‌ات رو<br>تازه کن', 'ban-beauty': 'عطر، آرایشی<br>و ابزار مو', 'ban-kids': 'لباس‌های گرم<br>و مجلسی کوچولوها', 'ban-watch': 'ساعت‌هایی برای<br>هدیه دادن' }[bi];
  const bs = (N.w[g][t] || N.w[g].all || []).filter(live), end = bs.length > 1 ? sec('برندهای این بخش', `<div class="j-brs">${bs.map(s => `<a href="${burl(s, g)}">${bn(s)}</a>`).join('')}</div>`) : '';
  const fit = p => gOk(p, g) && (t === 'all' || p.t === t) && (!f || FL[f][1](p));
  start({ h, cr, fc, ch, end, bn: bi ? 'img/ui/' + bi : '', bt, busy: true, total: f ? num(g, t)[FL[f][2]] : num(g, t)[0] });
  const HOT = { ralphlauren: 1, michaelkors: 1, moonswatch: 1, dyson: 1 }, order2 = L => { const u = uniq(L), n = u.filter(p => p.s !== 'stock' && !p.ask), a = n.filter(p => p.d >= 20 && HOT[p.s]), b = n.filter(p => p.d >= 20 && !HOT[p.s]), c = n.filter(p => !(p.d >= 20)), z = u.filter(p => p.s === 'stock' || p.ask); return mix(a.concat(b), 1e6).concat(mix(c, 1e6), z); };
  let first = Promise.resolve([]);
  if (t === 'all') first = pool((f === 'sale' || f === 'half' ? 's-' : 'g-') + g).then(L => { L = L.filter(fit); if (st.busy && L.length) { st.base = L; draw(); } return L; }).catch(() => []);
  Promise.all([first, lists(t === 'all' ? ts : [t])]).then(([A, L]) => {
    L = L.filter(fit); const s = new Set(A.map(p => p.m)), rest = order2(L.filter(p => !s.has(p.m))), by = {}; L.forEach(p => (by[p.m] = by[p.m] || []).push(p));
    const seq = uniq(A).concat(rest); st.base = seq.flatMap(p => [p].concat((by[p.m] || []).filter(x => x.k !== p.k))); st.busy = false; const y = scrollY; draw(); if (y) scrollTo({ top: y, behavior: 'instant' }); arrows();
  }).catch(() => { st.busy = false; if (!st.base.length) $('#lb').innerHTML = '<div class="j-none">اینترنت ضعیف است و محصولات بارگذاری نشد.<br><button type="button" class="j-btn j-dk" onclick="location.reload()">تلاش دوباره</button></div>'; });
}

/* ---------- search ---------- */
function search(v) {
  start({ h: 'نتیجهٔ جستجو: ' + v, busy: true });
  all().then(L => { const by = {}; L.forEach(p => (by[p.m] = by[p.m] || []).push(p)); st.base = find(v, L).flatMap(p => [p].concat(by[p.m].filter(x => x.k !== p.k))); st.busy = false; draw(); arrows(); JD.ev('search'); }).catch(() => { $('#lb').innerHTML = '<div class="j-none">اینترنت ضعیف است. دوباره امتحان کن.</div>'; });
}

/* ---------- favourites and bag: saved copies are refreshed from today's prices ---------- */
const refresh = L => { const ts = [...new Set(L.map(p => p.t).filter(Boolean))]; return lists(ts).then(A => { const m = {}; A.forEach(p => m[p.k] = p); return m; }); };
function wishPage() {
  const empty = () => { main.innerHTML = `<div class="j-in"><div class="j-none"><h1>علاقه‌مندی‌ها</h1>روی قلب هر محصول بزن تا اینجا ذخیره بشه.<br><a class="j-btn j-dk" href="/">شروع خرید</a></div>${seenRail()}</div>`; };
  title('علاقه‌مندی‌ها'); if (!JD.wish.length) return empty(); start({ h: 'علاقه‌مندی‌ها', base: JD.wish.slice() });
  refresh(JD.wish).then(m => { st.base = JD.wish.map(p => m[p.k] || (p.t ? Object.assign({}, p, { oos: true }) : p)); draw(); }).catch(() => {});
  addEventListener('click', e => { if (e.target.closest('[data-w]')) setTimeout(() => { if (!JD.wish.length) return empty(); st.base = st.base.filter(p => JD.wish.some(x => x.k === p.k)); draw(); }, 0); });
}
function bagPage() {
  title('سبد خرید'); const bag = JD.bag, L = bag.filter(x => !x.gone), t = sum(L), o = L.reduce((s, x) => s + (x.p.o || x.p.f || 0), 0);
  main.innerHTML = `<div class="j-in"><nav class="j-crumb"><a href="/" aria-label="خانه">${ic.home}</a> / <span>سبد خرید</span></nav><div class="j-lh"><h1>سبد خرید</h1><span>(${fn(bag.length)} محصول)</span></div>${bag.length ? `<div class="j-bag"><div>${bag.map((x, i) => { const p = x.p; return `<div class="j-bi"><a class="j-im" href="${esc(purl(p))}">${img(p)}</a><div class="j-card"><a href="${esc(purl(p))}"><div class="j-br">${esc(p.br)}</div><div class="j-nm">${esc(p.b)}</div></a><div class="j-ty">${typeName(p)}${p.c ? ` · <span class="j-en">${esc(p.c)}</span>` : ''}</div>${x.gone ? '<div class="j-tag">دیگر موجود نیست</div>' : ''}${p.zf ? `<div class="j-ty">سایز: ${x.z ? `<b class="j-en">${esc(x.z)}</b>` : `<a class="j-ln" href="${esc(purl(p))}">انتخاب سایز و قیمت</a>`}</div>` : p.z && p.z.length ? `<label class="j-lz">سایز <select class="j-sel" id="bz${i}" data-bz="${i}"><option value="">انتخاب کن</option>${p.z.map(z => `<option ${z === x.z ? 'selected' : ''}>${esc(z)}</option>`).join('')}</select></label>` : ''}${price(p.zf && x.z ? Object.assign({}, p, { zf: 0 }) : p)}</div><button type="button" class="j-rm" data-rm="${i}">حذف</button></div>`; }).join('')}</div>
  <div class="j-sum">${o > t ? `<div><span>قیمت اصلی</span><span>${fa(o)}</span></div><div class="j-red"><span>تخفیف</span><span>${fa(o - t)}</span></div>` : ''}<div class="j-tt"><span>جمع</span><span>${fa(t)} تومان</span></div><button type="button" class="j-btn j-wa" data-bo="wa">${ic.wa} ثبت سفارش در واتساپ</button><button type="button" class="j-btn j-ig" data-bo="ig">${ic.ig} ثبت سفارش در دایرکت</button><small>با توجه به نوسان ارز، قیمت‌ها هنگام ثبت سفارش ممکن است کمی تغییر کنند.</small></div></div>` : `<div class="j-none">سبدت هنوز خالیه.<br><a class="j-btn j-dk" href="${url('x', 'all', 'sale')}">دیدن حراج‌ها</a></div>`}<div id="bset"></div>${seenRail()}</div>`; arrows();
  if (bag.length) looks(bag[0].p).then(a => { const S = a.flat().filter(x => !JD.bag.some(b => b.p.k === x.k)); if (S.length && $('#bset')) { $('#bset').innerHTML = sec('با سبدت ست می‌شه', rail(S.map(p => card(p, [p])))); arrows(); } }).catch(() => {});
}
function bagStart() { bagPage(); if (JD.bag.length) refresh(JD.bag.map(x => x.p)).then(m => { JD.bag = JD.bag.map(x => { const n = m[x.p.k]; if (!x.p.t) return x; if (!n) return Object.assign({}, x, { gone: 1 }); const y = { p: Object.assign({}, x.p, { u: n.u, i: n.i, z: n.z }), z: x.z }; if (!(n.zf && x.z)) Object.assign(y.p, { f: n.f, o: n.o, d: n.d, zf: n.zf }); if (n.z && x.z && !n.z.includes(x.z)) y.z = null; return y; }); bagPage(); }).catch(() => {}); }

/* ---------- events ---------- */
addEventListener('click', e => {
  const c = s => e.target.closest && e.target.closest(s); let b;
  if (b = c('[data-gv]')) { cols = +b.dataset.gv; save('jd-cols', cols); $$('[data-gv]').forEach(x => x.classList.toggle('on', x === b)); const g = $('#grid'); if (g) g.style.setProperty('--c', cols); return; }
  if (b = c('[data-flt]')) return filters(b.dataset.flt || undefined);
  if (c('#fsale')) { st.sale = !st.sale; st.n = 24; return draw(); }
  if (b = c('[data-un]')) { const [k, ...v] = b.dataset.un.split('|'); st[k] = st[k].filter(x => x !== v.join('|')); return draw(); }
  if (c('[data-clr]')) { Object.keys(facets).forEach(k => st[k] = []); st.sale = false; $('#dlg').close(); return draw(); }
  if (c('[data-more]')) { const o = st.n; st.n += 24; const L = result(); $('#grid').insertAdjacentHTML('beforeend', cards(L.slice(o, st.n))); if (L.length > st.n) c('[data-more]').textContent = `نمایش بیشتر (${fa(L.length - st.n)} مدل دیگر)`; else c('[data-more]').remove(); return; }
  if (b = c('[data-rm]')) { const B = JD.bag.slice(); B.splice(+b.dataset.rm, 1); JD.bag = B; return bagPage(); }
  if (b = c('[data-bo]')) { const B = JD.bag.filter(x => !x.gone), i = JD.bag.findIndex(x => !x.gone && x.p.z && x.p.z.length && !x.z); if (!B.length) return toast('محصول موجودی در سبد نیست'); if (i >= 0) { toast('اول سایز همهٔ محصولات رو انتخاب کن'); return $('#bz' + i).focus(); } return order(B, b.dataset.bo); }
});
addEventListener('change', e => { const t = e.target; if (t.dataset.k) { const k = t.dataset.k, i = t.id; st[k] = t.checked ? st[k].concat(t.value) : st[k].filter(x => x !== t.value); st.n = 24; draw(); filters(t.dataset.only || undefined); const n = $('#' + i); if (n) n.focus(); }
  if (t.dataset.bz) { const B = JD.bag.slice(); B[t.dataset.bz].z = t.value || null; JD.bag = B; } });
const v = q.get('v'), s = (q.get('q') || '').trim();
v === 'bag' ? bagStart() : v === 'wish' ? wishPage() : s ? search(s) : category();
document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', arrows) : arrows();
})();
