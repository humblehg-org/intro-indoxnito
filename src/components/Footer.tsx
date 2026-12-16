import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="foot">
          <div>
            <div className="logo" style={{ marginBottom: 10 }}>
              <Logo />
            </div>
            <div className="tag">
              <span className="g">Find your people.</span>
            </div>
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
