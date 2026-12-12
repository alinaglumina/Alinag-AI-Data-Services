import { NextRequest, NextResponse } from "next/server";

const clean = (value: unknown, max: number) =>
  typeof value === "string" ? value.trim().slice(0, max) : "";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    // Honeypot: silently accept bot submissions without sending email.
    if (clean(body.companyFax, 200)) return NextResponse.json({ ok: true });
    const company = clean(body.company, 120);
    const contact = clean(body.contact, 100);
    const email = clean(body.email, 254);
    const website = clean(body.website, 300);
    const service = clean(body.service, 100);
    const volume = clean(body.volume, 80);
    const details = clean(body.details, 4000);
    const consent = body.consent === "yes";

    if (!company || !contact || !email || !service || details.length < 15 || !consent) {
      return NextResponse.json({ error: "Please complete all required fields." }, { status: 400 });
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: "Please enter a valid business email." }, { status: 400 });
    }

    const apiKey = process.env.RESEND_API_KEY;
    const from = process.env.CONTACT_FROM_EMAIL;
    const to = process.env.CONTACT_TO_EMAIL;
    if (!apiKey || !from || !to) {
      return NextResponse.json({
        error: "The enquiry form is not connected yet. Please contact the website owner to configure email delivery."
      }, { status: 503 });
    }

    const emailResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: email,
        subject: `New pilot enquiry: ${company} – ${service}`,
        text: [
          "New Alinag AI Data Services pilot enquiry",
          `Company: ${company}`,
          `Contact: ${contact}`,
          `Email: ${email}`,
          `Website: ${website || "Not provided"}`,
          `Service: ${service}`,
          `Dataset size: ${volume || "Not provided"}`,
          "",
          "Project requirements:",
          details
        ].join("\n")
      })
    });

    if (!emailResponse.ok) {
      return NextResponse.json({ error: "We could not send your enquiry right now. Please try again later." }, { status: 502 });
    }
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Invalid request. Please refresh and try again." }, { status: 400 });
  }
}
