import json,re,html,os,subprocess
import sys
S=sys.argv[1] if len(sys.argv)>1 else '.'
cfg=json.loads(subprocess.check_output(['node','-e',"global.window={};eval(require('fs').readFileSync('%s/assets/config.js','utf8'));console.log(JSON.stringify(window.JAYDEN.brands))"%S]))
# slug: (url, fa name, en display, keywords extra)
B={
'michaelkors':('michael-kors','مایکل کورس','Michael Kors','کیف مایکل کورس، کفش مایکل کورس، کیف پول مایکل کورس'),
'coach':('coach','کوچ','Coach','کیف کوچ، کیف پول کوچ، کفش کوچ'),
'ralphlauren':('ralph-lauren','رالف لورن','Ralph Lauren','پولو رالف لورن، تی‌شرت رالف لورن، کاپشن رالف لورن، بافت رالف لورن'),
'on':('on','آن رانینگ','On','کفش آن رانینگ، کفش On Cloud، کتونی آن کلاد، Cloudtilt'),
'calvinklein':('calvin-klein','کلوین کلاین','Calvin Klein','کیف کلوین کلاین، کاپشن کلوین کلاین، شلوار جین کلوین کلاین'),
'nike':('nike','نایک','Nike','کفش نایک اورجینال، کتونی نایک، جردن، لباس نایک'),
'chiaraferragni':('chiara-ferragni','کیارا فرانی','Chiara Ferragni','کیف کیارا فرانی، کفش کیارا فرانی، عینک کیارا فرانی'),
'jwpei':('jw-pei','جی دبلیو پی','JW PEI','کیف جی دبلیو پی، کیف دستی JW PEI، کفش JW PEI'),
'toryburch':('tory-burch','توری برچ','Tory Burch','کیف توری برچ، کفش توری برچ'),
'karllagerfeld':('karl-lagerfeld','کارل لاگرفلد','Karl Lagerfeld','کیف کارل لاگرفلد، کفش کارل لاگرفلد'),
'guess':('guess','گس','Guess','کیف گس، کیف پول گس، عطر گس'),
'ecco':('ecco','اکو','ECCO','کفش اکو، کفش طبی اکو، کفش گلف اکو'),
'veja':('veja','وجا','Veja','کفش وجا، اسنیکر وجا'),
'gymshark':('gymshark','جیم‌شارک','Gymshark','لباس ورزشی جیم‌شارک، لگ جیم‌شارک'),
'lululemon':('lululemon','لولولمون','lululemon','لگ لولولمون، لباس ورزشی لولولمون'),
'sephora':('sephora','سفورا','Sephora','لوازم آرایشی سفورا، مراقبت پوست، عطر'),
'clarins':('clarins','کلارنس','Clarins','کرم کلارنس، مراقبت پوست کلارنس'),
'dyson':('dyson','دایسون','Dyson','سشوار دایسون، ایرراپ دایسون، اتو مو دایسون Airstrait، Airwrap'),
'moonswatch':('omega-swatch-moonswatch','اومگا سواچ (مون‌سواچ)','OMEGA × Swatch MoonSwatch','ساعت مون سواچ، ساعت اومگا سواچ، MoonSwatch'),
'blancpain':('blancpain-swatch','بلانپین سواچ','Blancpain × Swatch','ساعت بلانپین سواچ، Scuba Fifty Fathoms'),
'brandwatch':('michael-kors-coach-watches','ساعت مایکل کورس و کوچ','Michael Kors & Coach Watches','ساعت مایکل کورس، ساعت کوچ'),
'luxwatch':('luxury-watches','ساعت‌های لوکس','Luxury Watches','ساعت گوچی، ساعت ورساچ، ساعت تیسوت، ساعت دولچه گابانا'),
'watches':('watches','ساعت مچی برند','Watches','ساعت اورجینال، ساعت زنانه، ساعت مردانه'),
'sunglasses':('luxury-sunglasses','عینک آفتابی لوکس','Luxury Sunglasses','عینک سن لوران، عینک گوچی، عینک پرادا، عینک میو میو'),
'rayban':('ray-ban','ری‌بن','Ray-Ban','عینک ری بن اورجینال، عینک هوشمند ری بن متا (Ray-Ban Meta)، ری بن خلبانی، ری بن ویفرر، ری بن کلاب مستر'),
'eyewear':('sunglasses','عینک آفتابی برند','Sunglasses','عینک ری‌بن، عینک اوکلی، عینک کررا'),
'gap':('gap','گپ','GAP','لباس گپ، هودی گپ، لباس بچه گپ'),
'next':('next-kids','لباس بچه نکست','NEXT Kids','لباس نوزاد نکست، لباس بچگانه'),
'flikflak':('swatch-flik-flak-kids','ساعت بچگانه سواچ (فلیک فلک)','Swatch Flik Flak','ساعت بچه، ساعت فلیک فلک'),
'strollers':('strollers','کالسکه و کریر','Strollers','کالسکه نوزاد، کریر، سیستم سفری'),
'avent':('baby-feeding','شیشه شیر و لوازم تغذیه نوزاد','Baby Feeding','شیشه شیر اونت، استریل کننده'),
'momcozy':('momcozy','لوازم مادر و نوزاد مام‌کوزی','Momcozy','شیردوش مام کوزی'),
'shavers':('shavers','ریش‌تراش و شیور','Shavers','ریش تراش، شیور حرفه‌ای'),
'versace':('versace','ورساچه','Versace','ساعت ورساچه، ساعت ورساچ اورجینال، عینک آفتابی ورساچه، مدوسا'),
'fendi':('fendi','فندی','Fendi','کیف فندی، کفش فندی، اسنیکر فندی اورجینال، عینک آفتابی فندی، پیکابو، باگت'),
'offwhite':('off-white','آف‌وایت','Off-White','کیف آف وایت، کفش آف وایت، اسنیکر آف وایت اورجینال، Out Of Office'),
'luxbrands':('luxury-brands','برندهای لوکس','Luxury Brands','کیف لوکس، کفش لوکس، اسنیکر لوکس، آف وایت'),
'stock':('in-stock','کالاهای موجود در ایران (تحویل فوری)','In Stock','تحویل فوری، موجود در تهران'),
}
# Name shown on the page. Brand names are written in English only; the Persian names above are used
# for the browser title, the search description and the keywords, never in the visible text.
SHOW={'brandwatch':'ساعت Michael Kors و Coach','luxwatch':'ساعت‌های لوکس','watches':'ساعت مچی','sunglasses':'عینک آفتابی لوکس','eyewear':'عینک آفتابی برند','next':'لباس بچهٔ NEXT','flikflak':'ساعت بچگانهٔ Swatch','strollers':'کالسکه و کریر','avent':'شیشه شیر و لوازم تغذیه نوزاد','momcozy':'لوازم مادر و نوزاد Momcozy','shavers':'ریش‌تراش و شیور','luxbrands':'برندهای لوکس','stock':'کالاهای موجود در ایران'}
shown=lambda s:SHOW.get(s,B[s][2])
tpl=open(S+'/brand.html').read()
fa=lambda n:str(n).translate(str.maketrans('0123456789','۰۱۲۳۴۵۶۷۸۹'))
def fmt(n):return fa(f'{n:,}').replace(',','٬')
E_=html.escape
urls=[]
allb=[b for b in cfg if b['slug'] in B]
def links_other(cur):
    return ' · '.join(f'<a href="/{B[b["slug"]][0]}/">{E_(shown(b["slug"]))}</a>' for b in allb if b['slug']!=cur)
