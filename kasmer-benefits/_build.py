"""Builds the Kasmer Benefits Consulting sample site (plain static HTML).
Run from anywhere:  python3 kasmer-benefits/_build.py
Every fact here comes from kasmerbenefits.com (pulled 12/4/2026) or from CMS / Medicare.gov 2026 figures."""
import os, html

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

NAV = [('index.html', 'Home'), ('medicare.html', 'Medicare'), ('business-benefits.html', 'Business'),
       ('individual-health.html', 'Individual Health'), ('life-and-long-term-care.html', 'Life Insurance'),
       ('team.html', 'Our Team'), ('contact.html', 'Contact')]
MED_PAGES = ['medicare.html', 'turning-65.html', 'medicare-costs.html', 'medicare-supplement-plans.html']
MED_TABS = [('medicare.html', 'Medicare basics'), ('turning-65.html', 'Turning 65'),
            ('medicare-costs.html', '2026 costs'), ('medicare-supplement-plans.html', 'Supplement plans')]

ARROW = '<svg class="ar" viewBox="0 0 20 20" aria-hidden="true"><path d="M7 4l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>'
PHONE_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 10.8a15.1 15.1 0 006.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 013 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.4 0 .8-.2 1z" fill="currentColor"/></svg>'
MAIL_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6h18v12H3z" fill="none" stroke="currentColor" stroke-width="2"/><path d="M3 7l9 6 9-6" fill="none" stroke="currentColor" stroke-width="2"/></svg>'
CHECK = '<svg class="ck" viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10.5l4 4 8-9" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>'

DISCLAIM = ('We do not offer every plan available in your area. Any information we provide is limited to those plans we do offer in your area. '
            'Please contact Medicare.gov or 1-800-MEDICARE (TTY 1-877-486-2048) to get information on all of your options. '
            'Not affiliated with or endorsed by the U.S. government or the federal Medicare program.')


AC = ' aria-current="page"'


def e(s):
    return html.escape(s, quote=True)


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
<meta name="theme-color" content="#195586">
<link rel="icon" type="image/png" href="img/favicon.png">
<link rel="apple-touch-icon" href="img/mark.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Public+Sans:wght@400;500;600;700&family=Source+Serif+4:opsz,wght@8..60,500;8..60,600;8..60,700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="css/site.css">
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
'''


def header(page):
    links = []
    for href, label in NAV[1:]:
        cur = page == href or (href == 'medicare.html' and page in MED_PAGES)
        links.append(f'<a href="{href}"{AC if cur else ""}>{label}</a>')
    return f'''<header class="hdr">
  <div class="wrap hdr-in">
    <a class="brand" href="index.html" aria-label="Kasmer Benefits Consulting home"><img src="img/logo.png" alt="Kasmer Benefits Consulting" width="390" height="92"></a>
    <nav class="nav" id="nav" aria-label="Main">{''.join(links)}</nav>
    <a class="hdr-call" href="tel:{TEL_G}">{PHONE_ICON}<span>{PHONE_G}</span></a>
    <button class="menu-btn" type="button" aria-expanded="false" aria-controls="nav"><span></span><span></span><span></span><b>Menu</b></button>
  </div>
</header>
'''


def medtabs(page):
    t = ''.join(f'<a href="{h}"{AC if h == page else ""}>{l}</a>' for h, l in MED_TABS)
    return f'<div class="subnav"><div class="wrap subnav-in" role="navigation" aria-label="Medicare pages">{t}</div></div>\n'


def footer():
    states = ', '.join(n for _, n in STATES)
    links = ''.join(f'<li><a href="{h}">{"Life and Long Term Care" if h.startswith("life") else l}</a></li>' for h, l in NAV[1:])
    med = ''.join(f'<li><a href="{h}">{l}</a></li>' for h, l in MED_TABS[1:])
    return f'''<footer class="ftr">
  <div class="wrap ftr-grid">
    <div>
      <img class="ftr-logo" src="img/logo.png" alt="Kasmer Benefits Consulting" width="390" height="92">
      <p>Health, Medicare, life and long term care insurance for individuals, families and small businesses. Based in Narberth, Pennsylvania.</p>
      <p class="ftr-states">Proudly serving clients in {states}.</p>
    </div>
    <div>
      <h2>Talk to us</h2>
      <p><strong>Gary Kasmer</strong>, Principal<br><a href="tel:{TEL_G}">{PHONE_G}</a><br><a href="mailto:{MAIL_G}">{MAIL_G}</a></p>
      <p><strong>Donna Davis</strong>, Agency Manager<br><a href="tel:{TEL_D}">{PHONE_D}</a><br><a href="mailto:{MAIL_D}">{MAIL_D}</a></p>
      <p>P.O. Box 821<br>Narberth, PA 19072</p>
    </div>
    <div>
      <h2>Coverage</h2>
      <ul>{links}</ul>
      <h2 class="mt">Medicare help</h2>
      <ul>{med}</ul>
    </div>
  </div>
  <div class="wrap ftr-legal">
    <p>{DISCLAIM}</p>
    <p>&copy; <span data-year>2026</span> Kasmer Benefits Consulting. Medicare figures shown are the 2026 amounts published by CMS.</p>
  </div>
</footer>
<div class="callbar" aria-label="Quick contact">
  <a href="tel:{TEL_G}">{PHONE_ICON}<span>Call Gary</span></a>
  <a href="contact.html">{MAIL_ICON}<span>Send a question</span></a>
