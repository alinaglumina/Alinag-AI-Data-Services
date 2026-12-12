"use client";

import { FormEvent, useState } from "react";

const services = [
  "Image annotation", "Text annotation", "OCR & document verification",
  "Audio / video annotation", "LLM evaluation", "Data processing", "Other"
];

export function PilotForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("sending");
    setMessage("");
    const form = event.currentTarget;
    const formData = new FormData(form);
    const payload = Object.fromEntries(formData.entries());

    try {
      const response = await fetch("/api/pilot", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Unable to submit your enquiry.");
      setStatus("success");
      setMessage("Thank you. Your enquiry has been received. Our team will review the details.");
      form.reset();
    } catch (error) {
      setStatus("error");
      setMessage(error instanceof Error ? error.message : "Something went wrong. Please try again.");
    }
  }

  return (
    <form className="form-card" onSubmit={handleSubmit}>
      <div className="form-grid">
        <label>Company name *<input name="company" required maxLength={120} placeholder="Your company" /></label>
        <label>Contact person *<input name="contact" required maxLength={100} placeholder="Full name" /></label>
        <label>Business email *<input name="email" type="email" required maxLength={254} placeholder="name@company.com" /></label>
        <label>Company website<input name="website" type="url" maxLength={300} placeholder="https://company.com" /></label>
        <label>Service required *
          <select name="service" required defaultValue=""><option value="" disabled>Select a service</option>{services.map(s => <option key={s}>{s}</option>)}</select>
        </label>
        <label>Estimated dataset size
          <select name="volume" defaultValue="Not decided">
            {["Below 1,000", "1,000–10,000", "10,000–100,000", "100,000–1 million", "Above 1 million", "Not decided"].map(v => <option key={v}>{v}</option>)}
          </select>
        </label>
        <label className="full-field">Project requirements *<textarea name="details" required minLength={15} maxLength={4000} rows={5} placeholder="Describe your data, task instructions, quality expectations, output format and target timeline." /></label>
        <label className="full-field consent"><input type="checkbox" name="consent" value="yes" required /> I agree that Alinag may contact me about this project enquiry.</label>
        <div className="honeypot" aria-hidden="true"><label>Leave this field empty<input name="companyFax" tabIndex={-1} autoComplete="off" /></label></div>
      </div>
      <button className="button button-primary submit-button" disabled={status === "sending"}>{status === "sending" ? "Sending enquiry…" : "Submit pilot request"} <span>↗</span></button>
      {message && <p className={`form-message ${status}`} role="status">{message}</p>}
      <p className="form-note">Please do not upload confidential, personal, medical or regulated data through this initial enquiry form.</p>
    </form>
  );
}
