// Contact (sample form). The site never prints a phone number or a personal
// email: the form is the contact route. On this sample nothing is sent.
import { useState } from "react";
import { site } from "../data/site";
import { PageHead, Section, Sample } from "../shared/ui";

const TOPICS = ["General question", "Camps and clinics", "Sponsoring the team", "Alumni update", "Website"];
const BLANK = { name: "", email: "", topic: TOPICS[0], msg: "" };

export default function ContactPage() {
  const [f, setF] = useState(BLANK);
  const [state, setState] = useState("");
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const submit = (e) => {
    e.preventDefault();
    if (!f.name.trim() || !/^\S+@\S+\.\S+$/.test(f.email) || !f.msg.trim()) { setState("err"); return; }
    setState("done");
  };
  return (
    <>
      <PageHead id="contact" kicker={site.name} title="Contact" sub="Questions for the program go through this form." />
      <Section narrow>
        {state === "done" ? (
          <>
            <div className="kicker">Sample confirmation</div>
            <h2 className="h2" style={{ margin: "8px 0 14px" }}>Thanks, {f.name.trim().split(" ")[0]}</h2>
            <p className="note">This is a sample site, so your message was not sent or saved. On a live site it goes straight to the coaching staff's inbox and you get a copy.</p>
            <div className="btn-row"><button className="btn btn-line" onClick={() => { setF(BLANK); setState(""); }}>Write another</button></div>
          </>
        ) : (
          <form onSubmit={submit} noValidate>
            <div className="field-row">
              <label className="field"><span>Your name</span><input value={f.name} onChange={set("name")} autoComplete="off" /></label>
              <label className="field"><span>Email</span><input type="email" value={f.email} onChange={set("email")} autoComplete="off" /></label>
            </div>
            <label className="field"><span>About</span><select value={f.topic} onChange={set("topic")}>{TOPICS.map((t) => <option key={t}>{t}</option>)}</select></label>
            <label className="field"><span>Message</span><textarea value={f.msg} onChange={set("msg")} /></label>
            {state === "err" && <p className="note" role="alert">Add your name, an email address and a message.</p>}
            <div className="btn-row"><button className="btn" type="submit">Send message</button></div>
            <p className="sample-line"><Sample /> This form shows how contact works. Nothing typed here is sent anywhere.</p>
          </form>
        )}
        <p className="small muted" style={{ marginTop: 22 }}>{site.school}, {site.address}</p>
      </Section>
    </>
  );
}
