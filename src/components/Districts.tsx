const DISTRICTS = [
  { name: "Tech", tagline: "Builders, tools, and the future" },
  { name: "Lifestyle", tagline: "Daily life, done your way" },
  { name: "Love & Dating", tagline: "The honest questions" },
  { name: "Gaming", tagline: "Players and their worlds" },
  { name: "Film & Photo", tagline: "Shots, gear, and film" },
  { name: "Health", tagline: "Body, mind, and habits" },
  { name: "Money", tagline: "Earning, saving, and real talk" },
  { name: "And more", tagline: "You tell us the rest" },
];

export function Districts() {
  return (
    <section className="poster-rule">
      <div className="wrap">
        <div className="kick rv">Find your people</div>
        <h2 className="sec rv">Rooms for whatever you are into</h2>
        <p className="sec-lead rv">
          A few of the Districts taking shape. Pick the ones that are yours when we open.
        </p>
        <div className="dist-grid">
          {DISTRICTS.map(({ name, tagline }) => (
            <div className={name === "And more" ? "dist alt rv" : "dist rv"} key={name}>
              <div className="bar" />
              <div className="nm title">{name}</div>
              <div className="mt micro">{tagline}</div>
            </div>
          ))}
        </div>
        <p className="dist-note rv">Your answers help decide which rooms open first.</p>
      </div>
    </section>
  );
}
