#!/usr/bin/env python3
"""JAYDEN site builder (runs in GitHub Actions).
Copies the repo into OUT, regenerates brand landing pages, then creates
clean URLs: /<brand>/<section>/ and /<brand>/<product-name>/ with their own
title, description, link-preview image and structured data. Also writes sitemap.xml
and a brand-link map so every brand.html?b=... link becomes /<brand>/.
Usage: python3 tools/build.py _site
"""
import json, os, re, sys, shutil, html, subprocess, unicodedata

SRC = os.path.abspath(os.path.dirname(os.path.dirname(__file__)))
OUT = os.path.abspath(sys.argv[1] if len(sys.argv) > 1 else '_site')
SITE = 'https://jaydenim.com'
E = html.escape
FA = str.maketrans('0123456789', '۰۱۲۳۴۵۶۷۸۹')
def fmt(n): return f'{int(n):,}'.translate(FA).replace(',', '٬')

# 1) copy the site
SKIP = {'.git', '.github', 'tools', os.path.basename(OUT), 'index-old.html', 'preview.html', 'README.md'}
if os.path.exists(OUT): shutil.rmtree(OUT)
shutil.copytree(SRC, OUT, ignore=lambda d, names: [n for n in names if d == SRC and n in SKIP])
open(os.path.join(OUT, '.nojekyll'), 'w').close()

# 1b) brand names are written in English everywhere: catch Persian ones inside data files (also in future uploads)
L, R = r'(?<![\u0620-\u064A\u066E-\u06D3])', r'(?![\u0620-\u064A\u066E-\u06D3])'
ENG = [(r'ری[\u200c ]?بن', 'Ray-Ban'), ('رالف لورن', 'Ralph Lauren'), ('مایکل کورس', 'Michael Kors'), ('توری برچ', 'Tory Burch'), ('کارل لاگرفلد', 'Karl Lagerfeld'), ('کیارا فرانی', 'Chiara Ferragni'), ('کلوین کلاین', 'Calvin Klein'), (r'جیم[\u200c ]?شارک', 'Gymshark'), ('لولولمون', 'lululemon'), ('جی دبلیو پی', 'JW PEI'), ('دایسون', 'Dyson'), ('سفورا', 'Sephora'), ('کلارنس', 'Clarins'), ('نایکی?', 'Nike'), ('ورساچه?', 'Versace'), ('فندی', 'Fendi'), (r'آف[\u200c ]?وایت', 'Off-White'), ('گوچی', 'Gucci'), ('پرادا', 'Prada'), (r'[اآ]و?مگا', 'OMEGA'), ('سواچ', 'Swatch'), ('کوچ', 'Coach'), ('گپ', 'GAP'), ('نکست', 'NEXT'), ('وجا', 'Veja'), ('اکو', 'ECCO'), ('آن رانینگ', 'On'), (r'مام[\u200c ]?کوزی', 'Momcozy')]
for f in [os.path.join(OUT, 'data', n) for n in os.listdir(os.path.join(OUT, 'data')) if n.endswith('.json')] + [os.path.join(OUT, 'stories.json')]:
    t0 = t = open(f, encoding='utf-8').read()
    for a, b in ENG: t = re.sub(L + a + R, b, t)
    if 'Slingback' in t and '"cats"' in t:                       # slingback shoes must not be described as sling bags
        d = json.loads(t); n = 0
        for c in d.get('cats', []):
            for i in c['items']:
                if re.search(r'Slingback', i.get('b', '')) and not re.search(r'\bBag\b', i['b']) and str(i.get('x', '')).startswith('کیف'): i['x'] = 'کفش پشت‌باز'; n += 1
        if n: t = json.dumps(d, ensure_ascii=False, separators=(',', ':')); print('slingback', os.path.basename(f), n)
    if t != t0: json.loads(t); open(f, 'w', encoding='utf-8').write(t)

# 2) brand landing pages (also writes data/seo-urls.json)
subprocess.check_call([sys.executable, os.path.join(SRC, 'tools', 'gen_brands.py'), OUT])
U = json.load(open(os.path.join(OUT, 'data', 'seo-urls.json')))           # slug -> url
subprocess.check_call(['node', os.path.join(SRC, 'tools', 'gen_index.mjs'), OUT])   # adds the product types used in product pages (runs again in 4b, with links)
cfg = json.loads(subprocess.check_output(['node', '-e', "global.window={};eval(require('fs').readFileSync('%s/assets/config.js','utf8'));console.log(JSON.stringify(window.JAYDEN))" % OUT]))
SECFA = {s['id']: s['fa'] for s in cfg.get('sections', [])}
RESERVED = set(SECFA) | {'women', 'men', 'kids', 'beauty', 'watch', 'lux', 'deal', 'stock', 'data', 'assets', 'img', 'fonts'}

def slugify(t):
    t = unicodedata.normalize('NFKD', t).encode('ascii', 'ignore').decode().lower()
    t = re.sub(r'&', ' and ', t)
    t = re.sub(r'[^a-z0-9]+', '-', t).strip('-')
    if len(t) > 80: t = t[:80].rsplit('-', 1)[0]
    return t