</div>
<script src="js/site.js"></script>
</body>
</html>
'''


def page(fname, title, desc, body, hero_class=''):
    out = head(title, desc, fname) + header(fname)
    if fname in MED_PAGES:
        out += medtabs(fname)
    out += f'<main id="main"{(" class=" + chr(34) + hero_class + chr(34)) if hero_class else ""}>\n' + body + '\n</main>\n' + footer()
    with open(os.path.join(ROOT, fname), 'w', encoding='utf-8') as f:
        f.write(out)
    for bad in ('—', '–'):
        assert bad not in out, (fname, 'has a long dash')
    print('wrote', fname, len(out))


def pagehead(kicker, h1, lead, img=None, alt=''):
    pic = f'<div class="ph-img"><img src="img/{img}" alt="{e(alt)}" width="1400" height="933"></div>' if img else ''
    return f'''<section class="pagehead{' has-img' if img else ''}">
  <div class="wrap ph-in">
    <div class="ph-txt">
      <p class="kicker">{kicker}</p>
      <h1>{h1}</h1>
      <p class="lead">{lead}</p>
    </div>
    {pic}
  </div>
</section>'''


def cta(title='Get started with a benefits review today.', sub='Tell us what you have now and what is changing. We will lay out your options in plain English and help you choose.'):
    return f'''<section class="cta">
  <div class="wrap cta-in">
    <div>
      <h2>{title}</h2>
      <p>{sub}</p>
    </div>
    <div class="cta-btns">
      <a class="btn btn-light" href="tel:{TEL_G}">{PHONE_ICON}Call {PHONE_G}</a>
      <a class="btn btn-ghost" href="contact.html">Send us a question{ARROW}</a>
    </div>
  </div>
</section>'''


def faq(items):
    return '<div class="faq">' + ''.join(
        f'<details><summary>{q}</summary><div class="faq-a">{a}</div></details>' for q, a in items) + '</div>'


def ticks(items):
    return '<ul class="ticks">' + ''.join(f'<li>{CHECK}<span>{i}</span></li>' for i in items) + '</ul>'


# ---------------------------------------------------------------- testimonials (verbatim from his site)
QUOTES = [
    ('LD', 'Bucks County, Pennsylvania', 'Retired surgeon and healthcare executive', [
        "I'm a retired surgeon and C-suite healthcare exec. Even with that background, navigating my own healthcare coverage in retirement was challenging. They made it super simple. A couple of years ago, I was migrating from COBRA to paying for my own coverage. With little effort on my part, they helped me enroll in a plan that has worked flawlessly for my family for the last couple of years.",
        "I reached out to them again recently as I'm approaching Medicare age and they again made selecting the right supplement and drug coverage effortless. They also had good MA options if that's what you want or need.",
        "Their service is impeccable with a greatly appreciated personal touch: friendly, instant responses, and they do a lot of the heavy lifting for you.",
        "I'm very picky with who I trust with anything related to health care. These guys are top notch. So much so that I recommended my son to them and he had a similar experience. Look no further for your health insurance needs."]),
    ('Rosemarie', 'Clifton Heights, PA', '', [
        "I can't say enough good things about Gary Kasmer and his team. I only wish I knew of his service decades ago. Most of my life, I had to go through the confusion of deciding on health care benefits for myself. Since I have been working with Gary, I no longer have to stress over my health care. He listens to what you need and then gives options and recommendations for you to choose. Gary is knowledgeable and trustworthy and his customer service is 5 star!"]),
    ('Jane', 'Berwyn, PA', '', [
        'So thankful that I was able to work with Gary and Donna at Kasmer Benefits. I was overwhelmed by the barrage of emails and mail regarding Medicare that I was receiving daily and consequently "glazed over". Gary was so incredibly informative and simplified the process. I am all set! and would highly recommend anyone who is heading for that "golden" birthday of 65 to give them a call!']),
    ('Nancy', 'Narberth, PA', '', [
        "As my husband and I faced the older folks' health insurance morass, we knew we needed help. Gary, with great patience and kindness, led us through to the other side. His careful listening to our individual needs combined with his comprehensive knowledge of the different 65+ programs and marketplace resulted in the perfect plans for each of us. We have recommended Gary's service to friends, without any reservation."]),
]


def quote_card(q, big=False):
    who, where, role, paras = q
    body = ''.join(f'<p>{e(p)}</p>' for p in paras)
    r = f'<span>{e(role)}</span>' if role else ''
    return f'<figure class="quote{" quote-big" if big else ""}"><blockquote>{body}</blockquote><figcaption><strong>{e(who)}</strong>{r}<span>{e(where)}</span></figcaption></figure>'


TEAM = [
    ('gary', 'Gary Kasmer', 'Principal', 480, 640, MAIL_G, PHONE_G, TEL_G,
     "With two decades in the benefits industry, Gary is a trusted resource for businesses and individuals. Raised in Springfield, Delaware County, he values hard work, integrity, and helping others. Gary is committed to understanding his clients' needs and providing exceptional service. An avid basketball fan and advocate for the homeless, he leads a grassroots organization to clothe and feed those in need in Philadelphia. Gary lives in Narberth with his wife, Kate, their three children, and two dogs."),
    ('donna', 'Donna Davis', 'Agency Manager', 700, 1049, MAIL_D, PHONE_D, TEL_D,
     "Growing up in Northeast Philadelphia, Donna was instilled with a strong work ethic that shaped her career in sales and customer service. She joined the team in 2021, bringing years of experience along with a passion for helping others. Donna and her husband raised their two daughters in Narberth, where family life was made complete with their Labradoodle."),
    ('nancy', 'Nancy Rosefeldt', 'Associate', 190, 283, None, None, None,
     "Nancy joined the team in April 2026. She contributes over a decade of experience from commercial real estate, including operations management, accounting and financial reporting. A lifelong resident of the Philadelphia area, Nancy manages a busy household with three children and two dogs and remains highly active in her community, volunteering for her children's school PTO and coaching youth sports teams."),
]

# ================================================================= HOME
SERVICES = [
    ('medicare.html', 'medicare.webp', 'Turning 65 couple out for a walk', 'Medicare', 'Turning 65, retiring, or rethinking your plan. Supplements, Advantage and drug plans compared side by side.'),
    ('business-benefits.html', 'business.webp', 'Small business team meeting', 'Business benefits', 'Medical, dental, life and disability for small businesses, with a real review before every renewal.'),
    ('individual-health.html', 'individual.webp', 'Family walking together in the city', 'Individual health', 'Coming off COBRA, self employed, or between jobs. Marketplace and private plans, dental and vision too.'),
    ('life-and-long-term-care.html', 'life.webp', 'Advisor reviewing a life insurance policy with a client', 'Life and long term care', 'Term, whole life and final expense policies, plus traditional long term care coverage.'),
]

svc_cards = ''.join(f'''<a class="svc" href="{h}">
  <div class="svc-img"><img src="img/{img}" alt="{e(alt)}" loading="lazy" width="1400" height="933"></div>
  <div class="svc-txt"><h3>{t}</h3><p>{d}</p><span class="more">Learn more{ARROW}</span></div>
