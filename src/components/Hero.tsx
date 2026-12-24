import { TrackedLink } from "./TrackedLink";

const REASSURANCES = ["No sign-up needed", "6 quick questions", "No real name, ever"];

export function Hero() {
  return (
    <section className="hero">
      <div className="wrap">
        <div className="eyebrow rv">
          <span className="dot" /> Built against the algorithm
        </div>
        <h1 className="rv">
          You pick the topics.
          <br />
          <span className="g">Not the algorithm.</span>
        </h1>
        <p className="sub lead rv">
          An interest-based community where you pick what you see. No algorithm, no real name. We are
          building it, and we want your take first.
        </p>
        <div className="cta-row rv">
          <TrackedLink cta="help_shape_it" className="btn" href="#quiz">
            Help shape it <span className="ar">↗</span>
          </TrackedLink>
          <TrackedLink cta="what_is_indoxnito" className="btn ghost" href="#what">
            What is Indoxnito?
          </TrackedLink>
        </div>
        <div className="reassure rv">
          {REASSURANCES.map((text) => (
            <span key={text}>
              <span className="ck">✓</span> {text}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
