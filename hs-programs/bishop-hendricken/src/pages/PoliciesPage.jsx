// Policies: plain words about what this sample site does and does not do.
import { site, credit } from "../data/site";
import { PageHead, Section } from "../shared/ui";
import { Credits } from "../shared/photos";
import { pageOn } from "../lib/derive";

// The photo credits stand on the Photos page, and here only while that page is switched off.
const here = !pageOn("photos");
const ITEMS = [
  ["This is a sample site", `It was built by ${credit.by} to show ${site.school} what a program website could look like. It is not the school's official site and nobody at the school has approved it.`],
  ["Nothing you type is sent", "The contact form, the camp sign up, the team store, the alerts sign up and the playbook sign in are demonstrations. They do not send, store or charge anything."],
  ["What is counted", "The host counts page views, without cookies and without knowing who is looking. Fonts load from Google Fonts. There are no ads and no accounts."],
  ["Where the facts come from", "Schedules, records, rosters and history come from published sources: the school, MaxPreps, the state coaches association, a Rhode Island history site and local coverage. Anything made up to show a feature is marked Sample on the page."],
  ["Players", "Player pages show only what is already published for the varsity team: name, number, class, position, height, honors, and the statistics and photos that named sources have printed."],
  ["Photos", `Pictures come from the head coach's camp site, college athletics sites and Wikimedia Commons.${here ? "" : " The credits are on the Photos page."}`],
  ["Corrections", "On a live version of this site, the contact form reaches the person who can fix a mistake the same day."],
];

export default function PoliciesPage() {
  return (
    <>
      <PageHead id="policies" title="Policies" sub="What this site does and does not do." />
      <Section narrow>
        <div className="rows">
          {ITEMS.map(([title, text]) => <div className="row" key={title}><div className="row-main"><h2 className="row-title">{title}</h2><p className="policy">{text}</p></div></div>)}
        </div>
        {here && <Credits />}
      </Section>
    </>
  );
}
