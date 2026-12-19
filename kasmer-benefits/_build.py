"""Builds the Kasmer Benefits Consulting sample site (plain static HTML), design 2: "the ring".
Run:  python3 kasmer-benefits/_build.py
Every fact comes from kasmerbenefits.com (pulled 12/4/2026) or from CMS / Medicare.gov 2026 and 2027 figures.
The segmented ring in his logo is the design motif: portraits sit in it, the Medicare dates tool fills it in."""
import os, html, math

ROOT = os.path.dirname(os.path.abspath(__file__))
PHONE_G = '(610) 246-6768'; TEL_G = '+16102466768'
PHONE_D = '(610) 674-0023'; TEL_D = '+16106740023'
MAIL_G = 'Gary@kasmerbenefits.com'; MAIL_D = 'Donna@kasmerbenefits.com'
RX_URL = 'https://my.destinationrx.com/hub/s/SS5S4L1SA'
MA_URL = ('https://pinnacle7.destinationrx.com/PC/Agent/u/R0FSWUtBU01FUg/Consumer?SourceSiteType=YnJva2Vy'
          '&AgentLoginDomain=UGlubmFjbGVfUENCcm9rZXJfUFJPRA%3d%3d&SourceSiteId=NzVlZDMyOWItMTIwNS1lZTExLTg2YjktMDA1MDU2YmRiNWU2&lang=en&PY=1')
DENTAL_URL = 'https://www.insuranceforeveryone.com/?portal=10663926'
TRAVEL_URL = 'https://www.geobluetravelinsurance.com/product_overview.cfm?header=y&link_id=169674&personalized=y'
STATES = [('PA', 'Pennsylvania'), ('NJ', 'New Jersey'), ('DE', 'Delaware'), ('MD', 'Maryland'), ('VA', 'Virginia'),
          ('NY', 'New York'), ('SC', 'South Carolina'), ('FL', 'Florida'), ('MI', 'Michigan'), ('MA', 'Massachusetts')]

NAV = [('medicare.html', 'Medicare'), ('business-benefits.html', 'Business'), ('individual-health.html', 'Individual'),
       ('life-and-long-term-care.html', 'Life and Care'), ('tools.html', 'Free Tools'), ('team.html', 'Our Team'), ('contact.html', 'Contact')]
MED_TABS = [('medicare.html', 'Basics'), ('which-path.html', 'Which path?'), ('turning-65.html', 'Turning 65'),
            ('working-past-65.html', 'Still working?'), ('medicare-costs.html', '2027 costs'), ('medicare-supplement-plans.html', 'Supplement plans'),
            ('my-medicines.html', 'Medicine list'), ('medicare-mail.html', 'Mail decoder'), ('helping-a-parent.html', 'Helping a parent'),
            ('medicare-glossary.html', 'Glossary')]
MED_PAGES = [h for h, _ in MED_TABS] + ['compare-costs.html', 'pennsylvania-help.html', 'plan-checkup.html', 'first-year.html']
SITE = 'https://kasmer-benefits.vercel.app'  # planned address, used for the text message preview picture
JSONLD = ('<script type="application/ld+json">{"@context":"https://schema.org","@type":"InsuranceAgency","name":"Kasmer Benefits Consulting",'
          '"telephone":"+1-610-246-6768","email":"Gary@kasmerbenefits.com","address":{"@type":"PostalAddress","postOfficeBoxNumber":"821",'
          '"addressLocality":"Narberth","addressRegion":"PA","postalCode":"19072","addressCountry":"US"},'
          '"areaServed":["PA","NJ","DE","MD","VA","NY","SC","FL","MI","MA"],"founder":{"@type":"Person","name":"Gary Kasmer"}}</script>')
AC = ' aria-current="page"'
SEARCH = []
BIG = '<button class="big-btn" type="button" data-big aria-pressed="false" aria-label="Larger text"><span aria-hidden="true">A<b>A</b></span></button>'
SEARCH_ICON = '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M16 16l4.5 4.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>'

ARROW = '<svg class="ar" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h15M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>'
PHONE_ICON = '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 10.8a15.1 15.1 0 006.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 013 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.4 0 .8-.2 1z" fill="currentColor"/></svg>'
MAIL_ICON = '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5.5" width="18" height="13" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M4 7l8 6 8-6" fill="none" stroke="currentColor" stroke-width="2"/></svg>'
CAL_ICON = '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M3.5 10h17M8 3v4M16 3v4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>'
CHECK = '<svg class="ck" viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10.5l4 4 8-9" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>'

DISCLAIM = ('We do not offer every plan available in your area. Any information we provide is limited to those plans we do offer in your area. '
            'Please contact Medicare.gov or 1-800-MEDICARE (TTY 1-877-486-2048) to get information on all of your options. '
            'Not affiliated with or endorsed by the U.S. government or the federal Medicare program.')


def e(s):
    return html.escape(s, quote=True)


# ---------------------------------------------------------------- the ring (from the logo)
def ring(n=8, ro=100, ri=78, gap=5, rot=-90, classes=None, extra_ring=None, cls='ring'):
    """Segmented ring SVG like the Kasmer logo. classes: css class per segment."""
    def seg(a0, a1, r_o, r_i, c):
        a0r, a1r = math.radians(a0), math.radians(a1)
        large = 1 if (a1 - a0) > 180 else 0
        p = lambda r, a: (round(110 + r * math.cos(a), 2), round(110 + r * math.sin(a), 2))
        x1, y1 = p(r_o, a0r); x2, y2 = p(r_o, a1r); x3, y3 = p(r_i, a1r); x4, y4 = p(r_i, a0r)
        return (f'<path class="{c}" d="M{x1} {y1}A{r_o} {r_o} 0 {large} 1 {x2} {y2}L{x3} {y3}'
                f'A{r_i} {r_i} 0 {large} 0 {x4} {y4}Z"/>')
    out = []
    step = 360 / n
    for i in range(n):
        a0 = rot + i * step + gap / 2
        out.append(seg(a0, a0 + step - gap, ro, ri, (classes or ['s'] * n)[i]))
    if extra_ring:
        n2, r2o, r2i, c2 = extra_ring
        st2 = 360 / n2
        for i in range(n2):
            a0 = rot + 22 + i * st2 + gap / 2
            out.append(seg(a0, a0 + st2 - gap, r2o, r2i, c2))
    return f'<svg class="{cls}" viewBox="0 0 220 220" aria-hidden="true">{"".join(out)}</svg>'


def portrait(img, alt, size_cls='', w=480):
    r = ring(8, 109, 99, 6, -90, ['s1', 's2', 's1', 's2', 's1', 's2', 's1', 's2'])
    return f'<div class="port {size_cls}">{r}<img src="img/{img}" alt="{e(alt)}" width="{w}" height="{w}"></div>'


# ---------------------------------------------------------------- page shell
def head(title, desc, page):
    full = title if page == 'index.html' else f'{title} | Kasmer Benefits Consulting'
    return f'''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>{e(full)}</title>
<meta name="description" content="{e(desc)}">
<meta name="robots" content="noindex, nofollow">
<meta name="theme-color" content="#f6f1e7">
<link rel="icon" type="image/png" href="img/favicon.png">
<link rel="apple-touch-icon" href="img/mark.png">
<link rel="preload" href="fonts/figtree.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="fonts/fraunces.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="css/site.css">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Kasmer Benefits Consulting">
<meta property="og:title" content="{e(full)}">
<meta property="og:description" content="{e(desc)}">
<meta property="og:image" content="{SITE}/img/share.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
{JSONLD if page == "index.html" else ""}
<script>try{{if(localStorage.getItem('kasmer-big')==='1')document.documentElement.classList.add('big')}}catch(e){{}}</script>
<script>window.va=window.va||function(){{(window.vaq=window.vaq||[]).push(arguments)}};</script>
<script defer src="/_vercel/insights/script.js"></script>
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
'''


def header(page):
    links = ''.join(f'<a href="{h}"{AC if (page == h or (h == "medicare.html" and page in MED_PAGES)) else ""}>{l}</a>' for h, l in NAV)
    return f'''<header class="hdr">
  <div class="wrap hdr-in">
    <a class="brand" href="index.html" aria-label="Kasmer Benefits Consulting home"><img src="img/logo.png" alt="Kasmer Benefits Consulting" width="390" height="92"></a>
    <nav class="nav" id="nav" aria-label="Main"><div class="nav-tools"><button class="nav-srch" type="button">{SEARCH_ICON}<em>Search the site</em></button><button class="nav-big" type="button" data-big aria-pressed="false"><span>A<b>A</b></span><em>Larger text</em></button></div>{links}<a class="nav-call" href="tel:{TEL_G}">{PHONE_ICON}Call Gary {PHONE_G}</a></nav>
    {BIG}
    <button class="srch-btn" type="button" aria-expanded="false" aria-controls="srch" aria-label="Search the site">{SEARCH_ICON}</button>
    <a class="hdr-call" href="tel:{TEL_G}">{PHONE_ICON}<span>{PHONE_G}</span></a>
    <button class="menu-btn" type="button" aria-expanded="false" aria-controls="nav"><span class="mb-bars"><i></i><i></i></span>Menu</button>
  </div>
  <div class="srch" id="srch" hidden><div class="wrap srch-in"><input id="srch-q" type="search" placeholder="Search, for example: IRMAA" autocomplete="off" aria-label="Search the site"><ul id="srch-r"></ul></div></div>
</header>
<div class="season" id="season" hidden></div>
'''


def medtabs(page):
    t = ''.join(f'<a href="{h}"{AC if h == page else ""}>{l}</a>' for h, l in MED_TABS)
    return f'<div class="subnav"><div class="wrap subnav-in" role="navigation" aria-label="Medicare pages"><span class="subnav-lab">Medicare guide</span>{t}</div></div>\n'


def footer():
    states = ', '.join(n for _, n in STATES)
    links = ''.join(f'<a href="{h}">{l}</a>' for h, l in NAV)
    return f'''<footer class="ftr">
  <div class="wrap">
    <div class="ftr-row">
      <div class="ftr-brand">
        <img class="ftr-logo" src="img/logo-rev.png" alt="Kasmer Benefits Consulting" width="390" height="92" loading="lazy">
        <p class="ftr-creds">Pennie Certified Broker &middot; Member, Delaware County Chamber of Commerce</p>
      </div>
      <div class="ftr-contact">
        <p><strong>Gary Kasmer</strong> <a href="tel:{TEL_G}">{PHONE_G}</a></p>
        <p><strong>Donna Davis</strong> <a href="tel:{TEL_D}">{PHONE_D}</a></p>
        <p>P.O. Box 821, Narberth, PA 19072</p>
      </div>
    </div>
    <nav class="ftr-links" aria-label="Footer">{links}<a href="medicare-glossary.html">Glossary</a></nav>
    <div class="ftr-legal">
      <p>{DISCLAIM}</p>
      <p>&copy; <span data-year>2026</span> Kasmer Benefits Consulting. Serving {states}. Medicare figures are the 2027 amounts published by CMS unless marked 2026.</p>
    </div>
  </div>
</footer>
<div class="callbar" aria-label="Quick contact">
  <a href="tel:{TEL_G}">{PHONE_ICON}<span>Call Gary</span></a>
  <a href="contact.html">{MAIL_ICON}<span>Ask a question</span></a>
</div>
<script src="js/search-index.js"></script>
<script src="js/site.js"></script>
</body>
</html>
'''


def page(fname, title, desc, body):
    out = head(title, desc, fname) + header(fname)
    if fname in MED_PAGES:
        out += medtabs(fname)
    pager = ''
    hs = [h for h, _ in MED_TABS]
    if fname in hs:
        i = hs.index(fname); n = len(MED_TABS)
        pv, nx = MED_TABS[(i - 1) % n], MED_TABS[(i + 1) % n]
        prev_html = f'<a class="gp gp-prev" href="{pv[0]}"><span class="gp-k">Previous</span><span class="gp-t">{pv[1]}</span></a>' if i > 0 else '<span></span>'
        next_html = f'<a class="gp gp-next" href="{nx[0]}"><span class="gp-k">Next in the guide</span><span class="gp-t">{nx[1]}{ARROW}</span></a>' if i < n - 1 else ''
        pager = f'<nav class="gpager wrap" aria-label="Medicare guide">{prev_html}{next_html}</nav>'
    if pager and '<section class="cta' in body:
        k = body.rfind('<section class="cta')
        body = body[:k] + pager + '\n' + body[k:]
    elif pager:
        body += pager
    out += '<main id="main">\n' + body + '\n</main>\n' + footer()
    if fname != '404.html':
        SEARCH.append([title.split(' | ')[0], fname, desc, ''])
    with open(os.path.join(ROOT, fname), 'w', encoding='utf-8') as f:
        f.write(out)
    for bad in ('—', '–'):
        assert bad not in out, (fname, 'has a long dash')
    print('wrote', fname, len(out))


def pagehead(kicker, h1, lead, side=''):
    rg = ring(8, 104, 74, 5, -90, ['o1', 'o2', 'o3', 'o2', 'o1', 'o2', 'o3', 'o2'], (8, 64, 42, 'o4'), 'ph-ring')
    side_html = f'<div class="ph-side">{side}</div>' if side else ''
    return f'''<section class="ph{" ph-has-side" if side else ""}">
  {rg}
  <div class="wrap ph-in">
    <div class="ph-txt">
      <p class="eyebrow">{kicker}</p>
      <h1>{h1}</h1>
      <p class="lead">{lead}</p>
    </div>
    {side_html}
  </div>
</section>'''


def photo_side(img, alt):
    sm = img.replace('.webp', '-700.webp')
    return f'<div class="ph-photo"><img src="img/{img}" srcset="img/{sm} 700w, img/{img} 1400w" sizes="(max-width:1140px) 92vw, 480px" alt="{e(alt)}" width="1400" height="933"></div>'


def mfld(i, lab, hint, ph, per):
    return (f'<label class="fld"><span>{lab}</span><span class="money-in money-sm"><b>$</b><input id="{i}" data-money inputmode="numeric" autocomplete="off" placeholder="{ph}"><em>{per}</em></span><small>{hint}</small></label>')


def sechead(num, title, sub=''):
    s = f'<p>{sub}</p>' if sub else ''
    return f'<div class="sh"><span class="sh-n">{num}</span><div><h2>{title}</h2>{s}</div></div>'


def cta(title='Get started with a benefits review.', sub='Tell us what you have now and what is changing. We lay out your options in plain English and help you choose.'):
    rg = ring(8, 104, 74, 5, -90, ['c1', 'c2', 'c1', 'c2', 'c1', 'c2', 'c1', 'c2'], None, 'cta-ring')
    return f'''<section class="cta">
  <div class="wrap cta-in">
    {rg}
    <div class="cta-txt">
      <h2>{title}</h2>
      <p>{sub}</p>
    </div>
    <div class="cta-btns">
      <a class="btn btn-gold" href="tel:{TEL_G}">{PHONE_ICON}Call {PHONE_G}</a>
      <a class="btn btn-ghost" href="contact.html">Send a question{ARROW}</a>
      <button class="share" type="button" data-share>Text this page to a friend</button>
    </div>
  </div>
</section>'''


def faq(items):
    import json as _j, re as _r, html as _h
    strip = lambda x: _r.sub(r'\s+', ' ', _h.unescape(_r.sub(r'<[^>]+>', ' ', x))).strip()
    ld = _j.dumps({'@context': 'https://schema.org', '@type': 'FAQPage', 'mainEntity': [{'@type': 'Question', 'name': strip(q), 'acceptedAnswer': {'@type': 'Answer', 'text': strip(a)}} for q, a in items]}, ensure_ascii=False)
    return f'<script type="application/ld+json">{ld}</script>' + '<div class="faq">' + ''.join(
        f'<details><summary><span>{q}</span><i aria-hidden="true"></i></summary><div class="faq-a">{a}</div></details>' for q, a in items) + '</div>'


def ticks(items):
    return '<ul class="ticks">' + ''.join(f'<li>{CHECK}<span>{i}</span></li>' for i in items) + '</ul>'


YEAR = [
    ('January', 'oep', ['Plan choices made in the fall start January 1', '<b>Advantage Open Enrollment</b> opens January 1. If you are in an Advantage plan you can switch once, or go back to Original Medicare', '<b>General Enrollment</b> opens for people who missed signing up for Part A or B. Coverage starts the month after you sign up', 'Pennie open enrollment ends January 15']),
    ('February', 'oep', ['Advantage Open Enrollment continues', 'General Enrollment for Parts A and B continues']),
    ('March', 'oep', ['Advantage Open Enrollment ends March 31', 'General Enrollment for Parts A and B ends March 31']),
    ('April', 'q', None), ('May', 'q', None), ('June', 'q', None), ('July', 'q', None), ('August', 'q', None),
    ('September', 'mail', ['Your plan mails its <a href="medicare-mail.html#letter-anoc">Annual Notice of Change</a> by September 30', 'The Medicare &amp; You handbook arrives', 'A good month to update <a href="my-medicines.html">your medicine list</a>']),
    ('October', 'aep', ['Next year&rsquo;s plans can be compared starting October 1', '<b>Annual Enrollment</b> opens October 15. Join, switch or drop an Advantage or drug plan for January 1', 'Job plans send the <a href="medicare-mail.html#letter-creditable">creditable coverage notice</a> before October 15']),
    ('November', 'aep', ['Annual Enrollment runs all month', 'Pennie open enrollment opens November 1, for people under 65 buying their own plan']),
    ('December', 'aep', ['<b>Annual Enrollment ends December 7</b>', 'Pennie: the usual deadline for January 1 coverage is December 15. This year it was extended to December 22', 'Social Security mails next year&rsquo;s benefit and premium notice']),
]
QUIET = ['No general sign up window this month', 'You can still enroll if you are <a href="turning-65.html">turning 65</a>, with a 7 month window around your birthday', 'Leaving a job plan or moving out of your plan&rsquo;s area opens a <a href="medicare-glossary.html#special-enrollment-period">Special Enrollment Period</a>', 'A supplement can be applied for in any month']


