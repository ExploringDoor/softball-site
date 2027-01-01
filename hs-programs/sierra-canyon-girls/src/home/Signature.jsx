// THE ONE SECTION ONLY THIS PROGRAM HAS: five state titles in three divisions, each one a step
// up, all under one coach. The words are in site.climb, the titles are read from titles.js
// (level "state"), so the steps always match the Championships page. It leaves itself out
// when there is no state title.
import { site } from "../data/site";
import { headCoach } from "../data/coaches";
import { Section, Buttons, whole } from "../shared/ui";
import { Figure } from "../shared/photos";
import { titlesOf, fmtDay, lastName } from "../lib/derive";

export default function Signature({ className = "", photo = true }) {
  const c = site.climb, won = titlesOf("state");
  if (!c || !won.length) return null;
  const steps = c.steps.map((s, k) => ({ ...s, k, titles: won.filter((t) => t.cls === s.cls) })).filter((s) => s.titles.length);
  const shot = photo ? won.flatMap((t) => t.photos || []).find((p) => p && p.src) : null;
  return (
    <Section kicker={c.kicker} title={c.title} className={`climb ${className}`}>
      <div className={`climb-in${shot ? " has-photo" : ""}`}>
        <div>
          <p className="lede">{whole(c.text)}</p>
          <ol className="climb-steps">
            {steps.map((s) => (
              <li className="climb-step" key={s.cls} style={{ "--k": s.k }}>
                <h3 className="h3">{s.label}</h3>
                <ul>
                  {s.titles.map((t) => (
                    <li key={t.year}>
                      <b>{t.year}</b>
                      <span>{t.score} over {t.opponent}{t.date ? `, ${fmtDay(t.date, { month: "long", day: "numeric" })}` : ""}</span>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
          <Buttons plain small items={[["Every championship", "/championships"], [`Coach ${lastName(headCoach.name)}`, "/coach"]]} />
        </div>
        {shot && <Figure p={shot} tall={460} />}
      </div>
    </Section>
  );
}
