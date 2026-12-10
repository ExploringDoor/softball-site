"""Builds the Kasmer Benefits Consulting sample site (plain static HTML), design 2: "the ring".
Run:  python3 kasmer-benefits/_build.py
Every fact comes from kasmerbenefits.com (pulled 12/4/2026) or from CMS / Medicare.gov 2026 figures.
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

NAV = [('medicare.html', 'Medicare'), ('business-benefits.html', 'Business'), ('individual-health.html', 'Individual Health'),
       ('life-and-long-term-care.html', 'Life and Care'), ('team.html', 'Our Team'), ('contact.html', 'Contact')]
MED_PAGES = ['medicare.html', 'which-path.html', 'turning-65.html', 'medicare-costs.html', 'medicare-supplement-plans.html', 'my-medicines.html', 'medicare-glossary.html']
MED_TABS = [('medicare.html', 'Medicare basics'), ('which-path.html', 'Which path fits me?'), ('turning-65.html', 'Turning 65'),
            ('medicare-costs.html', '2026 costs'), ('medicare-supplement-plans.html', 'Supplement plans'), ('my-medicines.html', 'My medicine list'),
            ('medicare-glossary.html', 'Glossary')]
SITE = 'https://kasmer-benefits.vercel.app'  # planned address, used for the text message preview picture
JSONLD = ('<script type="application/ld+json">{"@context":"https://schema.org","@type":"InsuranceAgency","name":"Kasmer Benefits Consulting",'
          '"telephone":"+1-610-246-6768","email":"Gary@kasmerbenefits.com","address":{"@type":"PostalAddress","postOfficeBoxNumber":"821",'
          '"addressLocality":"Narberth","addressRegion":"PA","postalCode":"19072","addressCountry":"US"},'
          '"areaServed":["PA","NJ","DE","MD","VA","NY","SC","FL","MI","MA"],"founder":{"@type":"Person","name":"Gary Kasmer"}}</script>')
AC = ' aria-current="page"'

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
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Figtree:wght@400;500;600;700;800&family=Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,500;0,9..144,600;1,9..144,400;1,9..144,500&display=swap" rel="stylesheet">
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
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
'''


def header(page):
    links = ''.join(f'<a href="{h}"{AC if (page == h or (h == "medicare.html" and page in MED_PAGES)) else ""}>{l}</a>' for h, l in NAV)
    return f'''<header class="hdr">
  <div class="wrap hdr-in">
    <a class="brand" href="index.html" aria-label="Kasmer Benefits Consulting home"><img src="img/logo.png" alt="Kasmer Benefits Consulting" width="390" height="92"></a>
    <nav class="nav" id="nav" aria-label="Main">{links}<a class="nav-call" href="tel:{TEL_G}">{PHONE_ICON}Call Gary {PHONE_G}</a></nav>
    <a class="hdr-call" href="tel:{TEL_G}">{PHONE_ICON}<span>{PHONE_G}</span></a>
    <button class="menu-btn" type="button" aria-expanded="false" aria-controls="nav"><span class="mb-bars"><i></i><i></i></span>Menu</button>
  </div>
</header>
<div class="season" id="season" hidden></div>
'''


def medtabs(page):
    t = ''.join(f'<a href="{h}"{AC if h == page else ""}>{l}</a>' for h, l in MED_TABS)
    return f'<div class="subnav"><div class="wrap subnav-in" role="navigation" aria-label="Medicare pages"><span class="subnav-lab">Medicare guide</span>{t}</div></div>\n'


def footer():
    states = ', '.join(n for _, n in STATES)
    links = ''.join(f'<li><a href="{h}">{"Life and Long Term Care" if h.startswith("life") else l}</a></li>' for h, l in NAV)
    med = ''.join(f'<li><a href="{h}">{l}</a></li>' for h, l in MED_TABS)
    big = ring(8, 104, 70, 5, -90, ['f1', 'f2', 'f1', 'f2', 'f1', 'f2', 'f1', 'f2'], (8, 60, 36, 'f3'), 'ftr-ring')
    return f'''<footer class="ftr">
  {big}
  <div class="wrap">
    <div class="ftr-top">
      <p class="ftr-kick">Questions are free. Call the people who will actually help you.</p>
      <a class="ftr-phone" href="tel:{TEL_G}">{PHONE_G}</a>
      <p class="ftr-sub">Gary Kasmer, Principal &middot; <a href="mailto:{MAIL_G}">{MAIL_G}</a></p>
    </div>
    <div class="ftr-grid">
      <div>
        <img class="ftr-logo" src="img/logo-rev.png" alt="Kasmer Benefits Consulting" width="390" height="92" loading="lazy">
        <p>Medicare, health, life and long term care insurance for individuals and small businesses.</p>
        <p class="ftr-states">Proudly serving clients in {states}.</p>
        <ul class="ftr-creds"><li>Pennie Certified Broker</li><li>Member, Delaware County Chamber of Commerce</li></ul>
      </div>
      <div>
        <h2>Talk to us</h2>
        <p><strong>Gary Kasmer</strong>, Principal<br><a href="tel:{TEL_G}">{PHONE_G}</a></p>
        <p><strong>Donna Davis</strong>, Agency Manager<br><a href="tel:{TEL_D}">{PHONE_D}</a><br><a href="mailto:{MAIL_D}">{MAIL_D}</a></p>
        <p>P.O. Box 821<br>Narberth, PA 19072</p>
      </div>
      <div><h2>Coverage</h2><ul>{links}</ul></div>
      <div><h2>Medicare guide</h2><ul>{med}</ul></div>
    </div>
    <div class="ftr-legal">
      <p>{DISCLAIM}</p>
      <p>&copy; <span data-year>2026</span> Kasmer Benefits Consulting. Medicare figures are the 2026 amounts published by CMS.</p>
    </div>
  </div>
</footer>
<div class="callbar" aria-label="Quick contact">
  <a href="tel:{TEL_G}">{PHONE_ICON}<span>Call Gary</span></a>
  <a href="contact.html">{MAIL_ICON}<span>Ask a question</span></a>
</div>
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
    </div>
  </div>
</section>'''


def faq(items):
    return '<div class="faq">' + ''.join(
        f'<details><summary><span>{q}</span><i aria-hidden="true"></i></summary><div class="faq-a">{a}</div></details>' for q, a in items) + '</div>'


def ticks(items):
    return '<ul class="ticks">' + ''.join(f'<li>{CHECK}<span>{i}</span></li>' for i in items) + '</ul>'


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
      <li class="k3"><b>Supplement protection</b><span>6 months with no health questions</span></li>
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
    ('business-benefits.html', 'I run a small business', 'Medical, dental, life and disability for your team, with a real review before every renewal.'),
    ('individual-health.html', 'I am leaving a job or on COBRA', 'Your own plan, a Pennie marketplace plan, or something to bridge you to Medicare.'),
    ('life-and-long-term-care.html', 'I want to protect my family', 'Term, whole life and final expense policies, plus traditional long term care.'),
]
moments = ''.join(f'<a class="mo" href="{h}"><span class="mo-n">0{i + 1}</span><span class="mo-t">{t}</span><span class="mo-d">{d}</span><span class="mo-a">{ARROW}</span></a>' for i, (h, t, d) in enumerate(MOMENTS))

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

<section class="sec">
  <div class="wrap">
    {sechead('01', 'Where are you right now?', 'Start with what is going on in your life. Each one leads to a page written for exactly that.')}
    <div class="moments">{moments}</div>
  </div>
</section>

<section class="sec sec-ink" id="dates">
  <div class="wrap">
    <div class="sh sh-light"><span class="sh-n">02</span><div><h2>Your Medicare dates, in ten seconds.</h2><p>Type your birthday. The ring fills in with your own sign up window, the day your coverage can start, and the six months when every supplement company has to say yes.</p></div></div>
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
      <li><b>We listen.</b><p>Your doctors, your prescriptions, your budget, what worked and what did not. For a business, your people and your renewal.</p><a class="how-link" href="my-medicines.html">Start your medicine list{ARROW}</a></li>
      <li><b>We compare.</b><p>We represent the leading carriers, so you see real options side by side, along with the one we would pick and why.</p></li>
      <li><b>We stay.</b><p>We handle the paperwork, then we are still here at renewal, at the next birthday, and when a bill does not look right.</p></li>
    </ol>
  </div>
</section>

<section class="sec">
  <div class="wrap money">
    <div class="money-txt">
      <span class="sh-n">05</span>
      <h2>The 2026 Part B premium is <span class="hl">$202.90</span> a month. Unless it isn&rsquo;t.</h2>
      <p>If your income two years ago was over $109,000, or $218,000 for a couple, Medicare adds a surcharge that can push Part B as high as $689.90 a month per person. Most people find out from their first bill. Find out now.</p>
      <div class="hero-btns"><a class="btn btn-ink" href="medicare-costs.html">Check your 2026 premium{ARROW}</a><a class="btn btn-line" href="medicare-supplement-plans.html">Compare supplement plans{ARROW}</a></div>
    </div>
    <figure class="money-bars">
      <div class="bars">
        <div style="--h:29%"><span>$202.90</span></div><div style="--h:41%"><span>$284.10</span></div><div style="--h:59%"><span>$405.80</span></div>
        <div style="--h:76%"><span>$527.50</span></div><div style="--h:94%"><span>$649.20</span></div><div style="--h:100%"><span>$689.90</span></div>
      </div>
      <figcaption>2026 Part B premium per month, by income bracket, lowest to highest</figcaption>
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
                    'Medicare has four parts, two main paths, and a stack of mail that starts arriving months before your 65th birthday. Here is how it fits together, and how we help you choose.') + f'''
<section class="sec">
  <div class="wrap">
    {sechead('01', 'The four parts, at a glance', 'Parts A and B are Original Medicare, run by the government. Parts C and D are sold by private insurers.')}
    <div class="parts">{parts}</div>
    <p class="more-link"><a href="medicare-costs.html">See what each part costs in 2026{ARROW}</a></p>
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
  </div>
</section>

<section class="sec">
  <div class="wrap">
    {sechead('03', 'Dates that matter every year')}
    <div class="cal">
      <div class="cal-i"><b>Around your 65th</b><span>A 7 month Initial Enrollment Period around your birthday month.</span><a href="turning-65.html">Get your dates{ARROW}</a></div>
      <div class="cal-i"><b>Oct 15 to Dec 7</b><span>Annual Enrollment. Change Advantage or drug plans for January 1.</span></div>
      <div class="cal-i"><b>Jan 1 to Mar 31</b><span>Advantage Open Enrollment. Switch Advantage plans or go back to Original Medicare, once.</span></div>
      <div class="cal-i"><b>First 6 months on Part B</b><span>Medigap Open Enrollment. Any supplement sold in your state, no health questions.</span></div>
    </div>
  </div>
</section>

<section class="sec sec-cream">
  <div class="wrap">
    {sechead('04', 'Signing up for Medicare', 'You enroll in Parts A and B through Social Security. If you already collect Social Security benefits, you are usually signed up automatically. We walk you through it either way.')}
    <div class="ways">
      <a class="way" href="https://www.ssa.gov/medicare" target="_blank" rel="noopener"><span>Online</span><b>SocialSecurity.gov</b>{ARROW}</a>
      <a class="way" href="tel:+18007721213"><span>By phone</span><b>1-800-772-1213</b><small>TTY 1-800-325-0778</small>{ARROW}</a>
      <a class="way" href="https://secure.ssa.gov/ICON/main.jsp" target="_blank" rel="noopener"><span>In person</span><b>Find your local office</b>{ARROW}</a>
    </div>
  </div>
</section>

<section class="sec">
  <div class="wrap narrow">
    {sechead('05', 'Common questions')}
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
    ('3 months after', 'Your window closes', ['After this, signing up late can mean a gap and a lifelong penalty', 'Still in your first six months on Part B? You can still buy any supplement with no health questions']),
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
      <div class="warn"><span>4</span><h3>Waiting on a supplement</h3><p>Your first six months on Part B are the only time every insurer must sell you a supplement at its standard rate, regardless of health.</p></div>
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
      <p>Medicare late penalties are not a one time fee. They are added to your premium every month, for as long as you have that coverage. Move the numbers to see the 2026 cost.</p>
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
      <p class="src">Part B: 10% of the standard premium ($202.90) for each full 12 months late. Part D: 1% of the national base premium ($38.99 in 2026) for each month. Medicare rounds both to the nearest dime, and the amounts change each year with the premiums.</p>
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
rows = ''.join(f'<tr><td data-l="Individual return">{a}</td><td data-l="Joint return">{b}</td><td data-l="Part B surcharge">{c}</td><td class="tot" data-l="Total Part B">{d}</td><td data-l="Part D surcharge">{f}</td></tr>' for a, b, c, d, f in B_ROWS)

costs = pagehead('2026 Medicare costs', 'What Medicare<br><em>really costs in 2026.</em>',
                 'The standard numbers, plus the income based surcharge, called IRMAA, that surprises a lot of people on their first bill. Enter your income below to see yours.') + f'''
<section class="sec sec-tight">
  <div class="wrap">
    <div class="stats">
      <div><b>$202.90</b><span>Standard Part B premium, per month</span></div>
      <div><b>$283</b><span>Part B deductible, per year</span></div>
      <div><b>$1,736</b><span>Part A hospital deductible, per benefit period</span></div>
      <div><b>$0</b><span>Part A premium for most people with 10 years of work</span></div>
    </div>
  </div>
</section>

<section class="sec sec-ink" id="calc">
  <div class="wrap calc">
    <div class="calc-intro">
      <div class="sh sh-light"><span class="sh-n">01</span><div><h2>Find your 2026 premium</h2></div></div>
      <p>Medicare looks at your tax return from two years earlier. For 2026, that is your <strong>2024</strong> modified adjusted gross income.</p>
      <p class="small">Married and filing separately? The brackets are different. Call us and we will run it for you.</p>
    </div>
    <form class="calc-box" id="irmaa" onsubmit="return false">
      <fieldset>
        <legend>How did you file in 2024?</legend>
        <div class="seg"><label><input type="radio" name="fs" value="single" checked><span>Single</span></label><label><input type="radio" name="fs" value="joint"><span>Married, filing jointly</span></label></div>
      </fieldset>
      <label class="fld"><span>Modified adjusted gross income for 2024</span>
        <span class="money-in"><b>$</b><input id="magi" inputmode="numeric" autocomplete="off" placeholder="150,000"></span>
      </label>
      <div class="calc-out" id="calc-out" aria-live="polite"><p class="calc-empty">Enter your income to see your Part B premium and any Part D surcharge.</p></div>
    </form>
  </div>
</section>

<section class="sec">
  <div class="wrap">
    {sechead('02', 'The 2026 brackets', 'Monthly amounts, per person. The Part D surcharge is added on top of your drug plan&rsquo;s own premium.')}
    <div class="tbl-wrap">
      <table class="tbl irmaa-tbl">
        <thead><tr><th>Individual tax return</th><th>Joint tax return</th><th>Part B surcharge</th><th>Total Part B premium</th><th>Part D surcharge</th></tr></thead>
        <tbody>{rows}</tbody>
      </table>
    </div>
    <p class="src">Source: Centers for Medicare and Medicaid Services, 2026 Medicare Parts B and D premiums.</p>
  </div>
</section>

<section class="sec sec-cream">
  <div class="wrap narrow">
    {sechead('03', 'Questions about IRMAA')}
    {faq([
        ('My income dropped since 2024. Do I still pay the higher amount?', '<p>Not always. If your income went down because of a life changing event like retirement, fewer work hours, the death of a spouse, divorce, or the loss of a pension, you can ask Social Security to use a more recent year with form SSA-44. We can help you with it.</p>'),
        ('Is the surcharge per couple or per person?', '<p>Per person. If you file jointly and both of you are on Medicare, each of you pays the amount in the table.</p>'),
        ('Does the Part D surcharge apply to Medicare Advantage?', '<p>Yes, if your Advantage plan includes drug coverage. It is billed by Medicare, separately from your plan premium.</p>'),
    ])}
  </div>
</section>
{cta('Want us to run the numbers?', 'Tell us your situation and we will show you the total monthly cost of each option, premiums and surcharges included.')}'''
page('medicare-costs.html', '2026 Medicare Costs and IRMAA Calculator', '2026 Medicare Part A, Part B and Part D costs, with an IRMAA calculator to find your premium. From Kasmer Benefits Consulting, Narberth PA.', costs)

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
    ('Out of pocket limit in 2026**', ['', '', '', '', '', '', '$8,000', '$4,000', '', '']),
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
    'G': 'Everything Plan F covers except the $283 Part B deductible. Also offered as a high deductible plan in some states.',
    'K': 'Pays half of most costs, with a yearly cap on what you pay of $8,000 in 2026.',
    'L': 'Pays 75% of most costs, with a yearly cap on what you pay of $4,000 in 2026.',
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
        <caption>2026 Medigap plan coverage. Yes means the plan pays 100% of that benefit. A percentage means it pays that share.</caption>
        <thead>{thead}</thead>
        <tbody>{tbody}</tbody>
      </table>
    </div>
    <div class="foot">
      <p>* Plans F and G also come in a high deductible version in some states. With it, you pay Medicare covered costs up to the deductible, $2,950 in 2026, before the policy pays anything. Plans C and F are not available to people newly eligible for Medicare on or after January 1, 2020.</p>
      <p>** For Plans K and L, once you reach the yearly out of pocket limit and pay the yearly Part B deductible, the plan pays 100% of covered services for the rest of the calendar year.</p>
      <p>*** Plan N pays 100% of the Part B coinsurance, except for a copayment of up to $20 for some office visits and up to $50 for emergency room visits that do not result in an inpatient admission.</p>
      <p class="src">Source: Medicare.gov, How to compare Medigap policies, and CMS 2026 Plan K and L limits.</p>
    </div>
  </div>
</section>

<section class="sec sec-cream">
  <div class="wrap split">
    <div>
      <h2>So why do prices differ?</h2>
      <p>A Plan G from one insurer pays exactly the same benefits as a Plan G from another. What differs is the monthly premium, how the insurer raises rates over time, and household discounts. We compare the carriers we represent and show you the trade offs.</p>
    </div>
    <div>
      <h2>Timing is everything</h2>
      <p>Your Medigap Open Enrollment Period is the six months starting the month you are both 65 and enrolled in Part B. During it, no insurer can turn you down or charge you more because of your health. After it, most can.</p>
      <p class="more-link"><a href="turning-65.html">Get your own dates{ARROW}</a></p>
    </div>
  </div>
</section>
{cta('Want quotes for Plan G and Plan N?', 'Give us your ZIP code and birth date and we will send real prices from the carriers we represent.')}
<script>window.PLAN_NOTES={plan_js};</script>'''
page('medicare-supplement-plans.html', 'Medicare Supplement Plans Compared (2026)', 'Compare 2026 Medicare Supplement (Medigap) Plans A through N side by side, including Plan G and Plan N. Kasmer Benefits Consulting, Narberth PA.', medigap)


# ================================================================= SERVICE PAGES
def photo_side(img, alt):
    return f'<div class="ph-photo"><img src="img/{img}" alt="{e(alt)}" width="1400" height="933"></div>'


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
      <div class="calc-out" id="hc-out" aria-live="polite"><p class="calc-empty">Add your team to see which rules apply.</p></div>
    </form>
  </div>
</section>
<section class="sec">
  <div class="wrap narrow">
    {sechead('05', 'Questions owners ask')}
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
      <div class="tile"><b>Coming off COBRA</b><p>COBRA is expensive and it ends. We help you move to your own plan without a gap.</p></div>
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

life = pagehead('Life and long term care', 'Peace of mind<br><em>for the people you love.</em>',
                'Everyone deserves a secure financial future. Life and long term care insurance can give you and your family financial peace of mind.',
                photo_side('life.webp', 'Advisor reviewing a life insurance policy with a client')) + f'''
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
        <h3 class="qr-t">Answer the questions to see which path fits.</h3>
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

# ================================================================= GLOSSARY
GLOSS = [
    ('Annual Enrollment Period', 'October 15 to December 7 each year. You can join, switch or drop a Medicare Advantage or Part D drug plan, with changes starting January 1.'),
    ('Benefit period', 'How Part A measures a hospital stay. It starts the day you are admitted and ends once you have gone 60 days in a row without inpatient hospital or skilled nursing care. The Part A deductible ($1,736 in 2026) applies to each benefit period.'),
    ('COBRA', 'A federal law that lets you keep a former employer&rsquo;s group health plan for a limited time, usually paying the full cost yourself. COBRA does not count as current employer coverage for delaying Medicare Part B.'),
    ('Coinsurance', 'Your share of a cost, as a percentage. Under Part B you usually pay 20% of the Medicare approved amount after the deductible.'),
    ('Copayment', 'A set dollar amount you pay for a service, like $20 for a doctor visit.'),
    ('Creditable coverage', 'Drug coverage, often from an employer, that is expected to pay at least as much as standard Medicare drug coverage. Having it lets you delay Part D without a late penalty.'),
    ('Deductible', 'What you pay for covered care before your plan starts to pay. In 2026 the Part B deductible is $283 a year.'),
    ('Excess charges', 'Doctors who do not accept Medicare&rsquo;s approved amount as full payment can bill up to 15% more. Medigap Plans F and G cover these charges.'),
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
    ('Part B', 'Medical insurance: doctors, outpatient care, tests and equipment. The standard 2026 premium is $202.90 a month.'),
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