def year_wheel():
    segs = []
    for i, (m, c, _) in enumerate(YEAR):
        a0 = -90 + i * 30 + 1.5; a1 = a0 + 27
        r0, r1 = math.radians(a0), math.radians(a1)
        P = lambda r, a: (round(110 + r * math.cos(a), 2), round(110 + r * math.sin(a), 2))
        x1, y1 = P(106, r0); x2, y2 = P(106, r1); x3, y3 = P(66, r1); x4, y4 = P(66, r0)
        tx, ty = P(86, math.radians(a0 + 13.5))
        segs.append(f'<g class="yr-s y-{c}" data-m="{i}" tabindex="0" role="button" aria-label="{m}"><path d="M{x1} {y1}A106 106 0 0 1 {x2} {y2}L{x3} {y3}A66 66 0 0 0 {x4} {y4}Z"/><text x="{tx}" y="{ty}">{m[:3].upper()}</text></g>')
    panels = ''.join(f'<div class="yr-p" data-m="{i}" hidden><h3>{m}</h3>{ticks(items or QUIET)}</div>' for i, (m, _c, items) in enumerate(YEAR))
    return f'''<div class="yr" id="yr">
      <div class="yr-dial"><svg viewBox="0 0 220 220" role="group" aria-label="The Medicare year, tap a month">{"".join(segs)}</svg><div class="yr-mid"><b id="yr-m">Tap</b><span id="yr-n">a month</span></div></div>
      <div class="yr-side">{panels}
        <ul class="yr-key"><li><i class="k-oep"></i>Advantage Open Enrollment</li><li><i class="k-aep"></i>Annual Enrollment</li><li><i class="k-mail"></i>Plan notices arrive</li></ul>
      </div>
    </div>'''


# ---------------------------------------------------------------- testimonials (verbatim from his site)
QUOTES = [
    ('LD', 'Bucks County, PA', 'Retired surgeon and healthcare executive',
     "Even with that background, navigating my own healthcare coverage in retirement was challenging. They made it super simple.",
     ["I'm a retired surgeon and C-suite healthcare exec. Even with that background, navigating my own healthcare coverage in retirement was challenging. They made it super simple. A couple of years ago, I was migrating from COBRA to paying for my own coverage. With little effort on my part, they helped me enroll in a plan that has worked flawlessly for my family for the last couple of years.",
      "I reached out to them again recently as I'm approaching Medicare age and they again made selecting the right supplement and drug coverage effortless. They also had good MA options if that's what you want or need.",
      "Their service is impeccable with a greatly appreciated personal touch: friendly, instant responses, and they do a lot of the heavy lifting for you.",
      "I'm very picky with who I trust with anything related to health care. These guys are top notch. So much so that I recommended my son to them and he had a similar experience. Look no further for your health insurance needs."]),
    ('Rosemarie', 'Clifton Heights, PA', '',
     'I only wish I knew of his service decades ago.',
     ["I can't say enough good things about Gary Kasmer and his team. I only wish I knew of his service decades ago. Most of my life, I had to go through the confusion of deciding on health care benefits for myself. Since I have been working with Gary, I no longer have to stress over my health care. He listens to what you need and then gives options and recommendations for you to choose. Gary is knowledgeable and trustworthy and his customer service is 5 star!"]),
    ('Jane', 'Berwyn, PA', '',
     'I would highly recommend anyone who is heading for that "golden" birthday of 65 to give them a call!',
     ['So thankful that I was able to work with Gary and Donna at Kasmer Benefits. I was overwhelmed by the barrage of emails and mail regarding Medicare that I was receiving daily and consequently "glazed over". Gary was so incredibly informative and simplified the process. I am all set! and would highly recommend anyone who is heading for that "golden" birthday of 65 to give them a call!']),
    ('Nancy', 'Narberth, PA', '',
     'Gary, with great patience and kindness, led us through to the other side.',
     ["As my husband and I faced the older folks' health insurance morass, we knew we needed help. Gary, with great patience and kindness, led us through to the other side. His careful listening to our individual needs combined with his comprehensive knowledge of the different 65+ programs and marketplace resulted in the perfect plans for each of us. We have recommended Gary's service to friends, without any reservation."]),
]


def voices():
    tabs = ''.join(f'<button type="button" class="vt" data-v="{i}" aria-pressed="{"true" if i == 0 else "false"}"><strong>{e(q[0])}</strong><span>{e(q[1])}</span></button>' for i, q in enumerate(QUOTES))
    panes = ''
    for i, (w, pl, role, pull, paras) in enumerate(QUOTES):
        body = ''.join(f'<p>{e(p)}</p>' for p in paras)
        hid = '' if i == 0 else ' hidden'
        rl = f' &middot; {e(role)}' if role else ''
        panes += f'''<figure class="vp" data-v="{i}"{hid}>
  <blockquote class="vp-pull">&ldquo;{e(pull)}&rdquo;</blockquote>
  <figcaption><strong>{e(w)}</strong>{rl} &middot; {e(pl)}</figcaption>
  <details class="vp-more"><summary>Read the full review</summary><div>{body}</div></details>
</figure>'''
    return f'<div class="voices"><div class="vp-wrap">{panes}</div><div class="vtabs" role="group" aria-label="Choose a review">{tabs}</div></div>'


TEAM = [
    ('gary', 'Gary Kasmer', 'Principal', MAIL_G, PHONE_G, TEL_G, 480,
     "With two decades in the benefits industry, Gary is a trusted resource for businesses and individuals. Raised in Springfield, Delaware County, he values hard work, integrity, and helping others. Gary is committed to understanding his clients' needs and providing exceptional service. An avid basketball fan and advocate for the homeless, he leads a grassroots organization to clothe and feed those in need in Philadelphia. Gary lives in Narberth with his wife, Kate, their three children, and two dogs."),
    ('donna', 'Donna Davis', 'Agency Manager', MAIL_D, PHONE_D, TEL_D, 480,
     "Growing up in Northeast Philadelphia, Donna was instilled with a strong work ethic that shaped her career in sales and customer service. She joined the team in 2021, bringing years of experience along with a passion for helping others. Donna and her husband raised their two daughters in Narberth, where family life was made complete with their Labradoodle."),
    ('nancy', 'Nancy Rosefeldt', 'Associate', None, None, None, 190,
     "Nancy joined the team in April 2026. She contributes over a decade of experience from commercial real estate, including operations management, accounting and financial reporting. A lifelong resident of the Philadelphia area, Nancy manages a busy household with three children and two dogs and remains highly active in her community, volunteering for her children's school PTO and coaching youth sports teams."),
]

# ---------------------------------------------------------------- the Medicare dates tool (signature piece)
MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']


def dates_tool():
    opts = '<option value="">Month</option>' + ''.join(f'<option value="{i}">{m}</option>' for i, m in enumerate(MONTHS))
    return f'''<div class="dt" id="dates-tool">
  <div class="dt-dial">
    <svg class="dial" id="dial" viewBox="0 0 220 220" role="img" aria-label="Your Medicare sign up window"></svg>
    <div class="dial-mid" id="dial-mid"><b>7</b><span>month window</span></div>
  </div>
  <div class="dt-body">
    <form class="dt-form" id="dt-form" onsubmit="return false">
      <p class="dt-q">When is your birthday?</p>
      <div class="dt-row">
        <label><span class="sr">Birth month</span><select id="bm">{opts}</select></label>
        <label><span class="sr">Birth day</span><input id="bd" inputmode="numeric" maxlength="2" placeholder="Day" autocomplete="off"></label>
        <label><span class="sr">Birth year</span><input id="by" inputmode="numeric" maxlength="4" placeholder="Year" autocomplete="off"></label>
      </div>
    </form>
    <ol class="dt-list" id="dt-list" aria-live="polite">
      <li class="k1"><b>Sign up window opens</b><span>3 months before your 65th birthday month</span></li>
      <li class="k2"><b>Coverage can start</b><span>The 1st of your birthday month</span></li>
      <li class="k3"><b>Supplement protection</b><span>6 months when no company can turn you down</span></li>
      <li class="k4"><b>Sign up window closes</b><span>3 months after your birthday month</span></li>
    </ol>
    <p class="dt-note" id="dt-note">Nothing you type here is saved or sent anywhere.</p>
    <div class="dt-btns" id="dt-btns" hidden>
      <a class="btn btn-gold dt-send" id="dt-send" href="contact.html">{MAIL_ICON}Send my dates to Gary</a>
      <button class="btn btn-ghost dt-cal" id="dt-cal" type="button">{CAL_ICON}Add to my calendar</button>
    </div>
  </div>
</div>'''


# ================================================================= HOME
MOMENTS = [
    ('turning-65.html', 'I am turning 65', 'Get your dates, skip the penalties, and choose between a supplement and Advantage without the mail pile.'),
    ('which-path.html', 'Supplement or Advantage?', 'Six quick questions point you toward a Supplement or Medicare Advantage, with the reasons spelled out.'),
    ('first-year.html', 'I just got on Medicare', 'What to do in the first year, and the one time visits and windows that are easy to miss.'),
    ('working-past-65.html', 'I am still working at 65', 'Whether you can wait on Part B, what your employer&rsquo;s size changes, and the traps around COBRA and health savings accounts.'),
    ('helping-a-parent.html', 'I am helping a parent', 'What to gather, how to get permission to speak for them, and the dates worth putting on your calendar.'),
    ('pennsylvania-help.html', 'I need help with costs', 'PACE, PACENET, Extra Help and other Pennsylvania programs, with the income limits.'),
    ('business-benefits.html', 'I run a small business', 'Medical, dental, life and disability for your team, with a real review before every renewal.'),
    ('losing-coverage.html', 'I am losing my job coverage', 'Type your last day and see every deadline for COBRA, Pennie and Medicare.'),
    ('individual-health.html', 'I need a plan of my own', 'Self employed, retiring early or covering a family, through Pennie or a private plan.'),
    ('life-and-long-term-care.html', 'I want to protect my family', 'Term, whole life and final expense policies, plus traditional long term care.'),
]
moments = ''.join(f'<a class="mo" href="{h}"><span class="mo-n">{i + 1:02d}</span><span class="mo-t">{t}</span><span class="mo-d">{d}</span><span class="mo-a">{ARROW}</span></a>' for i, (h, t, d) in enumerate(MOMENTS))

team_ring = ''.join(f'<a class="tm" href="team.html#{k}">{portrait(k + "-sq.webp", n, "port-sm", w)}<strong>{n}</strong><span>{r}</span></a>' for k, n, r, _m, _p, _t, w, _b in TEAM)

home = f'''<section class="hero">
  <div class="wrap hero-in">
    <div class="hero-txt">
      <p class="eyebrow"><span class="hide-sm">Kasmer Benefits Consulting &middot; </span>Narberth, PA</p>
      <h1>Insurance is confusing.<br><em>We make it simple.</em></h1>
      <p class="lead">For nearly 20 years, Gary Kasmer and his team have guided individuals and small businesses through Medicare, health, life and long term care coverage. You get clear options, a straight recommendation, and people who do the heavy lifting.</p>
      <div class="hero-btns">
        <a class="btn btn-ink" href="tel:{TEL_G}">{PHONE_ICON}Call Gary {PHONE_G}</a>
        <a class="btn btn-line" href="#dates">Turning 65? Get your dates{ARROW}</a>
      </div>
    </div>
    <div class="hero-art">
      {portrait('gary-sq.webp', 'Gary Kasmer, Principal', 'port-xl')}
      <div class="hero-note"><span class="hn-q">&ldquo;He listens to what you need and then gives options and recommendations.&rdquo;</span><span class="hn-w">Rosemarie, Clifton Heights</span></div>
      <div class="hero-tag"><strong>Gary Kasmer</strong><span>Principal</span></div>
    </div>
  </div>
  <div class="wrap facts">
    <div><b>Nearly 20</b><span>years guiding clients</span></div>
    <div><b>10</b><span>states served, from PA to FL to MI</span></div>
    <div><b>4</b><span>kinds of coverage, one team</span></div>
    <div><b>3</b><span>people you will know by name</span></div>
  </div>
</section>

<section class="band">
  <div class="wrap">
    <a class="band-card" href="turning-65.html">
      <img src="img/medicare.webp" srcset="img/medicare-700.webp 700w, img/medicare.webp 1400w" sizes="(max-width:640px) 92vw, 1156px" alt="Couple in their sixties jogging in a park" width="1400" height="933" loading="lazy">
      <span class="band-txt"><span class="band-k">Turning 65 this year?</span><span class="band-t">See your Medicare dates and what to do each month{ARROW}</span></span>
    </a>
  </div>
</section>

<section class="sec">
  <div class="wrap">
    {sechead('01', 'Where are you right now?', 'Start with what is going on in your life. Each one leads to a page written for exactly that.')}
    <div class="moments">{moments}</div>
    <p class="more-link all-tools"><a href="tools.html">See all 22 free tools{ARROW}</a></p>
  </div>
</section>

<section class="sec sec-ink" id="dates">
  <div class="wrap">
    <div class="sh sh-light"><span class="sh-n">02</span><div><h2>Your Medicare dates, in ten seconds.</h2><p>Type your birthday. The ring fills in with your own sign up window, the day your coverage can start, and the six months when no supplement company can turn you down.</p></div></div>
    {dates_tool()}
  </div>
</section>

<section class="sec">
  <div class="wrap">
    {sechead('03', 'In their words', 'Real reviews from Kasmer clients, from Bucks County to the Main Line.')}
    {voices()}
  </div>
</section>

<section class="sec sec-cream">
  <div class="wrap">
    {sechead('04', 'How it works', 'The same three steps whether you are one person turning 65 or a company with a renewal on the way.')}
    <ol class="how">
      <li><b>We listen.</b><p>Your doctors, your prescriptions, your budget, what worked and what did not. For a business, your people and your renewal.</p><a class="how-link" href="my-medicines.html">Start your medicine list{ARROW}</a><a class="how-link" href="first-meeting.html">What to bring{ARROW}</a></li>
      <li><b>We compare.</b><p>We represent the leading carriers, so you see real options side by side, along with the one we would pick and why.</p></li>
      <li><b>We stay.</b><p>We handle the paperwork, then we are still here at renewal, at the next birthday, and when a bill does not look right.</p></li>
    </ol>
  </div>
</section>

<section class="sec">
  <div class="wrap money">
    <div class="money-txt">
      <span class="sh-n">05</span>
      <h2>The 2027 Part B premium is <span class="hl">$209.40</span> a month. Unless it isn&rsquo;t.</h2>
      <p>It was $202.90 in 2026. And if your 2025 income was over $112,000, or $224,000 for a couple, Medicare adds a surcharge that can push Part B as high as $711.80 a month per person. Most people find out from their first bill. Find out now.</p>
      <div class="hero-btns"><a class="btn btn-ink" href="medicare-costs.html">Check your 2027 premium{ARROW}</a><a class="btn btn-line" href="medicare-supplement-plans.html">Compare supplement plans{ARROW}</a></div>
    </div>
    <figure class="money-bars">
      <div class="bars">
        <div style="--h:29%"><span>$209.40</span></div><div style="--h:41%"><span>$293.10</span></div><div style="--h:59%"><span>$418.80</span></div>
        <div style="--h:76%"><span>$544.40</span></div><div style="--h:94%"><span>$670.00</span></div><div style="--h:100%"><span>$711.80</span></div>
      </div>
      <figcaption>2027 Part B premium per month, by income bracket, lowest to highest</figcaption>
    </figure>
  </div>
</section>

<section class="sec sec-cream">
  <div class="wrap team-band">
    <div>
      <span class="sh-n">06</span>
      <h2>A small team. You will know them by name.</h2>
      <p>Gary, Donna and Nancy are all from the Philadelphia area. The same people help you enroll, renew and sort out questions, year after year.</p>
      <a class="btn btn-line" href="team.html">Meet the team{ARROW}</a>
    </div>
    <div class="tms">{team_ring}</div>
  </div>
</section>

<section class="sec sec-tight">
  <div class="wrap trust">
    <div>
      <p class="trust-lab">Proudly serving clients in</p>
      <ul class="chips">{''.join(f'<li title="{n}">{a}</li>' for a, n in STATES)}</ul>
    </div>
    <div class="trust-b">
      <img src="img/pennie.png" alt="Pennie Certified Broker" width="600" height="104" loading="lazy">
      <p>Member, Delaware County Chamber of Commerce</p>
    </div>
  </div>
</section>
{cta()}'''

page('index.html', 'Kasmer Benefits Consulting | Medicare, Health and Life Insurance, Narberth PA',
     'Kasmer Benefits Consulting in Narberth, PA helps individuals and small businesses with Medicare, health, life and long term care insurance. Call Gary Kasmer at (610) 246-6768.', home)

# ================================================================= MEDICARE BASICS
PARTS = [
    ('A', 'Hospital', ['Inpatient hospital stays', 'Skilled nursing facility care', 'Hospice', 'Premium free for most people with a work history']),
    ('B', 'Medical', ['Doctors and other providers', 'Outpatient care', 'Durable medical equipment', 'Monthly premium billed by Medicare, based on income']),
    ('C', 'Advantage', ['An all in one alternative to Original Medicare', 'Bundles A, B and usually D', 'Uses a network', 'Most plans add vision and hearing']),
    ('D', 'Drugs', ['Prescriptions, plus many recommended shots and vaccines', 'Sold by private insurers that follow Medicare rules', 'Extra premium for higher incomes']),
]
parts = ''.join(f'<div class="part"><div class="part-l">{l}</div><p class="part-k">Part {l}</p><h3>{t}</h3>{ticks(b)}</div>' for l, t, b in PARTS)

