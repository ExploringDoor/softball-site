// Words from the data files.
import { Fragment } from "react";

// A score, a record or a season never breaks at its hyphen: "24-5" stays in one piece at the end
// of a line. The same for the few hyphened names this site repeats ("CIF-SS", "Cal-Hi"). Give it every text that can hold one.
export const whole = (text) => (typeof text !== "string" ? text : text.split(/(\d[\d,]*-\d[\d-]*|CIF-SS|\b\d-pointers?|All-American|co-MVP|Cal-Hi)/).map((s, i) => (i % 2 ? <span className="keep" key={i}>{s}</span> : s)));

// "2 state championships, 7 district titles" as a heading: a line breaks after a comma, not
// inside one of the kinds.
export const phrases = (text) => text.split(", ").map((s, i, all) => <Fragment key={s}>{i > 0 && " "}<span className="phrase">{s}{i < all.length - 1 && ","}</span></Fragment>);

// Paragraphs. children: something before the first one, a photo for example.
export const Prose = ({ text, className = "", children }) => {
  const list = (text || []).filter(Boolean);
  return (list.length > 0 || children) && <div className={`prose ${className}`}>{children}{list.map((p) => <p key={p}>{whole(p)}</p>)}</div>;
};
