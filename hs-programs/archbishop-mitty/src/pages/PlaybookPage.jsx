// Team Playbook (sample): the sign in screen, then a demo of the study screen
// with generic whiteboard diagrams. No real plays. Nothing is checked or saved.
import { useRef, useState } from "react";
import { site } from "../data/site";
import { PageHead, Section, Sample, SampleLine, Source, Logo, More, Fld, toFirstBad } from "../shared/ui";

// Half court, basket at the top. 300 wide, 280 tall.
const SPOTS = { top: [150, 222], rw: [248, 160], lw: [52, 160], rc: [272, 50], lc: [28, 50], rb: [190, 72], lb: [110, 72], re: [190, 128], le: [110, 128], hi: [150, 150], rim: [150, 40], in: [118, 6] };
const at = (k) => (Array.isArray(k) ? k : SPOTS[k]);

// Generic teaching actions every team runs. kind: pass, cut, dribble or screen.
const PLAYS = [
  { name: "Give and go", tag: "Half court", steps: [
    { say: "1 passes to 2 on the wing.", pos: { 1: "top", 2: "rw", 3: "lw", 4: "rb", 5: "lb" }, moves: [["pass", "top", "rw"]] },
    { say: "1 cuts hard to the rim. 2 hits the cutter. 3 fills the top.", pos: { 1: "top", 2: "rw", 3: "lw", 4: "rb", 5: "lb" }, ball: 2, moves: [["cut", "top", "rim"], ["pass", "rw", [158, 52]], ["cut", "lw", [140, 215]], ["cut", "rb", "rc"]] },
  ]},
  { name: "High ball screen", tag: "Half court", steps: [
    { say: "5 comes up from the block and sets a screen for 1.", pos: { 1: "top", 2: "rc", 3: "lc", 4: "rb", 5: "lb" }, moves: [["screen", "lb", [128, 206]]] },
    { say: "1 drives off the screen. 5 rolls to the rim. 4 lifts to the elbow.", pos: { 1: "top", 2: "rc", 3: "lc", 4: "rb", 5: [128, 206] }, moves: [["dribble", "top", [92, 150]], ["cut", [128, 206], [140, 70]], ["cut", "rb", "re"]] },
  ]},
  { name: "Box, baseline inbounds", tag: "Out of bounds", steps: [
    { say: "Start in a box. 3 has the ball out of bounds.", pos: { 1: "re", 2: "le", 3: "in", 4: "rb", 5: "lb" }, ball: 3, moves: [] },
    { say: "5 screens across for 4. 2 screens down for 5. 1 pops to the top as the safety.", pos: { 1: "re", 2: "le", 3: "in", 4: "rb", 5: "lb" }, ball: 3, moves: [["screen", "lb", [176, 78]], ["cut", "rb", [112, 44]], ["screen", "le", [112, 96]], ["cut", "re", "top"], ["pass", "in", [112, 40]]] },
  ]},
];

function zigzag([x1, y1], [x2, y2]) {
  const n = 7, dx = (x2 - x1) / n, dy = (y2 - y1) / n, len = Math.hypot(dx, dy) || 1, nx = (-dy / len) * 5, ny = (dx / len) * 5;
  let d = `M${x1} ${y1}`;
  for (let i = 1; i < n; i++) d += ` L${(x1 + dx * i + (i % 2 ? nx : -nx)).toFixed(1)} ${(y1 + dy * i + (i % 2 ? ny : -ny)).toFixed(1)}`;
  return `${d} L${x2} ${y2}`;
}
// Stop a line short of its end so the arrow head does not sit under a player.
function trim(a, b, by = 13) {
  const dx = b[0] - a[0], dy = b[1] - a[1], len = Math.hypot(dx, dy) || 1;
  return [b[0] - (dx / len) * by, b[1] - (dy / len) * by];
}

