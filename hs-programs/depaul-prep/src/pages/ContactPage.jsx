// Contact (sample form). The site never prints a phone number or a personal
// email: the form is the contact route. On this sample nothing is sent.
import { useState } from "react";
import { site } from "../data/site";
import { PageHead, Section, SampleLine, Source, Fld, More, toFirstBad } from "../shared/ui";

const TOPICS = ["General question", "Camps and clinics", "Sponsoring the team", "Alumni update", "Website"];
const BLANK = { name: "", email: "", topic: TOPICS[0], msg: "" };

export default function ContactPage() {
  const [f, setF] = useState(BLANK);
  const [state, setState] = useState("");
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const gaps = { name: !f.name.trim() && "Add your name.", email: !/^\S+@\S+\.\S+$/.test(f.email) && "Add your full email address.", msg: !f.msg.trim() && "Write a message." };
  const open = Object.values(gaps).some(Boolean), bad = state === "err" ? gaps : {};
  const submit = (e) => {
    e.preventDefault();
    setState(open ? "err" : "done");
    if (open) toFirstBad(e.currentTarget);
  };
  return (
    <>
      <PageHead id="contact" kicker={site.name} title="Contact" sub="Questions for the program go through this form." />
      <Section narrow>
        {state === "done" ? (
          <>
            <h2 className="h2">Thanks, {f.name.trim().split(" ")[0]}</h2>
            <p className="note">This is a sample site, so your message was not sent or saved. On a live site it goes straight to the coaching staff's inbox and you get a copy.</p>
            <div className="btn-row"><button type="button" className="btn btn-line" onClick={() => { setF(BLANK); setState(""); }}>Write another</button></div>
          </>
        ) : (
          <form onSubmit={submit} noValidate>
            <div className="fld-row">
              <Fld label="Your name" bad={bad.name}><input value={f.name} onChange={set("name")} autoComplete="off" /></Fld>
              <Fld label="Email" bad={bad.email}><input type="email" value={f.email} onChange={set("email")} autoComplete="off" /></Fld>
            </div>
            <Fld label="About"><select value={f.topic} onChange={set("topic")}>{TOPICS.map((t) => <option key={t}>{t}</option>)}</select></Fld>
            <Fld label="Message" bad={bad.msg}><textarea value={f.msg} onChange={set("msg")} /></Fld>
            {state === "err" && open && <p className="err" role="alert">Fill in the marked fields and send it again.</p>}
            <div className="btn-row"><button className="btn" type="submit">Send message</button></div>
            <SampleLine>This form shows how contact works. Nothing typed here is sent anywhere.</SampleLine>
          </form>
        )}
        <Source>{[site.school, site.schoolAddress || site.address].filter(Boolean).join(", ")}</Source>
      </Section>
      <More items={[["Coaching staff", "/coaching"], ["Camps and clinics", "/camps"], ["Social accounts", "/follow"], ["Schedule", "/schedule"]]} />
    </>
  );
}