</a>''' for h, img, alt, t, d in SERVICES)

team_strip = ''.join(f'''<a class="mini" href="team.html#{k}"><img src="img/{k}.webp" alt="{e(n)}" loading="lazy" width="{w}" height="{hh}"><span><strong>{n}</strong>{r}</span></a>''' for k, n, r, w, hh, *_ in TEAM)

home = f'''<section class="hero">
  <div class="wrap hero-in">
    <div class="hero-txt">
      <p class="kicker">Narberth, PA &middot; Nearly 20 years in benefits</p>
      <h1>Benefits consulting with a focus on you.</h1>
      <p class="lead">Medicare, health, life and long term care insurance for individuals and small businesses. We listen first, lay out your options in plain English, and do the heavy lifting so you can decide with confidence.</p>
      <div class="hero-btns">
        <a class="btn btn-primary" href="tel:{TEL_G}">{PHONE_ICON}Call Gary {PHONE_G}</a>
        <a class="btn btn-line" href="turning-65.html">Turning 65? Start here{ARROW}</a>
      </div>
      <ul class="hero-proof">
        <li>{CHECK}Serving clients in 10 states</li>
        <li>{CHECK}Pennie Certified Broker</li>
        <li>{CHECK}Representing the leading carriers</li>
      </ul>
    </div>
    <figure class="hero-card">
      <div class="hero-photo"><img src="img/gary.webp" alt="Gary Kasmer, Principal of Kasmer Benefits Consulting" width="480" height="640"></div>
      <figcaption>
        <p class="hc-q">&ldquo;He listens to what you need and then gives options and recommendations for you to choose.&rdquo;</p>
        <p class="hc-who">Rosemarie, Clifton Heights, PA</p>
        <p class="hc-name"><strong>Gary Kasmer</strong> Principal</p>
      </figcaption>
    </figure>
  </div>
</section>

<section class="band">
  <div class="wrap">
    <div class="sec-head">
      <h2>What can we help you with?</h2>
      <p>Pick the one closest to where you are. Every page ends with a real person to call.</p>
    </div>
    <div class="svc-grid">{svc_cards}</div>
  </div>
</section>

<section class="band band-sky">
  <div class="wrap t65">
    <div>
      <p class="kicker">Turning 65 this year or next</p>
      <h2>The Medicare mail is about to start. Here is the short version.</h2>
      <p>Your sign up window opens three months before the month you turn 65 and closes three months after it. Miss it and some penalties last for life. Pick a supplement in your first six months on Part B and no insurer can turn you down for your health.</p>
      <div class="t65-btns">
        <a class="btn btn-primary" href="turning-65.html">See the month by month checklist{ARROW}</a>
        <a class="btn btn-line" href="medicare-costs.html">Check your 2026 premium{ARROW}</a>
      </div>
    </div>
    <ol class="t65-steps">
      <li><b>3 months before</b><span>Window opens. Sign up for Parts A and B.</span></li>
      <li><b>Birthday month</b><span>Coverage can start the 1st if you signed up early.</span></li>
      <li><b>First 6 months on Part B</b><span>Best time to buy a supplement. No health questions.</span></li>
      <li><b>3 months after</b><span>Window closes.</span></li>
    </ol>
  </div>
</section>

<section class="band">
  <div class="wrap">
    <div class="sec-head">
      <h2>How working with us goes</h2>
      <p>The same three steps whether you are one person turning 65 or a company with a renewal on the way.</p>
    </div>
    <ol class="steps">
      <li><span class="n">1</span><h3>We listen</h3><p>Your doctors, your prescriptions, your budget, what worked and what did not. For a business, your people and your renewal.</p></li>
      <li><span class="n">2</span><h3>We compare</h3><p>We represent the leading carriers, so we put real options side by side and tell you which one we would pick and why.</p></li>
      <li><span class="n">3</span><h3>We stay</h3><p>We handle the paperwork, then we are still here at renewal, at the next birthday, and when a claim does not look right.</p></li>
    </ol>
  </div>
</section>

<section class="band band-paper">
  <div class="wrap">
    <div class="sec-head">
      <h2>What our clients say</h2>
      <p>In their own words, from Bucks County to the Main Line.</p>
    </div>
    <div class="quotes">
      {quote_card(QUOTES[0], big=True)}
      <div class="quotes-col">{''.join(quote_card(q) for q in QUOTES[1:])}</div>
    </div>
  </div>
</section>

<section class="band">
  <div class="wrap team-band">
    <div>
      <h2>A small team you will get to know</h2>
      <p>Gary, Donna and Nancy are all from the Philadelphia area. You deal with the same people when you enroll, when you renew, and when you have a question.</p>
      <a class="btn btn-line" href="team.html">Meet the team{ARROW}</a>
    </div>
    <div class="minis">{team_strip}</div>
  </div>
</section>