def absimg(x):
    return x if x.startswith('http') else SITE + '/' + x.lstrip('/')

def set_meta(h, prop, val, attr='property'):
    pat = r'<meta %s="%s" content="[^"]*">' % (attr, re.escape(prop))
    new = '<meta %s="%s" content="%s">' % (attr, prop, E(val))
    return re.sub(pat, lambda m: new, h, count=1) if re.search(pat, h) else h.replace('</title>', '</title>\n' + new, 1)

def page_from(base, *, title, desc, url, img=None, img_wh=None, ogtype='website', ld=None, js='', seo=''):
    h = base
    h = re.sub(r'<title>.*?</title>', lambda m: f'<title>{E(title)}</title>', h, count=1, flags=re.S)
    h = set_meta(h, 'description', desc, 'name')
    h = set_meta(h, 'og:title', title)
    h = set_meta(h, 'og:description', desc)
    h = set_meta(h, 'og:url', url)
    h = set_meta(h, 'og:type', ogtype)
    if img:
        h = set_meta(h, 'og:image', img)
        h = set_meta(h, 'twitter:image', img, 'name')
        if img_wh:
            h = set_meta(h, 'og:image:width', str(img_wh[0])); h = set_meta(h, 'og:image:height', str(img_wh[1]))
        else:
            h = re.sub(r'<meta property="og:image:(width|height)" content="[^"]*">\n?', '', h)
        h = set_meta(h, 'twitter:card', 'summary_large_image', 'name')
    h = re.sub(r'<link rel="canonical"[^>]*>', lambda m: f'<link rel="canonical" href="{url}">', h, count=1)
    if ld is not None:
        h = re.sub(r'<script type="application/ld\+json">.*?</script>', lambda m: '<script type="application/ld+json">' + json.dumps(ld, ensure_ascii=False) + '</script>', h, count=1, flags=re.S)
    if js:
        h = re.sub(r'<script>window\.JB=("[^"]*")</script>', lambda m: '<script>window.JB=' + m.group(1) + ';' + js + '</script>', h, count=1)
    if seo is not None:
        h = re.sub(r'<section class="seo-b".*?</section>', lambda m: seo, h, count=1, flags=re.S)
    return h

sitemap = [SITE + '/', SITE + '/contact/']
brand_secs = {}
nprod = 0
for b in cfg.get('brands', []):
    s = b['slug']; u = U.get(s)
    if not u: continue
    landing = os.path.join(OUT, u, 'index.html')
    if not os.path.exists(landing): continue
    base = open(landing, encoding='utf-8').read()
    sitemap.append(f'{SITE}/{u}/')
    dpath = os.path.join(OUT, 'data', s + '.json')
    try: d = json.load(open(dpath, encoding='utf-8'))
    except Exception: continue
    en = d.get('brand') or b.get('name') or s
    bname = b.get('name') or en

    # 3) section pages /<brand>/<section>/
    secs = b.get('secs') or []
    if len(secs) > 1:
        brand_secs[s] = {}
        for sec in secs:
            g = (b.get('group') or {}).get(sec)
            q = '?s=' + sec + ('&g=' + g if g else '')
            brand_secs[s][sec] = g or ''
            sfa = SECFA.get(sec, sec)
            title = re.search(r'<title>(.*?)</title>', base, re.S).group(1)
            surl = f'{SITE}/{u}/{sec}/'
            h = page_from(base, title=f'{sfa} · {html.unescape(title)}', desc=re.search(r'<meta name="description" content="([^"]*)"', base).group(1) and html.unescape(re.search(r'<meta name="description" content="([^"]*)"', base).group(1)),
                          url=surl, js='window.JQ=' + json.dumps(q) + ';window.JS=' + json.dumps(sec), seo=None)
            os.makedirs(os.path.join(OUT, u, sec), exist_ok=True)
            open(os.path.join(OUT, u, sec, 'index.html'), 'w', encoding='utf-8').write(h)
            sitemap.append(surl)

    # 4) product pages /<brand>/<product>/
    used = set(RESERVED)
    try: used |= set(os.listdir(os.path.join(OUT, u)))
    except Exception: pass
    for c in d.get('cats', []):
        for p in c.get('items', []):
            col = p.get('c') or ''
            if re.search(r'[\u0600-\u06FF]', col) and not re.search(r'[A-Za-z]', col): col = ''
            name = ' '.join(x for x in [p.get('b', ''), col] if x)
            base_slug = slugify(name) or slugify(p['k'])
            sl = base_slug; n = 2
            while sl in used:
                sl = f'{base_slug}-{n}'; n += 1
            used.add(sl); p['u'] = sl
            purl = f'{SITE}/{u}/{sl}/'
            brn = p.get('br') or bname
            nm = p.get('b', '')
            disp = (nm if nm.lower().startswith(brn.lower()) else f'{brn} {nm}') + (f' - {p["c"]}' if p.get('c') else '')
            price = p.get('f')
            title = f'{disp} | خرید اورجینال' + (f' {fmt(price)} تومان' if price and not p.get('oos') else '') + ' | جایدن'
            xs = (p.get('x') or '').strip()
            desc = (f'{disp} اورجینال' + (f' با قیمت {fmt(price)} تومان' if price and not p.get('oos') else '') +
                    (f' ({fmt(p["d"])}٪ تخفیف)' if p.get('d') and p.get('d', 0) >= 5 and not p.get('oos') else '') + '. ' + xs[:140] +
                    (' · ' if xs else '') + 'سفارش از طریق دایرکت اینستاگرام یا واتساپ جایدن.')
            img = absimg(p['i'][0]) if p.get('i') else None
            ld = [{"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [
                    {"@type": "ListItem", "position": 1, "name": "جایدن", "item": SITE + '/'},
                    {"@type": "ListItem", "position": 2, "name": bname, "item": f'{SITE}/{u}/'},
                    {"@type": "ListItem", "position": 3, "name": disp, "item": purl}]},
                  {"@context": "https://schema.org", "@type": "Product", "name": disp, "sku": p['k'],
                   "image": [absimg(x) for x in (p.get('i') or [])[:4]], "description": (p.get('ds') or xs or disp)[:500],
                   "brand": {"@type": "Brand", "name": brn},
                   **({"offers": {"@type": "Offer", "url": purl, "priceCurrency": "IRR", "price": int(price) * 10,
                                  "availability": "https://schema.org/" + ("OutOfStock" if p.get('oos') else "InStock")}} if price else {})}]
            seo = (f'<section class="seo-b" aria-label="{E(disp)}"><h2>{E(disp)}</h2>'
                   + (f'<p>{E(xs)}</p>' if xs else '')
                   + (f'<p>قیمت: {fmt(price)} تومان' + (f' · {fmt(p["d"])}٪ تخفیف' if p.get('d') else '') + '</p>' if price else '')
                   + f'<p><a href="/{u}/">همه‌ی محصولات {E(bname)}</a></p></section>')
            h = page_from(base, title=title, desc=desc, url=purl, img=img, ogtype='product', ld=ld,
                          js='window.JP=' + json.dumps(p['k']) + ';window.JPD=' + json.dumps({'p': {x: v for x, v in p.items() if x not in ('usd', 'aed', 'fx', 'asin', 'src', 'tg', 'm', 's')}, 'c': {x: c[x] for x in ('id', 'g', 'fa', 'dg', 'ty') if x in c}, 'u': u, 'n': d.get('brand') or ''}, ensure_ascii=False, separators=(',', ':')).replace('</', '<\\/'), seo=seo)
            os.makedirs(os.path.join(OUT, u, sl), exist_ok=True)
            open(os.path.join(OUT, u, sl, 'index.html'), 'w', encoding='utf-8').write(h)
            if not p.get('oos'): sitemap.append(purl)
            nprod += 1
    d['url'] = u
    json.dump(d, open(dpath, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))

