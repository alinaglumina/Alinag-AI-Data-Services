import Link from "next/link";
import { SectionHeading } from "@/components/section-heading";

const services = [
  ["▧", "Image annotation", "Classification, bounding boxes, polygons, segmentation and object detection."],
  ["Aa", "Text annotation", "Text classification, sentiment, entity recognition and categorization."],
  ["▤", "OCR & document verification", "Field extraction review, OCR correction and document data validation."],
  ["◖", "Audio & video", "Transcription, audio classification, video labeling and object tracking."],
  ["✳", "AI model evaluation", "LLM response evaluation, preference ranking and output verification."],
  ["✓", "Data processing", "Data cleaning, entry, validation, deduplication and quality checking."]
];

const industries = ["Artificial intelligence & machine learning", "Computer vision & robotics", "E-commerce & retail", "Healthcare technology*", "Mapping & geospatial", "Research & education"];

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-grid" />
        <div className="container hero-content">
          <div className="hero-copy">
            <span className="eyebrow light-eyebrow"><i /> HUMAN-IN-THE-LOOP DATA OPERATIONS</span>
            <h1>Human intelligence.<br /><em>Better AI.</em></h1>
            <p className="hero-lede">Reliable human-in-the-loop data annotation, processing and quality assurance to help AI teams turn raw data into model-ready intelligence.</p>
            <div className="hero-actions">
              <Link className="button button-light" href="/request-pilot">Request a pilot <span>↗</span></Link>
              <Link className="text-link light-link" href="/services">Explore our services <span>→</span></Link>
            </div>
            <div className="hero-proof"><span>INDIA-BASED DELIVERY</span><b>·</b><span>FLEXIBLE ENGAGEMENT</span><b>·</b><span>QUALITY-LED WORKFLOWS</span></div>
          </div>
          <div className="hero-visual" aria-label="Illustration of a data annotation workflow">
            <div className="visual-orbit orbit-one" /><div className="visual-orbit orbit-two" />
            <div className="visual-core"><span>AI</span><small>DATA ENGINE</small></div>
            <div className="float-card card-top"><span className="float-icon cyan">▦</span><span><b>Image annotation</b><small>Structured labels</small></span><i>↗</i></div>
            <div className="float-card card-right"><span className="float-icon purple">✓</span><span><b>Quality review</b><small>Human verified</small></span><i>✓</i></div>
            <div className="float-card card-bottom"><span className="float-icon green">⌘</span><span><b>AI-ready data</b><small>Validated output</small></span><i>↗</i></div>
            <div className="visual-dots">••••••••••••••••••••••••••••••••</div>
          </div>
        </div>
        <div className="hero-bottom container"><span>DATA ANNOTATION</span><span>DATA PROCESSING</span><span>HUMAN QUALITY ASSURANCE</span><span>AI EVALUATION</span></div>
      </section>

      <section className="trust-strip"><div className="container trust-inner"><span>BUILT FOR TEAMS WORKING IN</span><strong>COMPUTER VISION</strong><strong>GENERATIVE AI</strong><strong>DOCUMENT AI</strong><strong>DATA OPERATIONS</strong></div></section>

      <section className="section container" id="services">
        <SectionHeading eyebrow="WHAT WE DO" title="The human layer behind better AI" description="Flexible data services designed around your model, your workflow and your quality requirements." />
        <div className="service-grid">{services.map(([icon, title, desc], i) => <article className="service-card" key={title}><div className="service-icon">{icon}</div><span className="card-index">0{i + 1}</span><h3>{title}</h3><p>{desc}</p><Link href="/services" aria-label={`Learn more about ${title}`}>Explore service <span>↗</span></Link></article>)}</div>
        <p className="disclaimer">*Healthcare-related work is subject to project-specific privacy, security, legal and regulatory review. We do not accept patient data through the public enquiry form.</p>
      </section>

      <section className="section section-tint" id="industries">
        <div className="container split-section">
          <div><span className="eyebrow">INDUSTRIES</span><h2>Supporting the teams building what comes next.</h2><p className="section-copy">From early-stage AI ventures to established technology teams, we shape our delivery around the data challenges behind your product.</p><Link className="text-link" href="/contact">Discuss your requirements <span>→</span></Link></div>
          <div className="industry-list">{industries.map((item, i) => <div key={item}><span>0{i + 1}</span><strong>{item}</strong><b>↗</b></div>)}</div>
        </div>
      </section>

      <section className="section container">
        <SectionHeading eyebrow="HOW IT WORKS" title="A clear path from sample to delivery" description="Start small, validate the workflow and scale with confidence." centered />
        <div className="steps-grid">{[["01","Discover","We review your dataset, task requirements and success criteria."],["02","Pilot","We align on guidelines and process a representative sample."],["03","Produce","Trained annotators complete tasks with defined review steps."],["04","Deliver","We validate and return structured outputs with a project report."]].map(([n,t,d]) => <div className="step" key={n}><span>{n}</span><h3>{t}</h3><p>{d}</p></div>)}</div>
      </section>

      <section className="cta-band"><div className="container cta-inner"><div><span className="eyebrow light-eyebrow">LET'S WORK TOGETHER</span><h2>Your data challenge<br />starts with a conversation.</h2><p>Share a sample task and see how a pilot could work for your team.</p></div><Link className="button button-light" href="/request-pilot">Request a pilot <span>↗</span></Link></div></section>
    </>
  );
}
