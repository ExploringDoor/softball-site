// THE SIGNATURE: the run only this program has. Nine straight state finals, 1949 to 1957, with six
// titles in a row inside them, drawn as one row of years. Then the two runs of four county titles,
// 2008 to 2011 and 2023 to 2026, final by final. The facts are read from titles.js and playoffs.js.
import { titles } from "../data/titles";
import { postseason } from "../data/playoffs";
import { Section, Buttons } from "../shared/ui";
import { Figure } from "../shared/photos";
import { sets } from "../data/albums";

const YEARS = [1949, 1950, 1951, 1952, 1953, 1954, 1955, 1956, 1957];
const FOURS = [[2008, 2009, 2010, 2011], [2023, 2024, 2025, 2026]];

export default function Signature({ className = "paper", boards = false }) {
  const state = new Set(titles.filter((t) => t.level === "state").map((t) => t.year));
  const final = (y) => postseason.find((g) => g.year === y && g.round === "State final");
  const county = (y) => titles.find((t) => t.level === "county" && t.year === y);
  if (!YEARS.every(final)) return null;
  const won = ["no", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine"][YEARS.filter((y) => state.has(y)).length];
  const board = boards ? (sets.find((s) => s.id === "boards") || {}).photos || [] : [];
  return (
    <Section className={`${className} sig`} kicker="1949 to 1957" title="Nine straight state finals, six titles in a row">
      <p className="sig-lede">From 1949 to 1957 Prep played for the Non-Public A state title every year and won it {won} times, six of them in a row from 1951 to 1956. An eighth title came in 1959.</p>
      <ol className="sig-run">
        {YEARS.map((y) => {
          const g = final(y), w = state.has(y);
          return (
            <li key={y} className={w ? "won" : "lost"}>
              <b>{y}</b>
              <span>{w ? "Champions" : "Finalist"}</span>
              <small>{g.us != null ? `${g.us}-${g.them} ` : ""}{w ? "over" : "lost to"} {g.opp}</small>
            </li>
          );
        })}
      </ol>
      <div className="sig-fours">
        {FOURS.map((run) => (
          <div key={run[0]}>
            <h3 className="h3">County champions, {run[0]} to {run[3]}</h3>
            <div className="rows">
              {run.map((y) => {
                const t = county(y);
                return t ? (
                  <a className="row" key={y} href={`/season-${t.season}`}>
                    <span className="rec-val small">{y}</span>
                    <span className="row-main"><span className="row-title">{t.score ? `${t.score} over ${t.opponent}` : "County champions"}</span>{t.coach && <span className="row-meta">Coach {t.coach}{t.record ? `, ${t.record}` : ""}</span>}</span>
                  </a>
                ) : null;
              })}
            </div>
          </div>
        ))}
      </div>
      {board.length > 0 && <div className="sig-boards">{board.map((p) => <Figure key={p.src} p={p} />)}</div>}
      {!boards && <Buttons plain small items={[["Every championship", "/championships"], ["Every playoff game", "/playoffs"]]} />}
    </Section>
  );
}
