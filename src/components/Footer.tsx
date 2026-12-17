import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="foot-cta">
          <a className="cta-text" href="#quiz">
            <span className="g">Find your people</span> <span className="ar">↗</span>
          </a>
        </div>
        <div className="foot">
          <div className="logo">
            <Logo />
          </div>
          <div className="meta">
            Indoxnito is launching very soon.
            <br />
            An interest-based, anti-algorithm community.
          </div>
        </div>
      </div>
    </footer>
  );
}
