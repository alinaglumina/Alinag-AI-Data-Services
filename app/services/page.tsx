import type { Metadata } from "next";
import Link from "next/link";
import { SectionHeading } from "@/components/section-heading";

export const metadata: Metadata = { title: "Services" };

const items = [
  ["Image annotation","Prepare visual datasets with classification, bounding boxes, polygons, keypoints and segmentation. We align labels to your taxonomy and annotation instructions.","Classification · Bounding boxes · Polygons · Segmentation"],
  ["Text annotation","Create structured text labels for machine-learning and language-model workflows, including classification, entity tagging and sentiment review.","Classification · NER · Sentiment · Categorization"],
  ["OCR & document verification","Review extracted document fields, correct OCR output and validate structured information against agreed rules. Sensitive document categories require prior review and appropriate safeguards.","OCR correction · Field validation · Document data"],
  ["Audio & video annotation","Support transcription, audio categorization, timestamped labeling, video frame review and object tracking.","Transcription · Audio labels · Video tracking"],
  ["AI model evaluation","Human evaluation of model outputs using customer-defined rubrics, pairwise comparisons, preference ranking and factuality checks.","LLM evaluation · Preference ranking · Rubric scoring"],
  ["Data processing & verification","Improve dataset usability through data entry, normalization, duplicate checks, validation and quality review.","Data cleaning · Data entry · Validation · QA"]
];

export default function ServicesPage() {
  return <><section className="page-hero"><div className="container"><span className="eyebrow">OUR CAPABILITIES</span><h1>Data services built<br /><em>around your AI.</em></h1><p>Human-led workflows for the data tasks that need context, judgment and careful quality control.</p></div></section><section className="section container"><SectionHeading eyebrow="SERVICE PORTFOLIO" title="From raw inputs to structured outputs" description="Every engagement begins with clear task definitions, sample review and agreed acceptance criteria."/><div className="detail-service-grid">{items.map(([title,desc,tags],i)=><article className="detail-service" key={title}><span className="card-index">CAPABILITY / 0{i+1}</span><h2>{title}</h2><p>{desc}</p><div className="tag-row">{tags.split(" · ").map(tag=><span key={tag}>{tag}</span>)}</div></article>)}</div><div className="inline-cta"><div><h2>Not sure which service fits?</h2><p>Tell us about your dataset and we can help scope a pilot.</p></div><Link className="button button-primary" href="/request-pilot">Discuss a pilot ↗</Link></div></section></>;
}