# 4b) menu, shop lists, search and set suggestions
subprocess.check_call(['node', os.path.join(SRC, 'tools', 'gen_index.mjs'), OUT])
for q in ['g=w', 'g=m', 'g=k', 'g=b', 'g=x&f=sale', 'g=x&t=shoe', 'g=x&t=bag', 'g=x&t=watch', 'g=x&t=glasses']: sitemap.append(f'{SITE}/shop/?{q}')

# 5) brand-link map: brand.html?b=x&s=y -> /x-url/y/
pretty = r'''
window.JU=%s;window.JSEC=%s;
(function(){function pr(h){var m=/^\/?brand\.html\?([^#]*)(#.*)?$/.exec(h||'');if(!m)return null;var q=new URLSearchParams(m[1]),b=q.get('b');if(!b||!JU[b])return null;var p='/'+JU[b]+'/',S=JSEC[b],s=q.get('s'),g=q.get('g');q.delete('b');
if(s&&S&&(s in S)&&(!g||g===S[s])){p+=s+'/';q.delete('s');q.delete('g');}else if(s&&!S){q.delete('s');}
var x=q.toString();return p+(x?'?'+x:'')+(m[2]||'');}
function fix(r){(r||document).querySelectorAll('a[href*="brand.html?"]').forEach(function(a){var n=pr(a.getAttribute('href'));if(n)a.setAttribute('href',n);});}
window.jaydenPretty=pr;
function go(){fix();try{new MutationObserver(function(ms){ms.forEach(function(m){m.addedNodes.forEach(function(n){if(n.nodeType===1){if(n.matches&&n.matches('a[href*="brand.html?"]')){var v=pr(n.getAttribute('href'));if(v)n.setAttribute('href',v);}fix(n);}});});}).observe(document.documentElement,{childList:true,subtree:true});}catch(e){}}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go();})();
''' % (json.dumps(U), json.dumps(brand_secs))
with open(os.path.join(OUT, 'assets', 'config.js'), 'a', encoding='utf-8') as f: f.write(pretty)

# 6) sitemap
xml = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + ''.join(f'<url><loc>{E(x)}</loc></url>\n' for x in sitemap) + '</urlset>\n'
open(os.path.join(OUT, 'sitemap.xml'), 'w').write(xml)
print(f'brands={len(U)} products={nprod} sitemap={len(sitemap)}')