<section class="band band-tight">
  <div class="wrap trust">
    <div class="trust-states">
      <h2>Proudly serving clients in</h2>
      <ul class="chips">{''.join(f'<li title="{n}">{a}</li>' for a, n in STATES)}</ul>
    </div>
    <div class="trust-badges">
      <img src="img/pennie.png" alt="Pennie Certified Broker" width="600" height="104" loading="lazy">
      <p>Member, Delaware County Chamber of Commerce</p>
    </div>
  </div>
</section>
{cta()}'''

page('index.html', 'Kasmer Benefits Consulting | Medicare, Health and Life Insurance, Narberth PA',
     'Kasmer Benefits Consulting in Narberth, PA helps individuals and small businesses with Medicare, health, life and long term care insurance. Call Gary Kasmer at (610) 246-6768.',
     home, 'home')

# ================================================================= MEDICARE BASICS
parts = [
    ('A', 'Hospital insurance', ['Inpatient hospital stays', 'Skilled nursing facility care', 'Hospice', 'Premium free for most people with a work history']),
    ('B', 'Medical insurance', ['Doctors and other providers', 'Outpatient care', 'Durable medical equipment', 'Monthly premium billed by Medicare, based on income']),
    ('D', 'Prescription drugs', ['Covers prescriptions and many recommended shots and vaccines', 'Sold by private insurers that follow Medicare rules', 'Extra premium for higher incomes']),
]
part_cards = ''.join(f'<div class="part"><span class="part-l">Part {l}</span><h3>{t}</h3>{ticks(b)}</div>' for l, t, b in parts)

medicare = pagehead('Medicare', 'We cut through the confusion.',
                    'Medicare has four parts, two main paths, and a stack of mail that starts arriving a few months before your 65th birthday. Here is how it fits together, and how we help you pick.',
                    'medicare.webp', 'Couple in their sixties out for a walk') + f'''
<section class="band">
  <div class="wrap">
    <div class="sec-head"><h2>The parts of Medicare</h2><p>Original Medicare is Parts A and B, run by the government. Part D and the plans below are sold by private insurers.</p></div>
    <div class="parts">{part_cards}</div>
    <p class="note"><a href="medicare-costs.html">See what Parts A, B and D cost in 2026{ARROW}</a></p>
  </div>
</section>

<section class="band band-paper">
  <div class="wrap">
    <div class="sec-head"><h2>The two paths</h2><p>Almost everyone ends up choosing one of these. Neither is right for everyone, which is why we ask about your doctors, travel and budget first.</p></div>
    <div class="paths">
      <div class="path">
        <p class="kicker">Path 1</p>
        <h3>Original Medicare + a Supplement + a drug plan</h3>
        {ticks(['A Medicare Supplement (Medigap) helps pay your out of pocket costs, like the 20% Part B coinsurance', 'See any doctor in the country who takes Medicare, no referrals', 'A higher monthly premium, but very few surprise bills', 'Add a separate Part D drug plan'])}
        <div class="path-links"><a class="btn btn-line" href="medicare-supplement-plans.html">Compare supplement plans{ARROW}</a><a class="btn btn-line" href="{RX_URL}" target="_blank" rel="noopener">Prescription plans in your area{ARROW}</a></div>
      </div>
      <div class="path">
        <p class="kicker">Path 2</p>
        <h3>Medicare Advantage (Part C)</h3>
        {ticks(['An all in one alternative to Original Medicare', 'Bundles Parts A, B and usually D', 'Uses a network of doctors and hospitals', 'Most plans add extras like vision and hearing', 'Often a lower premium, with copays when you use care'])}
        <div class="path-links"><a class="btn btn-line" href="{MA_URL}" target="_blank" rel="noopener">Advantage plans in your area{ARROW}</a></div>
      </div>
    </div>
  </div>
</section>

<section class="band">
  <div class="wrap">
    <div class="sec-head"><h2>Dates that matter every year</h2></div>
    <div class="dates">
      <div class="date"><b>Your Initial Enrollment Period</b><span>7 months: the 3 months before your 65th birthday month, that month, and the 3 after.</span></div>
      <div class="date"><b>October 15 to December 7</b><span>Annual Enrollment. Change Advantage or drug plans for January 1.</span></div>
      <div class="date"><b>January 1 to March 31</b><span>Advantage Open Enrollment. If you are in an Advantage plan, you can switch plans or go back to Original Medicare once.</span></div>
      <div class="date"><b>Your first 6 months on Part B</b><span>Medigap Open Enrollment. Buy any supplement sold in your state with no health questions.</span></div>
    </div>
  </div>
</section>

<section class="band band-sky">
  <div class="wrap">
    <div class="sec-head"><h2>Signing up for Medicare</h2><p>You enroll in Parts A and B through Social Security. If you already collect Social Security benefits, you are usually signed up automatically. We walk you through it either way.</p></div>
    <div class="ways">
      <a class="way" href="https://www.ssa.gov/medicare" target="_blank" rel="noopener"><b>Online</b><span>SocialSecurity.gov</span>{ARROW}</a>
      <a class="way" href="tel:+18007721213"><b>By phone</b><span>1-800-772-1213 (TTY 1-800-325-0778)</span>{ARROW}</a>
      <a class="way" href="https://secure.ssa.gov/ICON/main.jsp" target="_blank" rel="noopener"><b>In person</b><span>Find your local Social Security office</span>{ARROW}</a>
    </div>
  </div>
</section>

