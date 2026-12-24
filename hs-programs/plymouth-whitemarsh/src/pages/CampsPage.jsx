// Camps and clinics with a sample sign up: pick sessions, see the total, fill
// in the player and parent, get a confirmation. Nothing is sent and no card is
// asked for. A real site would hand off to a payment page here.
import { useState } from "react";
import { site } from "../data/site";
import { camps, campsReal, campsIntro, shirtSizes, lastCamps, lastCampsSource, campFacts } from "../data/camps";
import { PageHead, Section, Empty, Sample } from "../shared/ui";
import { pageOn } from "../lib/derive";

const money = (n) => (n ? "$" + n.toLocaleString() : "Free");
const BLANK = { player: "", grade: "", shirt: "", parent: "", email: "", phone: "", notes: "" };

export default function CampsPage() {
  const [picked, setPicked] = useState({});
  const [f, setF] = useState(BLANK);
  const [step, setStep] = useState("pick"); // pick or done
  const [err, setErr] = useState("");
  const chosen = camps.filter((c) => picked[c.id]);
  const total = chosen.reduce((a, c) => a + (c.price || 0), 0);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const submit = (e) => {
    e.preventDefault();
    if (!f.player.trim() || !f.parent.trim() || !/^\S+@\S+\.\S+$/.test(f.email)) { setErr("Add the player's name, a parent or guardian, and an email address."); return; }
    setErr(""); setStep("done"); window.scrollTo(0, 0);
  };
  const reset = () => { setPicked({}); setF(BLANK); setStep("pick"); };
  const who = [f.grade && "Grade " + f.grade, f.shirt && "Shirt " + f.shirt, "Parent or guardian: " + f.parent].filter(Boolean).join(". ");

  return (
    <>
      <PageHead id="camps" kicker={site.mascot + " basketball"} title="Camps and Clinics" sub={campsIntro || undefined} />
      {camps.length === 0 ? (
        <Section narrow><Empty title="Camp dates post here">Dates and sign ups for the next camp will be listed as soon as they are set.</Empty></Section>
      ) : step === "done" ? (
        <Section narrow>
          <div className="kicker">Sample confirmation</div>
          <h2 className="h2" style={{ margin: "8px 0 14px" }}>That is the whole sign up</h2>
          <p className="note">This is a sample site, so nothing was sent, saved or charged. On a live site the family would pay on a secure checkout page and get this confirmation by email, and the coach would see the camper on a check in list.</p>
          <div className="rows" style={{ marginTop: 22 }}>
            {chosen.map((c) => <div className="row" key={c.id}><div className="row-main"><div className="row-title">{c.name}</div><div className="row-meta">{c.dates}, {c.time}</div></div><div className="row-end">{money(c.price)}</div></div>)}
            <div className="row"><div className="row-main"><div className="row-title">{f.player}</div><div className="row-meta">{who}</div></div><div className="row-end">{money(total)}</div></div>
          </div>
          <div className="btn-row"><button className="btn" onClick={reset}>Start over</button>{pageOn("contact") && <a className="btn btn-line" href="/contact">Ask a question</a>}</div>
        </Section>
      ) : (
        <>
          {lastCamps.length > 0 && (
            <Section kicker="Last summer and fall" title="The 2026 camps, as the program posted them">
              <div className="rows">
                {lastCamps.map((c) => (
                  <div className="row" key={c.name}>
                    <div className="row-main"><div className="row-title">{c.name}</div><div className="row-meta">{c.dates}. {c.time}. {c.ages}. {c.where}.</div><div className="row-meta" style={{ color: "var(--accent-soft)", marginTop: 4 }}>{c.price}</div></div>
                  </div>
                ))}
              </div>
              <ul className="era-points" style={{ marginTop: 20 }}>{campFacts.map((t) => <li key={t}><span>{t}</span></li>)}</ul>
              <p className="small muted" style={{ marginTop: 12 }}>Dates, grades and prices as printed on <a href={lastCampsSource.url} target="_blank" rel="noopener noreferrer">{lastCampsSource.label}</a>. These sessions have passed. Dates for 2027 had not been posted when this page was built.</p>
            </Section>
          )}
          <Section>
            <div className="sec-head"><div><div className="kicker">{campsReal ? "Step 1" : "Sample sign up for 2027, step 1"}</div><h2 className="h2" style={{ marginTop: 6 }}>Pick your sessions {!campsReal && <Sample />}</h2></div></div>
            <div className="rows">
              {camps.map((c) => (
                <label className={"row pickrow" + (picked[c.id] ? " on" : "")} key={c.id}>
                  <input type="checkbox" checked={!!picked[c.id]} onChange={(e) => setPicked({ ...picked, [c.id]: e.target.checked })} />
                  <div className="row-main">
                    <div className="row-title">{c.name}</div>
                    <div className="row-meta">{c.dates}. {c.time}. {c.ages}. {c.where}{c.spots ? ". " + c.spots + " spots" : ""}</div>
                  </div>
                  <div className="row-end">{money(c.price)}</div>
                </label>
              ))}
            </div>
            {!campsReal && <p className="sample-line"><Sample /> The 2027 sessions and dates here are made up to show how sign up would work. Prices follow last year's posted prices and are not confirmed for 2027.</p>}
          </Section>
          <Section narrow>
            <div className="kicker">Step 2</div>
            <h2 className="h2" style={{ margin: "6px 0 6px" }}>Player and parent</h2>
            <form onSubmit={submit} noValidate>
              <div className="field-row">
                <label className="field"><span>Player's name</span><input value={f.player} onChange={set("player")} autoComplete="off" /></label>
                <label className="field"><span>Grade in the fall</span><input value={f.grade} onChange={set("grade")} inputMode="numeric" autoComplete="off" /></label>
              </div>
              {shirtSizes.length > 0 && <label className="field"><span>Shirt size</span><select value={f.shirt} onChange={set("shirt")}><option value="">Choose a size</option>{shirtSizes.map((s) => <option key={s}>{s}</option>)}</select></label>}
              <div className="field-row">
                <label className="field"><span>Parent or guardian</span><input value={f.parent} onChange={set("parent")} autoComplete="off" /></label>
                <label className="field"><span>Phone</span><input value={f.phone} onChange={set("phone")} type="tel" autoComplete="off" /></label>
              </div>
              <label className="field"><span>Email</span><input value={f.email} onChange={set("email")} type="email" autoComplete="off" /></label>
              <label className="field"><span>Anything the coaches should know</span><textarea value={f.notes} onChange={set("notes")} /></label>
              <div className="totalbar">
                <div><span className="label">{chosen.length ? chosen.length + (chosen.length === 1 ? " session" : " sessions") : "No session picked yet"}</span><b>{money(total)}</b></div>
                <button className="btn" type="submit" disabled={!chosen.length}>Review sign up</button>
              </div>
              {err && <p className="note" role="alert">{err}</p>}
              <p className="sample-line"><Sample /> Nothing on this page is sent anywhere and no card is asked for.</p>
            </form>
          </Section>
        </>
      )}
    </>
  );
}
