# Builds the American Freedom Softball walkthrough booklet (US Letter, portrait).
# python3 build_pdf.py [out.pdf]
import os, sys
from reportlab.pdfgen import canvas
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.lib.colors import HexColor
from PIL import Image

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = sys.argv[1] if len(sys.argv) > 1 else f"{HERE}/American-Freedom-New-Site.pdf"
IMG = f"{HERE}/img/"
for n in ["IS400", "IS500", "IS600", "IS700", "RS700", "RS900"]:
    pdfmetrics.registerFont(TTFont(n, f"{HERE}/fonts/{n}.ttf"))

W, H, M = 612, 792, 42
CW = W - 2 * M
NAVY, NAVY2, NAVY3 = "#0d283e", "#163a57", "#1f4a6e"
RED, REDDEEP = "#c4333e", "#a52a33"
PAPER, PAPER2, CARD = "#f6f4ef", "#ebe7de", "#ffffff"
INK, INK2, MUTED, SOFT = "#0d283e", "#2b3f52", "#5d6a78", "#c4d0dc"
sw = pdfmetrics.stringWidth
PAGE = [0]
MISSING = []

# ---------------------------------------------------------------- drawing
def fill(c, col):
    c.setFillColor(HexColor(col))

def rrect(c, x, y, w, h, r, col, stroke=None, lw=1.5):
    fill(c, col)
    if stroke:
        c.setStrokeColor(HexColor(stroke)); c.setLineWidth(lw)
    c.roundRect(x, H - y - h, w, h, r, stroke=1 if stroke else 0, fill=1)

def spaced(c, x, y, s, font, size, col, space=1.6):
    t = c.beginText(x, H - y)
    t.setFont(font, size); t.setCharSpace(space); t.setFillColor(HexColor(col)); t.textOut(s); t.setCharSpace(0)
    c.drawText(t)

def spaced_w(s, font, size, space):
    return sw(s, font, size) + space * (len(s) - 1)

def toks(text, reg, bold):
    out = []
    for i, part in enumerate(text.split("**")):
        f = bold if i % 2 else reg
        for w in part.split(" "):
            if w:
                out.append((w, f))
    return out

def par(c, x, y, text, size, leading, col, width, font="IS400", bold="IS700", boldcol=None, draw=True, align="left"):
    """Wrapped text with **bold** runs. y is the top; returns the y after it."""
    words = toks(text, font, bold)
    lines, cur, curw = [], [], 0.0
    for w, f in words:
        ww = sw(w, f, size)
        sp = sw(" ", f, size) if cur else 0
        if cur and curw + sp + ww > width:
            lines.append((cur, curw)); cur, curw, sp = [], 0.0, 0
        cur.append((w, f, sp)); curw += sp + ww
    if cur:
        lines.append((cur, curw))
    if draw:
        yy = y + size * 0.80
        for ln, lw_ in lines:
            xx = x + ((width - lw_) / 2 if align == "center" else 0)
            for w, f, sp in ln:
                xx += sp
                c.setFont(f, size)
                fill(c, boldcol if (f == bold and boldcol) else col)
                c.drawString(xx, H - yy, w)
                xx += sw(w, f, size)
            yy += leading
    return y + len(lines) * leading

def have(name):
    ok = os.path.exists(IMG + name)
    if not ok and name not in MISSING:
        MISSING.append(name)
    return ok

def img(c, name, x, y, w, h, r=0, focus=0.3):
    """Draws a picture filling the box (cover crop). focus = how far down the crop sits (0 top, 1 bottom)."""
    c.saveState()
    p = c.beginPath()
    if r:
        p.roundRect(x, H - y - h, w, h, r)
    else:
        p.rect(x, H - y - h, w, h)
    c.clipPath(p, stroke=0, fill=0)
    if have(name):
        iw, ih = Image.open(IMG + name).size
        s = max(w / iw, h / ih)
        dw, dh = iw * s, ih * s
        dx = x + (w - dw) / 2
        dy = y + (h - dh) * focus
        c.drawImage(IMG + name, dx, H - dy - dh, dw, dh)
    else:
        fill(c, "#d9d4c9"); c.rect(x, H - y - h, w, h, stroke=0, fill=1)
        c.setFont("IS700", 9); fill(c, MUTED); c.drawCentredString(x + w / 2, H - y - h / 2, name)
    c.restoreState()

def star(c, x, y, r, col):
    import math
    p = c.beginPath()
    for i in range(10):
        a = math.pi / 2 + i * math.pi / 5
        rr = r if i % 2 == 0 else r * 0.42
        px, py = x + rr * math.cos(a), (H - y) + rr * math.sin(a)
        (p.moveTo if i == 0 else p.lineTo)(px, py)
    p.close()
    fill(c, col); c.drawPath(p, stroke=0, fill=1)