<section class="band">
  <div class="wrap narrow">
    <div class="sec-head"><h2>Common questions</h2></div>
    {faq([
        ('Does it cost anything to work with you on Medicare?', '<p>Call us and ask. We will explain exactly how we are paid before you decide anything, and the plan premium is the same whether you enroll through us or on your own.</p>'),
        ('I am still working at 65. Do I need Part B?', '<p>Maybe not. If you have coverage through a current employer with 20 or more employees, you can often delay Part B without a penalty and sign up later in a Special Enrollment Period. COBRA and retiree coverage do not count for this, which catches a lot of people. Call us before you decide.</p>'),
        ('Can I change my plan later?', '<p>Advantage and drug plans can be changed every fall from October 15 to December 7. A supplement can be changed any time, but after your first six months on Part B most insurers can ask health questions, so the first choice matters.</p>'),
        ('Do you help my spouse too?', '<p>Yes. Spouses often turn 65 at different times and end up on different plans. We map out both of you at once.</p>'),
    ])}
  </div>
</section>
{cta('Questions about Medicare?', 'Call Gary or Donna. We will look at your doctors and prescriptions and show you the plans that fit.')}'''
page('medicare.html', 'Medicare Help', 'Medicare explained in plain English by Kasmer Benefits Consulting: Parts A, B, C and D, supplements versus Advantage, key dates, and how to enroll.', medicare)

# ================================================================= TURNING 65
t65_steps = [
    ('6 months before your 65th birthday', 'Get organized', ['List your doctors, prescriptions and pharmacy', 'Find out if your employer plan has 20 or more employees', 'Give us a call so we can map out your dates']),
    ('3 months before your birthday month', 'Your sign up window opens', ['Sign up for Parts A and B with Social Security if you are not already collecting benefits', 'Signing up now means coverage can start the first day of your birthday month', 'Compare supplement, Advantage and drug plans with us']),
    ('Your birthday month', 'Coverage starts', ['Your Medicare coverage begins on the first of the month', 'Your new supplement or Advantage plan starts', 'Cancel your old individual coverage only once the new one is in place']),
    ('3 months after your birthday month', 'Your window closes', ['After this, signing up late can mean a gap in coverage and a lifelong penalty', 'Still in your first six months on Part B: you can still buy any supplement with no health questions']),
]
t65_html = ''.join(f'''<li class="tl-item"><div class="tl-when">{w}</div><div class="tl-body"><h3>{t}</h3>{ticks(b)}</div></li>''' for w, t, b in t65_steps)

turning = pagehead('Turning 65', 'Turning 65 without the headache.',
                   'Jane from Berwyn put it best: the barrage of Medicare mail made her eyes glaze over. Here is everything that actually matters, in order.') + f'''
<section class="band">
  <div class="wrap narrow">
    <ol class="timeline">{t65_html}</ol>
  </div>
</section>

<section class="band band-paper">
  <div class="wrap">
    <div class="sec-head"><h2>The mistakes we see most</h2><p>Each of these is easy to avoid with one phone call before your birthday.</p></div>
    <div class="warns">
      <div class="warn"><h3>Missing the Part B window</h3><p>The Part B late penalty is 10% for each full 12 months you could have had it and did not. It is added to your premium for as long as you have Part B.</p></div>
      <div class="warn"><h3>Going without drug coverage</h3><p>Go 63 days or more without Part D or other creditable drug coverage and a penalty of 1% of the national base premium per month is added for life.</p></div>
      <div class="warn"><h3>Counting on COBRA</h3><p>COBRA does not count as current employer coverage for Medicare. Waiting on COBRA to sign up for Part B can cost you a penalty and a gap.</p></div>
      <div class="warn"><h3>Waiting on a supplement</h3><p>Your first six months on Part B are the only time every insurer must sell you a supplement at its standard rate, regardless of health.</p></div>
    </div>
  </div>
</section>

<section class="band">
  <div class="wrap split">
    <div>
      <h2>Still working at 65?</h2>
      <p>If you or your spouse have coverage through a current employer with 20 or more employees, you can usually keep it and delay Part B with no penalty. When that job or coverage ends, you get an 8 month Special Enrollment Period to sign up.</p>
      <p>Smaller employers are different. With fewer than 20 employees, Medicare usually pays first, so you need Part B at 65.</p>
    </div>
    <div>
      <h2>Retiring and on COBRA now?</h2>
      <p>One of our clients, a retired surgeon, came to us moving from COBRA to his own coverage, then came back when he approached Medicare age. If that is where you are, call before your COBRA runs out. The order you do things in matters.</p>
      <a class="btn btn-line" href="individual-health.html">Coverage before 65{ARROW}</a>
    </div>
  </div>
</section>
{cta('Turning 65 soon? Give Gary a call.', 'We will set up your timeline, check your doctors and prescriptions, and make sure nothing falls through the cracks.')}'''
page('turning-65.html', 'Turning 65: Medicare Checklist', 'A month by month Medicare checklist for turning 65, from Kasmer Benefits Consulting in Narberth, PA. Enrollment windows, penalties to avoid, and what to do if you are still working.', turning)

# ================================================================= COSTS 2026
B_ROWS = [  # single max, joint max, irmaa B, total B, irmaa D
    ('$109,000 or less', '$218,000 or less', '$0.00', '$202.90', '$0.00'),
    ('Above $109,000 up to $137,000', 'Above $218,000 up to $274,000', '$81.20', '$284.10', '$14.50'),
    ('Above $137,000 up to $171,000', 'Above $274,000 up to $342,000', '$202.90', '$405.80', '$37.50'),
    ('Above $171,000 up to $205,000', 'Above $342,000 up to $410,000', '$324.60', '$527.50', '$60.40'),
    ('Above $205,000, under $500,000', 'Above $410,000, under $750,000', '$446.30', '$649.20', '$83.30'),
    ('$500,000 or more', '$750,000 or more', '$487.00', '$689.90', '$91.00'),
]
rows = ''.join(f'<tr data-row="{i}"><td>{a}</td><td>{b}</td><td>{c}</td><td class="tot">{d}</td><td>{f}</td></tr>' for i, (a, b, c, d, f) in enumerate(B_ROWS))

costs = pagehead('2026 Medicare costs', 'What Medicare costs in 2026.',
                 'The standard numbers, plus the income based surcharge (called IRMAA) that catches a lot of people by surprise. Enter your income below to see your monthly premium.') + f'''
