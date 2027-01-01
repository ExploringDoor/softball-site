// Team store (sample): rows of items, a bag with a running total, and a checkout step
// that explains what a live store does. Nothing can be bought.
import { useEffect, useRef, useState } from "react";
import { sportWords } from "../lib/format";
import { site } from "../data/site";
import { storeItems } from "../data/store";
import { PageHead, Section, Empty, SampleLine, More } from "../shared/ui";
import Garment from "../shared/Garment";
import { plural } from "../lib/derive";

const items = storeItems.map((it) => ({ ...it, sizes: it.sizes || [] }));
const firstSize = (it) => it.sizes[Math.min(1, it.sizes.length - 1)] || "";

export default function StorePage() {
  const [size, setSize] = useState({});
  const [bag, setBag] = useState([]);
  const [done, setDone] = useState(false);
  const [added, setAdded] = useState(""); // the item whose button says Added, for two seconds
  const bagBox = useRef(null);
  useEffect(() => { if (!added) return undefined; const t = setTimeout(() => setAdded(""), 2000); return () => clearTimeout(t); }, [added, bag.length]);
  const add = (it) => { setDone(false); setAdded(it.id); setBag((all) => [...all, { key: `${it.id}-${all.length}-${Date.now()}`, name: it.name, price: it.price, size: size[it.id] || firstSize(it) }]); };
  const total = bag.reduce((a, b) => a + b.price, 0);
  return (
    <>
      <PageHead id="store" kicker={`${site.mascot} ${sportWords}`} title="Team Store" sub="Gear for players, families and fans." />
      <Section>
        {items.length === 0 ? <Empty title="The store opens here">Team gear will be listed when the next order window opens.</Empty> : (
          <div className="cols">
            <div>
              <div className="rows">
                {items.map((it) => (
                  <div className="row store-item" key={it.id}>
                    <Garment kind={it.kind} tone={it.tone} />
                    <div className="row-main">
                      <div className="row-title">{it.name}</div>
                      {it.note && <div className="row-meta">{it.note}</div>}
                      <div className="store-act">
                        {it.sizes.length > 0 && <select className="input" aria-label={`Size for ${it.name}`} value={size[it.id] || firstSize(it)} onChange={(e) => setSize({ ...size, [it.id]: e.target.value })}>{it.sizes.map((s) => <option key={s}>{s}</option>)}</select>}
                        <button type="button" className={`btn btn-sm${added === it.id ? "" : " btn-line"}`} onClick={() => add(it)}>{added === it.id ? "Added" : "Add to bag"}</button>
                      </div>
                    </div>
                    <div className="row-end">${it.price}</div>
                  </div>
                ))}
              </div>
              <SampleLine>These items and prices are made up to show how a team store works.</SampleLine>
              {/* On a phone the bag is below the list, so this bar stays in sight until the list ends. */}
              {bag.length > 0 && <div className="bagbar" role="status"><span><b>{plural(bag.length, "item")}</b>, ${total}</span><button type="button" className="btn btn-sm" onClick={() => bagBox.current.scrollIntoView({ block: "start", behavior: "smooth" })}>See bag</button></div>}
            </div>
            <div className="bag" ref={bagBox}>
              <h2 className="h3">Your bag</h2>
              {bag.length === 0 ? <p className="muted">Nothing in the bag yet.</p> : (
                <div className="rows" style={{ marginTop: 10 }}>
                  {bag.map((b) => (
                    <div className="row" key={b.key}>
                      <div className="row-main"><div className="row-title">{b.name}</div><div className="row-meta">{b.size ? `Size ${b.size}` : "One size"}</div></div>
                      <button type="button" className="linkbtn" onClick={() => setBag(bag.filter((x) => x.key !== b.key))}>Remove</button>
                      <div className="row-end">${b.price}</div>
                    </div>
                  ))}
                </div>
              )}
              <div className="totalbar"><div><span className="label">Total</span><b>${total}</b></div><button type="button" className="btn" disabled={!bag.length} onClick={() => setDone(true)}>Check out</button></div>
              {done && <p className="note" role="status">This is a sample store, so nothing was ordered or charged. On a live site this button opens a secure checkout page, and the coach gets one order sheet with every size.</p>}
            </div>
          </div>
        )}
      </Section>
      <More items={[["Camps and clinics", "/camps"], ["Sponsors", "/sponsors"], ["Schedule", "/schedule"], ["Contact", "/contact"]]} />
    </>
  );
}
