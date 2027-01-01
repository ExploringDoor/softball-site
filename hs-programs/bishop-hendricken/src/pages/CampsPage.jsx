// Camps and clinics with a sample sign up: pick sessions, see the total, fill in the
// player and parent, get a confirmation. Nothing is sent and no card is asked for. A
// real site would hand off to a payment page here.
import { useState } from "react";
import { site } from "../data/site";
import { camps, campsReal, campsIntro, campsNote, campsUrl, shirtSizes } from "../data/camps";
import { PageHead, Section, Empty, Sample, SampleLine, Buttons, Fld, More, toFirstBad } from "../shared/ui";
import { plural } from "../lib/derive";

const money = (n) => (n == null ? "Price at sign up" : n ? `$${n.toLocaleString()}` : "Free");
const BLANK = { player: "", grade: "", shirt: "", parent: "", email: "", phone: "", notes: "" };

export default function CampsPage() {
  const [picked, setPicked] = useState({});
  const [f, setF] = useState(BLANK);
  const [step, setStep] = useState("pick"); // pick or done
  const [err, setErr] = useState(false);
  const chosen = camps.filter((c) => picked[c.id]);
  const total = chosen.reduce((a, c) => a + (c.price || 0), 0);
  const noPrice = chosen.some((c) => c.price == null); // the camp posts no prices: never call the total free
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const gaps = { player: !f.player.trim() && "Add the player's name.", parent: !f.parent.trim() && "Add a parent or guardian.", email: !/^\S+@\S+\.\S+$/.test(f.email) && "Add a full email address." };
  const open = Object.values(gaps).some(Boolean), bad = err ? gaps : {};
  const submit = (e) => {
    e.preventDefault();
    setErr(open);
    if (open) toFirstBad(e.currentTarget); else { setStep("done"); window.scrollTo(0, 0); }
  };
  const reset = () => { setPicked({}); setF(BLANK); setErr(false); setStep("pick"); };
  const who = [f.grade && `Grade ${f.grade}`, f.shirt && `Shirt ${f.shirt}`, `Parent or guardian: ${f.parent}`].filter(Boolean).join(". ");

  return (
    <>
      <PageHead id="camps" kicker={`${site.mascot} basketball`} title="Camps and Clinics" sub={campsIntro || undefined} />
      {camps.length === 0 ? (
        <Section narrow><Empty title="Camp dates post here">Dates and sign ups for the next camp will be listed as soon as they are set.</Empty></Section>
      ) : step === "done" ? (
        <Section narrow title="That is the whole sign up" aside={<Sample />}>
          <p className="note">This is a sample site, so nothing was sent, saved or charged. On a live site the family would pay on a secure checkout page and get this confirmation by email, and the coach would see the camper on a check in list.</p>
          <div className="rows" style={{ marginTop: 22 }}>
            {chosen.map((c) => <div className="row" key={c.id}><div className="row-main"><div className="row-title">{c.name}</div><div className="row-meta">{c.dates}, {c.time}</div></div><div className="row-end">{money(c.price)}</div></div>)}
            <div className="row"><div className="row-main"><div className="row-title">{f.player}</div><div className="row-meta">{who}</div></div><div className="row-end">{money(noPrice ? null : total)}</div></div>
          </div>
          <div className="btn-row"><button type="button" className="btn" onClick={reset}>Start over</button></div>
          <Buttons plain items={[["Ask a question", "/contact"]]} />
        </Section>
      ) : (
        <>
          <Section title="Pick your sessions" aside={!campsReal && <Sample />}>
            <div className="rows">
              {camps.map((c) => (
                <label className={`row pickrow${picked[c.id] ? " on" : ""}`} key={c.id}>
                  <input type="checkbox" checked={!!picked[c.id]} onChange={(e) => setPicked({ ...picked, [c.id]: e.target.checked })} />
                  <div className="row-main"><div className="row-title">{c.name}</div><div className="row-meta">{[[c.dates, c.time].filter(Boolean).join(", "), [c.ages, c.spots && `${c.spots} spots`].filter(Boolean).join(", "), c.where, c.note].filter(Boolean).map((t) => <div key={t}>{t}</div>)}</div></div>
                  <div className="row-end">{money(c.price)}</div>
                </label>
              ))}
            </div>
            {!campsReal && <SampleLine>These sessions, dates and prices are made up to show how sign up works.</SampleLine>}
            {campsReal && campsNote && <p className="src">{campsNote} {campsUrl && <a href={campsUrl} target="_blank" rel="noopener noreferrer">The camp's own site</a>}</p>}
            {campsReal && <SampleLine>The sign up below is a sample. It sends nothing and takes no payment.</SampleLine>}
          </Section>
          <Section narrow title="Player and parent">
            <form onSubmit={submit} noValidate>
              <div className="fld-row">
                <Fld label="Player's name" bad={bad.player}><input value={f.player} onChange={set("player")} autoComplete="off" /></Fld>
                <Fld label="Grade in the fall"><input value={f.grade} onChange={set("grade")} inputMode="numeric" autoComplete="off" /></Fld>
              </div>
              {shirtSizes.length > 0 && <Fld label="Shirt size"><select value={f.shirt} onChange={set("shirt")}><option value="">Choose a size</option>{shirtSizes.map((s) => <option key={s}>{s}</option>)}</select></Fld>}
              <div className="fld-row">
                <Fld label="Parent or guardian" bad={bad.parent}><input value={f.parent} onChange={set("parent")} autoComplete="off" /></Fld>
                <Fld label="Phone"><input value={f.phone} onChange={set("phone")} type="tel" autoComplete="off" /></Fld>
              </div>
              <Fld label="Email" bad={bad.email}><input value={f.email} onChange={set("email")} type="email" autoComplete="off" /></Fld>
              <Fld label="Anything the coaches should know"><textarea value={f.notes} onChange={set("notes")} /></Fld>
              {err && open && <p className="err" role="alert">Fill in the marked fields and try again.</p>}
              <div className="totalbar">
                <div><span className="label">{chosen.length ? plural(chosen.length, "session") : "No session picked"}</span><b>{chosen.length ? money(noPrice ? null : total) : "$0"}</b></div>
                <button className="btn" type="submit" disabled={!chosen.length}>Review sign up</button>
              </div>
              <SampleLine>Nothing on this page is sent anywhere and no card is asked for.</SampleLine>
            </form>
          </Section>
        </>
      )}
      <More items={[["Coaching staff", "/coaching"], ["Contact", "/contact"], ["Team store", "/store"], ["Schedule", "/schedule"]]} />
    </>
  );
}
