// Follow: the accounts as plain links. Whose they are comes from the data: by "program" or
// "school" on each entry of site.social. Without it the page does not say whose they are.
import { site } from "../data/site";
import { PageHead, Section, Empty, Source, More } from "../shared/ui";
import { fill } from "../lib/derive";

export default function FollowPage() {
  const list = (site.social || []).filter((s) => s && s.url);
  const by = new Set(list.map((s) => s.by || "")), all = (who) => by.size === 1 && by.has(who);
  const whose = all("program") ? " from the program's own accounts" : all("school") ? " from the school's own accounts" : !by.has("") && by.size === 2 ? " from the program's and the school's own accounts" : "";
  return (
    <>
      <PageHead id="follow" kicker="Social" title={fill("Follow the {mascot}")} sub={site.followLine || `Scores, photos and news${whose}.`} />
      <Section narrow>
        {list.length === 0 ? <Empty title="Accounts are listed here">Social accounts will be linked on this page.</Empty> : (
          <div className="rows">
            {list.map((s) => (
              <a className="row" key={s.url} href={s.url} target="_blank" rel="noopener noreferrer">
                <div className="row-main"><div className="row-title">{s.label}</div><div className="row-meta">{[s.handle, by.size > 1 && s.by === "school" && site.school, by.size > 1 && s.by === "program" && "the program's own account"].filter(Boolean).join(", ")}</div></div>
              </a>
            ))}
          </div>
        )}
        {list.length > 0 && <Source>These links open other sites.</Source>}
      </Section>
      <More items={[["Get game alerts", "/alerts"], ["Photos", "/photos"], ["In the press", "/press"], ["News", "/news"]]} />
    </>
  );
}