function Board({ step }) {
  const ball = step.ball || 1;
  return (
    <svg className="court deep" viewBox="0 0 300 280" role="img" aria-label={step.say}>
      <defs>
        <marker id="arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 10 5 0 10z" fill="currentColor" /></marker>
        <marker id="bar" viewBox="0 0 4 14" refX="2" refY="7" markerWidth="4" markerHeight="14" orient="auto"><rect width="4" height="14" fill="currentColor" /></marker>
      </defs>
      <g className="court-lines" fill="none">
        <rect x="6" y="14" width="288" height="260" />
        <rect x="102" y="14" width="96" height="114" />
        <path d="M102 128a48 48 0 0 0 96 0" />
        <path d="M30 14v42a120 132 0 0 0 240 0V14" />
        <line x1="132" y1="30" x2="168" y2="30" /><circle cx="150" cy="40" r="7" />
      </g>
      <g className="court-moves" fill="none">
        {step.moves.map(([kind, from, to], i) => {
          const a = at(from), b = trim(a, at(to), kind === "screen" ? 4 : 12);
          if (kind === "dribble") return <path key={i} d={zigzag(a, b)} markerEnd="url(#arr)" />;
          return <line key={i} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} strokeDasharray={kind === "pass" ? "6 6" : undefined} markerEnd={kind === "screen" ? "url(#bar)" : "url(#arr)"} />;
        })}
      </g>
      {Object.entries(step.pos).map(([n, spot]) => {
        const [x, y] = at(spot);
        return (
          <g key={n} className={`court-p${Number(n) === ball ? " ball" : ""}`}>
            <circle cx={x} cy={y} r="12" />
            <text x={x} y={y + 4.5} textAnchor="middle">{n}</text>
          </g>
        );
      })}
    </svg>
  );
}

export default function PlaybookPage() {
  const [inside, setInside] = useState(false);
  const [code, setCode] = useState("");
  const [play, setPlay] = useState(0);
  const [step, setStep] = useState(0);
  const [empty, setEmpty] = useState(false);
  // Any code opens the demo, no code asks for one.
  const signIn = (e) => { e.preventDefault(); setEmpty(!code.trim()); if (code.trim()) setInside(true); else toFirstBad(e.currentTarget); };
  const p = PLAYS[play], top = useRef(null);
  // On a phone the list stands under the board, so the board comes back into view.
  const pick = (i) => { setPlay(i); setStep(0); top.current.scrollIntoView({ block: "nearest", behavior: "smooth" }); };
  return (
    <>
      <PageHead id="playbook" kicker="Team room" title="Team Playbook" sub={`Where the ${site.mascot} study. Every player signs in with a code of their own.`} />
      {!inside ? (
        <Section narrow>
          <div className="signin">
            <Logo />
            <div>
              <h2 className="h2">Sign in <Sample /></h2>
              <form onSubmit={signIn} noValidate>
                <Fld label="Your player code" bad={empty && !code.trim() && "Type any code to open the demo."}><input value={code} onChange={(e) => setCode(e.target.value)} placeholder="Six letters or numbers" autoComplete="off" maxLength={12} /></Fld>
                <div className="btn-row"><button className="btn" type="submit">Open the demo playbook</button></div>
              </form>
              <SampleLine>This is a demo. Any code opens it, nothing is checked or saved, and the plays inside are generic teaching diagrams, not this team's plays.</SampleLine>
            </div>
          </div>
        </Section>
      ) : (
        <Section>
          <div className="sec-head court-top" ref={top}>
            <h2 className="h2">{p.name} <Sample /></h2>
            <button type="button" className="btn btn-line btn-sm" onClick={() => setInside(false)}>Sign out</button>
          </div>
          <div className="playbook">
            <div>
              <Board step={p.steps[step]} />
              <div className="court-ctl">
                <button type="button" className="btn btn-line btn-sm" disabled={step === 0} onClick={() => setStep(step - 1)}>Back</button>
                <span className="label">Step {step + 1} of {p.steps.length}</span>
                <button type="button" className="btn btn-sm" disabled={step === p.steps.length - 1} onClick={() => setStep(step + 1)}>Next</button>
              </div>
              <p className="court-say">{p.steps[step].say}</p>
              <Source>Solid line: cut. Dashed line: pass. Zigzag: dribble. Flat end: screen. The filled circle has the ball.</Source>
            </div>
            <div>
              <div className="rows">
                {PLAYS.map((pl, i) => (
                  <button type="button" className={`row playrow${i === play ? " on" : ""}`} key={pl.name} onClick={() => pick(i)} aria-pressed={i === play}>
                    <span className="row-main"><span className="row-title">{pl.name}</span><span className="row-meta">{pl.tag}, {pl.steps.length} steps</span></span>
                    <span className="row-end small">{i === play ? "Open" : "Study"}</span>
                  </button>
                ))}
              </div>
              <h3 className="h3 sub-head">What the real one holds</h3>
              <ul className="plain">
                <li>Every set, press break and inbounds play, drawn step by step.</li>
                <li>The game plan and scouting notes for the next opponent.</li>
                <li>Film links and practice plans from the coaches.</li>
                <li>A list for the staff of who has opened what before game day.</li>
              </ul>
            </div>
          </div>
        </Section>
      )}
      <More items={[["Team room", "/teamroom"], [site.statsName, "/stats"], ["Game alerts", "/alerts"], ["Roster", "/roster"]]} />
    </>
  );
}
