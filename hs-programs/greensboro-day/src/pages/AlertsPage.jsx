// Game alerts sign up (sample form). Nothing is sent or saved.
import { useState } from "react";
import { site } from "../data/site";
import { PageHead, Section, Sample, SampleLine, Fld, toFirstBad, More } from "../shared/ui";
import { nextGame, fmt, fmtTime, versus } from "../lib/derive";

const KINDS = [
  ["changes", "Schedule changes", "A new time, a new gym or a postponement, the moment it is posted."],
  ["finals", "Final scores", "The score a few minutes after the horn."],
  ["gameday", "Game day reminder", "The morning of every game: time, place and where to watch."],
  ["news", "Program news", "Camps, tryouts, banquets and the team store."],
];

export default function AlertsPage() {
  const [f, setF] = useState({ name: "", how: "text", to: "" });
  const [on, setOn] = useState({ changes: true, finals: true, gameday: false, news: false });
  const [state, setState] = useState("");
  const ng = nextGame(), picked = KINDS.filter(([k]) => on[k]), text = f.how === "text";
  const reach = text ? f.to.replace(/\D/g, "").length >= 10 : /^\S+@\S+\.\S+$/.test(f.to);
  const gaps = { name: !f.name.trim() && "Add your name.", to: !reach && (text ? "Add a ten digit mobile number." : "Add your full email address.") };
  const open = !picked.length || !!gaps.name || !!gaps.to, bad = state === "err" ? gaps : {};
  const submit = (e) => {
    e.preventDefault();
    setState(open ? "err" : "done");
    if (open) toFirstBad(e.currentTarget);
  };
  return (
    <>
      <PageHead id="alerts" kicker="Team room" title="Game Alerts" sub={`Schedule changes and ${site.mascot} scores, sent straight to your phone.`} />
      <Section narrow>
        {state === "done" ? (
          <>
            <h2 className="h2">You would be on the list</h2>
            <p className="note">This is a sample site, so nothing was sent or saved and you will not get any messages. On a live site you would get a welcome {text ? "text" : "email"} now, and every alert has a one tap way to stop.</p>
            <div className="rows" style={{ marginTop: 20 }}>
              {picked.map(([k, t]) => <div className="row" key={k}><div className="row-main"><div className="row-title">{t}</div></div><span className="row-end small">{text ? "By text" : "By email"}</span></div>)}
            </div>
            <div className="btn-row"><button type="button" className="btn btn-line" onClick={() => setState("")}>Change my choices</button></div>
          </>
        ) : (
          <form onSubmit={submit} noValidate>
            <h2 className="h2 list-head">What do you want to hear about? <Sample /></h2>
            <div className="rows">
              {KINDS.map(([k, t, d]) => (
                <label className={`row pickrow${on[k] ? " on" : ""}`} key={k}>
                  <input type="checkbox" checked={!!on[k]} onChange={(e) => setOn({ ...on, [k]: e.target.checked })} />
                  <div className="row-main"><div className="row-title">{t}</div><div className="row-meta">{d}</div></div>
                </label>
              ))}
            </div>
            <div className="fld-row">
              <Fld label="Your name" bad={bad.name}><input value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} autoComplete="off" /></Fld>
              <Fld label="Send them by"><select value={f.how} onChange={(e) => setF({ ...f, how: e.target.value, to: "" })}><option value="text">Text message</option><option value="email">Email</option></select></Fld>
            </div>
            <Fld label={text ? "Mobile number" : "Email address"} bad={bad.to}><input value={f.to} onChange={(e) => setF({ ...f, to: e.target.value })} type={text ? "tel" : "email"} autoComplete="off" /></Fld>
            {state === "err" && open && <p className="err" role="alert">{picked.length ? "Fill in the marked fields and try again." : "Pick at least one alert."}</p>}
            <div className="btn-row"><button className="btn" type="submit">Sign me up</button></div>
            <SampleLine>This form shows how alerts work. Nothing typed here is sent, saved or used.</SampleLine>
          </form>
        )}
      </Section>
      {ng && (
        <Section narrow title="What an alert looks like">
          <div className="bubble"><b>{site.name}</b>Game day: {versus(ng)} {ng.opp}, {fmt(ng.iso, { weekday: "long" })} {ng.tbd ? "time TBA" : fmtTime(ng.iso)}. Reply STOP to end.</div>
        </Section>
      )}
      <More items={[["Schedule", "/schedule"], ["Social accounts", "/follow"], ["Team room", "/teamroom"], ["News", "/news"]]} />
    </>
  );
}
