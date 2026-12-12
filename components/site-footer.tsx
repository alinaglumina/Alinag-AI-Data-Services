import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <Link className="brand footer-brand" href="/">
            <span className="brand-mark">A<span>.</span></span>
            <span className="brand-copy"><strong>ALINAG</strong><small>AI DATA SERVICES</small></span>
          </Link>
          <p className="footer-intro">Human-in-the-loop data services for AI that performs better.</p>
          <p className="muted tiny">A proposed service division of Alinag Systems Pvt. Ltd.</p>
        </div>
        <div><h4>Explore</h4><Link href="/services">Services</Link><Link href="/about">About us</Link><Link href="/quality-security">Quality & security</Link></div>
        <div><h4>Get started</h4><Link href="/request-pilot">Request a pilot</Link><Link href="/contact">Contact</Link></div>
        <div><h4>Contact</h4><p>India</p><p className="muted tiny">Add your verified business email and phone before launch.</p></div>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} Alinag AI Data Services. All rights reserved.</span>
        <span>Built for responsible AI data operations.</span>
      </div>
    </footer>
  );
}
