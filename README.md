# Alinag AI Data Services website

A premium, responsive Next.js website starter for Alinag AI Data Services.

## Included

- Home, Services, About, Quality & Security, Contact, Request a Pilot and Privacy pages
- Responsive desktop/mobile layout
- SEO metadata and Open Graph basics
- Request-a-pilot form with server-side validation and honeypot field
- Resend email integration (requires your own account and verified sending domain)
- Vercel-ready Next.js project

## Requirements

- Node.js 20.9 or newer
- npm
- GitHub account
- Vercel account
- A domain purchased from a registrar of your choice
- Resend account for enquiry email delivery

## Run locally

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000.

The enquiry form will not send email until the Resend environment variables are configured.

## Configure enquiry email

1. Create an account at https://resend.com/.
2. Verify a domain you control in Resend.
3. Create an API key.
4. Copy `.env.example` to `.env.local`.
5. Set `RESEND_API_KEY`, `CONTACT_FROM_EMAIL`, `CONTACT_TO_EMAIL` and `NEXT_PUBLIC_SITE_URL`.
6. Restart the development server and submit a test enquiry.

Never commit `.env.local` or expose the Resend API key in browser-side code.

## Deploy to Vercel

1. Create a GitHub repository, for example `alinag-ai-data-services`.
2. Push this project to the repository.
3. Sign in to https://vercel.com/ using GitHub.
4. Select **Add New → Project**, import the repository and keep the detected Next.js defaults.
5. In Project → Settings → Environment Variables, add the four values from `.env.example`.
6. Deploy. Test the homepage and submit a test pilot enquiry.

## Add your domain

1. Purchase a domain after checking availability and the renewal price at an accredited registrar.
2. In Vercel Project → Settings → Domains, add the purchased domain.
3. Follow the exact DNS records Vercel displays for your domain.
4. Add the records at your registrar/DNS provider. Do not guess DNS values.
5. Wait for Vercel to verify the domain and issue HTTPS.
6. Set the preferred primary domain and test both root and `www` redirects.

## Before public launch

- Confirm the legal company/division name and authorization to use it.
- Add a verified business email, telephone number and postal/business address.
- Replace draft privacy wording with a reviewed privacy notice and terms.
- Configure and test Resend email delivery.
- Add a real favicon/brand logo if required.
- Add analytics only after selecting a privacy-appropriate provider and publishing any required notice.
- Review security, data handling, retention and contractual terms before accepting client datasets.
- Do not advertise certifications, client names, accuracy figures or delivery capacity unless verified.
- This initial release is a marketing/enquiry website, not yet the worker/client/admin task platform.

## Chromebook note

The project can be edited on a Chromebook using GitHub Codespaces or another Linux development environment. Current Next.js requires Node.js 20.9 or newer; check `node -v` before installing dependencies.