medicare = pagehead('Medicare guide', 'We cut through<br><em>the confusion.</em>',
                    'Medicare has four parts, two main paths, and a stack of mail that starts arriving months before your 65th birthday. Here is how it fits together, and how we help you choose.',
                    photo_side('medicare.webp', 'Couple in their sixties jogging in a park')) + f'''
<section class="sec">
  <div class="wrap">
    {sechead('01', 'The four parts, at a glance', 'Parts A and B are Original Medicare, run by the government. Parts C and D are sold by private insurers.')}
    <div class="parts">{parts}</div>
    <p class="more-link"><a href="medicare-costs.html">See what each part costs in 2027{ARROW}</a></p>
  </div>
</section>

<section class="sec sec-cream">
  <div class="wrap">
    {sechead('02', 'Two paths. Pick one.', 'Almost everyone ends up on one of these. Neither is right for everyone, which is why we ask about your doctors, travel and budget first.')}
    <div class="paths" id="paths">
      <div class="path">
        <p class="path-k">Path one</p>
        <h3>Original Medicare <span>+</span> a Supplement <span>+</span> a drug plan</h3>
        {ticks(['A Medicare Supplement (Medigap) helps pay your out of pocket costs, like the 20% Part B coinsurance', 'See any doctor in the country who takes Medicare, no referrals', 'A higher monthly premium, but very few surprise bills', 'Add a separate Part D drug plan'])}
        <div class="links"><a href="medicare-supplement-plans.html">Compare supplement plans{ARROW}</a><a href="{RX_URL}" target="_blank" rel="noopener">Prescription plans in your area{ARROW}</a></div>
      </div>
      <div class="path-or" aria-hidden="true">or</div>
      <div class="path">
        <p class="path-k">Path two</p>
        <h3>Medicare Advantage <span>(Part C)</span></h3>
        {ticks(['An all in one alternative to Original Medicare', 'Bundles Parts A, B and usually D', 'Uses a network of doctors and hospitals', 'Most plans offer extras like vision and hearing', 'Often a lower premium, with copays when you use care'])}
        <div class="links"><a href="{MA_URL}" target="_blank" rel="noopener">Advantage plans in your area{ARROW}</a></div>
      </div>
    </div>
    <p class="more-link"><a href="which-path.html">Not sure which one fits? Answer six questions{ARROW}</a></p>
    <p class="more-link"><a href="compare-costs.html">Compare a good year and a bad year{ARROW}</a></p>
  </div>
</section>

<section class="sec">
  <div class="wrap">
    {sechead('03', 'Dates that matter every year')}
    <div class="cal">
      <div class="cal-i"><b>Around your 65th</b><span>A 7 month Initial Enrollment Period around your birthday month.</span><a href="turning-65.html">Get your dates{ARROW}</a></div>
      <div class="cal-i"><b>Oct 15 to Dec 7</b><span>Annual Enrollment. Change Advantage or drug plans for January 1.</span></div>
      <div class="cal-i"><b>Jan 1 to Mar 31</b><span>Advantage Open Enrollment. Switch Advantage plans or go back to Original Medicare, once.</span></div>
      <div class="cal-i"><b>First 6 months on Part B</b><span>Medigap Open Enrollment. Any supplement sold in your state, no matter your health.</span></div>
    </div>
  </div>
</section>

<section class="sec" id="year">
  <div class="wrap">
    {sechead('04', 'The Medicare year, month by month', 'Tap any month to see which windows are open and what shows up in the mail.')}
    {year_wheel()}
  </div>
</section>

<section class="sec sec-cream">
  <div class="wrap">
    {sechead('05', 'Signing up for Medicare', 'You enroll in Parts A and B through Social Security. If you already collect Social Security benefits, you are usually signed up automatically. We walk you through it either way.')}
    <div class="ways">
      <a class="way" href="https://www.ssa.gov/medicare" target="_blank" rel="noopener"><span>Online</span><b>SocialSecurity.gov</b>{ARROW}</a>
      <a class="way" href="tel:+18007721213"><span>By phone</span><b>1-800-772-1213</b><small>TTY 1-800-325-0778</small>{ARROW}</a>
      <a class="way" href="https://secure.ssa.gov/ICON/main.jsp" target="_blank" rel="noopener"><span>In person</span><b>Find your local office</b>{ARROW}</a>
    </div>
  </div>
</section>

<section class="sec">
  <div class="wrap narrow">
    {sechead('06', 'Common questions')}
    {faq([
        ('Does it cost anything to work with you on Medicare?', '<p>Call us and ask. We will explain exactly how we are paid before you decide anything, and a plan&rsquo;s premium is the same whether you enroll through us or on your own.</p>'),
        ('I am still working at 65. Do I need Part B?', '<p>Maybe not. If you have coverage through a current employer with 20 or more employees, you can often delay Part B without a penalty and sign up later in a Special Enrollment Period. COBRA and retiree coverage do not count for this, which catches a lot of people. Call us before you decide.</p>'),
        ('Can I change my plan later?', '<p>Advantage and drug plans can be changed every fall from October 15 to December 7. A supplement can be changed any time, but after your first six months on Part B most insurers can ask health questions, so the first choice matters.</p>'),
        ('Do you help my spouse too?', '<p>Yes. Spouses often turn 65 at different times and end up on different plans. We map out both of you at once.</p>'),
    ])}
  </div>
</section>
{cta('Questions about Medicare?', 'Call Gary or Donna. We will look at your doctors and prescriptions and show you the plans that fit.')}'''
page('medicare.html', 'Medicare Help', 'Medicare explained in plain English by Kasmer Benefits Consulting: Parts A, B, C and D, supplements versus Advantage, key dates, and how to enroll.', medicare)

# ================================================================= TURNING 65
T65 = [
    ('6 months before', 'Get organized', ['<a href="my-medicines.html">List your doctors, prescriptions and pharmacy</a>', 'Find out if your employer plan has 20 or more employees', 'Give us a call so we can map out your dates']),
    ('3 months before', 'Your window opens', ['Sign up for Parts A and B with Social Security, unless you already collect benefits', 'Signing up now means coverage can start the first day of your birthday month', 'Compare supplement, Advantage and drug plans with us']),
    ('Birthday month', 'Coverage starts', ['Your Medicare coverage begins on the first of the month', 'Your new supplement or Advantage plan starts', 'Cancel old individual coverage only once the new plan is in place']),
    ('3 months after', 'Your window closes', ['After this, signing up late can mean a gap and a lifelong penalty', 'Still in your first six months on Part B? You can still buy any supplement, no matter your health']),
]
t65 = ''.join(f'<li><div class="tl-when">{w}</div><div class="tl-card"><h3>{t}</h3>{ticks(b)}</div></li>' for w, t, b in T65)

turning = pagehead('Turning 65', 'The golden birthday,<br><em>without the headache.</em>',
                   'Jane from Berwyn said the barrage of Medicare mail made her eyes glaze over. Here is everything that actually matters, in order, starting with your own dates.') + f'''
<section class="sec sec-ink">
  <div class="wrap">
    <div class="sh sh-light"><span class="sh-n">01</span><div><h2>Your dates</h2><p>Type your birthday and the ring fills in.</p></div></div>
    {dates_tool()}
  </div>
</section>

<section class="sec">
  <div class="wrap">
    {sechead('02', 'Month by month')}
    <ol class="tl">{t65}</ol>
  </div>
</section>

<section class="sec sec-cream">
  <div class="wrap">
    {sechead('03', 'Four mistakes we see every year', 'Each one is easy to avoid with one phone call before your birthday.')}
    <div class="warns">
      <div class="warn"><span>1</span><h3>Missing the Part B window</h3><p>The late penalty is 10% for each full 12 months you could have had Part B and did not, added to your premium for as long as you have it.</p></div>
      <div class="warn"><span>2</span><h3>Going without drug coverage</h3><p>Go 63 days or more without Part D or other creditable drug coverage and a penalty of 1% of the national base premium per month is added for life.</p></div>
      <div class="warn"><span>3</span><h3>Counting on COBRA</h3><p>COBRA does not count as current employer coverage for Medicare. Waiting on COBRA to sign up for Part B can mean a penalty and a gap.</p></div>
      <div class="warn"><span>4</span><h3>Waiting on a supplement</h3><p>In Pennsylvania and most states, your first six months on Part B are your best chance to buy any supplement, regardless of health. A few states and situations give you more chances.</p></div>
    </div>
  </div>
</section>

<section class="sec">
  <div class="wrap split">
    <div>
      <h2>Still working at 65?</h2>
      <p>If you or your spouse have coverage through a current employer with 20 or more employees, you can usually keep it and delay Part B with no penalty. When that job or coverage ends, you get an 8 month Special Enrollment Period to sign up.</p>
      <p>Smaller employers are different. With fewer than 20 employees, Medicare usually pays first, so you need Part B at 65.</p>
    </div>
    <div>
      <h2>Retiring and on COBRA?</h2>
      <p>One client, a retired surgeon, came to us moving from COBRA to his own coverage, then came back as he approached Medicare age. If that is where you are, call before your COBRA runs out. The order you do things in matters.</p>
      <p class="more-link"><a href="individual-health.html">Coverage before 65{ARROW}</a></p>
    </div>
  </div>
</section>
<section class="sec sec-ink" id="penalty">
  <div class="wrap calc">
    <div class="calc-intro">
      <div class="sh sh-light"><span class="sh-n">04</span><div><h2>What would waiting cost?</h2></div></div>
      <p>Medicare late penalties are not a one time fee. They are added to your premium every month, for as long as you have that coverage. Move the numbers to see the 2027 cost.</p>
      <p class="small">Months only count when you had neither the Medicare coverage nor qualifying coverage from a current job. Not sure if yours counted? Call us before you guess.</p>
    </div>
    <form class="calc-box" id="pen" onsubmit="return false">
      <div class="fld"><span>Months without Part B after you could have had it</span>
        <div class="step"><button type="button" data-step="b" data-d="-1" aria-label="One month fewer for Part B">&minus;</button><input id="pen-b" inputmode="numeric" value="0" aria-label="Months late for Part B"><button type="button" data-step="b" data-d="1" aria-label="One month more for Part B">+</button></div>
      </div>
      <div class="fld"><span>Months without Part D or other drug coverage</span>
        <div class="step"><button type="button" data-step="d" data-d="-1" aria-label="One month fewer for Part D">&minus;</button><input id="pen-d" inputmode="numeric" value="0" aria-label="Months without drug coverage"><button type="button" data-step="d" data-d="1" aria-label="One month more for Part D">+</button></div>
      </div>
      <div class="calc-out" id="pen-out" aria-live="polite"><p class="calc-empty">Add months above to see what a late penalty would add to your premium.</p></div>
      <p class="src">Part B: 10% of the standard premium ($209.40 in 2027) for each full 12 months late. Part D: 1% of the national base premium ($41.33 in 2027) for each month. Medicare rounds both to the nearest dime, and the amounts change each year with the premiums.</p>
    </form>
  </div>
</section>
{cta('Turning 65 soon? Give Gary a call.', 'We set up your timeline, check your doctors and prescriptions, and make sure nothing falls through the cracks.')}'''
page('turning-65.html', 'Turning 65: Your Medicare Dates and Checklist', 'Type your birthday and see your own Medicare sign up dates, plus a month by month checklist for turning 65. Kasmer Benefits Consulting, Narberth PA.', turning)

# ================================================================= COSTS 2026
B_ROWS = [
    ('$109,000 or less', '$218,000 or less', '$0.00', '$202.90', '$0.00'),
    ('Above $109,000 up to $137,000', 'Above $218,000 up to $274,000', '$81.20', '$284.10', '$14.50'),
    ('Above $137,000 up to $171,000', 'Above $274,000 up to $342,000', '$202.90', '$405.80', '$37.50'),
    ('Above $171,000 up to $205,000', 'Above $342,000 up to $410,000', '$324.60', '$527.50', '$60.40'),
    ('Above $205,000, under $500,000', 'Above $410,000, under $750,000', '$446.30', '$649.20', '$83.30'),
    ('$500,000 or more', '$750,000 or more', '$487.00', '$689.90', '$91.00'),
]
B_ROWS_27 = [
    ('$112,000 or less', '$224,000 or less', '$0.00', '$209.40', '$0.00'),
    ('Above $112,000 up to $141,000', 'Above $224,000 up to $282,000', '$83.70', '$293.10', '$15.40'),
    ('Above $141,000 up to $177,000', 'Above $282,000 up to $354,000', '$209.40', '$418.80', '$39.70'),
    ('Above $177,000 up to $212,000', 'Above $354,000 up to $424,000', '$335.00', '$544.40', '$64.00'),
    ('Above $212,000, under $500,000', 'Above $424,000, under $750,000', '$460.60', '$670.00', '$88.30'),
    ('$500,000 or more', '$750,000 or more', '$502.40', '$711.80', '$96.40'),
]
CHANGES = [
    ('Part B premium, per month', '$202.90', '$209.40', '+$6.50'),
    ('Part B deductible, per year', '$283', '$292', '+$9'),
    ('Part A hospital deductible, per benefit period', '$1,736', '$1,776', '+$40'),
    ('Hospital days 61 to 90, per day', '$434', '$444', '+$10'),
    ('Skilled nursing days 21 to 100, per day', '$217', '$222', '+$5'),
    ('Highest Part D deductible a plan can charge', '$615', '$700', '+$85'),
    ('Most you pay for covered Part D drugs, per year', '$2,100', '$2,400', '+$300'),
    ('Income where the surcharge starts, single', '$109,000', '$112,000', '+$3,000'),
    ('Income where the surcharge starts, couple', '$218,000', '$224,000', '+$6,000'),
]
chg = ''.join(f'<tr><th scope="row">{a}</th><td data-l="2026">{b}</td><td class="tot" data-l="2027">{c}</td><td data-l="Change"><span class="up">{d}</span></td></tr>' for a, b, c, d in CHANGES)
Y = lambda a, b: f'<span class="y26">{a}</span><span class="y27">{b}</span>'
mkrows = lambda R_: ''.join(f'<tr><td data-l="Individual return">{a}</td><td data-l="Joint return">{b}</td><td data-l="Part B surcharge">{c}</td><td class="tot" data-l="Total Part B">{d}</td><td data-l="Part D surcharge">{f}</td></tr>' for a, b, c, d, f in R_)

costs = pagehead('2027 Medicare costs', 'What Medicare<br><em>really costs in 2027.</em>',
                 'The standard numbers, plus the income based surcharge, called IRMAA, that surprises a lot of people on their first bill. Enter your income below to see yours.') + f'''
<section class="sec sec-tight">
  <div class="wrap">
    <div class="yrsw" role="group" aria-label="Choose a year"><button type="button" data-y="2026" aria-pressed="false">2026</button><button type="button" data-y="2027" aria-pressed="true">2027</button></div>
    <div class="stats">
      <div><b>{Y('$202.90', '$209.40')}</b><span>Standard Part B premium, per month</span></div>
      <div><b>{Y('$283', '$292')}</b><span>Part B deductible, per year</span></div>
      <div><b>{Y('$1,736', '$1,776')}</b><span>Part A hospital deductible, per benefit period</span></div>
      <div><b>$0</b><span>Part A premium for most people with 10 years of work</span></div>
    </div>
  </div>
</section>

<section class="sec sec-ink" id="calc">
  <div class="wrap calc">
    <div class="calc-intro">
      <div class="sh sh-light"><span class="sh-n">01</span><div><h2>Find your {Y('2026', '2027')} premium</h2></div></div>
      <p>Medicare looks at your tax return from two years earlier. For {Y('2026', '2027')}, that is your <strong>{Y('2024', '2025')}</strong> modified adjusted gross income.</p>
      <p class="small">Married and filing separately? The brackets are different. Call us and we will run it for you.</p>
    </div>
    <form class="calc-box" id="irmaa" onsubmit="return false">
      <fieldset>
        <legend>How did you file in {Y('2024', '2025')}?</legend>
        <div class="seg"><label><input type="radio" name="fs" value="single" checked><span>Single</span></label><label><input type="radio" name="fs" value="joint"><span>Married, filing jointly</span></label></div>
      </fieldset>
      <label class="fld"><span>Modified adjusted gross income for {Y('2024', '2025')}</span>
        <span class="money-in"><b>$</b><input id="magi" inputmode="numeric" autocomplete="off" placeholder="150,000"></span>
      </label>
      <div class="calc-out" id="calc-out" aria-live="polite"><p class="calc-empty">Enter your income to see your Part B premium and any Part D surcharge.</p></div>
    </form>
  </div>
</section>

<section class="sec">
  <div class="wrap">
    {sechead('02', f'The {Y("2026", "2027")} brackets', 'Monthly amounts, per person. The Part D surcharge is added on top of your drug plan&rsquo;s own premium.')}
    <div class="tbl-wrap">
      <table class="tbl irmaa-tbl">
        <thead><tr><th>Individual tax return</th><th>Joint tax return</th><th>Part B surcharge</th><th>Total Part B premium</th><th>Part D surcharge</th></tr></thead>
        <tbody class="y26">{mkrows(B_ROWS)}</tbody><tbody class="y27">{mkrows(B_ROWS_27)}</tbody>
      </table>
    </div>
    <p class="src">Source: Centers for Medicare and Medicaid Services, 2026 and 2027 Medicare Parts B and D premiums.</p>
  </div>
</section>

<section class="sec sec-cream" id="changes">
  <div class="wrap">
    {sechead('03', 'What changes on January 1', 'The numbers that moved, side by side.')}
    <div class="tbl-wrap">
      <table class="tbl irmaa-tbl chg-tbl">
        <thead><tr><th>What you pay</th><th>2026</th><th>2027</th><th>Change</th></tr></thead>
        <tbody>{chg}</tbody>
      </table>
    </div>
    <p class="src">Source: CMS 2027 Medicare Parts A and B premiums and deductibles, and Medicare.gov.</p>
  </div>
</section>

<section class="sec">
  <div class="wrap narrow">
    {sechead('04', 'Questions about IRMAA')}
    {faq([
        ('My income dropped since that tax return. Do I still pay the higher amount?', '<p>Not always. If your income went down because of a life changing event like retirement, fewer work hours, the death of a spouse, divorce, or the loss of a pension, you can ask Social Security to use a more recent year with form SSA-44. We can help you with it.</p>'),
        ('Is the surcharge per couple or per person?', '<p>Per person. If you file jointly and both of you are on Medicare, each of you pays the amount in the table.</p>'),
        ('Does the Part D surcharge apply to Medicare Advantage?', '<p>Yes, if your Advantage plan includes drug coverage. It comes out of your Social Security check, or Medicare bills you. It is not part of your plan premium.</p>'),
    ])}
  </div>
</section>
{cta('Want us to run the numbers?', 'Tell us your situation and we will show you the total monthly cost of each option, premiums and surcharges included.')}'''
page('medicare-costs.html', '2027 Medicare Costs and IRMAA Calculator', '2027 and 2026 Medicare Part A, Part B and Part D costs side by side, with an IRMAA calculator to find your premium. From Kasmer Benefits Consulting, Narberth PA.', costs)