def stripes(c, y, h=6):
    """The flag stripe band: red, white, navy."""
    third = h / 3
    for i, col in enumerate([RED, "#ffffff", NAVY]):
        fill(c, col); c.rect(0, H - y - third * (i + 1), W, third, stroke=0, fill=1)

PH_RATIO = 1624 / 750

def phone(c, name, x, y, ow, dark=False):
    pad = ow * 0.045
    w = ow - 2 * pad
    h = w * PH_RATIO
    oh = h + 2 * pad
    rrect(c, x + 5, y + 5, ow, oh, ow * 0.13, RED)
    rrect(c, x, y, ow, oh, ow * 0.13, "#061624" if dark else NAVY)
    img(c, name, x + pad, y + pad, w, h, ow * 0.095, focus=0)
    return oh

def phones(c, y, names, labels=None, ow=150, gap=26, dark=False):
    total = len(names) * ow + (len(names) - 1) * gap
    x = (W - total) / 2
    oh = 0
    for i, n in enumerate(names):
        oh = phone(c, n, x, y, ow, dark)
        if labels and labels[i]:
            lw = spaced_w(labels[i], "IS700", 7.5, 1.2)
            spaced(c, x + (ow - lw) / 2, y + oh + 20, labels[i], "IS700", 7.5, SOFT if dark else MUTED, 1.2)
        x += ow + gap
    return y + oh + (28 if labels else 8)

K = PH_RATIO * 0.91 + 0.09   # phone outer height per point of width

def trio(c, y, names, labels, avail, dark=False):
    """Three phones: a bigger one in the middle, the two side ones a little lower."""
    gap = 14
    total = 612 - 2 * 15                       # phones may use a bit of the side margins
    mid = min(206, avail / K)
    side = min((total - mid - 2 * gap) / 2, 174)
    drop = max(0, (mid - side) * K * 0.5)
    x0 = (W - (2 * side + mid + 2 * gap)) / 2
    xs = [x0, x0 + side + gap, x0 + side + gap + mid + gap]
    ws = [side, mid, side]
    ys = [y + drop, y, y + drop]
    bottom = 0
    for i in range(3):
        oh = phone(c, names[i], xs[i], ys[i], ws[i], dark)
        if labels and labels[i]:
            lw = spaced_w(labels[i], "IS700", 7.5, 1.2)
            spaced(c, xs[i] + (ws[i] - lw) / 2, ys[i] + oh + 20, labels[i], "IS700", 7.5, SOFT if dark else MUTED, 1.2)
        bottom = max(bottom, ys[i] + oh)
    return bottom + (28 if labels else 8)

def browser(c, name, x, y, w, ratio, dark=False, bar=14, focus=0):
    h = w / ratio
    rrect(c, x + 5, y + 5, w, h + bar, 8, RED)
    c.saveState()
    p = c.beginPath(); p.roundRect(x, H - y - h - bar, w, h + bar, 8); c.clipPath(p, stroke=0, fill=0)
    fill(c, NAVY); c.rect(x, H - y - h - bar, w, h + bar, stroke=0, fill=1)
    c.restoreState()
    for i in range(3):
        fill(c, "#7f93a8"); c.circle(x + 12 + i * 9, H - y - bar / 2, 2.4, stroke=0, fill=1)
    img(c, name, x + 1.5, y + bar, w - 3, h - 1.5, 0, focus=focus)
    c.setStrokeColor(HexColor(NAVY)); c.setLineWidth(1.5)
    c.roundRect(x, H - y - h - bar, w, h + bar, 8, stroke=1, fill=0)
    return y + h + bar + 5

def points(c, y, items, dark=False, x=M, width=CW, size=13.5, leading=18.5, gap=8):
    col = "#dbe4ee" if dark else INK2
    bcol = "#ffffff" if dark else NAVY
    for it in items:
        star(c, x + 5, y + 8.5, 5.2, RED)
        y = par(c, x + 18, y, it, size, leading, col, width - 18, boldcol=bcol) + gap
    return y

def chip(c, x, y, text, col=RED, tcol="#ffffff"):
    w = spaced_w(text, "IS700", 7.5, 1.3) + 14
    rrect(c, x, y, w, 15, 7.5, col)
    spaced(c, x + 7, y + 10.5, text, "IS700", 7.5, tcol, 1.3)
    return w

def footer(c, dark=False):
    col = "#7f93a8" if dark else MUTED
    spaced(c, M, 770, "AMERICAN FREEDOM SOFTBALL  |  YOUR NEW WEBSITE", "IS700", 6.8, col, 1.3)
    c.setFont("IS700", 7); fill(c, col); c.drawRightString(W - M, H - 770, str(PAGE[0]))

def start(c, bg, dark=False, foot=True, band=True):
    PAGE[0] += 1
    fill(c, bg); c.rect(0, 0, W, H, stroke=0, fill=1)
    if band:
        stripes(c, 0, 6)
    if foot:
        footer(c, dark)

