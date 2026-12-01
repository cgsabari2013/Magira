import type { Metadata } from "next";
import { Hero } from "@/components/sections/Hero";
import { ValueSection, WhySection, ServicesPreview, ConsultCTA } from "@/components/sections/HomeSections";
import { GrowthSection } from "@/components/sections/GrowthSection";
import { Faq } from "@/components/sections/Faq";
import { EnquirySection } from "@/components/sections/Enquiry";

const HOME_TITLE = "MAGIRA | Mutual Funds, Insurance & Loan Guidance in Tamil Nadu";
const HOME_DESCRIPTION =
  "Explore mutual funds, insurance solutions, and loan guidance with MAGIRA. Your financial services partner across Tamil Nadu.";
const ogImage = { url: "/og.jpg", width: 1200, height: 630, alt: "MAGIRA — Mutual Funds, Insurance, Loans" };

// Homepage social sharing (WhatsApp, Facebook, LinkedIn, X) — rendered into the static HTML head.
export const metadata: Metadata = {
  title: { absolute: HOME_TITLE },
  description: HOME_DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "MAGIRA",
    url: "/",
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    images: [ogImage],
  },
  twitter: { card: "summary_large_image", title: HOME_TITLE, description: HOME_DESCRIPTION, images: ["/og.jpg"] },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <ValueSection />
      <WhySection />
      <GrowthSection />
      <ServicesPreview />
      <ConsultCTA />
      <Faq />
      <EnquirySection />
    </>
  );
}
