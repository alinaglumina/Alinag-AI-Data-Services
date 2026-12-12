import type { Metadata } from "next";
import Link from "next/link";
export const metadata: Metadata = { title: "Contact" };
export default function ContactPage() {
  return <section className="page-hero contact-hero"><div className="container"><span className="eyebrow">CONTACT ALINAG</span><h1>Let's talk about<br /><em>your data needs.</em></h1><p>For project enquiries, pilot requests and partnership discussions, use our enquiry form so we can understand your requirements.</p><Link className="button button-primary" href="/request-pilot">Request a pilot ↗</Link><div className="contact-note"><b>Alinag AI Data Services</b><span>A proposed division of Alinag Systems Pvt. Ltd.</span><span>India</span><small>Business email and phone details will be published after they are verified by the company.</small></div></div></section>;
}
