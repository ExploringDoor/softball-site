// Game alerts sign up (sample form). Nothing is sent or saved.
import { useState } from "react";
import { site } from "../data/site";
import { PageHead, Section, Sample } from "../shared/ui";
import { nextGame, fmt, fmtTime, versus, pageOn } from "../lib/derive";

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
  const ng = nextGame();
  const picked = KINDS.filter(([k]) => on[k]);
  const submit = (e) => {
    e.preventDefault();
    const ok = f.how === "text" ? f.to.replace(/\D/g, "").length >= 10 : /^\S+@\S+\.\S+$/.test(f.to);
    if (!f.name.trim() || !ok || !picked.length) { setState("err"); return; }
    setState("done");
  };
  return (
    <>
      <PageHead id="alerts" kicker="Team room" title="Game Alerts" sub={"Schedule changes and " + site.mascot + " scores, sent straight to your phone."} />
      <Section narrow>
        {state === "done" ? (
          <>
            <div className="kicker">Sample confirmation</div>
            <h2 className="h2" style={{ margin: "8px 0 14px" }}>You would be on the list</h2>
            <p className="note">This is a sample site, so nothing was sent or saved and you will not get any messages. On a live site you would get a welcome {f.how === "text" ? "text" : "email"} now, and every alert has a one tap way to stop.</p>
            <div className="rows" style={{ marginTop: 20 }}>{picked.map(([k, t]) => <div className="row" key={k}><div className="row-main"><div className="row-title">{t}</div></div><div className="row-end small-end">{f.how === "text" ? "By text" : "By email"}</div></div>)}</div>
            <div className="btn-row"><button className="btn btn-line" onClick={() => setState("")}>Change my choices</button></div>
          </>
        ) : (
          <form onSubmit={submit} noValidate>
            <h2 className="h2" style={{ marginBottom: 6 }}>What do you want to hear about? <Sample /></h2>
            <div className="rows" style={{ marginTop: 14 }}>
              {KINDS.map(([k, t, d]) => (
                <label className={"row pickrow" + (on[k] ? " on" : "")} key={k}>
                  <input type="checkbox" checked={!!on[k]} onChange={(e) => setOn({ ...on, [k]: e.target.checked })} />
                  <div className="row-main"><div className="row-title">{t}</div><div className="row-meta">{d}</div></div>
                </label>
              ))}
            </div>
            <div className="field-row" style={{ marginTop: 10 }}>
              <label className="field"><span>Your name</span><input value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} autoComplete="off" /></label>
              <label className="field"><span>Send them by</span><select value={f.how} onChange={(e) => setF({ ...f, how: e.target.value, to: "" })}><option value="text">Text message</option><option value="email">Email</option></select></label>
            </div>
            <label className="field"><span>{f.how === "text" ? "Mobile number" : "Email address"}</span><input value={f.to} onChange={(e) => setF({ ...f, to: e.target.value })} type={f.how === "text" ? "tel" : "email"} autoComplete="off" /></label>
            {state === "err" && <p className="note" role="alert">Pick at least one alert, and add your name and a {f.how === "text" ? "ten digit mobile number" : "full email address"}.</p>}
            <div className="btn-row"><button className="btn" type="submit">Sign me up</button></div>
            <p className="sample-line"><Sample /> This form shows how alerts work. Nothing typed here is sent, saved or used.</p>
          </form>
        )}
      </Section>
      {ng && (
        <Section narrow title="What an alert looks like">
          <div className="bubble"><b>{site.name}</b>Game day: {versus(ng)} {ng.opp}, {fmt(ng.iso, { weekday: "long" })} {ng.tbd ? "time TBA" : fmtTime(ng.iso)}. Reply STOP to end.</div>
          <div className="btn-row">{pageOn("schedule") && <a className="btn btn-line" href="/schedule">Schedule</a>}{pageOn("follow") && <a className="btn btn-line" href="/follow">Social accounts</a>}</div>
        </Section>
      )}
    </>
  );
}