# ================================================================= MEDIGAP
PLANS = ['A', 'B', 'C', 'D', 'F', 'G', 'K', 'L', 'M', 'N']
GRID = [
    ('Part A coinsurance and hospital costs, up to 365 extra days after Medicare benefits are used up', ['Y'] * 10),
    ('Part B coinsurance or copayment', ['Y', 'Y', 'Y', 'Y', 'Y', 'Y', '50%', '75%', 'Y', 'Y***']),
    ('Blood (first 3 pints)', ['Y', 'Y', 'Y', 'Y', 'Y', 'Y', '50%', '75%', 'Y', 'Y']),
    ('Part A hospice care coinsurance or copayment', ['Y', 'Y', 'Y', 'Y', 'Y', 'Y', '50%', '75%', 'Y', 'Y']),
    ('Skilled nursing facility care coinsurance', ['N', 'N', 'Y', 'Y', 'Y', 'Y', '50%', '75%', 'Y', 'Y']),
    ('Part A deductible', ['N', 'Y', 'Y', 'Y', 'Y', 'Y', '50%', '75%', '50%', 'Y']),
    ('Part B deductible', ['N', 'N', 'Y', 'N', 'Y', 'N', 'N', 'N', 'N', 'N']),
    ('Part B excess charges', ['N', 'N', 'N', 'N', 'Y', 'Y', 'N', 'N', 'N', 'N']),
    ('Foreign travel emergency (up to plan limits)', ['N', 'N', '80%', '80%', '80%', '80%', 'N', 'N', '80%', '80%']),
    ('Out of pocket limit in 2027**', ['', '', '', '', '', '', '$8,360', '$4,180', '', '']),
]


def cell(v, p):
    if v == 'Y':
        return f'<td class="y" data-p="{p}"><span class="v">Yes</span></td>'
    if v == 'Y***':
        return f'<td class="y" data-p="{p}"><span class="v">Yes</span><sup>***</sup></td>'
    if v == 'N':
        return f'<td class="n" data-p="{p}"><span class="v">No</span></td>'
    if v == '':
        return f'<td class="na" data-p="{p}"><span class="v">&middot;</span></td>'
    return f'<td class="p" data-p="{p}"><span class="v">{v}</span></td>'


thead = '<tr><th scope="col">What it pays</th>' + ''.join(f'<th scope="col" data-p="{p}"><button type="button" data-plan="{p}">{p}{"*" if p in "FG" else ""}</button></th>' for p in PLANS) + '</tr>'
tbody = ''.join('<tr><th scope="row">' + lab + '</th>' + ''.join(cell(v, PLANS[i]) for i, v in enumerate(vals)) + '</tr>' for lab, vals in GRID)
chips = ''.join(f'<button type="button" class="pchip" data-plan="{p}">{p}</button>' for p in PLANS)
PLAN_NOTES = {
    'A': 'The basic plan. Covers the core benefits only.',
    'B': 'Adds the Part A hospital deductible to Plan A.',
    'C': 'Only for people eligible for Medicare before January 1, 2020.',
    'D': 'Broad coverage without the Part B deductible or excess charges.',
    'F': 'Covers everything on the chart. Only for people eligible for Medicare before January 1, 2020.',
    'G': 'Everything Plan F covers except the $292 Part B deductible. Also offered as a high deductible plan in some states.',
    'K': 'Pays half of most costs, with a yearly cap on what you pay of $8,360 in 2027.',
    'L': 'Pays 75% of most costs, with a yearly cap on what you pay of $4,180 in 2027.',
    'M': 'Pays half of the Part A deductible. No Part B deductible or excess charges.',
    'N': 'Like Plan G, with small copays: up to $20 for some office visits and up to $50 for an ER visit that does not lead to admission.',
}
plan_js = '{' + ','.join(f'"{k}":"{e(v)}"' for k, v in PLAN_NOTES.items()) + '}'

medigap = pagehead('Medicare Supplement plans', 'Same letter,<br><em>same benefits.</em>',
                   'Every Medigap plan with the same letter pays the same benefits no matter which company sells it. The price is what changes, and that is where we come in. Tap a plan to see what it covers.') + f'''
<section class="sec">
  <div class="wrap">
    <div class="pick">
      <div class="pick-top"><p class="pick-lab">Choose a plan</p><div class="pchips" role="group" aria-label="Choose a plan">{chips}</div></div>
      <p class="pick-note" id="plan-note" aria-live="polite">Plans G and N are the two most people new to Medicare end up comparing. Tap either one.</p>
      <div class="plan-list" id="plan-list" aria-live="polite"></div>
    </div>
    <div class="tbl-wrap">
      <table class="tbl gap-tbl" id="gap">
        <caption>2027 Medigap plan coverage. Yes means the plan pays 100% of that benefit. A percentage means it pays that share.</caption>
        <thead>{thead}</thead>
        <tbody>{tbody}</tbody>
      </table>
    </div>
    <div class="foot">
      <p>* Plans F and G also come in a high deductible version in some states. With it, you pay Medicare covered costs up to the deductible, $3,050 in 2027, before the policy pays anything. Plans C and F are not available to people newly eligible for Medicare on or after January 1, 2020.</p>
      <p>** For Plans K and L, once you reach the yearly out of pocket limit and pay the yearly Part B deductible, the plan pays 100% of covered services for the rest of the calendar year.</p>
      <p>*** Plan N pays 100% of the Part B coinsurance, except for a copayment of up to $20 for some office visits and up to $50 for emergency room visits that do not result in an inpatient admission.</p>
      <p class="src">Source: Medicare.gov, How to compare Medigap policies, and CMS 2027 Plan K and L limits.</p>
    </div>
  </div>
</section>

<section class="sec sec-ink" id="gn">
  <div class="wrap calc">
    <div class="calc-intro">
      <div class="sh sh-light"><span class="sh-n">G / N</span><div><h2>Plan G or Plan N?</h2></div></div>
      <p>They cover nearly the same things. Plan N usually has a lower premium, and in return you pay up to $20 for some office visits and up to $50 for an emergency room visit that does not admit you.</p>
      <p>The other difference, excess charges, does not come up in Pennsylvania, where doctors may not bill them. It can in some other states.</p>
    </div>
    <form class="calc-box" id="gnf" onsubmit="return false">
      <div class="two">{mfld('gn-g', 'Plan G premium', 'From your quote', '0', 'a month')}{mfld('gn-n', 'Plan N premium', 'From your quote', '0', 'a month')}</div>
      <div class="two"><label class="fld"><span>Office visits a year</span><input id="gn-v" inputmode="numeric" autocomplete="off" placeholder="8"></label><label class="fld"><span>ER visits a year</span><input id="gn-e" inputmode="numeric" autocomplete="off" placeholder="0"></label></div>
      <div class="calc-out" id="gn-out" aria-live="polite"><p class="calc-empty">Put in both premiums to see which one costs less for you.</p></div>
    </form>
  </div>
</section>

<section class="sec sec-cream">
  <div class="wrap split">
    <div>
      <h2>So why do prices differ?</h2>
      <p>A Plan G from one insurer pays exactly the same benefits as a Plan G from another. What differs is the monthly premium, how the insurer raises rates over time, and household discounts. We compare the carriers we represent and show you the trade offs.</p>
      <p class="small">Massachusetts uses its own supplement plans instead of letters, and New York lets you apply any time of year. If you live in either one, call us.</p>
    </div>
    <div>
      <h2>Timing is everything</h2>
      <p>Your Medigap Open Enrollment Period is the six months starting the month you are both 65 and enrolled in Part B. During it, no insurer can turn you down or charge you more because of your health. After it, most can. If you had a gap in coverage beforehand, a plan may make you wait up to six months for a condition you already have.</p>
      <p class="more-link"><a href="turning-65.html">Get your own dates{ARROW}</a></p>
    </div>
  </div>
</section>
{cta('Want quotes for Plan G and Plan N?', 'Give us your ZIP code and birth date and we will send real prices from the carriers we represent.')}
<script>window.PLAN_NOTES={plan_js};</script>'''
page('medicare-supplement-plans.html', 'Medicare Supplement Plans Compared (2027)', 'Compare 2027 Medicare Supplement (Medigap) Plans A through N side by side, including Plan G and Plan N. Kasmer Benefits Consulting, Narberth PA.', medigap)


# ================================================================= SERVICE PAGES


RENEW = ''.join(f'<option value="{i}">{m} 1</option>' for i, m in enumerate(MONTHS))
business = pagehead('Business benefits', 'Benefits your team<br><em>will actually use.</em>',
                    'Let us help you make informed decisions and provide your employees with the coverage they deserve. We represent the leading carriers and work for you, not for any one of them.',
                    photo_side('business.webp', 'Small business team in a meeting')) + f'''
<section class="sec">
  <div class="wrap">
    {sechead('01', 'What we set up for businesses')}
    <div class="tiles">
      <div class="tile"><b>Medical</b><p>Group health plans from the leading carriers, with options at different price points so you can set your contribution.</p></div>
      <div class="tile"><b>Dental</b><p>Stand alone group dental plans, a benefit employees use and appreciate.</p></div>
      <div class="tile"><b>Life</b><p>Group life insurance, plus programs for owners, key employees and executives.</p></div>
      <div class="tile"><b>Disability</b><p>Disability coverage that protects paychecks when someone cannot work.</p></div>
    </div>
  </div>
</section>

<section class="sec sec-cream">
  <div class="wrap split">
    <div>
      <span class="sh-n">02</span>
      <h2>An in depth review before you renew</h2>
      <p>A comprehensive needs assessment of what you offer today and what it costs you. We look at:</p>
      {ticks(['Your current plans and your renewal increase', 'What your employees actually use, and what they ask for', 'How you split the cost with employees', 'Side by side options from the carriers we represent', 'Dental, life and disability you could add or improve'])}
    </div>
    <div>
      <span class="sh-n">03</span>
      <h2>Ongoing support, all year</h2>
      <p>Personal, accurate and fast service after the plan is in place:</p>
      {ticks(['Help adding new hires and handling life changes', 'A real person when an employee has a claim problem', 'Owners and employees turning 65 get Medicare help from the same team', 'A check in before every renewal, not just a new bill'])}
    </div>
  </div>
</section>

<section class="sec sec-ink" id="rules">
  <div class="wrap calc">
    <div class="calc-intro">
      <div class="sh sh-light"><span class="sh-n">04</span><div><h2>Which rules apply to my business?</h2></div></div>
      <p>Your headcount decides which health insurance laws apply to you: the Affordable Care Act employer rules, COBRA, and whether Medicare or your plan pays first for employees over 65. Count your people and see.</p>
      <p class="small">A quick guide, not legal or tax advice. The official counts use averages from the prior year, and your accountant has the final word.</p>
    </div>
    <form class="calc-box" id="hc" onsubmit="return false">
      <div class="fld"><span>Full time employees (30 or more hours a week)</span>
        <div class="step"><button type="button" data-hc="-1" aria-label="One fewer full time employee">&minus;</button><input id="hc-ft" inputmode="numeric" value="0" aria-label="Full time employees"><button type="button" data-hc="1" aria-label="One more full time employee">+</button></div>
      </div>
      <label class="fld"><span>Part time hours, all part timers added together, per month</span><input id="hc-pt" inputmode="numeric" autocomplete="off" placeholder="For example: 240"></label>
      <label class="fld"><span>How many part time people is that?</span><input id="hc-pn" inputmode="numeric" autocomplete="off" placeholder="For example: 5"></label>
      <div class="calc-out" id="hc-out" aria-live="polite"><p class="calc-empty">Add your team to see which rules apply.</p></div>
    </form>
  </div>
</section>
<section class="sec sec-cream" id="renewal">
  <div class="wrap">
    {sechead('05', 'Plan your renewal', 'The best renewals start early. Pick the date your plan renews and we will work backward.')}
    <label class="fld rp-f"><span>Our plan renews on</span><select id="rp-m"><option value="">Choose a month</option>{RENEW}</select></label>
    <div class="tl-box" id="rp-out" aria-live="polite"><p class="calc-empty">Choose your renewal month to see a suggested timeline.</p></div>
    <div class="tl-btns" id="rp-btns" hidden><a class="btn btn-ink" id="rp-send" href="contact.html">{MAIL_ICON}Ask Gary to review ours</a><button class="btn btn-line" type="button" id="rp-cal">{CAL_ICON}Add to my calendar</button></div>
  </div>
</section>
<section class="sec">
  <div class="wrap narrow">
    {sechead('06', 'Questions owners ask')}
    {faq([
        ('Our renewal just came in high. Is it too late to shop?', '<p>Usually not. Send us the renewal and your current plan summary and we will tell you quickly what is possible before your deadline.</p>'),
        ('We are a very small business. Is this worth it for us?', '<p>Yes. Small groups often have the fewest people to help them sort out plan choices, which is exactly why we do it.</p>'),
        ('Can you help an employee who is turning 65?', '<p>Yes. Medicare is a big part of what we do, so your older employees get straight answers about whether to stay on your plan or move to Medicare.</p>'),
    ])}
  </div>
</section>
{cta('Have a renewal coming up?', 'Send it over. We will review it and show you your options before the deadline.')}'''
page('business-benefits.html', 'Small Business Employee Benefits', 'Group medical, dental, life and disability insurance for small businesses, with an in depth benefits review and ongoing support. Kasmer Benefits Consulting, Narberth PA.', business)

ld = QUOTES[0]
individual = pagehead('Individual health insurance', 'Coverage of your own,<br><em>without the gap.</em>',
                      'Let us help you find the right health and dental insurance, whether you need it for a few months or for the long term.',
                      photo_side('individual.webp', 'Family walking together in the city')) + f'''
<section class="sec">
  <div class="wrap">
    {sechead('01', 'Who we usually help')}
    <div class="tiles">
      <div class="tile"><b>Coming off COBRA</b><p>COBRA is expensive and it ends. We help you move to your own plan without a gap. <a href="losing-coverage.html">See your deadlines</a>.</p></div>
      <div class="tile"><b>Self employed</b><p>Business owners, contractors and freelancers who need a plan of their own.</p></div>
      <div class="tile"><b>Retiring before 65</b><p>Coverage that bridges the years between your last job and Medicare.</p></div>
      <div class="tile"><b>Families</b><p>Plans for you, your spouse and kids, with the doctors you already use.</p></div>
    </div>
  </div>
</section>

<section class="sec sec-cream">
  <div class="wrap split">
    <div>
      <span class="sh-n">02</span>
      <h2>Marketplace plans through Pennie</h2>
      <p>Medical and dental plans through the Health Insurance Marketplace, including Pennie, Pennsylvania&rsquo;s official marketplace. Depending on your income you may qualify for financial help that lowers your premium. As a Pennie Certified Broker, we can enroll you and help with the paperwork.</p>
      <img class="pennie" src="img/pennie.png" alt="Pennie Certified Broker" width="600" height="104" loading="lazy">
    </div>
    <div>
      <span class="sh-n">03</span>
      <h2>Private plans and extras</h2>
      {ticks(['Medical plans', 'Dental and vision plans', 'Hospital indemnity plans that pay you cash during a hospital stay', 'Travel medical insurance for trips abroad'])}
      <div class="links"><a href="{DENTAL_URL}" target="_blank" rel="noopener">Dental and vision quotes{ARROW}</a><a href="{TRAVEL_URL}" target="_blank" rel="noopener">Travel insurance quotes{ARROW}</a></div>
    </div>
  </div>
</section>

<section class="sec">
  <div class="wrap">
    <figure class="bigq">
      <blockquote>&ldquo;{e(ld[4][0])}&rdquo;</blockquote>
      <figcaption><strong>{ld[0]}</strong> &middot; {ld[2]} &middot; {ld[1]}</figcaption>
    </figure>
  </div>
</section>
{cta('Need coverage of your own?', 'Tell us who needs coverage and which doctors you want to keep. We will do the rest.')}'''
page('individual-health.html', 'Individual and Family Health Insurance', 'Individual and family health, dental, vision and travel insurance, including Pennie marketplace plans. Kasmer Benefits Consulting is a Pennie Certified Broker in Narberth, PA.', individual)

