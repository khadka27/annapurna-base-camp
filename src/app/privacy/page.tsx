import React from "react";
import { Metadata } from "next";
import { GlassNavbar } from "@/components/GlassNavbar";
import { Footer } from "@/components/Footer";
import { PageHeader } from "@/components/shared/PageHeader";
import { Container } from "@/components/layout/Container";
import { SITE_URL, SITE_NAME, getBreadcrumbSchema } from "@/lib/seo-schemas";

export const metadata: Metadata = {
  title: "Privacy Policy • Guest Data Protection Protocol",
  description:
    "Official Privacy Policy for Annapurna Base Camp Guesthouse (4,130m). Learn how we collect, protect, and handle guest reservation and contact data.",
  alternates: {
    canonical: `${SITE_URL}/privacy`,
  },
  openGraph: {
    title: "Privacy Policy | Annapurna Base Camp Guesthouse",
    description:
      "Data privacy practices and protection standards at Annapurna Base Camp Guesthouse.",
    url: `${SITE_URL}/privacy`,
    siteName: SITE_NAME,
    type: "website",
  },
};

export default function PrivacyPolicyPage() {
  const breadcrumbSchema = getBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "Privacy Policy", url: "/privacy" },
  ]);

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#53616B]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <GlassNavbar />

      <main className="flex-grow">
        <PageHeader
          eyebrow="Legal & Privacy"
          title="Privacy Policy"
          description="How Annapurna Guest House and Restaurant collects, stores, and protects guest reservation data."
          imageSrc="/images/Annapurna-Base-Camp.jpg"
          imageAlt="Annapurna Guest House privacy policy"
          breadcrumbs={[{ label: "Privacy Policy" }]}
        />

        <section className="py-16 sm:py-24">
          <Container>
            <article className="max-w-[760px] space-y-10 text-base leading-[1.75]">
              <section className="space-y-3">
                <h2 className="text-sub-heading text-[#14242D]">
                  1. Overview &amp; Data Controller
                </h2>
                <p>
                  Annapurna Base Camp Guesthouse (&ldquo;we,&rdquo; &ldquo;our,&rdquo;
                  or &ldquo;us&rdquo;) operates mountain lodging at 4,130 meters
                  in the Annapurna Sanctuary, Kaski, Nepal. This Privacy Policy
                  explains how we collect, store, and safeguard guest information
                  submitted through our website.
                </p>
              </section>

              <section className="space-y-3">
                <h2 className="text-sub-heading text-[#14242D]">
                  2. Information We Collect
                </h2>
                <p>
                  When you book a room or contact our desk, we collect:
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>
                    <strong className="text-[#14242D]">
                      Contact Information:
                    </strong>{" "}
                    Full name, email address, and WhatsApp/phone number.
                  </li>
                  <li>
                    <strong className="text-[#14242D]">
                      Reservation Details:
                    </strong>{" "}
                    Check-in/check-out dates, room category, guest count, and
                    promotional coupon codes.
                  </li>
                  <li>
                    <strong className="text-[#14242D]">
                      Emergency Contact Details:
                    </strong>{" "}
                    Information required for altitude safety and rescue liaisons.
                  </li>
                </ul>
              </section>

              <section className="space-y-3">
                <h2 className="text-sub-heading text-[#14242D]">
                  3. How We Use Your Data
                </h2>
                <ul className="list-disc pl-6 space-y-2">
                  <li>
                    Processing, confirming, and managing your room reservations.
                  </li>
                  <li>
                    Communicating via WhatsApp or email regarding trail
                    conditions, arrivals, and weather updates.
                  </li>
                  <li>
                    Coordinating emergency medical evacuation if altitude illness
                    occurs.
                  </li>
                  <li>
                    We never sell, rent, or lease guest personal information to
                    third parties.
                  </li>
                </ul>
              </section>

              <section className="space-y-3">
                <h2 className="text-sub-heading text-[#14242D]">
                  4. Data Security &amp; Contact
                </h2>
                <p>
                  Reservation records are stored in encrypted databases
                  accessible only to authorized guesthouse staff. For data
                  inquiries or deletion requests, contact{" "}
                  <a
                    href="mailto:privacy@abc-annapurnaguesthouse.com"
                    className="underline text-[#112B3C]"
                  >
                    privacy@abc-annapurnaguesthouse.com
                  </a>
                  .
                </p>
              </section>
            </article>
          </Container>
        </section>
      </main>

      <Footer />
    </div>
  );
}
