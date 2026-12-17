import React from "react";
import { Metadata } from "next";
import { GlassNavbar } from "@/components/GlassNavbar";
import { Footer } from "@/components/Footer";
import { PageHeader } from "@/components/shared/PageHeader";
import { Container } from "@/components/layout/Container";
import { SITE_URL, SITE_NAME, getBreadcrumbSchema } from "@/lib/seo-schemas";

export const metadata: Metadata = {
  title: "Cancellation & Refund Policy • Transparent Guidelines",
  description:
    "Official Cancellation & Refund Policy for room reservations at Annapurna Base Camp Guesthouse. Learn about refund percentages, weather rescheduling, and cancellation rules.",
  alternates: {
    canonical: `${SITE_URL}/cancellation-policy`,
  },
  openGraph: {
    title: "Cancellation & Refund Policy | Annapurna Base Camp Guesthouse",
    description:
      "Transparent reservation cancellation timeline and weather refund rules.",
    url: `${SITE_URL}/cancellation-policy`,
    siteName: SITE_NAME,
    type: "website",
  },
};

export default function CancellationPolicyPage() {
  const breadcrumbSchema = getBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "Cancellation & Refund Policy", url: "/cancellation-policy" },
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
          eyebrow="Reservation Policies"
          title="Cancellation & Refund Policy"
          description="Clear, flexible guidelines built around mountain weather and Himalayan trekking schedules."
          imageSrc="/images/Annapurna-Base-Camp.jpg"
          imageAlt="Annapurna Guest House cancellation policy"
          breadcrumbs={[{ label: "Cancellation Policy" }]}
        />

        <section className="py-16 sm:py-24">
          <Container>
            <article className="max-w-[760px] space-y-12 text-base leading-[1.75]">
              <section className="space-y-5">
                <h2 className="text-sub-heading text-[#14242D]">
                  1. Standard Cancellation Timeline
                </h2>
                <p>
                  Trekking schedules in the Himalayas can shift due to pacing,
                  weather, or flight timings. Standard cancellations follow this
                  schedule:
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 pt-2">
                  <div className="p-5 rounded-xl bg-[#F7F9FA] border border-[#E1E7EA] space-y-1.5">
                    <span className="text-xs font-semibold text-[#227255] block">
                      7+ Days Prior
                    </span>
                    <span className="text-2xl font-medium text-[#14242D] block">
                      100% Refund
                    </span>
                    <span className="text-xs text-[#697781] block">
                      Full refund or free date change
                    </span>
                  </div>

                  <div className="p-5 rounded-xl bg-[#F7F9FA] border border-[#E1E7EA] space-y-1.5">
                    <span className="text-xs font-semibold text-[#C58A3C] block">
                      3 to 6 Days Prior
                    </span>
                    <span className="text-2xl font-medium text-[#14242D] block">
                      75% Refund
                    </span>
                    <span className="text-xs text-[#697781] block">
                      25% administrative fee
                    </span>
                  </div>

                  <div className="p-5 rounded-xl bg-[#F7F9FA] border border-[#E1E7EA] space-y-1.5">
                    <span className="text-xs font-semibold text-[#B93C3C] block">
                      Under 48 Hours
                    </span>
                    <span className="text-2xl font-medium text-[#14242D] block">
                      50% Credit
                    </span>
                    <span className="text-xs text-[#697781] block">
                      Voucher for future season
                    </span>
                  </div>
                </div>
              </section>

              <section className="space-y-3">
                <h2 className="text-sub-heading text-[#14242D]">
                  2. Weather &amp; Flight Exceptions
                </h2>
                <p>
                  If a delay is caused by severe snowstorms, avalanche warnings,
                  Pokhara/Kathmandu flight cancellations, or ACAP trail
                  closures:
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>
                    Reschedule your room dates within the current or upcoming
                    trekking season with no fee.
                  </li>
                  <li>
                    Or receive a full refund upon providing flight/weather
                    cancellation documentation.
                  </li>
                </ul>
              </section>

              <section className="space-y-3">
                <h2 className="text-sub-heading text-[#14242D]">
                  3. Requesting a Cancellation
                </h2>
                <p>
                  Email{" "}
                  <a
                    href="mailto:bookings@abc-annapurnaguesthouse.com"
                    className="underline text-[#112B3C]"
                  >
                    bookings@abc-annapurnaguesthouse.com
                  </a>{" "}
                  or message WhatsApp at{" "}
                  <strong className="text-[#14242D]">+977 9846063557</strong>{" "}
                  with your booking reference ID.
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
