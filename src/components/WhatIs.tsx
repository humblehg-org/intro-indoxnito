const VALUE_PROPS = [
  {
    icon: "◉",
    title: "You pick the topics",
    body: "Choose your own Districts and rooms. You decide what you see, not a ranking model tuned to keep you scrolling.",
  },
  {
    icon: "△",
    title: "No algorithm, no doomscroll",
    body: "Posts in the order they happened, in rooms you chose. You come for what you want, then get your time back.",
  },
  {
    icon: "◯",
    title: "No real name required",
    body: "No email, no phone, no real name to join. Say what you actually think, without it tied to the offline you.",
  },
];

export function WhatIs() {
  return (
    <section id="what" className="poster-rule">
      <div className="wrap">
        <div className="kick rv">What is Indoxnito</div>
        <h2 className="sec sec-1line rv">Social media, minus the parts you hate</h2>
        <p className="sec-lead rv">
          An interest-based community where you pick your rooms, read in order, and speak freely. No
          algorithm deciding for you. No identity attached.
        </p>
        <div className="vp-grid">
          {VALUE_PROPS.map(({ icon, title, body }) => (
            <div className="vp rv" key={title}>
              <div className="ic" aria-hidden="true">
                {icon}
              </div>
              <h3>{title}</h3>
              <p>{body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
