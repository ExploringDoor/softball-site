// Team store (sample): rows of items, a bag with a running total, and a
// checkout step that explains what a live store does. Nothing can be bought.
import { useState } from "react";
import { site } from "../data/site";
import { storeItems } from "../data/store";
import { PageHead, Section, Empty, Sample } from "../shared/ui";

const defaultSize = (it) => it.sizes[Math.min(1, it.sizes.length - 1)];

export default function StorePage() {
  const [size, setSize] = useState({});
  const [bag, setBag] = useState([]);
  const [done, setDone] = useState(false);
  const add = (it) => { setDone(false); setBag([...bag, { key: it.id + "-" + Date.now(), name: it.name, price: it.price, size: it.sizes.length ? size[it.id] || defaultSize(it) : "" }]); };
  const total = bag.reduce((a, b) => a + b.price, 0);
  return (
    <>
      <PageHead id="store" kicker={site.mascot + " basketball"} title="Team Store" sub="Gear for players, families and fans." />
      <Section>
        {storeItems.length === 0 ? <Empty title="The store opens here">Team gear will be listed when the next order window opens.</Empty> : (
          <div className="cols">
            <div>
              <div className="rows">
                {storeItems.map((it) => (
                  <div className="row store" key={it.id}>
                    <div className="swatch" aria-hidden="true"><img src={site.logo} alt="" /></div>
                    <div className="row-main">
                      <div className="row-title">{it.name}</div>
                      <div className="row-meta">${it.price}{it.note ? ". " + it.note : ""}</div>
                      <div className="store-act">
                        {it.sizes.length > 0 && <select className="input" aria-label={"Size for " + it.name} value={size[it.id] || defaultSize(it)} onChange={(e) => setSize({ ...size, [it.id]: e.target.value })}>{it.sizes.map((s) => <option key={s}>{s}</option>)}</select>}
                        <button className="btn btn-line btn-sm" onClick={() => add(it)}>Add to bag</button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <p className="sample-line"><Sample /> These items and prices are made up to show how a team store works.</p>
            </div>
            <div className="bag">
              <div className="kicker">Your bag</div>
              {bag.length === 0 ? <p className="muted" style={{ marginTop: 10 }}>Nothing in the bag yet.</p> : (
                <div className="rows" style={{ marginTop: 10 }}>
                  {bag.map((b) => (
                    <div className="row" key={b.key}>
                      <div className="row-main"><div className="row-title" style={{ fontSize: 19 }}>{b.name}</div><div className="row-meta">{b.size ? "Size " + b.size : "One size"} <button type="button" className="linkbtn" onClick={() => setBag(bag.filter((x) => x.key !== b.key))}>Remove</button></div></div>
                      <div className="row-end">${b.price}</div>
                    </div>
                  ))}
                </div>
              )}
              <div className="totalbar"><div><span className="label">Total</span><b>${total}</b></div><button className="btn" disabled={!bag.length} onClick={() => setDone(true)}>Check out</button></div>
              {done && <p className="note" role="status">This is a sample store, so nothing was ordered or charged. On a live site this button opens a secure checkout page, and the coach gets one order sheet with every size.</p>}
            </div>
          </div>
        )}
      </Section>
    </>
  );
}