for b in allb:
    s=b['slug'];u,F,EN,kw=B[s];N=shown(s)
    try:d=json.load(open(f'{S}/data/{s}.json'))
    except:continue
    cats=[c for c in d.get('cats',[]) if c.get('items')]
    items=[(c,i) for c in cats for i in c['items'] if not i.get('oos')]
    n=len(items)
    if not n:continue
    pr=[i['f'] for _,i in items if i.get('f')]
    lo,hi=(min(pr),max(pr)) if pr else (0,0)
    catn=[]; [catn.append(c['fa']) for c in cats if c['fa'] not in catn]
    catn=catn[:8]
    disc=max([i.get('d',0) or 0 for _,i in items]+[0])
    title=f'خرید {F} اورجینال ({EN}) با قیمت تومان | جایدن JAYDEN'
    desc=f'{fmt(n)} مدل {F} ({EN}) اورجینال: {"، ".join(catn[:4])}. قیمت نهایی به تومان'+(f'، تخفیف تا {fa(disc)}٪' if disc>=10 else '')+'. سفارش از آمریکا، اروپا و دبی با جایدن.'
    canon=f'https://jaydenim.com/{u}/'
    img=next((i['i'][0] for _,i in items if i.get('i')),'')
    if img and not img.startswith('http'): img='https://jaydenim.com/'+img.lstrip('/')
    # products sample: spread across cats
    samp=[];per=max(2,30//max(1,len(cats)))
    for c in cats:
        samp+= [(c,i) for i in c['items'] if not i.get('oos')][:per]
    samp=samp[:30]
    def pimg(i):
        x=i['i'][0] if i.get('i') else ''
        return x if x.startswith('http') else 'https://jaydenim.com/'+x.lstrip('/')
    ld=[{"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":[
        {"@type":"ListItem","position":1,"name":"جایدن","item":"https://jaydenim.com/"},
        {"@type":"ListItem","position":2,"name":F,"item":canon}]},
        {"@context":"https://schema.org","@type":"CollectionPage","name":f'{F} | {EN}',"url":canon,"description":desc,"inLanguage":"fa-IR",
         "isPartOf":{"@type":"WebSite","name":"JAYDEN","url":"https://jaydenim.com/"},
         "mainEntity":{"@type":"ItemList","numberOfItems":n,"itemListElement":[
           {"@type":"ListItem","position":k+1,"item":{"@type":"Product","name":f'{i.get("br") or EN} {i["b"]}'+(f' - {i["c"]}' if i.get('c') else ''),"image":pimg(i),"sku":i['k'],
             "brand":{"@type":"Brand","name":i.get('br') or EN},
             **({"offers":{"@type":"Offer","price":i['f']*10,"priceCurrency":"IRR","availability":"https://schema.org/InStock","url":canon}} if i.get('f') else {})}}
           for k,(c,i) in enumerate(samp)]}},
        {"@context":"https://schema.org","@type":"FAQPage","mainEntity":[
          {"@type":"Question","name":f'آیا محصولات {F} در جایدن اورجینال هستند؟',"acceptedAnswer":{"@type":"Answer","text":f'بله. همه‌ی محصولات {EN} مستقیماً از فروشگاه‌های رسمی و معتبر آمریکا، اروپا و امارات خریداری و برای شما ارسال می‌شوند.'}},
          {"@type":"Question","name":f'قیمت محصولات {F} به چه صورت است؟',"acceptedAnswer":{"@type":"Answer","text":'قیمت‌ها نهایی و به تومان نوشته شده‌اند؛ برای تأیید قیمت و موجودی لحظه‌ای از طریق دایرکت اینستاگرام یا واتساپ پیام دهید.'}},
          {"@type":"Question","name":f'چطور {F} سفارش بدهم؟',"acceptedAnswer":{"@type":"Answer","text":'کد محصول را از صفحه‌ی محصول کپی کنید و از طریق دایرکت اینستاگرام jaydenim.co یا واتساپ برای ما بفرستید.'}}]}]
    lis=''.join(f'<li>{E_(i.get("br") or EN)} {E_(i["b"])}{" · "+E_(i["c"]) if i.get("c") and not re.search("[۰-۹]+ رنگ",i["c"]) else ""} — {fmt(i["f"])} تومان</li>' for c,i in samp if i.get('f'))
    seo=f'''<section class="seo-b" aria-label="درباره‌ی {E_(N)}">
<h2>خرید {E_(N)} اورجینال</h2>
<p>در جایدن {fmt(n)} مدل اورجینال از {E_(N)} را با قیمت نهایی به تومان می‌بینید{"، از "+fmt(lo)+" تا "+fmt(hi)+" تومان" if lo else ""}. دسته‌بندی‌ها: {E_("، ".join(catn))}.{" بسیاری از مدل‌ها تا "+fa(disc)+"٪ تخفیف دارند." if disc>=10 else ""} همه‌ی کالاها از فروشگاه‌های رسمی آمریکا، اروپا و دبی خریداری می‌شوند؛ برای سفارش کد محصول را در دایرکت اینستاگرام یا واتساپ بفرستید.</p>
<h3>نمونه‌ای از مدل‌های {E_(N)}</h3><ul>{lis}</ul>
<h3>سؤالات رایج</h3>
<details><summary>آیا محصولات {E_(N)} اورجینال هستند؟</summary><p>بله؛ همه‌ی محصولات {E_(N)} مستقیماً از فروشگاه‌های رسمی و معتبر آمریکا، اروپا و امارات خریداری می‌شوند.</p></details>
<details><summary>قیمت‌ها نهایی است؟</summary><p>قیمت‌ها به تومان و نهایی نوشته شده‌اند؛ برای تأیید قیمت و موجودی لحظه‌ای از طریق دایرکت یا واتساپ پیام بدهید.</p></details>
<details><summary>چطور سفارش بدهم؟</summary><p>کد محصول را از صفحه‌ی محصول بردارید و در دایرکت اینستاگرام یا واتساپ برای ما بفرستید.</p></details>
<h3>برندهای دیگر جایدن</h3><p class="ob2">{links_other(s)}</p>
<p><a href="/contact/">تماس با جایدن · واتساپ و اینستاگرام</a></p>
</section>
'''
    h=tpl
    h=h.replace('<meta charset="utf-8">\n<base href="/">','<meta charset="utf-8">',1).replace('<meta charset="utf-8">','<meta charset="utf-8">\n<base href="/">\n<script>window.JB='+json.dumps(s)+'</script>',1)
    h=re.sub(r'<title>.*?</title>',f'<title>{E_(title)}</title>',h,1)
    h=re.sub(r'<meta name="description" content="[^"]*">',f'<meta name="description" content="{E_(desc)}">',h,1)
    h=h.replace('<meta property="og:type"',f'<meta name="keywords" content="{E_(kw)}">\n<meta property="og:type"',1)
    h=re.sub(r'<meta property="og:title" content="[^"]*">',f'<meta property="og:title" content="{E_(N)} اورجینال | JAYDEN">',h,1)
    h=re.sub(r'<meta property="og:description" content="[^"]*">',f'<meta property="og:description" content="{E_(desc)}">',h,1)
    h=re.sub(r'<meta property="og:url" content="[^"]*">',f'<meta property="og:url" content="{canon}">',h,1)
    h=re.sub(r'<link rel="canonical"[^>]*>\n<script>\(function\(\)\{[^\n]*</script>',f'<link rel="canonical" href="{canon}">\n<script type="application/ld+json">{json.dumps(ld,ensure_ascii=False)}</script>',h,1)
    assert ('<link rel="canonical" href="'+canon+'">') in h, s
    h=h.replace("b=q.get('b'),","b=q.get('b')||window.JB,",1)
    h=h.replace('<h1 id="bname"></h1>',f'<h1 id="bname">{E_(N)}</h1>',1)
    h=h.replace('<main id="list"></main>','<main id="list"></main>\n'+seo,1)
    os.makedirs(f'{S}/{u}',exist_ok=True)
    open(f'{S}/{u}/index.html','w').write(h)
    urls.append(canon)
json.dump({s:B[s][0] for s in B},open(S+'/data/seo-urls.json','w'))
print(len(urls))
