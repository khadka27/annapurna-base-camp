"use client";

import React, { useCallback, useState } from "react";
import type { ServiceItem } from "@/context/CmsContext";
import { GlassNavbar } from "@/components/GlassNavbar";
import { Footer } from "@/components/Footer";
import { BookingModal } from "@/components/BookingModal";
import { AdminDashboard } from "@/components/AdminDashboard";
import { ScrollProgress } from "@/components/animations/ScrollProgress";
import { PageTransition } from "@/components/animations/PageTransition";
import { ServicesHero } from "@/components/services/ServicesHero";
import { ServicesExperience } from "@/components/services/ServicesExperience";

export default function ServicesClient() {
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(
    null
  );

  const handleExploreAllServices = useCallback(() => {
    const target = document.getElementById("services-explorer");
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0F141C]">
      <GlassNavbar />
      <ScrollProgress />

      <main className="flex-1">
        <PageTransition>
          <ServicesHero
            onSelectService={setSelectedService}
            onExploreAllServices={handleExploreAllServices}
          />

          <ServicesExperience
            selectedService={selectedService}
            onSelectService={setSelectedService}
          />
        </PageTransition>
      </main>

      <Footer />
      <BookingModal />
      <AdminDashboard />
    </div>
  );
}
