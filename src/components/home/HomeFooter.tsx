"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { useCms } from "@/context/CmsContext";
import { useToast } from "@/context/ToastContext";
import ValeWaitlistFooter from "@/components/ui/vale-waitlist-footer";
import { EASE } from "@/components/animations/motion-config";
import { ArrowUpRight, Check, X } from "lucide-react";

export function HomeFooter() {
  const { setSelectedRoomForBooking, rooms } = useCms();
  const { toast } = useToast();
  const [cookieAccepted, setCookieAccepted] = useState<boolean>(true);
  const [subscriberEmail, setSubscriberEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [allowCurtain, setAllowCurtain] = useState(false);

  const footerContentRef = useRef<HTMLDivElement | null>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const consent = localStorage.getItem("cookie_consent");
    if (!consent) {
      setCookieAccepted(false);
    }
  }, []);

  // Only use subtle curtain sticky when footer content fits inside viewport
  useEffect(() => {
    const checkHeight = () => {
      const el = footerContentRef.current;
      if (!el) return;
      setAllowCurtain(
        window.innerWidth >= 1024 &&
          el.offsetHeight < window.innerHeight - 40
      );
    };
    checkHeight();
    window.addEventListener("resize", checkHeight, { passive: true });
    return () => window.removeEventListener("resize", checkHeight);
  }, []);

  const handleDismissCookie = () => {
    localStorage.setItem("cookie_consent", "true");
    setCookieAccepted(true);
  };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!subscriberEmail) return;
    setSubscribed(true);
    toast.success("Subscribed to seasonal trail updates.", "Subscribed");
    setTimeout(() => {
      setSubscribed(false);
      setSubscriberEmail("");
    }, 4500);
  };

  const handleBookNow = () => {
    if (rooms && rooms.length > 0) {
      setSelectedRoomForBooking(rooms[0]);
    }
  };

  return (
    <footer className="relative bg-[#0E1422] text-white">
      {/* Painted Highland Valley CTA Card (sits above curtain) */}
      <div className="relative z-10 bg-white text-[#0F141C] border-t border-[#E7E8EB]">
        <ValeWaitlistFooter
          height={480}
          brand="Annapurna Guest House"
          mark={
            <Image
              src="/images/logo-annapurna-emblem.png"
              alt="Annapurna Guest House"
              width={40}
              height={40}
              className="w-full h-full object-contain"
            />
          }
          headline="Your Himalayan Stay Awaits"
          subline="Receive seasonal trail conditions, weather updates, and room openings at 4,130 m."
          cta="Join Trail Updates"
          placeholder="you@example.com"
          submitLabel="Join"
          doneHeadline="You're on the trail list"
          doneLabel="Joined"
          contactTitle="Planning your ABC trek?"
          contactLine="Explore rooms at Annapurna Base Camp or message our lodge desk."
          links={[
            { label: "Explore Rooms", href: "/rooms" },
            { label: "Contact Us", href: "/contact" },
          ]}
          onJoin={async (email) => {
            await new Promise((r) => setTimeout(r, 600));
            toast.success(
              `Added ${email} to seasonal trail updates.`,
              "Subscribed"
            );
          }}
        />
      </div>

      {/* Curtain Reveal Dark Footer */}
      <div
        ref={footerContentRef}
        className={`bg-[#0E1422] ${
          allowCurtain && !shouldReduceMotion ? "sticky bottom-0 z-0" : "relative z-10"
        }`}
      >
        <div className="w-full max-w-[1200px] mx-auto px-5 sm:px-8 pt-20 sm:pt-28 pb-14">
          {/* Large Editorial Footer Heading & Pill CTA */}
          <div className="pb-16 sm:pb-20 border-b border-white/10 flex flex-col lg:flex-row lg:items-end justify-between gap-10">
            <motion.h2
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.75, ease: EASE }}
              className="text-section-ref text-white max-w-3xl"
            >
              Your Himalayan Stay,{" "}
              <span className="font-italic-accent block text-[#B9C8FF]">
                Starts Here.
              </span>
            </motion.h2>

            <motion.div
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.6, delay: 0.15, ease: EASE }}
              className="flex flex-wrap items-center gap-3 shrink-0"
            >
              <button
                type="button"
                onClick={handleBookNow}
                className="h-[62px] px-8 rounded-full bg-white hover:bg-[#F2F3F5] text-[#0F141C] text-[16px] font-medium inline-flex items-center gap-2.5 transition-transform duration-200 hover:-translate-y-0.5 cursor-pointer"
              >
                <span>Book Your Stay</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </motion.div>
          </div>

          {/* Staggered Minimal Footer Grid */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.65, delay: 0.1, ease: EASE }}
            className="py-14 sm:py-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12"
          >
            <div className="space-y-4">
              <Link href="/" className="inline-block focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B9C8FF] rounded-lg">
                <Image
                  src="/images/logo-annapurna-light.png"
                  alt="Annapurna Guest House and Restaurant"
                  width={210}
                  height={55}
                  className="h-10 sm:h-11 w-auto object-contain"
                />
              </Link>
              <p className="text-sm text-[#8B919B] leading-[1.6]">
                Annapurna Base Camp (4,130 m), Kaski District, Nepal. Warm
                mountain rooms, authentic local meals, and Gurung hospitality.
              </p>
            </div>

            <div className="space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8B919B]">
                Explore
              </p>
              <ul className="space-y-2.5 text-sm text-white/80">
                <li>
                  <Link href="/" className="hover:text-white transition-colors">
                    Home
                  </Link>
                </li>
                <li>
                  <Link
                    href="/rooms"
                    className="hover:text-white transition-colors"
                  >
                    Rooms
                  </Link>
                </li>
                <li>
                  <Link
                    href="/services"
                    className="hover:text-white transition-colors"
                  >
                    Services
                  </Link>
                </li>
                <li>
                  <Link
                    href="/gallery"
                    className="hover:text-white transition-colors"
                  >
                    Gallery
                  </Link>
                </li>
                <li>
                  <Link
                    href="/experiences"
                    className="hover:text-white transition-colors"
                  >
                    Experiences
                  </Link>
                </li>
                <li>
                  <Link
                    href="/trek"
                    className="hover:text-white transition-colors"
                  >
                    ABC Trek Guide
                  </Link>
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8B919B]">
                Contact
              </p>
              <ul className="space-y-2.5 text-sm text-white/80">
                <li>
                  <a
                    href="tel:+9779866060057"
                    className="hover:text-white transition-colors"
                  >
                    +977 9866060057
                  </a>
                </li>
                <li>
                  <a
                    href="tel:+9779844920552"
                    className="hover:text-white transition-colors"
                  >
                    +977 9844920552
                  </a>
                </li>
                <li>
                  <a
                    href="https://wa.me/9779846063557"
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-[#B9C8FF] transition-colors"
                  >
                    WhatsApp: +977 9846063557
                  </a>
                </li>
                <li>
                  <a
                    href="mailto:info@abc-annapurnaguesthouse.com"
                    className="hover:text-white transition-colors break-all"
                  >
                    info@abc-annapurnaguesthouse.com
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.instagram.com/annapurna_guest_house/"
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-[#B9C8FF] transition-colors"
                  >
                    Instagram @annapurna_guest_house
                  </a>
                </li>
              </ul>
            </div>

            <div className="space-y-4">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8B919B]">
                Trail Updates
              </p>
              <form onSubmit={handleSubscribe} className="space-y-2">
                <label htmlFor="home-footer-email" className="sr-only">
                  Email address
                </label>
                <div className="flex items-center gap-2">
                  <input
                    id="home-footer-email"
                    type="email"
                    required
                    value={subscriberEmail}
                    onChange={(e) => setSubscriberEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full min-w-0 h-11 px-4 rounded-full bg-white/5 border border-white/15 text-sm text-white placeholder:text-[#8B919B] focus:outline-none focus:border-[#B9C8FF]"
                  />
                  <button
                    type="submit"
                    className="h-11 px-5 rounded-full bg-white text-[#0F141C] text-sm font-medium shrink-0 hover:bg-[#F2F3F5] transition-colors cursor-pointer"
                  >
                    {subscribed ? <Check className="w-4 h-4" /> : "Join"}
                  </button>
                </div>
              </form>
            </div>
          </motion.div>

          <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#8B919B]">
            <p>
              © {new Date().getFullYear()} Annapurna Guest House and Restaurant.
              All rights reserved.
            </p>
            <div className="flex flex-wrap items-center gap-6">
              <Link href="/privacy" className="hover:text-white transition-colors">
                Privacy Policy
              </Link>
              <Link href="/terms" className="hover:text-white transition-colors">
                Terms &amp; Conditions
              </Link>
              <Link
                href="/cancellation-policy"
                className="hover:text-white transition-colors"
              >
                Cancellation Policy
              </Link>
            </div>
          </div>
        </div>
      </div>

      {!cookieAccepted && (
        <div className="fixed bottom-4 right-4 left-4 sm:left-auto sm:max-w-sm z-40 bg-white text-[#0F141C] p-4 rounded-2xl shadow-xl border border-[#E7E8EB] flex items-start justify-between gap-4">
          <div className="text-xs leading-relaxed text-[#272E3B]">
            We use essential cookies to keep your booking session secure.{" "}
            <Link href="/privacy" className="underline text-[#0F141C]">
              Learn more
            </Link>
            .
          </div>
          <button
            type="button"
            onClick={handleDismissCookie}
            aria-label="Dismiss cookie notice"
            className="p-1.5 rounded-full hover:bg-[#F2F3F5] text-[#8B919B] hover:text-[#0F141C] shrink-0 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}
    </footer>
  );
}
