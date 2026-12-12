import Link from "next/link";

const nav = [
  ["Services", "/services"],
  ["Industries", "/#industries"],
  ["Quality & Security", "/quality-security"],
  ["About", "/about"]
];

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="container nav-wrap">
        <Link className="brand" href="/" aria-label="Alinag AI Data Services home">
          <span className="brand-mark">A<span>.</span></span>
          <span className="brand-copy">
            <strong>ALINAG</strong>
            <small>AI DATA SERVICES</small>
          </span>
        </Link>
        <nav className="desktop-nav" aria-label="Main navigation">
          {nav.map(([label, href]) => <Link key={label} href={href}>{label}</Link>)}
        </nav>
        <Link className="button button-small button-primary nav-cta" href="/request-pilot">Request a pilot <span>↗</span></Link>
      </div>
    </header>
  );
}
