import React from "react";
import { Metadata } from "next";
import { GlassNavbar } from "@/components/GlassNavbar";
import { Footer } from "@/components/Footer";
import { BookingModal } from "@/components/BookingModal";
import { AdminDashboard } from "@/components/AdminDashboard";
import { ScrollProgress } from "@/components/animations/ScrollProgress";
import { PageTransition } from "@/components/animations/PageTransition";
import { ContactHero } from "@/components/contact/ContactHero";
import { ContactExperience } from "@/components/contact/ContactExperience";
import {
  SITE_URL,
  SITE_NAME,
  SITE_PHONE,
  SITE_EMAIL,
  getBreadcrumbSchema,
} from "@/lib/seo-schemas";

export const metadata: Metadata = {
  title: "Contact Us • 24/7 High-Altitude Expedition Desk",
  description:
    "Get in touch with Annapurna Base Camp Guesthouse (4,130m). Contact us for room reservations, trekking inquiries, altitude guidance, or emergency support.",
  keywords: [
    "Contact Annapurna Guesthouse",
    "Annapurna Base Camp phone number",
    "Nepal trekking inquiry",
    "Himalayan lodge booking contact",
    "Kaski Nepal guesthouse",
  ],
  alternates: {
    canonical: `${SITE_URL}/contact`,
  },
  openGraph: {
    title: "Contact Annapurna Base Camp Guesthouse (4,130m)",
    description:
      "Direct inquiries for luxury Himalayan lodging, trekking guide bookings, and emergency altitude support.",
    url: `${SITE_URL}/contact`,
    siteName: SITE_NAME,
    type: "website",
  },
};

export default function ContactPage() {
  const breadcrumbSchema = getBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "Contact Us", url: "/contact" },
  ]);

  const contactSchema = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: "Contact Annapurna Guesthouse",
    url: `${SITE_URL}/contact`,
    mainEntity: {
      "@type": "LodgingBusiness",
      name: SITE_NAME,
      telephone: SITE_PHONE,
      email: SITE_EMAIL,
    },
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0F141C]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactSchema) }}
      />
      <GlassNavbar />
      <ScrollProgress />

      <main className="flex-1">
        <PageTransition>
          <ContactHero />

          <ContactExperience />
        </PageTransition>
      </main>

      <Footer />
      <BookingModal />
      <AdminDashboard />
    </div>
  );
}