life = pagehead('Life and long term care', 'Peace of mind for<br><em>people you love.</em>',
                'Everyone deserves a secure financial future. Life and long term care insurance can give you and your family financial peace of mind.',
                photo_side('life-hands.webp', 'Advisor handing a life insurance policy across a table')) + f'''
<section class="sec">
  <div class="wrap">
    {sechead('01', 'Life insurance, three ways', 'Three kinds of policy, for three different jobs.')}
    <div class="tiles tiles-3">
      <div class="tile"><b>Term life</b><p>Coverage for a set number of years, like until the mortgage is paid or the kids are through school. The most coverage for the lowest price.</p></div>
      <div class="tile"><b>Whole life</b><p>Permanent coverage that lasts your whole life, with level premiums and cash value that builds over time.</p></div>
      <div class="tile"><b>Final expense</b><p>A smaller permanent policy meant to cover funeral costs and final bills, so your family is not left with them.</p></div>
    </div>
  </div>
</section>

<section class="sec sec-ink" id="need">
  <div class="wrap calc">
    <div class="calc-intro">
      <div class="sh sh-light"><span class="sh-n">02</span><div><h2>How much life insurance do I need?</h2></div></div>
      <p>A simple way to get a starting number: add up what your family would need to cover, then subtract what you already have. Leave anything that does not apply blank.</p>
      <p class="small">Nothing you type here is saved or sent anywhere unless you press the button.</p>
    </div>
    <form class="calc-box" id="need-f" onsubmit="return false">
      <p class="calc-h">What your family would need</p>
      <div class="two"><label class="fld"><span>Yearly income to replace</span><span class="money-in money-sm"><b>$</b><input id="n-inc" data-money inputmode="numeric" autocomplete="off" placeholder=""></span></label><label class="fld"><span>For how many years?</span><input id="n-yrs" inputmode="numeric" maxlength="2" autocomplete="off"></label></div>
      <div class="two"><label class="fld"><span>Mortgage balance</span><span class="money-in money-sm"><b>$</b><input id="n-mort" data-money inputmode="numeric" autocomplete="off" placeholder=""></span></label><label class="fld"><span>Other debts</span><span class="money-in money-sm"><b>$</b><input id="n-debt" data-money inputmode="numeric" autocomplete="off" placeholder=""></span></label></div>
      <div class="two"><label class="fld"><span>College to pay for</span><span class="money-in money-sm"><b>$</b><input id="n-coll" data-money inputmode="numeric" autocomplete="off" placeholder=""></span></label><label class="fld"><span>Final expenses</span><span class="money-in money-sm"><b>$</b><input id="n-fin" data-money inputmode="numeric" autocomplete="off" placeholder=""></span></label></div>
      <p class="calc-h">What you already have</p>
      <div class="two"><label class="fld"><span>Life insurance, including work</span><span class="money-in money-sm"><b>$</b><input id="n-have" data-money inputmode="numeric" autocomplete="off" placeholder=""></span></label><label class="fld"><span>Savings your family could use</span><span class="money-in money-sm"><b>$</b><input id="n-save" data-money inputmode="numeric" autocomplete="off" placeholder=""></span></label></div>
      <div class="calc-out" id="need-out" aria-live="polite"><p class="calc-empty">Fill in a few numbers to see a starting point.</p></div>
      <div class="qr-btns need-btns" id="need-btns" hidden><a class="btn btn-ink" id="need-send" href="contact.html">{MAIL_ICON}Send my numbers to Gary</a></div>
    </form>
  </div>
</section>
<section class="sec sec-cream">
  <div class="wrap split">
    <div>
      <span class="sh-n">03</span>
      <h2>Long term care insurance</h2>
      <p>Medicare does not pay for most long term care, like help at home with daily activities or an extended stay in assisted living. A traditional long term care policy helps pay for that care and protects your savings.</p>
      <p>Premiums are based on your age and health when you apply, so the best time to look is usually in your 50s or early 60s.</p>
    </div>
    <div>
      <span class="sh-n">04</span>
      <h2>Questions we help you answer</h2>
      {ticks(['How much coverage do I actually need?', 'How long do I need it to last?', 'What would long term care cost where I live?', 'How does this fit with what I already have through work?'])}
    </div>
  </div>
</section>
<section class="sec sec-ink" id="ltc">
  <div class="wrap calc">
    <div class="calc-intro">
      <div class="sh sh-light"><span class="sh-n">05</span><div><h2>Plan for the cost of care</h2></div></div>
      <p>Call one or two places near you, or a home care agency, and ask what they charge a month. Put that in and see what it could look like by the time you need it.</p>
      <p>Then you can decide how much of it you would want a policy to carry. It does not have to be all of it.</p>
      <p class="small">A planning estimate, not a quote. It keeps the cost level once care starts.</p>
    </div>
    <form class="calc-box" id="ltcf" onsubmit="return false">
      <div class="two">{mfld('lt-c', 'Cost of care today', 'From a local quote', '', 'a month')}<label class="fld"><span>Years until you might need it</span><input id="lt-y" inputmode="numeric" maxlength="2" autocomplete="off" placeholder="20"></label></div>
      <div class="two"><label class="fld"><span>How fast prices rise each year</span><span class="money-in money-sm pct"><input id="lt-r" inputmode="decimal" maxlength="4" autocomplete="off" value="3"><em>percent</em></span><small>Change this to test a better or worse case</small></label><label class="fld"><span>Years of care to plan for</span><input id="lt-n" inputmode="numeric" maxlength="2" autocomplete="off" placeholder="3"></label></div>
      <div class="two">{mfld('lt-i', 'Income you could use', 'Social Security, pension', '', 'a month')}{mfld('lt-s', 'Savings you would use', 'Only what you could spare', '', 'in all')}</div>
      <div class="calc-out" id="lt-out" aria-live="polite"><p class="calc-empty">Fill in the cost, the years until, and the years of care.</p></div>
    </form>
  </div>
</section>
{cta('Not sure where to start?', 'A short conversation is usually enough to know what makes sense for you.')}'''
page('life-and-long-term-care.html', 'Life and Long Term Care Insurance', 'Term life, whole life, final expense and traditional long term care insurance from Kasmer Benefits Consulting in Narberth, PA.', life)

# ================================================================= TEAM
cards = []
for i, (k, n, r, mail, ph, tel, w, bio) in enumerate(TEAM):
    contact = ''
    if mail:
        contact = f'<p class="person-c"><a href="tel:{tel}">{PHONE_ICON}{ph}</a><a href="mailto:{mail}">{MAIL_ICON}{mail}</a></p>'
    flip = ' person-flip' if i % 2 else ''
    cards.append(f'''<article class="person{flip}" id="{k}">
  {portrait(k + "-sq.webp", n, "port-lg" + (" port-lowres" if w < 300 else ""), w)}
  <div class="person-txt"><p class="eyebrow">{r}</p><h2>{n}</h2><p>{e(bio)}</p>{contact}</div>
</article>''')
team = pagehead('Our team', 'The people who<br><em>pick up the phone.</em>',
                'A small team from right here in the Philadelphia area. When you work with Kasmer Benefits, you work with the same people year after year.') + f'''
<section class="sec">
  <div class="wrap people">{''.join(cards)}</div>
</section>
{cta()}'''
page('team.html', 'Our Team', 'Meet Gary Kasmer, Donna Davis and Nancy Rosefeldt of Kasmer Benefits Consulting in Narberth, PA.', team)

# ================================================================= CONTACT
opts = ['Medicare or turning 65', 'Medicare Supplement quote', 'Business benefits', 'Individual or family health', 'Life insurance', 'Long term care', 'Something else']
contact = pagehead('Contact us', 'Let&rsquo;s talk.',
                   'Call, email, or send a question below. Gary or Donna will get back to you personally.') + f'''
<section class="sec">
  <div class="wrap contact">
    <div class="contact-people">
      <div class="cperson">{portrait('gary-sq.webp', 'Gary Kasmer', 'port-xs')}<div><h2>Gary Kasmer</h2><p class="eyebrow">Principal</p>
        <a class="cline" href="tel:{TEL_G}">{PHONE_ICON}{PHONE_G}</a><a class="cline" href="mailto:{MAIL_G}">{MAIL_ICON}{MAIL_G}</a></div></div>
      <div class="cperson">{portrait('donna-sq.webp', 'Donna Davis', 'port-xs')}<div><h2>Donna Davis</h2><p class="eyebrow">Agency Manager</p>
        <a class="cline" href="tel:{TEL_D}">{PHONE_ICON}{PHONE_D}</a><a class="cline" href="mailto:{MAIL_D}">{MAIL_ICON}{MAIL_D}</a></div></div>
      <p><a class="how-link" href="first-meeting.html">What to bring to your first meeting{ARROW}</a></p>
      <div class="cmail"><p class="eyebrow">Mailing address</p><p>Kasmer Benefits Consulting<br>P.O. Box 821<br>Narberth, PA 19072</p></div>
    </div>
    <form class="cform" id="cform" novalidate>
      <h2>Send us a question</h2>
      <p class="small">This opens an email to Gary with everything filled in.</p>
      <label class="fld"><span>Your name</span><input name="name" autocomplete="name" required></label>
      <div class="two">
        <label class="fld"><span>Phone</span><input name="phone" type="tel" autocomplete="tel"></label>
        <label class="fld"><span>Email</span><input name="email" type="email" autocomplete="email"></label>
      </div>
      <label class="fld"><span>What can we help with?</span><select name="topic">{''.join(f'<option>{o}</option>' for o in opts)}</select></label>
      <label class="fld"><span>Anything we should know? (optional)</span><textarea name="msg" rows="4" placeholder="For example: I turn 65 in June and I am still on my wife&rsquo;s plan at work."></textarea></label>
      <p class="form-err" id="form-err" role="alert"></p>
      <button class="btn btn-ink" type="submit">Write the email{ARROW}</button>
      <p class="small">Please do not include Social Security or Medicare numbers in email.</p>
    </form>
  </div>
</section>'''
page('contact.html', 'Contact Us', 'Contact Kasmer Benefits Consulting. Gary Kasmer (610) 246-6768, Donna Davis (610) 674-0023, P.O. Box 821, Narberth PA 19072.', contact)

# ================================================================= WHICH PATH (Supplement or Advantage finder)
# Each option: (label, medigap points, advantage points, reason or '', side of reason)
QUIZ = [
    ('How important is seeing any doctor or hospital you want, with no network?', [
        ('Very important. I have doctors I will not give up.', 2, 0, 'You want to keep specific doctors. Original Medicare with a Supplement works with any provider in the country who takes Medicare.', 'm'),
        ('Somewhat. I could switch if I had to.', 0, 0, '', ''),
        ('Not very. I am fine with a network.', 0, 1, 'You are comfortable with a network, which is how most Advantage plans keep premiums low.', 'a')]),
    ('Do you travel, or live part of the year in another state?', [
        ('Yes, regularly', 2, 0, 'You travel. Advantage networks are usually local, while a Supplement goes with you anywhere in the U.S.', 'm'),
        ('Now and then', 1, 0, '', ''),
        ('Rarely', 0, 1, '', '')]),
    ('Which would you rather have?', [
        ('A higher monthly premium, but very few bills when I use care', 2, 0, 'You prefer predictable costs. With a Supplement such as Plan G, most bills after the yearly Part B deductible are covered.', 'm'),
        ('A lower monthly premium, and copays when I use care', 0, 2, 'You prefer a lower premium. Many Advantage plans have low premiums, with copays and a yearly limit on what you pay.', 'a')]),
    ('How do you feel about referrals, or getting approval before some services?', [
        ('I would rather avoid them', 1, 0, 'You would rather avoid referrals and prior approval, which many Advantage plans use. Original Medicare does not require referrals.', 'm'),
        ('I do not mind', 0, 1, '', '')]),
    ('Do you want dental, vision or hearing benefits bundled in?', [
        ('Yes, that matters to me', 0, 1, 'You want extras bundled. Most Advantage plans include some dental, vision or hearing coverage. With a Supplement you would add separate plans.', 'a'),
        ('Not important, or I will buy them separately', 0, 0, '', '')]),
    ('Are you in your first 6 months of having Part B?', [
        ('Yes, or my Part B has not started yet', 0, 0, 'Good timing. You are in, or before, your Medigap Open Enrollment Period, so any Supplement sold in your state must accept you regardless of health.', 't'),
        ('No, I have had Part B longer', 0, 0, 'Outside your first six months on Part B, most Supplement companies can ask health questions. Gary can tell you which carriers may still accept you.', 't'),
        ('Not sure', 0, 0, 'Not sure when your Part B started? It decides how easy a Supplement is to get. Use the birthday tool, or call us and we will check.', 't')]),
]


def quiz_html():
    qs = ''
    for i, (q, opts) in enumerate(QUIZ):
        os_ = ''.join(f'<label class="qo"><input type="radio" name="q{i}" value="{j}" data-m="{m}" data-a="{a}" data-r="{e(r)}" data-s="{sd}"><span>{e(t)}</span></label>' for j, (t, m, a, r, sd) in enumerate(opts))
        qs += f'<fieldset class="q" id="q{i}"><legend><span class="q-n">{i + 1}</span>{e(q)}</legend><div class="qos">{os_}</div></fieldset>'
    rg = ring(6, 108, 82, 6, -90, ['qs'] * 6, None, 'qring')
    return f'''<div class="quiz">
  <form class="quiz-qs" id="quiz" onsubmit="return false">{qs}</form>
  <aside class="quiz-side">
    <div class="quiz-card" id="quiz-card">
      <div class="qdial">{rg}<div class="qdial-mid"><b id="q-count">0</b><span>of 6 answered</span></div></div>
      <div id="quiz-out" aria-live="polite">
        <p class="qr-k">Your result</p>
        <h2 class="qr-t">Answer the questions to see which path fits.</h2>
        <p class="qr-s">Nothing you choose here is saved or sent anywhere.</p>
      </div>
      <div class="qr-btns" id="qr-btns" hidden>
        <a class="btn btn-gold" id="qr-send" href="contact.html">{MAIL_ICON}Send my answers to Gary</a>
        <a class="btn btn-line" id="qr-next" href="medicare-supplement-plans.html">Compare supplement plans{ARROW}</a>
      </div>
    </div>
  </aside>
</div>'''


path = pagehead('Which path fits me?', 'Supplement or Advantage?<br><em>Six questions.</em>',
                'The biggest Medicare decision is which path to take. Answer six quick questions and see which one fits how you live, with the reasons spelled out. Then let Gary check real plans for your county.') + f'''
<section class="sec">
  <div class="wrap">
    {quiz_html()}
    <p class="src">This is a starting point, not a recommendation. Plans, premiums and networks vary by county and change every year. Call us before you decide.</p>
  </div>
</section>
{cta('Want a real answer for your county?', 'Bring your doctors and prescriptions. We will show you the actual plans side by side.')}'''
page('which-path.html', 'Supplement or Medicare Advantage? Six Questions', 'Answer six questions to see whether a Medicare Supplement or Medicare Advantage fits you better, with the reasons spelled out. Kasmer Benefits Consulting, Narberth PA.', path)

# ================================================================= MY MEDICINE LIST (review prep)
med = pagehead('My medicine list', 'Your medicines,<br><em>all in one place.</em>',
               'The right drug plan depends on what you actually take. Fill this in once, then send it to Gary or print it for your review. Your list stays on this phone or computer until you choose to send it.') + f"""
<section class="sec">
  <div class="wrap ml">
    <form class="ml-form" id="ml" onsubmit="return false" autocomplete="off">
      <fieldset class="ml-box">
        <legend><span class="q-n">1</span>Your prescriptions</legend>
        <p class="small">The name and strength are printed on the bottle, for example Lisinopril 10 mg.</p>
        <div class="ml-rows" id="ml-meds"></div>
        <button type="button" class="ml-add" data-add="meds">+ Add another medicine</button>
      </fieldset>
      <fieldset class="ml-box">
        <legend><span class="q-n">2</span>Your doctors</legend>
        <p class="small">So we can check that they take the plan, especially for Medicare Advantage networks.</p>
        <div class="ml-rows" id="ml-docs"></div>
        <button type="button" class="ml-add" data-add="docs">+ Add another doctor</button>
      </fieldset>
      <fieldset class="ml-box">
        <legend><span class="q-n">3</span>Pharmacy and you</legend>
        <div class="two">
          <label class="fld"><span>Your pharmacy</span><input data-k="pharmacy" placeholder="Name and town"></label>
          <label class="fld"><span>Your ZIP code</span><input data-k="zip" inputmode="numeric" maxlength="5" placeholder="19072"></label>
        </div>
        <div class="two">
          <label class="fld"><span>Your name</span><input data-k="name" autocomplete="name"></label>
          <label class="fld"><span>Best phone number</span><input data-k="phone" type="tel" autocomplete="tel"></label>
        </div>
        <p class="small">Please do not include Social Security or Medicare numbers.</p>
      </fieldset>
    </form>
    <aside class="ml-side">
      <div class="quiz-card ml-card">
        <p class="qr-k">Your list</p>
        <div class="ml-count"><div><b id="ml-n-meds">0</b><span id="ml-l-meds">medicines</span></div><div><b id="ml-n-docs">0</b><span id="ml-l-docs">doctors</span></div></div>
        <p class="qr-s" id="ml-saved">Saved on this device only. Nothing is sent until you press the button.</p>
        <div class="qr-btns">
          <a class="btn btn-gold" id="ml-send" href="mailto:{MAIL_G}">{MAIL_ICON}Email my list to Gary</a>
          <button class="btn btn-line" type="button" id="ml-print">Print my list</button>
          <button class="ml-clear" type="button" id="ml-clear">Start over</button>
        </div>
      </div>
    </aside>
  </div>
</section>

<section class="sec sec-cream ml-why">
  <div class="wrap">
    {sechead('04', 'Why we ask for your list', 'Two drug plans with the same premium can cost you very different amounts. Your list is how we tell them apart.')}
    <div class="warns">
      <div class="warn"><span>1</span><h3>Every plan has its own drug list</h3><p>Each Part D and Advantage plan has a <a href="medicare-glossary.html#formulary">formulary</a>, the list of drugs it covers, and its own price tiers.</p></div>
      <div class="warn"><span>2</span><h3>The lowest premium is not always the lowest cost</h3><p>What you pay at the pharmacy counts too. We price your own prescriptions in each plan so you see the full year.</p></div>
      <div class="warn"><span>3</span><h3>Drug lists change every year</h3><p>A plan that covered your medicine this year may not next year. Check your list each fall, during Annual Enrollment, October 15 to December 7.</p></div>
      <div class="warn"><span>4</span><h3>Networks matter</h3><p>Most Advantage plans use a network of doctors. Your doctor list lets us check that the people you see are in it.</p></div>
    </div>
  </div>
</section>
{cta('Rather just talk it through?', 'Call Gary and read him your bottles. We will build the list together.')}"""
page('my-medicines.html', 'My Medicine List for a Medicare Plan Review', 'Make a list of your prescriptions, doctors and pharmacy, then email it to Gary Kasmer or print it for your Medicare plan review. Kasmer Benefits Consulting, Narberth PA.', med)

