import { Logo } from "./Logo";

export function Header() {
  return (
    <header>
      <div className="wrap">
        <nav>
          <div className="logo">
            <Logo />
          </div>
          <span className="nav-tag">Interest-based community</span>
        </nav>
      </div>
    </header>
  );
}