<section class="band">
  <div class="wrap">
    <div class="stats">
      <div class="stat"><b>$202.90</b><span>Standard Part B premium per month</span></div>
      <div class="stat"><b>$283</b><span>Part B yearly deductible</span></div>
      <div class="stat"><b>$1,736</b><span>Part A hospital deductible per benefit period</span></div>
      <div class="stat"><b>$0</b><span>Part A premium for most people with 10 years of work</span></div>
    </div>
  </div>
</section>

<section class="band band-sky" id="calc">
  <div class="wrap calc">
    <div class="calc-intro">
      <h2>Find your 2026 premium</h2>
      <p>Medicare looks at your tax return from two years earlier. For 2026 that is your <strong>2024</strong> modified adjusted gross income.</p>
      <p class="small">Married and filing separately? The brackets are different. Call us and we will run it for you.</p>
    </div>
    <form class="calc-box" id="irmaa" onsubmit="return false">
      <fieldset>
        <legend>How did you file in 2024?</legend>
        <label class="radio"><input type="radio" name="fs" value="single" checked><span>Single</span></label>
        <label class="radio"><input type="radio" name="fs" value="joint"><span>Married, filing jointly</span></label>
      </fieldset>
      <label class="fld"><span>Modified adjusted gross income for 2024</span>
        <span class="money"><b>$</b><input id="magi" inputmode="numeric" autocomplete="off" placeholder="e.g. 150,000"></span>
      </label>
      <div class="calc-out" id="calc-out" aria-live="polite">
        <p class="calc-empty">Enter your income to see your Part B premium and any Part D surcharge.</p>
      </div>
    </form>
  </div>
</section>

<section class="band">
  <div class="wrap">
    <div class="sec-head"><h2>2026 Part B and Part D income brackets</h2><p>Monthly amounts per person. The Part D amount is added on top of your drug plan's own premium.</p></div>
    <div class="tbl-wrap">
      <table class="tbl irmaa-tbl">
        <thead><tr><th>Individual tax return</th><th>Joint tax return</th><th>Part B surcharge</th><th>Total Part B premium</th><th>Part D surcharge</th></tr></thead>
        <tbody>{rows}</tbody>
      </table>
    </div>
    <p class="src">Source: Centers for Medicare and Medicaid Services, 2026 Medicare Parts B and D premiums. Amounts are per person, per month.</p>
  </div>
</section>