# ================================================================= MAIL DECODER
MAIL = [
    ('welcome', 'Welcome to Medicare packet and your card', 'Medicare', 'About 3 months before you turn 65, if you already collect Social Security', 'Decide', 'act',
     'Your red, white and blue Medicare card and a booklet. If you already get Social Security benefits, you are signed up for Parts A and B automatically and this is how you find out.',
     'Keep the card somewhere safe. If you are still covered by a job plan, you may be able to turn Part B down for now, and the instructions come with the card. <a href="working-past-65.html">Read the still working guide</a> first. No packet? If you do not collect Social Security yet, nothing comes in the mail and you sign up yourself. <a href="turning-65.html">Get your dates</a>.'),
    ('handbook', 'Medicare &amp; You handbook', 'Medicare', 'Every fall, usually late September', 'Keep it', 'keep',
     'The official yearly guide to Medicare. It lists what is covered and the plans sold in your area for the coming year.',
     'Nothing to do. Keep it as a reference. It is long, so call us if you would rather have the short version.'),
    ('anoc', 'Annual Notice of Change', 'Your Advantage or drug plan', 'By September 30', 'Review', 'rev',
     'Your plan telling you what changes on January 1: the premium, copays, the drug list and the network of doctors.',
     'Read it. Check that your medicines and doctors are still covered. If you do not like what changed, you can switch plans during Annual Enrollment, October 15 to December 7. Bring it to us and we will go through it with you.'),
    ('eoc', 'Evidence of Coverage', 'Your Advantage or drug plan', 'By October 15, on paper or as a notice telling you where to find it', 'Keep it', 'keep',
     'The full rulebook for your plan for the coming year: everything it covers, what you pay, and how to appeal a decision.',
     'Nothing to do. Keep it so you can look things up during the year.'),
    ('nonrenewal', 'Plan Non-Renewal Notice', 'Your Advantage or drug plan', 'Early October', 'Act on it', 'act',
     'Your plan will not be offered in your area next year.',
     'You need to pick a new plan so your coverage continues on January 1. The notice lists your options and deadlines. You may also have <a href="medicare-glossary.html#guaranteed-issue-rights">guaranteed issue rights</a> to buy a supplement. Call us as soon as it arrives.'),
    ('irmaa', 'Higher premium notice (IRMAA)', 'Social Security', 'Late in the year, or when you first sign up', 'Review', 'rev',
     'Social Security looked at your tax return from two years ago and decided you will pay more than the standard premium for Part B and Part D.',
     'If your income has dropped since then because of a life changing event, such as retirement, the death of a spouse or a divorce, you can ask Social Security to use your newer income with Form SSA-44. <a href="medicare-costs.html">See the income brackets</a>.'),
    ('cola', 'Social Security benefit notice', 'Social Security', 'December', 'Keep it', 'keep',
     'Shows your Social Security benefit for the coming year and the Medicare premium that will be taken out of it.',
     'Nothing to do. Keep it with your tax papers.'),
    ('bill', 'Medicare Premium Bill (form CMS-500)', 'Medicare', 'Monthly or every 3 months, if you do not collect Social Security yet', 'A real bill', 'act',
     'The bill for your Part B premium, and Part A if you pay for it. People who collect Social Security do not get this, because the premium comes out of their check.',
     'Pay it. Medicare bills are due on the 25th of the month. If a bill marked delinquent goes unpaid you can lose your coverage.'),
    ('msn', 'Medicare Summary Notice', 'Medicare', 'About twice a year, if you used services on Original Medicare', 'Not a bill', 'nb',
     'A list of the care you received, what each provider billed, what Medicare paid, and what you may owe the provider.',
     'Do not pay from this. Check it against your own records and wait for a bill from the provider. If you see care you never received, call the provider, then 1-800-MEDICARE. The deadline to appeal is printed on the notice.'),
    ('eob', 'Explanation of Benefits', 'Your Advantage or drug plan', 'After you use the plan, often monthly', 'Not a bill', 'nb',
     'The plan&rsquo;s version of the Medicare Summary Notice: what was billed, what the plan paid, and your share.',
     'Do not pay from this. Check it, and keep it until the matching bill from the provider or pharmacy is settled.'),
    ('creditable', 'Notice of Creditable Coverage', 'Your employer or union plan', 'Every year before October 15', 'Keep it', 'keep',
     'Tells you whether the drug coverage you have through a job is at least as good as Medicare&rsquo;s. If it is, it is called <a href="medicare-glossary.html#creditable-coverage">creditable</a>.',
     'Keep every one of these. It is your proof that you had coverage, and it is how you avoid the Part D late penalty when you sign up later. <a href="turning-65.html#penalty">See what the penalty costs</a>.'),
    ('ads', 'Postcards and ads from insurance companies', 'Insurance companies and marketers', 'All year, heaviest in the fall', 'Not from Medicare', 'ad',
     'Advertising. Some of it is made to look official.',
     'Nothing to do. Official mail comes from Medicare, Social Security, or a plan you are already in. Medicare will not call you uninvited to sell you something or to ask for your Medicare number.'),
]
mail_cards = ''.join(
    f'<details class="mail" id="letter-{i}"><summary><span class="mail-tag t-{c}">{tag}</span><span class="mail-n">{n}</span>'
    f'<span class="mail-m">From {frm} &middot; {when}</span><i aria-hidden="true"></i></summary>'
    f'<div class="mail-b"><h3>What it is</h3><p>{what}</p><h3>What to do</h3><p>{act}</p></div></details>'
    for i, n, frm, when, tag, c, what, act in MAIL)
mailpage = pagehead('Mail decoder', 'I got a letter.<br><em>What is it?</em>',
                    'Medicare, Social Security and your plan all send mail, and most of it looks alike. Tap the one you got to see what it is and whether you need to do anything.') + f'''
<section class="sec">
  <div class="wrap narrow">
    {sechead('01', 'Find your letter', 'The name is usually printed at the top of the first page.')}
    <ul class="mail-key"><li><span class="mail-tag t-act">Act on it</span>You need to do something</li><li><span class="mail-tag t-rev">Review</span>Read it, you may want to act</li><li><span class="mail-tag t-keep">Keep it</span>File it away</li><li><span class="mail-tag t-nb">Not a bill</span>Do not pay from it</li></ul>
    <div class="mails">{mail_cards}</div>
    <p class="small mail-src">Dates and rules come from Medicare.gov, CMS and Social Security. Your own notice always has the exact deadline.</p>
  </div>
</section>
{cta('Got one that is not on the list?', 'Call Gary and read it to him. Two minutes and you will know what it is.')}'''
page('medicare-mail.html', 'Medicare Mail Decoder: What Is This Letter?', 'What each Medicare, Social Security and plan letter means and whether you need to act: Annual Notice of Change, IRMAA notice, Medicare Summary Notice, and more.', mailpage)

# ================================================================= WORKING PAST 65
HMON = '<option value="">Month</option>' + ''.join(f'<option value="{i}">{m}</option>' for i, m in enumerate(MONTHS))
working = pagehead('Still working at 65', 'Still working?<br><em>You may get to wait.</em>',
                   'If you have health coverage from a job, yours or your spouse&rsquo;s, you may not need all of Medicare at 65. The answer depends mostly on one number: how many people your employer has.') + f'''
<section class="sec">
  <div class="wrap">
    {sechead('01', 'First, how big is the employer?', 'This decides who pays your bills first, Medicare or the job plan.')}
    <div class="warns">
      <div class="warn"><span>20+</span><h3>20 or more employees</h3><p>The job plan pays first. You can usually delay Part B, and its monthly premium, without a late penalty for as long as you or your spouse are still working and covered. Many people take premium free Part A at 65 and wait on Part B.</p></div>
      <div class="warn"><span>&lt;20</span><h3>Fewer than 20 employees</h3><p>Medicare pays first and the job plan pays second. You may need to sign up for Parts A and B at 65, or the plan may not pay its share. Ask your benefits administrator before your birthday.</p></div>
    </div>
    <p class="how-next">Own the business? <a href="business-benefits.html#rules">See which rules apply to your headcount</a>.</p>
  </div>
</section>

<section class="sec sec-cream">
  <div class="wrap">
    {sechead('02', 'Five things that catch people')}
    <div class="warns">
      <div class="warn"><span>1</span><h3>COBRA and retiree plans do not count</h3><p>Only coverage from a current job lets you delay Part B. <a href="medicare-glossary.html#cobra">COBRA</a> and retiree coverage do not, even though they come from an employer.</p></div>
      <div class="warn"><span>2</span><h3>You get 8 months, starting when the job ends</h3><p>Your Special Enrollment Period for Part B lasts 8 months after the job or the coverage ends, whichever comes first. The clock does not wait for COBRA to run out.</p></div>
      <div class="warn"><span>3</span><h3>A health savings account stops with Medicare</h3><p>You cannot add money to an HSA for any month you have Medicare, including Part A alone. When you sign up after 65, Part A can go back up to 6 months, so many people stop contributing 6 months ahead. <a href="#hsa">Find your stop date</a>.</p></div>
      <div class="warn"><span>4</span><h3>Your drug coverage has to be creditable</h3><p>If the job plan&rsquo;s drug coverage is not as good as Medicare&rsquo;s, the Part D late penalty grows every month you wait. Keep the <a href="medicare-mail.html#letter-creditable">yearly notice</a> that proves it.</p></div>
      <div class="warn"><span>5</span><h3>Social Security signs you up automatically</h3><p>If you already collect Social Security at 65, you are enrolled in Parts A and B without asking. If you want to delay Part B, follow the instructions that come with your card.</p></div>
    </div>
  </div>
</section>

<section class="sec sec-ink" id="hsa">
  <div class="wrap calc">
    <div class="calc-intro">
      <div class="sh sh-light"><span class="sh-n">03</span><div><h2>When do I stop my HSA?</h2></div></div>
      <p>You cannot put money in a health savings account for any month you have Medicare. Sign up after 65 and Part A reaches back up to 6 months, so deposits you already made can turn into a tax problem.</p>
      <p>Applying for Social Security after 65 turns on Part A too. Use the month you apply, not the month your checks start.</p>
      <p class="small">You can still spend what is in the account, tax free, on medical costs. That includes Part B, Part D and Advantage premiums, but not supplement premiums. Confirm your own dates with a tax advisor.</p>
    </div>
    <form class="calc-box" id="hs" onsubmit="return false">
      <div class="fld"><span>When do you turn 65?</span><div class="two"><select id="hs-bm" aria-label="Month you turn 65">{HMON}</select><input id="hs-by" inputmode="numeric" maxlength="4" placeholder="Year" aria-label="Year you turn 65"></div></div>
      <label class="hs-one"><input type="checkbox" id="hs-1"><span>My birthday is the 1st of the month</span></label>
      <div class="fld"><span>When will you apply for Medicare or Social Security?</span><div class="two"><select id="hs-sm" aria-label="Sign up month">{HMON}</select><input id="hs-sy" inputmode="numeric" maxlength="4" placeholder="Year" aria-label="Sign up year"></div></div>
      <div class="calc-out" id="hs-out" aria-live="polite"><p class="calc-empty">Fill in both dates to see your last HSA month.</p></div>
    </form>
  </div>
</section>

<section class="sec">
  <div class="wrap split">
    <div>
      {sechead('04', 'When you do retire')}
      {ticks([
          'Sign up for Part B within 8 months of your last day, sooner if you want no gap',
          'If you already have Part A, Social Security asks for two forms: CMS-40B from you and CMS-L564 from your employer',
          'Join a drug plan or Advantage plan by the end of the second month after your job coverage ends. Advantage requires both Part A and Part B',
          'Your 6 month supplement window opens the month Part B starts, when no company can turn you down',
      ])}
    </div>
    <div>
      {sechead('05', 'Tools that help')}
      <p><a class="how-link" href="index.html#dates">Get your Medicare dates{ARROW}</a></p>
      <p><a class="how-link" href="turning-65.html#penalty">See what a late penalty would cost{ARROW}</a></p>
      <p><a class="how-link" href="which-path.html">Supplement or Advantage?{ARROW}</a></p>
    </div>
  </div>
</section>

<section class="sec sec-cream">
  <div class="wrap narrow">
    {sechead('06', 'Common questions')}
    {faq([
        ('I am covered by my spouse&rsquo;s job. Does that count?', '<p>Yes. Coverage based on your spouse&rsquo;s current job works the same way as your own. The 20 employee question is about your spouse&rsquo;s employer.</p>'),
        ('Should I take Part A at 65 anyway?', '<p>Most people pay no premium for Part A, so many take it at 65 even while working. The main reason to wait is a health savings account, because you cannot contribute once you have any part of Medicare.</p>'),
        ('What if I miss the 8 months?', '<p>You would wait for the General Enrollment Period, January 1 to March 31, and you may owe the Part B late penalty for as long as you have Part B. <a href="turning-65.html#penalty">See what it costs</a>.</p>'),
    ])}
    <p class="small mail-src">Rules come from Medicare.gov, CMS and Social Security. Every employer plan is different, so check with your benefits administrator too.</p>
  </div>
</section>
{cta('Not sure which side of the line you are on?', 'Call Gary before your 65th birthday. A ten minute call now is easier than fixing a penalty later.')}'''
page('working-past-65.html', 'Still Working at 65: Do I Need Medicare Part B?', 'Working past 65 with employer coverage? When you can delay Medicare Part B, the 20 employee rule, COBRA, health savings accounts and the 8 month Special Enrollment Period.', working)

# ================================================================= HELPING A PARENT
parent = pagehead('Helping a parent', 'Helping Mom or Dad<br><em>with Medicare.</em>',
                  'A lot of the people who call us are sons and daughters. Here is what to gather, how to get permission to speak for a parent, and the dates worth knowing.') + f'''
<section class="sec">
  <div class="wrap split">
    <div>
      {sechead('01', 'What to gather first')}
      {ticks([
          'Their red, white and blue Medicare card',
          'Every insurance card they carry: supplement, Advantage or drug plan',
          'Their prescriptions with the dose, <a href="my-medicines.html">in one list</a>',
          'Their doctors and the pharmacy they use',
          'Any recent letters, <a href="medicare-mail.html">decoded here</a>',
      ])}
      <p><a class="how-link" href="first-meeting.html">Print the full checklist{ARROW}</a></p>
    </div>
    <div>
      {sechead('02', 'Dates for your calendar')}
      {ticks([
          '<b>By September 30:</b> their plan mails the Annual Notice of Change',
          '<b>October 15 to December 7:</b> Annual Enrollment, the time to switch plans',
          '<b>January 1 to March 31:</b> one more chance to change an Advantage plan',
      ])}
      <p><a class="how-link" href="medicare.html#year">See the whole Medicare year{ARROW}</a></p>
    </div>
  </div>
</section>

<section class="sec sec-cream">
  <div class="wrap">
    {sechead('03', 'Getting permission to speak for them', 'Medicare and insurance companies cannot share a parent&rsquo;s information with you until your parent says so.')}
    <div class="warns">
      <div class="warn"><span>1</span><h3>Medicare</h3><p>Your parent fills out form CMS-10106, Authorization to Disclose Personal Health Information. It can be done online from their Medicare.gov account or mailed in. After that, 1-800-MEDICARE can talk with you.</p></div>
      <div class="warn"><span>2</span><h3>Their plan</h3><p>Each Advantage, drug and supplement company has its own form. Call the member number on the back of the card with your parent on the line and ask for it.</p></div>
      <div class="warn"><span>3</span><h3>Social Security</h3><p>Social Security has its own process. To manage a parent&rsquo;s benefits you apply to become their representative payee.</p></div>
      <div class="warn"><span>4</span><h3>A plan review</h3><p>The simplest way to help is to sit in. Your parent can have you at the table or on the phone when they call us.</p></div>
    </div>
  </div>
</section>

<section class="sec">
  <div class="wrap narrow">
    {sechead('04', 'Watch for scams')}
    {ticks([
        'Medicare will not call uninvited to sell something or to ask for a Medicare number',
        'A Medicare number should be guarded like a credit card number',
        'Read each <a href="medicare-mail.html#letter-msn">Medicare Summary Notice</a> for care your parent never received',
        'Report anything suspicious to 1-800-MEDICARE (1-800-633-4227)',
    ])}
  </div>
</section>
{cta('Want to go through it together?', 'Call Gary with your parent, or have them call us and add you to the line.')}'''
page('helping-a-parent.html', 'Helping a Parent with Medicare', 'How to help a parent with Medicare: what to gather, how to get permission to speak for them (form CMS-10106), the dates that matter, and how to spot scams.', parent)

# ================================================================= FIRST MEETING CHECKLIST
def checks(items):
    return '<ul class="chk">' + ''.join(f'<li><label><input type="checkbox"><span>{i}</span></label></li>' for i in items) + '</ul>'

first = pagehead('First meeting checklist', 'What to bring<br><em>to your first meeting.</em>',
                 'None of this is required. The more of it you have with you, the faster we can show you real options. Tick things off here, or print the page.') + f'''
<section class="sec">
  <div class="wrap narrow">
    <div class="chk-top"><button class="btn btn-ink" type="button" id="chk-print">Print this checklist</button></div>
    <div class="chk-g">
      <div class="chk-c"><h2>Medicare</h2>
        {checks(['Your red, white and blue Medicare card, if you have it', 'Your prescriptions with the dose and how often you take each one', 'Your doctors and your pharmacy', 'Any plan cards you carry now: supplement, Advantage or drug plan', 'Letters from Medicare, Social Security or your plan', 'If you are still working: about how many people your employer has'])}
        <p class="small"><a href="my-medicines.html">Make your medicine list</a> &middot; <a href="medicare-mail.html">Decode a letter</a> &middot; <a href="working-past-65.html">Still working?</a></p></div>
      <div class="chk-c"><h2>Individual and family</h2>
        {checks(['Your current plan card, or your COBRA paperwork', 'The date your current coverage ends', 'Who needs to be covered and their ages', 'A rough idea of household income for the year, which decides whether Pennie can lower your premium'])}</div>
      <div class="chk-c"><h2>Business</h2>
        {checks(['A summary of the plans you offer now', 'Your latest renewal letter', 'How many full time and part time employees you have', 'What the business pays toward premiums today'])}
        <p class="small"><a href="business-benefits.html#rules">See which rules apply to your headcount</a></p></div>
      <div class="chk-c"><h2>Life and long term care</h2>
        {checks(['Any policies you already have, with the coverage amounts', 'Your mortgage balance and other large debts', 'Who depends on your income'])}
        <p class="small"><a href="life-and-long-term-care.html#need">Work out how much you need</a></p></div>
    </div>
    <p class="small chk-note">Please bring cards and numbers in person. Do not email Social Security or Medicare numbers.</p>
  </div>
</section>
{cta('Ready when you are.', 'Call Gary or Donna to set up a time.')}'''
page('first-meeting.html', 'What to Bring to Your First Meeting', 'A printable checklist of what to bring to a first meeting with Kasmer Benefits Consulting for Medicare, individual health, business benefits or life insurance.', first)