def header(c, kicker, title, lede=None, dark=False, y=40, sample=False, tsize=27):
    kc = "#ff8f97" if dark else RED
    tc = "#ffffff" if dark else NAVY
    lc = "#dbe4ee" if dark else INK2
    star(c, M + 5, y + 4.5, 5.5, kc)
    spaced(c, M + 16, y + 8, kicker, "IS700", 8.5, kc, 2.0)
    if sample:
        chip(c, M + 16 + spaced_w(kicker, "IS700", 8.5, 2.0) + 10, y - 2.5, "SAMPLE NUMBERS", col=NAVY2 if not dark else "#ffffff", tcol="#ffffff" if not dark else NAVY)
    y += 22
    y = par(c, M, y, title.upper(), tsize, tsize * 1.08, tc, CW, font="RS900", bold="RS900")
    if lede:
        y = par(c, M, y + 8, lede, 14, 19.5, lc, CW, font="IS400", bold="IS700", boldcol=tc)
    return y

def measure_points(pts, width=CW, size=13.5, leading=18.5, gap=8):
    t = 0
    for it in pts:
        t += par(None, 0, 0, it, size, leading, INK, width - 18, draw=False) + gap
    return t

def feature(c, kicker, title, lede, media, pts, dark=False, sample=False, labels=None, note=None, fill=None, focus=0.3):
    start(c, NAVY if dark else PAPER, dark=dark)
    y = header(c, kicker, title, lede, dark=dark, sample=sample) + 18
    ph = measure_points(pts)
    if note:
        ph += par(None, 0, 0, note, 11.5, 15.5, INK, CW, draw=False) + 8
    limit = 752
    kind = media[0]
    if kind == "phones" and len(media[1]) == 3:
        y = trio(c, y, media[1], labels, limit - y - ph - 14 - (28 if labels else 8), dark)
    elif kind == "phones":
        names = media[1]
        gap = 40
        cap_w = (CW - (len(names) - 1) * gap) / len(names)
        avail = limit - y - ph - 14 - (28 if labels else 8)
        ow = min(cap_w, 225, avail / K)
        y = phones(c, y, names, labels, ow=ow, gap=gap, dark=dark)
    elif kind == "browser":
        name, ratio = media[1], media[2]
        avail = limit - y - ph - 24
        w = min(CW, (avail - 14) * ratio)
        x = M + (CW - w) / 2
        y = browser(c, name, x, y, w, ratio, dark=dark) + 6
    elif kind == "browser+phone":
        name, ratio, pname = media[1], media[2], media[3]
        avail = limit - y - ph - 24
        pw = 118
        w = CW - 40
        bh = w / ratio + 14
        if bh > avail:
            w = (avail - 14) * ratio; bh = avail
        y0 = y
        browser(c, name, M, y0, w, ratio, dark=dark)
        poh = (pw - 2 * pw * 0.045) * PH_RATIO + 2 * pw * 0.045
        phone(c, pname, M + CW - pw, y0 + bh - poh + 26, pw, dark)
        y = y0 + max(bh, bh + 26) + 10
    y += 10
    if note:
        y = par(c, M, y, note, 11.5, 15.5, SOFT if dark else MUTED, CW, font="IS500") + 8
    y = points(c, y, pts, dark=dark)
    if fill and 752 - y > 110:
        img(c, fill, M, y + 10, CW, 752 - y - 10, 12, focus=focus)   # a club photo fills what is left of the page
    if y > 760:
        print("OVERFLOW page", PAGE[0], kicker, round(y))
    c.showPage()

def browser_ratio(name):
    if have(name):
        w, h = Image.open(IMG + name).size
        return w / h
    return 2400 / 1520

# ------------------------------------------------------------------ pages
c = canvas.Canvas(OUT, pagesize=(W, H))
c.setTitle("American Freedom Softball: Your New Website")
c.setAuthor("Main Line Web Design")

# 1. Cover
start(c, NAVY, foot=False, band=False)
img(c, "cover.jpg", 0, 0, W, 430, focus=0.25)
stripes(c, 430, 9)
rrect(c, M, 340, 112, 128, 14, "#ffffff", stroke=NAVY, lw=2)
c.drawImage(IMG + "logo.png", M + 14, H - 340 - 116, 84, 84 * 348 / 300, mask="auto")
y = 492
star(c, M + 5, y + 4.5, 5.5, "#ff8f97")
spaced(c, M + 16, y + 8, "YOUR NEW WEBSITE", "IS700", 9, "#ff8f97", 2.2)
y = par(c, M, y + 24, "ONE HOME FOR ALL OF AMERICAN FREEDOM.", 38, 41, "#ffffff", CW, font="RS900", bold="RS900")
y = par(c, M, y + 12, "Every team, every player, every college commit, every coach and every event, built from your own posts and photos. Here is everything on it today, and what comes next.", 15, 21, "#dbe4ee", CW - 20)
spaced(c, M, 756, "MAIN LINE WEB DESIGN  |  DECEMBER 2026", "IS700", 8, "#ff8f97", 1.8)
c.showPage()

