// THE HERO. This file is yours: throw all of it away and write the first screen this
// program deserves, together with hero.css. Nothing else on the site depends on it.
// What ships here is a plain stand in, so the kit has something at the top.
//
// Worth keeping whatever you draw:
//   one <h1> with the program's name in it, and the logo BIG
//   words beside the photo or on a solid ground, never on top of a face
//   a wide photo on a desktop and a tall one on a phone (<picture>), in a box of about the
//   photo's own shape: the audit reports a hero that hides more than a fifth of its picture
//   something real in the first screen of a phone: the photo, the name, the next game
//   if you print the latest result here, take its label from lastLabel() (lib/derive): it
//   reads "Last game" and turns into "Last result" once a later game has been played and
//   nobody has posted its score. Never type "Last game" yourself. A win total on this screen
//   carries asOf(), the day of the latest final it includes, and only a printed total goes here
//   with look.bar "crest" the logo of the top bar hangs over the top of this block, right in
//   the middle: put no face there, and no second logo. Here the words come first
import { site, look } from "../data/site";
import { Logo, whole } from "../shared/ui";
import "./hero.css";

export default function Hero() {
  const h = site.hero || {}, crest = look.bar === "crest" && site.logoShape !== "wide";
  const photo = h.photoWide || h.photoTall;
  return (
    <header className={`hero field${photo ? "" : " no-photo"}${crest ? " under-crest" : ""}${site.logoShape === "wide" ? " wide-logo" : ""}`}>
      <div className="hero-words">
        {!crest && <Logo className="hero-logo" />}
        <div>
          <h1 className="hero-name"><span className="phrase">{site.schoolShort}</span> <span className="phrase">{site.mascot} Basketball</span></h1>
          {h.line && <p>{whole(h.line)}</p>}
        </div>
      </div>
      {photo && (
        <picture className="hero-photo" style={{ "--wide": h.posWide || "50% 20%", "--tall": h.posTall || "50% 20%" }}>
          {h.photoTall && <source media="(max-width: 560px)" srcSet={h.photoTall} />}
          <img src={photo} alt={h.alt || ""} />
        </picture>
      )}
    </header>
  );
}