# ================================================================= GOOD YEAR, BAD YEAR
compare = pagehead('Good year, bad year', 'What would each path<br><em>really cost you?</em>',
                   'A low premium looks great in a healthy year. The question is what happens in a bad one. Put in the prices you have been quoted and see both years for both paths.') + f'''
<section class="sec sec-ink">
  <div class="wrap">
    <form class="gb" id="gb" onsubmit="return false">
      <div class="gb-in">
        <div class="calc-box">
          <p class="calc-h">Original Medicare plus Plan G</p>
          {mfld('gb-s', 'Supplement premium', 'From your Plan G quote', '0', 'a month')}
          {mfld('gb-d', 'Drug plan premium', 'From your Part D quote', '0', 'a month')}
        </div>
        <div class="calc-box">
          <p class="calc-h">Medicare Advantage</p>
          {mfld('gb-a', 'Plan premium', 'Many plans charge $0', '0', 'a month')}
          {mfld('gb-m', 'Out of pocket limit', 'In network limit, on the plan&rsquo;s summary of benefits', '0', 'a year')}
        </div>
      </div>
      <div class="gb-mid"><button class="btn btn-gold" type="button" id="gb-ex">Show me an example</button><button class="gb-clear" type="button" id="gb-clear">Clear</button><p>The example uses made up prices, not a quote.</p></div>
      <div class="gb-out" id="gb-out" aria-live="polite"><p class="calc-empty">Put in at least one price above to see the yearly totals.</p></div>
    </form>
  </div>
</section>
<section class="sec">
  <div class="wrap">
    {sechead('01', 'What is in the totals', 'Both paths include the standard 2027 Part B premium of $209.40 a month, because you pay it either way.')}
    <div class="warns">
      <div class="warn"><span>1</span><h3>A good year</h3><p>Premiums only. You stayed healthy and barely used your coverage.</p></div>
      <div class="warn"><span>2</span><h3>A bad year with Plan G</h3><p>Your premiums, the $292 Part B deductible, and the most you can pay for covered drugs in 2027, which is $2,400.</p></div>
      <div class="warn"><span>3</span><h3>A bad year with Advantage</h3><p>Your premiums, the plan&rsquo;s full in network limit, and the same $2,400 for covered drugs.</p></div>
      <div class="warn"><span>4</span><h3>What is not in here</h3><p>Income surcharges, late penalties, dental and vision, care your plan does not cover, and care outside an Advantage network.</p></div>
    </div>
    <p class="how-next">Higher income? <a href="medicare-costs.html">Find your own Part B premium</a>. Not sure which path suits you? <a href="which-path.html">Answer six questions</a>.</p>
  </div>
</section>
{cta('Do not have quotes yet?', 'Call Gary. We will get you real prices for both paths so you can fill this in together.')}'''
page('compare-costs.html', 'Supplement or Advantage: Good Year, Bad Year Cost Comparison', 'Compare the yearly cost of Medicare Plan G and Medicare Advantage in a healthy year and a bad one, using your own quotes and 2027 Medicare amounts.', compare)

# ================================================================= PENNSYLVANIA HELP
pahelp = pagehead('Help paying for it', 'Pennsylvania help<br><em>many people miss.</em>',
                  'There are real programs that lower Medicare and prescription costs. Some have income limits higher than people expect. Check yours, then apply directly. They are free to apply for.') + f'''
<section class="sec sec-ink">
  <div class="wrap calc">
    <div class="calc-intro">
      <div class="sh sh-light"><span class="sh-n">01</span><div><h2>Which ones are worth a call?</h2></div></div>
      <p>Put in your yearly income. This is a first look, not a decision. Each program counts income its own way and some also look at savings.</p>
      <p class="small">Nothing you type here is saved or sent.</p>
    </div>
    <form class="calc-box" id="pah" onsubmit="return false">
      <fieldset><legend>Your household</legend>
        <div class="seg"><label><input type="radio" name="ph" value="1" checked><span>Single</span></label><label><input type="radio" name="ph" value="2"><span>Married</span></label></div></fieldset>
      <label class="fld"><span>Total income for the year</span><span class="money-in"><b>$</b><input id="pah-i" data-money inputmode="numeric" autocomplete="off" placeholder="30,000"></span></label>
      <div class="calc-out" id="pah-out" aria-live="polite"><p class="calc-empty">Enter your income to see which programs to ask about.</p></div>
    </form>
  </div>
</section>
<section class="sec">
  <div class="wrap">
    {sechead('02', 'The programs')}
    <div class="warns pah-g">
      <div class="warn"><h3>PACE and PACENET</h3><p>Pennsylvania&rsquo;s own prescription help for people 65 and older, paid for by the Pennsylvania Lottery. It works alongside a Part D plan.</p>
        <ul class="lim"><li><b>PACE</b> up to $14,500 single, $17,700 married</li><li><b>PACENET</b> up to $33,500 single, $41,500 married</li></ul><p class="small">Based on last year&rsquo;s income. You must have lived in Pennsylvania at least 90 days. A little over? Call anyway, because limits can change.</p><a class="how-link" href="tel:+18002257223">Call 1-800-225-7223{ARROW}</a></div>
      <div class="warn"><h3>Extra Help</h3><p>A federal program that lowers Part D premiums, deductibles and copays. With full Extra Help in 2027 the plan deductible is $0.</p>
        <ul class="lim"><li><b>Income</b> up to $23,940 single, $32,460 married</li><li><b>Savings</b> up to $18,090 single, $36,100 married</li></ul><p class="small">2026 limits. They usually go up a little each year.</p><a class="how-link" href="tel:+18007721213">Call Social Security 1-800-772-1213{ARROW}</a></div>
      <div class="warn"><h3>Medicare Savings Programs</h3><p>Pays your Part B premium. At lower incomes it also covers deductibles and copays. Getting it signs you up for Extra Help too.</p>
        <ul class="lim"><li><b>Income</b> up to $1,816 a month single, $2,455 married</li><li><b>Savings</b> up to $9,950 single, $14,910 married</li></ul><p class="small">2026 federal limits for the highest level. Apply even if you are a little over.</p><a class="how-link" href="tel:+18007837067">Call PA MEDI 1-800-783-7067{ARROW}</a></div>
      <div class="warn"><h3>Pennie savings</h3><p>For people under 65 who buy their own plan. Depending on income, Pennie can lower the monthly premium.</p>
        <p class="small">We are a Pennie Certified Broker, so this is one we can do for you.</p><a class="how-link" href="individual-health.html">Coverage before 65{ARROW}</a></div>
    </div>
    <p class="small mail-src">Limits come from the Pennsylvania Department of Aging and Medicare.gov, checked December 2026. PA MEDI is the state&rsquo;s free Medicare counseling service. It does not sell insurance.</p>
  </div>
</section>
{cta('Not sure how this fits with your plan?', 'Call Gary. A drug plan that works well with PACE or Extra Help can be a different pick than one that does not.')}'''
page('pennsylvania-help.html', 'Pennsylvania Programs That Lower Medicare Costs: PACE, PACENET, Extra Help', 'PACE, PACENET, Extra Help and Medicare Savings Programs in Pennsylvania: 2026 income limits, what each one pays for, and who to call.', pahelp)

# ================================================================= LOSING JOB COVERAGE
losing = pagehead('Losing job coverage', 'Leaving a job?<br><em>Know your deadlines.</em>',
                  'When coverage from work ends, several clocks start at once, and they do not all run the same length. Put in your last day of coverage and see every date in order.') + f'''
<section class="sec sec-ink">
  <div class="wrap calc">
    <div class="calc-intro">
      <div class="sh sh-light"><span class="sh-n">01</span><div><h2>Your dates</h2></div></div>
      <p>Use the last day your <strong>coverage</strong> works, which may be later than your last day of work. Many plans run to the end of the month. Ask HR if you are not sure.</p>
      <p class="small">Nothing you type here is saved or sent.</p>
    </div>
    <form class="calc-box" id="lc" onsubmit="return false">
      <label class="fld"><span>Last day of your job coverage</span><input id="lc-d" type="date"></label>
      <fieldset><legend>Your age when it ends</legend><div class="seg"><label><input type="radio" name="lc-a" value="u" checked><span>Under 65</span></label><label><input type="radio" name="lc-a" value="o"><span>65 or older</span></label></div></fieldset>
      <fieldset><legend>How big is the employer?</legend><div class="seg seg3"><label><input type="radio" name="lc-s" value="b" checked><span>20 or more</span></label><label><input type="radio" name="lc-s" value="s"><span>2 to 19</span></label><label><input type="radio" name="lc-s" value="x"><span>Not sure</span></label></div></fieldset>
    </form>
  </div>
  <div class="wrap"><div class="tl-box" id="lc-out" aria-live="polite"><p class="calc-empty">Pick your last day of coverage to see your deadlines.</p></div>
  <div class="tl-btns" id="lc-btns" hidden><a class="btn btn-gold" id="lc-send" href="contact.html">{MAIL_ICON}Send my dates to Gary</a><button class="btn btn-ghost" type="button" id="lc-cal">{CAL_ICON}Add to my calendar</button></div></div>
</section>
<section class="sec">
  <div class="wrap">
    {sechead('02', 'COBRA or your own plan?', 'You do not have to take COBRA. Here is what to weigh before you decide.')}
    <div class="warns">
      <div class="warn"><span>1</span><h3>COBRA keeps the same plan</h3><p>Same doctors, same card, and what you already paid toward this year&rsquo;s deductible still counts. You pay the whole premium, including the part your employer used to pay.</p></div>
      <div class="warn"><span>2</span><h3>Pennie may cost less</h3><p>Depending on your income, financial help can lower the premium. It is a new plan, so the deductible starts over. We are a Pennie Certified Broker and can price it for you.</p></div>
      <div class="warn"><span>3</span><h3>Dropping COBRA early can leave you stuck</h3><p>If you take COBRA and simply stop paying, that does not open a new window to buy a Pennie plan. You could have to wait for open enrollment. Compare before you choose.</p></div>
      <div class="warn"><span>4</span><h3>Close to 65? Call first</h3><p>COBRA does not count as job coverage for Medicare. Counting on it past 65 is how people end up with a lifelong penalty. <a href="working-past-65.html">Read the still working guide</a>.</p></div>
    </div>
  </div>
</section>
<section class="sec sec-cream">
  <div class="wrap narrow">
    {sechead('03', 'Common questions')}
    {faq([
        ('How long does COBRA last?', '<p>Usually up to 18 months when you leave a job with 20 or more employees. Pennsylvania mini COBRA, for employers with 2 to 19 employees on an insured plan, runs up to 9 months. Mini COBRA requires at least 3 months on the plan first, and it is not open to people who can get Medicare.</p>'),
        ('What does COBRA cost?', '<p>Up to 102% of the full premium under federal COBRA, and up to 105% under Pennsylvania mini COBRA. That is the whole premium, your share and the employer&rsquo;s, plus a small fee.</p>'),
        ('Can I wait and see if I need it?', '<p>For a short while. Federal COBRA gives you at least 60 days to choose, and coverage goes back to the day you lost it if you pay for that time. Mini COBRA gives you 30 days from the notice. Do not let either date pass without a plan.</p>'),
    ])}
    <p class="small mail-src">Rules come from the U.S. Department of Labor, the Pennsylvania Insurance Department, Pennie and Medicare.gov. Your own notices have the final dates.</p>
  </div>
</section>
{cta('Want to see both prices side by side?', 'Send Gary your COBRA notice and he will compare it with plans on your own.')}'''
page('losing-coverage.html', 'Losing Job Health Coverage: COBRA, Pennie and Medicare Deadlines', 'Type your last day of job coverage and see every deadline: COBRA, Pennsylvania mini COBRA, Pennie, and Medicare Part B, Part D and supplement windows.', losing)

# ================================================================= YEARLY PLAN CHECKUP
PLANQ = [
    ('My prescriptions changed this year', 'New medicines can land on a higher price tier, or off your plan&rsquo;s list. Update your list and have it priced again.', 'my-medicines.html', 'Update my medicine list'),
    ('I paid more at the pharmacy than I expected', 'Another drug plan, or just another pharmacy in your plan, may price the same medicines lower.', 'my-medicines.html', 'Update my medicine list'),
    ('A doctor I like left my plan, or might', 'Networks change. Check next year&rsquo;s directory before your next chance to switch.', '', ''),
    ('My premium went up', 'For a supplement, the same letter from another company pays the same benefits. In Pennsylvania, most companies can ask health questions when you switch, so never cancel first.', 'medicare-supplement-plans.html', 'See supplement plans'),
    ('I moved, or I am about to', 'Moving out of your plan&rsquo;s area opens a special window to change Advantage and drug plans.', '', ''),
    ('My income went down', 'You may be able to lower an income surcharge, or qualify for help with costs.', 'pennsylvania-help.html', 'Check Pennsylvania programs'),
    ('I have not compared plans in over a year', 'Drug plans change their prices and lists every January, even if you change nothing.', 'compare-costs.html', 'Compare a good and bad year'),
    ('My spouse turns 65 in the next year', 'Spouses each have their own dates and can be on different plans.', 'turning-65.html', 'Get their dates'),
]
chk = ''.join(f'<li><label><input type="checkbox" data-t="{q}" data-h="{h}" data-l="{l}"><span>{q}</span></label><p hidden>{a}</p></li>' for q, a, h, l in PLANQ)
checkup = pagehead('Yearly plan checkup', 'Is your plan<br><em>still the right one?</em>',
                   'Plans change every year, and so do you. Tick anything that is true for you and see what it means.') + f'''
<section class="sec">
  <div class="wrap pc">
    <form id="pc" onsubmit="return false"><ul class="chk pc-l">{chk}</ul></form>
    <aside class="pc-side" id="pc-out" aria-live="polite"><p class="pc-n"><b id="pc-c">0</b> <span id="pc-w">things to look at</span></p><p id="pc-m">Tick what applies to you.</p><p class="pc-when" id="pc-when"></p>
      <a class="btn btn-gold" id="pc-send" href="contact.html" hidden>{MAIL_ICON}Send these to Gary</a></aside>
  </div>
</section>
{cta('Nothing to tick? Good.', 'A quick look each fall keeps it that way. Call Gary any time.')}'''
page('plan-checkup.html', 'Yearly Medicare Plan Checkup', 'Is your Medicare plan still right for you? Tick what changed this year and see what to look at, when you can switch, and what to ask.', checkup)

# ================================================================= FIRST YEAR
MOPT = '<option value="">Month</option>' + ''.join(f'<option value="{i}">{m}</option>' for i, m in enumerate(MONTHS))
firstyear = pagehead('Your first year', 'You are enrolled.<br><em>Now what?</em>',
                     'The card came and the plan is set. A few things in the first year are easy to miss, and some only come around once. Put in the month your Part B started and get your dates.') + f'''
<section class="sec sec-ink">
  <div class="wrap">
    <form class="fy-f" id="fy" onsubmit="return false"><p class="dt-q">When did your Part B start?</p><div class="dt-row fy-row"><label><span class="sr">Month Part B started</span><select id="fy-m">{MOPT}</select></label><label><span class="sr">Year Part B started</span><input id="fy-y" inputmode="numeric" maxlength="4" placeholder="Year" autocomplete="off"></label></div><p class="small">It is printed on your red, white and blue card next to &ldquo;Medical (Part B).&rdquo;</p></form>
    <div class="tl-box" id="fy-out" aria-live="polite"><p class="calc-empty">Your dates will show here.</p></div>
    <div class="tl-btns" id="fy-btns" hidden><button class="btn btn-gold" type="button" id="fy-cal">{CAL_ICON}Add to my calendar</button></div>
  </div>
</section>
<section class="sec">
  <div class="wrap split">
    <div>
      {sechead('01', 'In the first month')}
      {ticks([
          'Check your name and start dates on every card',
          'Give your doctors and pharmacy the new cards, and ask them to remove the old insurance',
          'Make an account at Medicare.gov so you can see your claims',
          'Set up how you pay each premium, so nothing lapses',
          'Put your old plan&rsquo;s last statement somewhere safe, in case you need to prove you had coverage',
      ])}
    </div>
    <div>
      {sechead('02', 'Which card do I show?')}
      <ul class="cards3"><li><b>Original Medicare with a supplement</b><span>Show your red, white and blue card and your supplement card. Use your drug plan card at the pharmacy.</span></li><li><b>Medicare Advantage</b><span>Show your plan&rsquo;s card. Keep the red, white and blue card at home in a safe place.</span></li></ul>
    </div>
  </div>
</section>
<section class="sec sec-cream">
  <div class="wrap">
    {sechead('03', 'Use what you are paying for')}
    <div class="warns">
      <div class="warn"><span>1</span><h3>The Welcome to Medicare visit</h3><p>One visit in your first 12 months on Part B to go over your health and plan ahead. It costs nothing if your doctor accepts Medicare&rsquo;s approved amount. It is not a physical, and extra tests can have a cost, so ask first.</p></div>
      <div class="warn"><span>2</span><h3>The yearly wellness visit</h3><p>Once you have had Part B for more than 12 months, Medicare covers one of these every 12 months, also at no cost if your doctor accepts the approved amount.</p></div>
      <div class="warn"><span>3</span><h3>Big drug bill in January?</h3><p>Every Part D plan offers the Medicare Prescription Payment Plan. It spreads your costs over the year in monthly bills. It does not lower the total, and it helps most when you start early in the year.</p></div>
      <div class="warn"><span>4</span><h3>Chose Advantage and not sure?</h3><p>If you joined an Advantage plan when you first got Medicare at 65, you can usually leave it within the first 12 months and buy a supplement without health questions. After that it can be much harder. Call before the year is up.</p></div>
    </div>
    <p class="small mail-src">Rules come from Medicare.gov. Got a letter you do not recognize? <a href="medicare-mail.html">Use the mail decoder</a>.</p>
  </div>
</section>
{cta('Something not working the way you expected?', 'Call the people who set it up with you. We are still here after you enroll.')}'''
page('first-year.html', 'Your First Year on Medicare', 'What to do in your first year on Medicare: the Welcome to Medicare visit, the supplement window, which card to show, and the dates to put on your calendar.', firstyear)

