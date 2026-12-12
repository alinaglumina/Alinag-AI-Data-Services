import type { Metadata } from "next";
import { PilotForm } from "@/components/pilot-form";
export const metadata: Metadata = { title: "Request a Pilot" };
export default function RequestPilotPage() {
  return <section className="section container form-page"><div className="form-intro"><span className="eyebrow">START A CONVERSATION</span><h1>Let's scope your<br /><em>pilot project.</em></h1><p>Tell us what you are building and what your data needs. We will review the details and follow up to discuss a suitable sample-based pilot.</p><div className="form-aside"><b>Helpful details to include</b><ul><li>Data type and approximate volume</li><li>Example task and labeling instructions</li><li>Required output format</li><li>Quality expectations and deadline</li></ul></div></div><div><PilotForm /></div></section>;
}
