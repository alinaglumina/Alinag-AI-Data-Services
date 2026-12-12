import type { Metadata } from "next";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export const metadata: Metadata = {
  title: {
    default: "Alinag AI Data Services | Human Intelligence. Better AI.",
    template: "%s | Alinag AI Data Services"
  },
  description:
    "Human-in-the-loop AI data annotation, OCR verification, data processing and quality assurance services from India.",
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://example.com"),
  openGraph: {
    title: "Alinag AI Data Services",
    description: "Human Intelligence. Better AI.",
    type: "website"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
