"""Turn the USSSA pull (empire-fall.json) into empire/js/fall-2026.js: only what the pages draw."""
import json, re, sys

src, dst = sys.argv[1], sys.argv[2]
data = json.load(open(src))
W = lambda s: re.sub(r"\s+", " ", s or "").strip()


def t12(hhmm):
    h, m = [int(x) for x in hhmm.split(":")[:2]]
    return "%d:%02d %s" % ((h % 12) or 12, m, "PM" if h >= 12 else "AM")


def place(s):
    s = re.sub(r"\s+", " ", s or "").strip().title().replace(" & ", " and ")
    return s.replace(", Ny", ", NY")


out = []
for e in data:
    ev = {"id": "u" + str(e["id"]), "name": e["name"].replace("The Few, The Proud", "The Few The Proud"),
          "start": e["start"], "end": e["end"], "place": place(e["info"].get("location")), "divs": []}
    for v in e["divs"]:
        names = {}
        for p in v["pools"]:
            for g in p["games"]:
                for t in (g["firstTeam"], g["secondTeam"]):
                    names[W(t).upper()] = W(t)
            for r in p["standings"]:
                names[W(r["team"]).upper()] = W(r["team"])
        for t in (v["results"] or {}).get("topTeams", []):
            names.setdefault(W(t["team"]).upper(), W(t["team"]))

        def nm(s):
            if not s:
                return ""
            s = W(re.sub(r"^#\d+\s+", "", s.strip()))
            return names.get(s.upper(), s)

        pools = []
        for p in v["pools"]:
            games = []
            for g in p["games"]:
                dt = g.get("datetime") or ""
                games.append([dt[:10], t12(dt[11:16]) if len(dt) >= 16 else "", g.get("field") or "",
                              W(g["firstTeam"]), g["firstScore"], W(g["secondTeam"]), g["secondScore"]])
            st = [[W(r["team"]), r["wins"], r["losses"], r["ties"]] for r in sorted(p["standings"], key=lambda r: (r["place"] or 99))]
            pools.append({"p": p["pool"] or "A", "st": st, "g": games})
        brs = []
        for b in v["brackets"]:
            gs = []
            for g in b["parsed"]["games"]:
                lab = lambda x: x if re.match(r"^[WL]G-\d+$", x or "") else nm(x)
                gs.append([g["g"], lab(g["away"]), lab(g["home"]), g.get("away_score"), g.get("home_score"), 1 if g.get("done") else 0,
                           g.get("date") or "", t12(g["time"]) if g.get("time") else "", g.get("field") or "",
                           nm(g.get("away_team") or ""), nm(g.get("home_team") or "")])
            brs.append({"n": b["name"], "g": gs})
        top = [nm(t["team"]) for t in sorted((v["results"] or {}).get("topTeams", []), key=lambda t: t["place"])][:3]
        ev["divs"].append({"age": v["age"] + "U", "label": v["age"] + "U " + v["cls"], "pools": pools, "br": brs, "top": top})
    out.append(ev)

js = ("/* Real fall 2026 results for every Empire Express team at Island Fastpitch tournaments, read from the public USSSA\n"
      "   tournament pages on 2026-12-03 (pools, pool games, standings, brackets and final placings). Nothing here is made up.\n"
      "   Generated file: rebuild it rather than editing by hand. */\n"
      "window.EMPIRE_FALL = " + json.dumps({"pulled": "2026-12-03", "events": out}, separators=(",", ":"), ensure_ascii=False) + ";\n")
open(dst, "w").write(js)
print(len(js), "bytes,", len(out), "events")
