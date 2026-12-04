// Pull every Island fall 2026 division that had an Empire Express team in it.
// Read only: public USSSA game center data, the same calls Island's site makes.
import { fetchEvent, fetchContent } from "/Users/AdamMiller/Desktop/league-platform/lib/usssa";
import { parseBracket } from "/Users/AdamMiller/Desktop/league-platform/lib/usssa-bracket";
import { writeFileSync, readFileSync } from "node:fs";

const evs = JSON.parse(readFileSync("/Users/AdamMiller/Desktop/league-platform/app/tournaments/island-fall-2026.json", "utf8"));
const list = Array.isArray(evs) ? evs : evs.events;
const isEmp = (n: string) => /empire express/i.test(n || "");

async function main() {
  const out: any[] = [];
  for (const e of list) {
    const ev = await fetchEvent(String(e.usssa_event));
    if (ev.kind !== "ok") { console.error("skip", e.name, ev.kind); continue; }
    const divs: any[] = [];
    for (const d of ev.event.divisions) {
      const pools: any[] = []; const brackets: any[] = []; let results: any = null;
      for (const o of d.options) {
        const c: any = await fetchContent(String(e.usssa_event), d.divisionID, o);
        if (c.kind === "schedule") pools.push(...c.pools);
        else if (c.kind === "bracket") {
          brackets.push({ name: o.name, format: o.format, html: c.html, style: c.style });
        } else if (c.kind === "results") results = c.results;
        else if (c.kind === "unreachable") console.error("UNREACHABLE", e.name, d.age, d.cls, o.name);
      }
      for (const b of brackets) { b.parsed = parseBracket(b.html, b.style, { year: 2026, division: `${d.age}U ${d.cls}`, results }); delete b.html; delete b.style; }
      const blob = JSON.stringify({ pools, brackets, results });
      if (!isEmp(blob)) continue;
      divs.push({ age: d.age, cls: d.cls, pools, brackets, results });
    }
    console.error(e.name, "divisions with Empire:", divs.length);
    if (divs.length) out.push({ id: e.usssa_event, name: e.name, start: e.start, end: e.end, info: ev.event.info, divs });
  }
  writeFileSync(process.argv[2], JSON.stringify(out, null, 1));
}
main();
