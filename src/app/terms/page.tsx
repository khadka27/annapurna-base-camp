import React from "react";
import { Metadata } from "next";
import { GlassNavbar } from "@/components/GlassNavbar";
import { Footer } from "@/components/Footer";
import { PageHeader } from "@/components/shared/PageHeader";
import { Container } from "@/components/layout/Container";
import { SITE_URL, SITE_NAME, getBreadcrumbSchema } from "@/lib/seo-schemas";

export const metadata: Metadata = {
  title: "Terms & Conditions • Official Guest Stay Terms",
  description:
    "Official Terms of Service and Stay Conditions at Annapurna Base Camp Guesthouse (4,130m). Read reservation guidelines, altitude safety rules, and stay terms.",
  alternates: {
    canonical: `${SITE_URL}/terms`,
  },
  openGraph: {
    title: "Terms & Conditions | Annapurna Base Camp Guesthouse",
    description:
      "Terms of service, altitude safety disclaimers, and room stay policies.",
    url: `${SITE_URL}/terms`,
    siteName: SITE_NAME,
    type: "website",
  },
};

export default function TermsPage() {
  const breadcrumbSchema = getBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "Terms & Conditions", url: "/terms" },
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
          eyebrow="Legal & Governance"
          title="Terms & Conditions"
          description="Reservation guidelines, sanctuary conduct, and high-altitude stay conditions at Annapurna Base Camp."
          imageSrc="/images/Lodge-in-Annapurna-base-camp.jpg"
          imageAlt="Annapurna Guest House terms and conditions"
          breadcrumbs={[{ label: "Terms & Conditions" }]}
        />

        <section className="py-16 sm:py-24">
          <Container>
            <article className="max-w-[760px] space-y-10 text-base leading-[1.75]">
              <section className="space-y-3">
                <h2 className="text-sub-heading text-[#14242D]">
                  1. Reservation &amp; Confirmation
                </h2>
                <p>
                  By booking a room at Annapurna Base Camp Guesthouse (4,130m),
                  guests agree to these Terms &amp; Conditions. Online
                  reservation requests enter an initial Pending status and are
                  confirmed by our lodge management desk.
                </p>
              </section>

              <section className="space-y-3">
                <h2 className="text-sub-heading text-[#14242D]">
                  2. Altitude Safety &amp; Medical Disclaimer
                </h2>
                <p>
                  Annapurna Base Camp sits at 4,130 metres above sea level.
                  Guests acknowledge that:
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>
                    Acute Mountain Sickness (AMS) is an inherent risk of
                    high-altitude trekking.
                  </li>
                  <li>
                    Guests are responsible for physical readiness, proper
                    acclimatization, and appropriate cold-weather gear.
                  </li>
                  <li>
                    Lodge staff may recommend immediate descent or emergency
                    evacuation if severe altitude symptoms appear.
                  </li>
                </ul>
              </section>

              <section className="space-y-3">
                <h2 className="text-sub-heading text-[#14242D]">
                  3. Guest Conduct &amp; Sanctuary Rules
                </h2>
                <ul className="list-disc pl-6 space-y-2">
                  <li>
                    <strong className="text-[#14242D]">
                      Environmental Preservation:
                    </strong>{" "}
                    Littering within the Annapurna Conservation Area (ACAP) is
                    strictly prohibited.
                  </li>
                  <li>
                    <strong className="text-[#14242D]">Quiet Hours:</strong>{" "}
                    Quiet hours are observed in sleeping areas from 9:30 PM to
                    5:00 AM.
                  </li>
                  <li>
                    <strong className="text-[#14242D]">
                      Check-in / Check-out:
                    </strong>{" "}
                    Standard check-in begins at 12:00 PM; check-out is by 10:00
                    AM.
                  </li>
                </ul>
              </section>

              <section className="space-y-3">
                <h2 className="text-sub-heading text-[#14242D]">
                  4. Force Majeure &amp; Weather Delays
                </h2>
                <p>
                  Severe Himalayan weather, trail closures, or official
                  advisories constitute Force Majeure. While we assist with
                  rescheduling, the guesthouse is not liable for indirect travel
                  delay costs.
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