# 2. At a glance
start(c, PAPER)
y = header(c, "AT A GLANCE", "Built from what you already have.", "I took everything on your current site, your Facebook and your Instagram and rebuilt it into one site that works on a phone. It is live right now as a working sample.")
y += 22
stats = [("54", "TEAM PAGES"), ("618", "PLAYER PAGES"), ("275", "COLLEGE COMMITS"), ("43", "COACH PROFILES")]
bw = (CW - 3 * 12) / 4
for i, (n, l) in enumerate(stats):
    x = M + i * (bw + 12)
    rrect(c, x + 4, y + 4, bw, 86, 10, RED)
    rrect(c, x, y, bw, 86, 10, NAVY)
    c.setFont("RS900", 34); fill(c, "#ffffff"); c.drawCentredString(x + bw / 2, H - y - 46, n)
    lw = spaced_w(l, "IS700", 7.5, 1.3)
    spaced(c, x + (bw - lw) / 2, y + 68, l, "IS700", 7.5, "#ff8f97", 1.3)
y += 112
y = par(c, M, y, "**Who it is for**", 15, 20, NAVY, CW, bold="RS900")
y += 6
aud = [
    ("PARENTS", "Find the right team, tryout dates, fees, the handbook, the calendar and every game."),
    ("PLAYERS", "Her own page with her number, school, position and recruiting profile, plus the road to college."),
    ("COLLEGE COACHES", "Search players by grad year and position, and print a scout sheet for any showcase."),
    ("COACHES AND STAFF", "Practice plans, game day graphics, box scores by text, and an office for the director."),
]
cw2 = (CW - 14) / 2
for i, (k, t) in enumerate(aud):
    x = M + (i % 2) * (cw2 + 14)
    yy = y + (i // 2) * 92
    rrect(c, x, yy, cw2, 80, 10, CARD, stroke="#d9d4c9", lw=1)
    star(c, x + 16, yy + 18, 5, RED)
    spaced(c, x + 27, yy + 21.5, k, "IS700", 8.5, RED, 1.6)
    par(c, x + 14, yy + 32, t, 11.5, 15.5, INK2, cw2 - 28)
y += 2 * 92 + 10
rrect(c, M, y, CW, 96, 10, PAPER2)
yy = par(c, M + 16, y + 14, "**About the sample:** your teams, rosters, commits, coaches, schedules, fees and photos are real, taken from what you have posted. Scores, stats, store prices, combine numbers and the forms are **sample** so you can see how they work. Nothing is sent anywhere until we turn the real thing on.", 11.5, 16, INK2, CW - 32, boldcol=NAVY)
y += 112
spaced(c, M, y + 8, "SEE IT ON YOUR PHONE", "IS700", 8.5, RED, 2.0)
par(c, M, y + 16, "american-freedom-softball.vercel.app", 18, 22, NAVY, CW, font="RS700")
c.showPage()

# 3. Desktop
feature(c, "ON A COMPUTER", "Just as sharp on a big screen.",
        "Most families will open it on a phone, so every page was built for phones first. On a computer it opens up into a full site.",
        ("browser", "d-home.jpg", browser_ratio("d-home.jpg")),
        ["**The same site everywhere.** One address, no app to download, works on any phone, tablet or computer.",
         "**Your colors, your logo, your photos.** Navy, red and white with the flag stripe, and real AF pictures on every page."])

# 4. Home page
feature(c, "THE HOME PAGE", "Everyone knows where to go.",
        "The front page sends each visitor to what they came for in one tap.",
        ("phones", ["p-home-top.jpg", "p-home-doors.jpg", "p-home-tiles.jpg"]),
        ["**Start here doors** for parents, players, college coaches and coaches.",
         "**Next events across the top** so tryouts and open workouts are never missed.",
         "**Everything AF** in one grid of photo tiles: teams, recruiting, training, results, store and more."],
        labels=["TOP OF THE PAGE", "START HERE", "EVERYTHING AF"])

# 5. Teams
feature(c, "TEAMS", "All 54 teams, one tap away.",
        "Pick a region or an age and the list jumps right to it. Every team card opens its own page.",
        ("phones", ["p-teams.jpg", "p-teams-list.jpg", "p-team-top.jpg"]),
        ["**Nine regions** from Texas to Colorado, Nevada and Missouri, and every age from 8U to 18U.",
         "**Every team page** opens with a big photo, the age group and the team's numbers.",
         "**Find your team** tells a new family which age group their daughter plays in from her grad year."],
        labels=["TEAMS PAGE", "BY AGE GROUP", "A TEAM PAGE"])

# 6. Team page
feature(c, "TEAM PAGES", "A real home for every team.",
        "Parents and grandparents can follow one team all season without asking the coach.",
        ("phones", ["p-team-roster.jpg", "p-team-schedule.jpg"]),
        ["**The roster** as tiles. Tap any player to open her page.",
         "**The schedule** with date tiles and the tournament logos, so it reads like a real season.",
         "**Follow this team** lets a family sign up for updates on that one team."],
        labels=["ROSTER", "SCHEDULE"])

# 7. Player pages
feature(c, "PLAYER PAGES", "618 players, every one with her own page.",
        "Every rostered player gets a page she can send to a college coach.",
        ("phones", ["p-player-top.jpg", "p-player-more.jpg", "p-players.jpg"]),
        ["**Her number, position, grad year, hometown and high school** right at the top.",
         "**A recruiting profile** the family fills in: photo, video, GPA, test scores, skills numbers and a few lines in her own words.",
         "**The player board** lets a college coach search by grad year and position."],
        labels=["PLAYER PAGE", "HER PROFILE", "PLAYER BOARD"])

# 8. Commits
feature(c, "COLLEGE COMMITS", "275 commits. That sells the program.",
        "Every college commit you have posted, with faces, schools and years, is the best ad a travel club can have.",
        ("phones", ["p-commits.jpg", "p-pipeline.jpg"]),
        ["**Commit cards** with her school and her class, and her photo where AF has posted one.",
         "**Filter by division:** tap D1, D2, D3, NAIA or junior college.",
         "**The pipeline** shows the colleges that keep coming back to AF for players."],
        labels=["COMMITS", "THE PIPELINE"])

# 9. Scout sheets
feature(c, "FOR COLLEGE COACHES", "A scout sheet for every showcase.",
        "Pick an event and the site builds a printable list of every AF player who will be there: team, number, position and grad year.",
        ("browser+phone", "d-scout.jpg", browser_ratio("d-scout.jpg"), "p-showcases.jpg"),
        ["**Showcase finder** lists every event your teams are going to.",
         "**One tap prints it** or saves it as a PDF to hand to coaches at the field.",
         "**Always current:** change a roster and every scout sheet changes with it."], fill="field.jpg", focus=0.4)

# 10. Recruiting tools
feature(c, "RECRUITING", "The road to college, step by step.",
        "Families who have never been through recruiting get a plan for every year of high school.",
        ("phones", ["p-roadmap.jpg", "p-profile.jpg"]),
        ["**The road map** shows what to work on every year, from 7th grade to senior year.",
         "**My profile** lets a family build her recruiting page themselves with a family code.",
         "**Showcases and camps** link straight from the plan."],
        labels=["ROAD MAP", "MY PROFILE"])

# 11. Results
feature(c, "RESULTS", "Every final from GameChanger.",
        "After each game, the final and the inning by inning box score show up on the site. No live scoring to keep up with.",
        ("phones", ["p-scores.jpg", "p-scores-box.jpg"]),
        ["**Weekend results** for every AF team in one place, with wins and losses.",
         "**Tap a game** for the full box score.",
         "**On the team page too,** so each team's season adds up on its own."],
        labels=["WEEKEND RESULTS", "BOX SCORE"], sample=True)

# 12. Text in
feature(c, "TEXT IN THE BOX SCORE", "Coaches text a picture. The site does the rest.",
        "After the game, the coach texts a screenshot or PDF of the GameChanger box score. The site reads it and posts the final and every player's stats.",
        ("phones", ["p-textin-how.jpg", "p-textin-read.jpg", "p-stats.jpg"]),
        ["**No logins for coaches.** If they can text, they can post a score.",
         "**It reads the stats from the picture:** at bats, hits, runs, RBIs and pitching lines.",
         "**Season stats build themselves:** club leaders and team batting and pitching update every weekend."],
        labels=["HOW IT WORKS", "WHAT IT READ", "SEASON STATS"], sample=True)

# 13. Coaches
feature(c, "COACHES AND STAFF", "Put a face to every coach.",
        "Every coach, regional director and instructor has a profile, so families know who is coaching their daughter.",
        ("phones", ["p-coaches.jpg", "p-coach.jpg"]),
        ["**Coaches by age group and region,** plus the new coaches announced this fall.",
         "**Each profile** shows their role, their teams and region, and a way to send them a message.",
         "**One tap makes a welcome post** for a new coach, ready for Instagram."],
        labels=["COACHES", "A PROFILE"])

# 14. Tryouts and calendar
feature(c, "TRYOUTS AND THE CALENDAR", "Never miss a tryout again.",
        "Your real December events are already on it: the Open Hitting Workout on December 5 and Organizational Tryouts on December 13.",
        ("phones", ["p-tryouts.jpg", "p-calendar.jpg", "p-find.jpg"]),
        ["**Tryout sign up** that tells each player which session to come to, plus every regional director to call.",
         "**The calendar** shows every tournament from December to July, and adds it to your phone.",
         "**Find your team** turns a grad year into the right age group and teams."],
        labels=["TRYOUTS", "CALENDAR", "FIND YOUR TEAM"])

# 15. Parents
feature(c, "FOR PARENTS", "Answers before they have to ask.",
        "The parent guide is built from your own handbook, with your real fees and values.",
        ("phones", ["p-parents.jpg", "p-family.jpg", "p-doc.jpg"]),
        ["**Fees, values and FAQ** in plain words, right from your handbook.",
         "**The family hub** puts her team, next games, coaches, paperwork and dues in one place.",
         "**The handbook and team info** read like web pages instead of Google Docs."],
        labels=["PARENT GUIDE", "FAMILY HUB", "HANDBOOK"])

# 16. Training
feature(c, "TRAINING", "Book a lesson in two taps.",
        "Your instructors, their open times and a booking page, plus testing numbers families can follow.",
        ("phones", ["p-training.jpg", "p-booking.jpg", "p-combine.jpg"]),
        ["**Instructors** with photos and what they teach.",
         "**Lesson booking** shows open times for the next two weeks.",
         "**The combine** tracks exit velocity, pop time, home to first and 60 yard times, with leaderboards."],
        labels=["INSTRUCTORS", "BOOK A LESSON", "COMBINE"], sample=True)

# 17. Coach tools
feature(c, "COACH TOOLS", "Graphics and practice plans, built in.",
        "Coaches get tools that save them time every week.",
        ("phones", ["p-posts.jpg", "p-practice.jpg"]),
        ["**Post studio** makes game day, committed, MVP, new coach and event graphics in AF colors, ready to post.",
         "**The coach hub** has drills and a practice planner coaches can print or copy.",
         "**Linked from every team page** so coaches find them right away."],
        labels=["POST STUDIO", "COACH HUB"])

# 18. Store, fundraising, sponsors
feature(c, "STORE, FUNDRAISING AND SPONSORS", "Ways to bring money in.",
        "Gear, team fundraisers and sponsors all have a home on the site.",
        ("phones", ["p-store.jpg", "p-fundraise.jpg", "p-sponsor.jpg"]),
        ["**Team store** with AF gear, sizes and a cart.",
         "**A fundraiser page for every team** with a goal bar families can share.",
         "**Sponsors on every page,** with your real partners already in place and packages for new ones."],
        labels=["STORE", "FUNDRAISER", "SPONSORS"], sample=True)

# 19. Photos and social
feature(c, "PHOTOS AND SOCIAL", "Your best pictures, front and center.",
        "Real AF photos from your site and Facebook, plus your Instagram, Facebook and X on every page.",
        ("phones", ["p-photos.jpg", "p-photo-open.jpg", "p-footer.jpg"]),
        ["**Photo gallery** with a full screen viewer.",
         "**Social buttons** for Instagram, Facebook and X on every page.",
         "**A small, clean footer** with your partners' logos."],
        labels=["PHOTOS", "FULL SCREEN", "BOTTOM OF EVERY PAGE"])

# 20. Office
feature(c, "THE DIRECTOR'S OFFICE", "Everything that comes in, in one place.",
        "A private office for the director. Every form on the site lands here: tryout sign ups, lesson requests, sponsor questions and box scores.",
        ("browser+phone", "d-office.jpg", browser_ratio("d-office.jpg"), "p-office-inbox.jpg"),
        ["**Needs attention** shows what to handle first.",
         "**Tryout check in** with numbers for the day of tryouts.",
         "**All teams at a glance,** plus coach paperwork and a message box."], sample=True, fill="balls.jpg", focus=0.5)

# 21. Events, camps and the menu
feature(c, "EVENTS AND CAMPS", "Host your own events.",
        "AF hosted tournaments, camps and clinics each get a page with dates and sign up.",
        ("phones", ["p-host.jpg", "p-camps.jpg", "p-menu.jpg"]),
        ["**Hosted tournaments** with dates and a team entry form.",
         "**Camps and clinics** with sign up right on the page.",
         "**A simple menu** that reaches every page from any page."],
        labels=["HOST AN EVENT", "CAMPS", "THE MENU"], sample=True)

# 22. Checked
start(c, NAVY, dark=True)
y = header(c, "TESTED", "Checked page by page.", "Before you ever saw it, every page was opened and tested on a small phone, an iPhone, a tablet and a computer.", dark=True)
y += 26
facts = [("1,200+", "PAGE LOADS TESTED"), ("4", "SCREEN SIZES"), ("0", "ERRORS LEFT")]
bw = (CW - 2 * 14) / 3
for i, (n, l) in enumerate(facts):
    x = M + i * (bw + 14)
    rrect(c, x + 4, y + 4, bw, 92, 10, RED)
    rrect(c, x, y, bw, 92, 10, NAVY2)
    c.setFont("RS900", 36); fill(c, "#ffffff"); c.drawCentredString(x + bw / 2, H - y - 50, n)
    lw = spaced_w(l, "IS700", 7.5, 1.3)
    spaced(c, x + (bw - lw) / 2, y + 74, l, "IS700", 7.5, "#ff8f97", 1.3)
y += 124
y = points(c, y, [
    "**Every link and picture works.** All 1,205 links and every picture were checked.",
    "**Every form and tool was tried:** sign ups, lesson booking, the store, the text in box score, the office and family codes.",
    "**Fast.** Every page opened in under 1.5 seconds in testing, and pictures are sized for phones.",
    "**Cleaned up as it went.** Typos in towns and dates from the old site were fixed so it reads right.",
    "**Private until you say go.** Search engines are told to stay away from the sample.",
    "**Once it is live,** it joins the sites I check every 30 minutes, every day.",
], dark=True, size=13.5, leading=18.5, gap=10)
img(c, "pitcher.jpg", M, y + 10, CW, 752 - y - 10, 12, focus=0.35)
c.showPage()

# 23. InnerPro
start(c, PAPER)
y = header(c, "WORKS WITH INNERPRO", "Your app stays the hub.", "InnerPro runs registration, payments, schedules and team messages. The website is the front door: it shows off the program to new families, players and college coaches and sends them into the app.")
y += 26
bx_w = (CW - 60) / 2
bh = 224
for i, (k, t, items, col) in enumerate([
    ("THE WEBSITE", "What people see", ["Teams and rosters", "Player pages", "College commits", "Recruiting and scout sheets", "Results and stats", "Photos, coaches, tryouts"], NAVY),
    ("THE INNERPRO APP", "What families use", ["Registration", "Payments", "Schedules", "Team messages", "Everything inside the club"], RED),
]):
    x = M + i * (bx_w + 60)
    rrect(c, x + 5, y + 5, bx_w, bh, 12, RED if i == 0 else NAVY)
    rrect(c, x, y, bx_w, bh, 12, col)
    spaced(c, x + 18, y + 26, k, "IS700", 8.5, "#ffd2d5" if i == 0 else "#ffffff", 1.8)
    yy = par(c, x + 18, y + 36, t.upper(), 19, 22, "#ffffff", bx_w - 36, font="RS900", bold="RS900") + 14
    for it in items:
        star(c, x + 23, yy + 7, 4.5, "#ffffff")
        c.setFont("IS600", 12.5); fill(c, "#ffffff"); c.drawString(x + 34, H - yy - 11, it)
        yy += 23
# arrow between
ax = M + bx_w + 8
ay = y + bh / 2
fill(c, NAVY)
p = c.beginPath(); p.moveTo(ax, H - ay + 5); p.lineTo(ax + 32, H - ay + 5); p.lineTo(ax + 32, H - ay + 13); p.lineTo(ax + 44, H - ay); p.lineTo(ax + 32, H - ay - 13); p.lineTo(ax + 32, H - ay - 5); p.lineTo(ax, H - ay - 5); p.close()
c.drawPath(p, stroke=0, fill=1)
y += bh + 24
pw = 140
poh = phone(c, "p-app.jpg", W - M - pw, y, pw)
spaced(c, W - M - pw + (pw - spaced_w("THE AF APP PAGE", "IS700", 7.5, 1.2)) / 2, y + poh + 20, "THE AF APP PAGE", "IS700", 7.5, MUTED, 1.2)
yy = points(c, y + 2, [
    "**Register and Pay buttons open the AF app,** so families sign up and pay where they already do.",
    "**An AF app page** on the site explains what lives in the app: registration, payments, partner stores and recruiting tools.",
    "**If InnerPro can share schedules, rosters or results,** the site fills in on its own and nobody types anything twice.",
    "**I am talking with the InnerPro team** about the best way to connect the two.",
], width=CW - pw - 28)
if max(yy, y + poh + 26) > 760:
    print("OVERFLOW innerpro", round(yy), round(y + poh))
c.showPage()

# 24 and 25. What can be added
def ideas_page(kicker, title, lede, items, photo=None, ph_h=150, focus=0.3):
    start(c, PAPER)
    y = header(c, kicker, title, lede)
    y += 20
    if photo:
        img(c, photo, M, y, CW, ph_h, 12, focus=focus)
        y += ph_h + 18
    cw2 = (CW - 14) / 2
    rows = (len(items) + 1) // 2
    # size boxes to the tallest text in each row
    for r in range(rows):
        row = items[r * 2:r * 2 + 2]
        hts = [par(None, 0, 0, k.upper(), 13.5, 16, INK, cw2 - 28, font="RS900", bold="RS900", draw=False) + 7 + par(None, 0, 0, t, 11.5, 15.5, INK, cw2 - 28, draw=False) for k, t, _ in row]
        bh = 14 + max(hts) + 14
        for j, (k, t, tag) in enumerate(row):
            x = M + j * (cw2 + 14)
            rrect(c, x + 4, y + 4, cw2, bh, 10, RED)
            rrect(c, x, y, cw2, bh, 10, CARD, stroke=NAVY, lw=1.2)
            ty = par(c, x + 14, y + 14, k.upper(), 13.5, 16, NAVY, cw2 - 28, font="RS900", bold="RS900")
            par(c, x + 14, ty + 7, t, 11.5, 15.5, INK2, cw2 - 28)
            if tag:
                tw = spaced_w(tag, "IS700", 6.8, 1.1) + 12
                rrect(c, x + cw2 - tw - 10, y - 7, tw, 14, 7, NAVY)
                spaced(c, x + cw2 - tw - 4, y + 2.8, tag, "IS700", 6.8, "#ffffff", 1.1)
        y += bh + 16
    if y > 760:
        print("OVERFLOW page", PAGE[0], kicker, round(y))
    c.showPage()

ideas_page("WHAT CAN BE ADDED", "More it can do for AF.",
    "These are already built for other clubs, leagues and tournament companies, and most are running today. Any of them can be turned on for American Freedom.",
    [("Real box scores by text", "Coaches text the GameChanger box score and it posts for real, with every player's stats.", "BUILT"),
     ("Emails to every parent", "Send a note to all parents, one team or one age group, with a coach version for each team.", "RUNNING NOW"),
     ("Text alerts", "Tryout reminders, rainouts and schedule changes sent by text to families who sign up.", "BUILT"),
     ("Edit it from your phone", "Change pictures, prices, flyers and event notes yourself. No waiting on anyone.", "RUNNING NOW"),
     ("Run your own tournaments", "Schedules, brackets, standings, team points and rainout calls for events AF hosts.", "RUNNING NOW"),
     ("Champion and game day posts", "Finished results turn into graphics ready for Instagram and Facebook.", "RUNNING NOW")],
    photo="next.jpg", ph_h=190, focus=0.25)

ideas_page("AND MORE", "Ideas for next season.",
    "Some of these are running for other clients today, and some we would build new for AF once the site is live.",
    [("Gate and volunteer crew", "Sign up for shifts at AF hosted events, clock in and out, and get reminder texts.", "RUNNING NOW"),
     ("A real team store", "Families order gear on the site and it ships to their home.", "RUNNING NOW"),
     ("Stats from GameChanger", "Season stats pulled from your GameChanger teams, with the club's OK and access.", None),
     ("Alumni and where they are now", "Former AF players at college, with updates the club can share.", None),
     ("Your own web address", "Move americanfreedomsoftball.org over so the new site opens at the address families know.", None),
     ("Spam protection", "A quiet bot check on every form so the director's inbox only gets real people.", "BUILT")],
    photo="hitter.jpg", ph_h=190, focus=0.3)

# 26. Next steps
start(c, NAVY, dark=True)
img(c, "club.jpg", 0, 6, W, 250, focus=0.45)
y = 280
star(c, M + 5, y + 4.5, 5.5, "#ff8f97")
spaced(c, M + 16, y + 8, "NEXT STEPS", "IS700", 8.5, "#ff8f97", 2.0)
y = par(c, M, y + 22, "HOW WE GET IT LIVE.", 27, 29, "#ffffff", CW, font="RS900", bold="RS900")
y += 18
steps = [
    ("1", "Walk through it together", "A quick Zoom where I show you every page and you tell me what to change."),
    ("2", "Send me the latest", "Your current coaches and rosters. Some pages on the old site go back to 2022, and the new site will only be as fresh as what it is given."),
    ("3", "Connect InnerPro", "Register and Pay buttons go to your app, and we share data where InnerPro allows it."),
    ("4", "Go live at your address", "americanfreedomsoftball.org opens the new site, and I keep it updated and checked."),
]
for n, k, t in steps:
    rrect(c, M + 3, y + 3, 34, 34, 17, RED)
    rrect(c, M, y, 34, 34, 17, "#ffffff")
    c.setFont("RS900", 17); fill(c, NAVY); c.drawCentredString(M + 17, H - y - 23.5, n)
    yy = par(c, M + 50, y + 2, k, 14.5, 18, "#ffffff", CW - 50, font="IS700")
    yy = par(c, M + 50, yy + 2, t, 12, 16, "#dbe4ee", CW - 50)
    y = max(yy, y + 34) + 14
y += 8
c.setStrokeColor(HexColor("#2f5576")); c.setLineWidth(1); c.line(M, H - y, W - M, H - y)
y += 20
par(c, M, y, "Adam Miller", 17, 21, "#ffffff", CW, font="RS900")
par(c, M, y + 24, "Main Line Web Design  |  adam@mainline-webdesign.com", 12, 16, "#dbe4ee", CW)
y = par(c, M, y + 52, "I build custom sites for youth sports: the top tournament provider in Texas, the second largest Little League in the world, a Little League district with more than 10,000 players, and travel clubs from New York to Texas.", 12, 16.5, "#9fb3c7", CW)
if y > 760:
    print("OVERFLOW last page", round(y))
c.showPage()

c.save()
print("pages", PAGE[0], "->", OUT)
if MISSING:
    print("missing images:", ", ".join(MISSING))