<section class="band band-paper">
  <div class="wrap narrow">
    <div class="sec-head"><h2>Questions about IRMAA</h2></div>
    {faq([
        ('My income dropped since 2024. Do I still have to pay the higher amount?', '<p>Not always. If your income went down because of a life changing event like retirement, a reduction in work hours, the death of a spouse, divorce, or the loss of a pension, you can ask Social Security to use a more recent year with form SSA-44. We can help you with it.</p>'),
        ('Is the surcharge per couple or per person?', '<p>Per person. If you file jointly and both of you are on Medicare, each of you pays the amount in the table.</p>'),
        ('Does the Part D surcharge apply to Medicare Advantage?', '<p>Yes, if your Advantage plan includes drug coverage. The Part D surcharge is billed by Medicare, separately from your plan premium.</p>'),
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


def cell(v):
    if v == 'Y':
        return '<td class="y"><span class="yes" aria-label="Yes">Yes</span></td>'
    if v == 'Y***':
        return '<td class="y"><span class="yes" aria-label="Yes, with copays">Yes</span><sup>***</sup></td>'
    if v == 'N':
        return '<td class="n"><span class="no">No</span></td>'
    if v == '':
        return '<td class="na">&middot;</td>'
    return f'<td class="p"><span class="pct">{v}</span></td>'


thead = '<tr><th scope="col">What it pays</th>' + ''.join(f'<th scope="col" data-p="{p}"><button type="button" data-plan="{p}">Plan {p}{"*" if p in "FG" else ""}</button></th>' for p in PLANS) + '</tr>'
tbody = ''.join('<tr><th scope="row">' + lab + '</th>' + ''.join(cell(v).replace('<td', f'<td data-p="{PLANS[i]}"', 1) for i, v in enumerate(vals)) + '</tr>' for lab, vals in GRID)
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

medigap = pagehead('Medicare Supplement plans', 'Compare Medicare Supplement plans.',
                   'Every Medigap plan with the same letter pays the same benefits no matter which company sells it. The price is what changes, and that is where we come in. Tap a plan to see what it covers.') + f'''
<section class="band">
  <div class="wrap">
    <div class="pick">
      <p class="pick-lab">Choose a plan</p>
      <div class="pchips" role="group" aria-label="Choose a plan">{chips}</div>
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

<section class="band band-paper">
  <div class="wrap split">
    <div>
      <h2>Same plan letter, different price</h2>
      <p>A Plan G from one insurer pays exactly the same benefits as a Plan G from another. What differs is the monthly premium, how the insurer raises rates over time, and household discounts. We compare the carriers we represent and show you the trade offs.</p>
    </div>
    <div>
      <h2>Timing is everything</h2>
      <p>Your Medigap Open Enrollment Period is the six months starting the month you are both 65 and enrolled in Part B. During it, no insurer can turn you down or charge you more because of your health. After it, most can.</p>
      <a class="btn btn-line" href="turning-65.html">See the turning 65 checklist{ARROW}</a>
    </div>
  </div>
</section>
{cta('Want quotes for Plan G and Plan N?', 'Give us your ZIP code and birth date and we will send you real prices from the carriers we represent.')}
<script>window.PLAN_NOTES={plan_js};</script>'''
page('medicare-supplement-plans.html', 'Medicare Supplement Plans Compared (2026)', 'Compare 2026 Medicare Supplement (Medigap) Plans A through N side by side, including Plan G and Plan N. Kasmer Benefits Consulting, Narberth PA.', medigap)

# ================================================================= BUSINESS
business = pagehead('Business benefits', 'Benefits your team will actually use.',
                    'Let us help you make informed decisions and provide your employees with the coverage they deserve. We represent the leading carriers and work for you, not for any one of them.',
                    'business.webp', 'Small business team in a meeting') + f'''
<section class="band">
  <div class="wrap">
    <div class="sec-head"><h2>Coverage we set up for businesses</h2></div>
    <div class="prods">
      <div class="prod"><h3>Medical</h3><p>Group health plans from the leading carriers, with options at different price points so you can set your contribution.</p></div>
      <div class="prod"><h3>Dental</h3><p>Stand alone group dental plans, a benefit employees use and appreciate.</p></div>
      <div class="prod"><h3>Life</h3><p>Group life insurance, plus options for owners, key employees and executives.</p></div>
      <div class="prod"><h3>Disability</h3><p>Short and long term disability to protect paychecks when someone cannot work.</p></div>
    </div>
  </div>
</section>

<section class="band band-paper">
  <div class="wrap split">
    <div>
      <p class="kicker">Before you renew</p>
      <h2>An in depth benefits review</h2>
      <p>A comprehensive needs assessment of what you offer today and what it is costing you. We look at:</p>
      {ticks(['Your current plans, renewal increase and claims picture', 'What your employees actually use, and what they ask for', 'How you split the cost with employees', 'Side by side options from the carriers we represent', 'Dental, life and disability you could add or improve'])}
    </div>
    <div>
      <p class="kicker">All year long</p>
      <h2>Ongoing support and guidance</h2>
      <p>Personal, accurate and fast service after the plan is in place. That means:</p>
      {ticks(['Help adding new hires and handling life changes', 'A real person when an employee has a claim problem', 'Owners and employees turning 65 get Medicare help from the same team', 'A check in before every renewal, not just a new bill'])}
    </div>
  </div>
</section>

<section class="band">
  <div class="wrap narrow">
    <div class="sec-head"><h2>Common questions from owners</h2></div>
    {faq([
        ('Our renewal just came in high. Is it too late to shop?', '<p>Usually not. Send us the renewal and your current plan summary and we will tell you quickly what is possible before your deadline.</p>'),
        ('We are a very small business. Is this worth it for us?', '<p>Yes. Small groups often have the fewest people to help them sort out plan choices, which is exactly why we do it.</p>'),
        ('Can you help an employee who is turning 65?', '<p>Yes. Medicare is a big part of what we do, so your older employees can get straight answers about whether to stay on your plan or move to Medicare.</p>'),
    ])}
  </div>
</section>
{cta('Have a renewal coming up?', 'Send it over. We will review it and show you your options before the deadline.')}'''
page('business-benefits.html', 'Small Business Employee Benefits', 'Group medical, dental, life and disability insurance for small businesses, with an in depth benefits review and ongoing support. Kasmer Benefits Consulting, Narberth PA.', business)

# ================================================================= INDIVIDUAL
individual = pagehead('Individual health insurance', 'Health coverage for you and your family.',
                      'Let us help you find the right health and dental insurance, whether you need coverage for a few months or for the long term.',
                      'individual.webp', 'Family walking together in the city') + f'''
<section class="band">
  <div class="wrap">
    <div class="sec-head"><h2>Who we usually help</h2></div>
    <div class="prods">
      <div class="prod"><h3>Coming off COBRA</h3><p>COBRA is expensive and it ends. We help you move to your own plan without a gap.</p></div>
      <div class="prod"><h3>Self employed</h3><p>Business owners, contractors and freelancers who need a plan of their own.</p></div>
      <div class="prod"><h3>Retiring before 65</h3><p>Coverage that bridges the years between your last job and Medicare.</p></div>
      <div class="prod"><h3>Families</h3><p>Plans for you, your spouse and kids, with the doctors you already use.</p></div>
    </div>
  </div>
</section>

<section class="band band-paper">
  <div class="wrap split">
    <div>
      <h2>Marketplace (ACA) plans</h2>
      <p>Medical and dental plans through the Health Insurance Marketplace, including Pennie, Pennsylvania's official marketplace. Depending on your income you may qualify for financial help that lowers your premium. As a Pennie Certified Broker, we can enroll you and help with the paperwork.</p>
      <img class="pennie" src="img/pennie.png" alt="Pennie Certified Broker" width="600" height="104" loading="lazy">
    </div>
    <div>
      <h2>Private plans and extras</h2>
      {ticks(['Medical plans', 'Dental plans', 'Vision plans', 'Hospital indemnity plans that pay you cash during a hospital stay', 'Travel medical insurance for trips abroad'])}
      <div class="path-links">
        <a class="btn btn-line" href="{DENTAL_URL}" target="_blank" rel="noopener">Dental and vision quotes{ARROW}</a>
        <a class="btn btn-line" href="{TRAVEL_URL}" target="_blank" rel="noopener">Travel insurance quotes{ARROW}</a>
      </div>
    </div>
  </div>
</section>

<section class="band">
  <div class="wrap narrow">
    {quote_card(QUOTES[0][:3] + (QUOTES[0][3][:1],), big=True)}
  </div>
</section>
{cta('Need coverage of your own?', 'Tell us who needs coverage and which doctors you want to keep. We will do the rest.')}'''
page('individual-health.html', 'Individual and Family Health Insurance', 'Individual and family health, dental, vision and travel insurance, including Pennie marketplace plans. Kasmer Benefits Consulting is a Pennie Certified Broker in Narberth, PA.', individual)

# ================================================================= LIFE + LTC
life = pagehead('Life and long term care', 'Peace of mind for the people you love.',
                'Everyone deserves a secure financial future. Life and long term care insurance can give you and your family financial peace of mind.',
                'life.webp', 'Advisor reviewing a life insurance policy with a client') + f'''
<section class="band">
  <div class="wrap">
    <div class="sec-head"><h2>Life insurance</h2><p>Three kinds, for three different jobs.</p></div>
    <div class="prods prods-3">
      <div class="prod"><h3>Term life</h3><p>Coverage for a set number of years, like until the mortgage is paid or the kids are through school. The most coverage for the lowest price.</p></div>
      <div class="prod"><h3>Whole life</h3><p>Permanent coverage that lasts your whole life, with level premiums and cash value that builds over time.</p></div>
      <div class="prod"><h3>Final expense</h3><p>A smaller permanent policy meant to cover funeral costs and final bills, so your family is not left with them.</p></div>
    </div>
  </div>
</section>

<section class="band band-paper">
  <div class="wrap split">
    <div>
      <h2>Long term care insurance</h2>
      <p>Medicare does not pay for most long term care, like help at home with daily activities or an extended stay in assisted living. A traditional long term care policy helps pay for that care and protects your savings.</p>
      <p>Premiums are based on your age and health when you apply, so the best time to look at it is usually in your 50s or early 60s.</p>
    </div>
    <div>
      <h2>Questions we will help you answer</h2>
      {ticks(['How much coverage do I actually need?', 'How long do I need it to last?', 'What would long term care cost where I live?', 'How does this fit with what I already have through work?'])}
    </div>
  </div>
</section>
{cta('Not sure where to start?', 'A short conversation is usually enough to know what makes sense for you.')}'''
page('life-and-long-term-care.html', 'Life and Long Term Care Insurance', 'Term life, whole life, final expense and traditional long term care insurance from Kasmer Benefits Consulting in Narberth, PA.', life)

# ================================================================= TEAM
cards = []
for k, n, r, w, hh, mail, ph, tel, bio in TEAM:
    contact = ''
    if mail:
        contact = f'<p class="person-c"><a href="tel:{tel}">{PHONE_ICON}{ph}</a><a href="mailto:{mail}">{MAIL_ICON}{mail}</a></p>'
    cards.append(f'''<article class="person" id="{k}">
  <div class="person-img"><img src="img/{k}.webp" alt="{e(n)}" width="{w}" height="{hh}" loading="lazy"></div>
  <div class="person-txt"><p class="kicker">{r}</p><h2>{n}</h2><p>{e(bio)}</p>{contact}</div>
</article>''')
team = pagehead('Our team', 'The people who pick up the phone.',
                'A small team from right here in the Philadelphia area. When you work with us, you work with us, year after year.') + f'''
<section class="band">
  <div class="wrap people">{''.join(cards)}</div>
</section>
{cta()}'''
page('team.html', 'Our Team', 'Meet Gary Kasmer, Donna Davis and Nancy Rosefeldt of Kasmer Benefits Consulting in Narberth, PA.', team)

# ================================================================= CONTACT
opts = ['Medicare / turning 65', 'Medicare Supplement quote', 'Business benefits', 'Individual or family health', 'Life insurance', 'Long term care', 'Something else']
contact = pagehead('Contact us', 'Let\'s talk.',
                   'Call, email or send a question below. Gary or Donna will get back to you personally.') + f'''
<section class="band">
  <div class="wrap contact">
    <div class="contact-people">
      <div class="cperson">
        <img src="img/gary.webp" alt="Gary Kasmer" width="480" height="640">
        <div><h2>Gary Kasmer</h2><p class="kicker">Principal</p>
        <a class="cline" href="tel:{TEL_G}">{PHONE_ICON}{PHONE_G}</a>
        <a class="cline" href="mailto:{MAIL_G}">{MAIL_ICON}{MAIL_G}</a></div>
      </div>
      <div class="cperson">
        <img src="img/donna.webp" alt="Donna Davis" width="700" height="1049">
        <div><h2>Donna Davis</h2><p class="kicker">Agency Manager</p>
        <a class="cline" href="tel:{TEL_D}">{PHONE_ICON}{PHONE_D}</a>
        <a class="cline" href="mailto:{MAIL_D}">{MAIL_ICON}{MAIL_D}</a></div>
      </div>
      <div class="cmail"><h2>Mailing address</h2><p>Kasmer Benefits Consulting<br>P.O. Box 821<br>Narberth, PA 19072</p></div>
    </div>
    <form class="cform" id="cform" novalidate>
      <h2>Send us a question</h2>
      <p class="small">Tell us a little about what you need. This opens an email to Gary with everything filled in.</p>
      <label class="fld"><span>Your name</span><input name="name" autocomplete="name" required></label>
      <div class="two">
        <label class="fld"><span>Phone</span><input name="phone" type="tel" autocomplete="tel"></label>
        <label class="fld"><span>Email</span><input name="email" type="email" autocomplete="email"></label>
      </div>
      <label class="fld"><span>What can we help with?</span><select name="topic">{''.join(f'<option>{o}</option>' for o in opts)}</select></label>
      <label class="fld"><span>Anything we should know? (optional)</span><textarea name="msg" rows="4" placeholder="For example: I turn 65 in June and I am still on my wife's plan at work."></textarea></label>
      <p class="form-err" id="form-err" role="alert"></p>
      <button class="btn btn-primary" type="submit">Write the email{ARROW}</button>
      <p class="small">Please do not include Social Security or Medicare numbers in email.</p>
    </form>
  </div>
</section>'''
page('contact.html', 'Contact Us', 'Contact Kasmer Benefits Consulting. Gary Kasmer (610) 246-6768, Donna Davis (610) 674-0023, P.O. Box 821, Narberth PA 19072.', contact)
