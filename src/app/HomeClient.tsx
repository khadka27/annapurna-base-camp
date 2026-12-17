"use client";

import React from "react";
import { FloatingNavbar } from "@/components/home/FloatingNavbar";
import { CinematicHero } from "@/components/home/CinematicHero";
import { BookingSearch } from "@/components/home/BookingSearch";
import { CurvedRoomCarousel } from "@/components/home/CurvedRoomCarousel";
import { ScrollTextReveal } from "@/components/home/ScrollTextReveal";
import { ExperienceBento } from "@/components/home/ExperienceBento";
import { RollingCounter } from "@/components/home/RollingCounter";
import { FacilitiesAccordion } from "@/components/home/FacilitiesAccordion";
import { ExpandingMountainReveal } from "@/components/home/ExpandingMountainReveal";
import { DiningExperience } from "@/components/home/DiningExperience";
import { MountainWeather } from "@/components/home/MountainWeather";
import { GallerySlider } from "@/components/home/GallerySlider";
import { TrekFeature } from "@/components/home/TrekFeature";
import { FAQSection } from "@/components/home/FAQSection";
import { HomeFooter } from "@/components/home/HomeFooter";
import { BookingModal } from "@/components/BookingModal";
import { AdminDashboard } from "@/components/AdminDashboard";

export default function HomeClient() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0F141C] overflow-x-clip">
      <FloatingNavbar />

      <main className="flex-grow">
        <CinematicHero />
        <BookingSearch />
        <CurvedRoomCarousel />
        <ScrollTextReveal />
        <ExperienceBento />
        <RollingCounter />
        <FacilitiesAccordion />
        <ExpandingMountainReveal />
        <DiningExperience />
        <MountainWeather />
        <GallerySlider />
        <TrekFeature />
        <FAQSection />
      </main>

      <HomeFooter />
      <BookingModal />
      <AdminDashboard />
    </div>
  );
}