# ================================================================= HANDOUTS
def sheet(i, title, sub, body):
    return f'''<article class="sheet" id="sheet-{i}">
  <header><img src="img/logo.png" alt="Kasmer Benefits Consulting" width="390" height="92"><p><b>Gary Kasmer</b><br>{PHONE_G}</p></header>
  <h2>{title}</h2><p class="sheet-sub">{sub}</p>
  {body}
  <footer><b>Questions? Call Gary at {PHONE_G}</b><span>Kasmer Benefits Consulting, P.O. Box 821, Narberth, PA 19072. Not affiliated with or endorsed by the U.S. government or the federal Medicare program.</span></footer>
</article>'''

def boxes(items):
    return '<ul class="sbox">' + ''.join(f'<li>{i}</li>' for i in items) + '</ul>'

SHEETS = [
    ('65', 'Turning 65 checklist', 'What to do, and when, around your 65th birthday.',
     '<h3>6 months before</h3>' + boxes(['Write down your doctors and prescriptions', 'Still working? Ask how many employees your employer has', 'Putting money in a health savings account? Ask a tax advisor when to stop'])
     + '<h3>3 months before</h3>' + boxes(['Your 7 month sign up window opens', 'Sign up for Parts A and B at ssa.gov/medicare or 1-800-772-1213', 'Already collecting Social Security? Watch the mail for your card'])
     + '<h3>1 to 2 months before</h3>' + boxes(['Choose a Supplement plus a drug plan, or an Advantage plan', 'Check that your doctors and medicines are covered'])
     + '<h3>Your birthday month</h3>' + boxes(['Coverage usually starts on the 1st', 'Cancel old individual coverage only after the new plan is in place'])
     + '<h3>After</h3>' + boxes(['Your sign up window closes 3 months after your birthday month', 'Your 6 month supplement window runs from the month Part B starts'])),
    ('costs', '2027 Medicare costs', 'The numbers that start January 1, 2027.',
     '<table><tbody>' + ''.join(f'<tr><th>{a}</th><td>{b}</td></tr>' for a, b in [('Part B premium, per month', '$209.40'), ('Part B deductible, per year', '$292'), ('Part A hospital deductible, per benefit period', '$1,776'), ('Hospital days 61 to 90, per day', '$444'), ('Skilled nursing days 21 to 100, per day', '$222'), ('Highest Part D deductible a plan can charge', '$700'), ('Most you pay for covered Part D drugs', '$2,400')]) + '</tbody></table>'
     + '<h3>Higher incomes pay more</h3><table class="s4"><thead><tr><th>2025 income, single</th><th>2025 income, joint</th><th>Part B total</th><th>Part D adds</th></tr></thead><tbody>' + ''.join(f'<tr><td>{a}</td><td>{b}</td><td><b>{d}</b></td><td>{f}</td></tr>' for a, b, c, d, f in B_ROWS_27) + '</tbody></table><p class="sheet-n">Per person, per month. Income dropped because you retired? Ask us about form SSA-44. Source: CMS.</p>'),
    ('work', 'Still working at 65?', 'Read this before you sign up, or decide not to.',
     '<table class="s2"><thead><tr><th>20 or more employees</th><th>Fewer than 20 employees</th></tr></thead><tbody><tr><td>The job plan pays first. You can usually wait on Part B with no penalty.</td><td>Medicare pays first. You may need Parts A and B at 65. Ask your benefits office.</td></tr></tbody></table>'
     + '<h3>Know these five</h3>' + boxes(['COBRA and retiree plans do not count as job coverage', 'You get 8 months to sign up for Part B after the job or coverage ends', 'No health savings account deposits once you have any part of Medicare', 'Keep the creditable coverage notice your plan sends each year', 'Already on Social Security at 65? You are signed up automatically'])
     + '<h3>When you retire</h3>' + boxes(['Already have Part A? Send Social Security form CMS-40B, and CMS-L564 filled out by your employer', 'Join a drug or Advantage plan by the end of the second month after job coverage ends', 'Pick a supplement in your first 6 months on Part B'])),
    ('mail', 'Medicare mail, sorted', 'Keep this on the fridge.',
     '<h3>Act on it</h3>' + boxes(['<b>Plan Non-Renewal Notice:</b> your plan is ending. Pick a new one', '<b>Medicare Premium Bill:</b> a real bill, due the 25th'])
     + '<h3>Read it</h3>' + boxes(['<b>Annual Notice of Change:</b> what your plan changes January 1', '<b>Higher premium notice (IRMAA):</b> income dropped? You may be able to lower it'])
     + '<h3>Keep it</h3>' + boxes(['<b>Creditable coverage notice:</b> proof that avoids a penalty', '<b>Evidence of Coverage:</b> your plan&rsquo;s rulebook'])
     + '<h3>Not a bill</h3>' + boxes(['<b>Medicare Summary Notice</b> and <b>Explanation of Benefits:</b> check them, do not pay from them'])
     + '<p class="sheet-n">Medicare will not call you uninvited to ask for your Medicare number. If someone does, hang up.</p>'),
]
handouts = pagehead('Handouts', 'One page each.<br><em>Print and keep.</em>',
                    'Four large print sheets for the fridge, the file folder, or a parent who would rather have paper. Tap Print under the one you want.') + f'''
<section class="sec sec-cream">
  <div class="wrap">
    <div class="sheets">{''.join(f'<div class="sheet-w">{sheet(i, t, sb, b)}<button class="btn btn-ink" type="button" data-print="sheet-{i}">Print: {t}</button></div>' for i, t, sb, b in SHEETS)}</div>
  </div>
</section>
{cta('Want a set mailed to you?', 'Call Gary or Donna and ask.')}'''
page('handouts.html', 'Printable Medicare Handouts', 'Free one page Medicare handouts in large print: turning 65 checklist, 2027 Medicare costs, still working at 65, and a guide to Medicare mail.', handouts)

# ================================================================= TOOLS HUB
TOOLS = [
    ('Find your answer', [
        ('index.html#dates', 'Your Medicare dates', 'Type your birthday, get your sign up window.'),
        ('which-path.html', 'Supplement or Advantage?', 'Six questions, with the reasons spelled out.'),
        ('medicare-supplement-plans.html', 'Supplement plans side by side', 'Tap a letter to see what it pays.'),
        ('medicare.html#year', 'The Medicare year', 'Tap a month to see what is open.'),
        ('medicare-mail.html', 'Mail decoder', 'What that letter is and what to do with it.'),
        ('first-year.html', 'Your first year on Medicare', 'The dates and visits that come around once.'),
        ('losing-coverage.html', 'Losing job coverage', 'Your last day in, every deadline out.'),
        ('plan-checkup.html', 'Yearly plan checkup', 'Is your plan still the right one?'),
        ('business-benefits.html#rules', 'Which rules apply to my business?', 'COBRA and health law rules by headcount.')]),
    ('Run the numbers', [
        ('compare-costs.html', 'Good year, bad year', 'Plan G against Advantage, with your own quotes.'),
        ('medicare-supplement-plans.html#gn', 'Plan G or Plan N?', 'How many visits before G wins.'),
        ('medicare-costs.html#calc', 'Your 2027 premium', 'Part B and Part D by income.'),
        ('turning-65.html#penalty', 'Late penalty', 'What waiting would add every month.'),
        ('pennsylvania-help.html', 'Pennsylvania savings check', 'PACE, PACENET, Extra Help and more.'),
        ('working-past-65.html#hsa', 'HSA stop date', 'The last month you can add money before Medicare.'),
        ('life-and-long-term-care.html#ltc', 'Long term care plan', 'What care could cost, and what is covered now.'),
        ('life-and-long-term-care.html#need', 'Life insurance need', 'How much would your family need?')]),
    ('Get ready to talk', [
        ('my-medicines.html', 'My medicine list', 'Fill it in, then email or print it.'),
        ('business-benefits.html#renewal', 'Business renewal planner', 'Work back from your renewal date.'),
        ('first-meeting.html', 'What to bring', 'A checklist for your first meeting.'),
        ('handouts.html', 'Printable handouts', 'Four large print pages for the fridge.'),
        ('medicare-glossary.html', 'Glossary', 'Medicare words in plain English.')]),
]
toolg = ''.join(f'<div class="tg"><h2>{g}</h2><div class="tgrid">' + ''.join(f'<a class="tool" href="{h}"><b>{t}</b><span>{d}</span>{ARROW}</a>' for h, t, d in L) + '</div></div>' for g, L in TOOLS)
n_tools = sum(len(L) for _, L in TOOLS)
toolspage = pagehead('Free tools', f'{n_tools} free tools.<br><em>No sign up.</em>',
                     'Use any of them without giving us your name, phone or email. When you want a person to look it over, we are one call away.') + f'''
<section class="sec"><div class="wrap">{toolg}</div></section>
{cta('Rather just ask?', 'Call Gary or Donna. Most questions take a few minutes.')}'''
page('tools.html', 'Free Medicare and Insurance Tools', 'Free tools from Kasmer Benefits Consulting: Medicare dates, 2027 premium calculator, plan comparison, late penalty, Pennsylvania savings check, mail decoder and more.', toolspage)

# ================================================================= GLOSSARY
GLOSS = [
    ('Annual Enrollment Period', 'October 15 to December 7 each year. You can join, switch or drop a Medicare Advantage or Part D drug plan, with changes starting January 1.'),
    ('Benefit period', 'How Part A measures a hospital stay. It starts the day you are admitted and ends once you have gone 60 days in a row without inpatient hospital or skilled nursing care. The Part A deductible ($1,776 in 2027) applies to each benefit period.'),
    ('COBRA', 'A federal law that lets you keep a former employer&rsquo;s group health plan for a limited time, usually paying the full cost yourself. COBRA does not count as current employer coverage for delaying Medicare Part B.'),
    ('Coinsurance', 'Your share of a cost, as a percentage. Under Part B you usually pay 20% of the Medicare approved amount after the deductible.'),
    ('Copayment', 'A set dollar amount you pay for a service, like $20 for a doctor visit.'),
    ('Creditable coverage', 'Drug coverage, often from an employer, that is expected to pay at least as much as standard Medicare drug coverage. Having it lets you delay Part D without a late penalty.'),
    ('Deductible', 'What you pay for covered care before your plan starts to pay. In 2027 the Part B deductible is $292 a year.'),
    ('Excess charges', 'Doctors who do not accept Medicare&rsquo;s approved amount as full payment can bill up to 15% more. Medigap Plans F and G cover these charges. Pennsylvania does not allow them, but you could run into them in some other states.'),
    ('Extra Help', 'A Medicare program that helps people with limited income and resources pay Part D premiums, deductibles and copays.'),
    ('Formulary', 'The list of prescription drugs a Part D or Advantage plan covers. It can change each year, so it is worth checking every fall.'),
    ('Guaranteed issue rights', 'Situations where a Medigap company must sell you a policy and cannot charge more for health, such as when an Advantage plan leaves your area.'),
    ('HMO and PPO', 'Two common Advantage plan types. An HMO usually requires in network doctors and referrals. A PPO lets you go out of network, usually at a higher cost.'),
    ('Initial Enrollment Period', 'Your first chance to sign up for Medicare: the 7 months around your 65th birthday month. <a href="turning-65.html">Get your dates.</a>'),
    ('IRMAA', 'Income Related Monthly Adjustment Amount. A surcharge on Part B and Part D premiums for people with higher incomes, based on your tax return from two years earlier. <a href="medicare-costs.html">Check yours.</a>'),
    ('Medicare Advantage (Part C)', 'Plans from private insurers that replace Original Medicare. Most bundle Parts A, B and D, use networks, and include extras like vision and hearing.'),
    ('Medicare approved amount', 'The amount Medicare sets for a covered service. Doctors who accept assignment take it as full payment.'),
    ('Medigap (Medicare Supplement)', 'Private insurance that helps pay the costs Original Medicare leaves behind, like the 20% coinsurance. Plans are standardized by letter. <a href="medicare-supplement-plans.html">Compare them.</a>'),
    ('Medigap Open Enrollment Period', 'The 6 months starting the month you are 65 or older and enrolled in Part B. During it, any Medigap company must sell you a policy at its standard rate, regardless of health.'),
    ('Original Medicare', 'Part A (hospital) and Part B (medical), run by the federal government. You can see any provider in the country who accepts Medicare.'),
    ('Out of pocket limit', 'The most you pay in a year for covered services before the plan pays 100%. Advantage plans have one for Part A and B services. Original Medicare alone does not.'),
    ('Part A', 'Hospital insurance: inpatient stays, skilled nursing care, hospice and some home health care. Premium free for most people with 10 years of work.'),
    ('Part B', 'Medical insurance: doctors, outpatient care, tests and equipment. The standard 2027 premium is $209.40 a month.'),
    ('Part D', 'Prescription drug coverage, sold by private insurers. Available as a stand alone plan or inside most Advantage plans.'),
    ('Pennie', 'Pennsylvania&rsquo;s official health insurance marketplace for people under 65 who buy their own coverage. Kasmer Benefits is a Pennie Certified Broker.'),
    ('Premium', 'What you pay each month to have coverage, whether or not you use care.'),
    ('Prior authorization', 'Approval a plan requires before it covers certain services or drugs. Common in Advantage and Part D plans.'),
    ('Special Enrollment Period', 'A window outside the usual dates when a life event, like losing employer coverage or moving, lets you sign up or change plans.'),
]
gl = ''.join(f'<div class="gl" id="{re_id}" data-t="{e(t.lower())}"><dt>{t}</dt><dd>{d}</dd></div>' for t, d, re_id in
             [(t, d, ''.join(c if c.isalnum() else '-' for c in t.lower()).strip('-')) for t, d in GLOSS])
glossary = pagehead('Medicare glossary', 'Medicare words,<br><em>in plain English.</em>',
                    'IRMAA, Medigap, creditable coverage. The mail is full of terms nobody explains. Here they are, short and simple. Type a word to find it.') + f'''
<section class="sec">
  <div class="wrap narrow">
    <label class="gl-search"><span class="sr">Search the glossary</span><input id="gl-q" type="search" placeholder="Search, for example: deductible" autocomplete="off"></label>
    <p class="gl-none" id="gl-none" hidden>No match. Call Gary at {PHONE_G} and ask. That is what we are here for.</p>
    <dl class="gls" id="gls">{gl}</dl>
  </div>
</section>
{cta('Still confused? That is normal.', 'Call us and we will explain it in two minutes, for your situation.')}'''
page('medicare-glossary.html', 'Medicare Glossary in Plain English', 'Medicare terms explained in plain English: IRMAA, Medigap, coinsurance, creditable coverage, enrollment periods and more. From Kasmer Benefits Consulting, Narberth PA.', glossary)

# ================================================================= 404
nf = pagehead('Page not found', 'That page<br><em>is not here.</em>',
              f'It may have moved when the site was rebuilt. Try the Medicare guide, or call Gary at {PHONE_G}.') + f'''
<section class="sec sec-tight"><div class="wrap"><div class="hero-btns"><a class="btn btn-ink" href="index.html">Go to the home page{ARROW}</a><a class="btn btn-line" href="medicare.html">Medicare guide{ARROW}</a></div></div></section>'''
page('404.html', 'Page not found', 'Page not found.', nf)

# ================================================================= SEARCH INDEX
import html as _html, json as _json, re as _re
_txt = lambda x: _re.sub(r'\s+', ' ', _html.unescape(_re.sub(r'<[^>]+>', '', x))).strip()
for t, d in GLOSS:
    SEARCH.append([t, 'medicare-glossary.html#' + ''.join(c if c.isalnum() else '-' for c in t.lower()).strip('-'), d, 'glossary'])
for i, n, frm, when, tag, c, what, act in MAIL:
    SEARCH.append([n, 'medicare-mail.html#letter-' + i, what, 'letter mail notice ' + frm])
SEARCH += [
    ['Medicare dates tool', 'index.html#dates', 'Type your birthday and see your sign up window.', 'birthday initial enrollment period turning 65 calendar'],
    ['Late penalty calculator', 'turning-65.html#penalty', 'What waiting on Part B or Part D would cost.', 'late enrollment penalty part b part d'],
    ['IRMAA premium calculator', 'medicare-costs.html', 'Your Part B and Part D premium by income, 2027 and 2026.', '2027 2026 irmaa income premium higher bracket'],
    ['Good year, bad year comparison', 'compare-costs.html', 'Plan G against Medicare Advantage with your own quotes.', 'compare cost supplement advantage out of pocket maximum moop'],
    ['PACE and PACENET', 'pennsylvania-help.html', 'Pennsylvania prescription help and its income limits.', 'pace pacenet low income assistance lottery msp savings program'],
    ['Losing job coverage deadlines', 'losing-coverage.html', 'COBRA, Pennie and Medicare dates from your last day.', 'cobra laid off quit retire job loss special enrollment'],
    ['Plan G or Plan N?', 'medicare-supplement-plans.html#gn', 'How many office visits before Plan G costs less.', 'plan g plan n compare copay excess charges'],
    ['Business renewal planner', 'business-benefits.html#renewal', 'A timeline that works back from your renewal date.', 'renewal group plan timeline'],
    ['HSA stop date', 'working-past-65.html#hsa', 'The last month you can put money in a health savings account before Medicare.', 'hsa health savings account six months'],
    ['Long term care planner', 'life-and-long-term-care.html#ltc', 'What care could cost by the time you need it.', 'ltc nursing home assisted living home care cost'],
    ['Life insurance need calculator', 'life-and-long-term-care.html#need', 'How much life insurance do I need?', 'life insurance how much coverage'],
    ['Which rules apply to my business?', 'business-benefits.html#rules', 'COBRA, mini COBRA and large employer rules by headcount.', 'cobra aca employees headcount fte employer'],
    ['The Medicare year, month by month', 'medicare.html#year', 'Every enrollment window in one wheel.', 'calendar enrollment periods aep oep annual open general'],
]
_cut = lambda x: x if len(x) <= 120 else x[:120].rsplit(' ', 1)[0].rstrip(',.;:') + ' ...'
out = [[_txt(a), u, _cut(_txt(b)), _txt(k)] for a, u, b, k in SEARCH]
with open(os.path.join(ROOT, 'js', 'search-index.js'), 'w', encoding='utf-8') as f:
    f.write('window.KSEARCH=' + _json.dumps(out, ensure_ascii=False) + ';\n')
print('search index', len(out))
