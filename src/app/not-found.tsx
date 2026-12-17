import NotFound from "@/components/ui/not-found";
import { GlassNavbar } from "@/components/GlassNavbar";
import { Footer } from "@/components/Footer";
import { BookingModal } from "@/components/BookingModal";
import { AdminDashboard } from "@/components/AdminDashboard";

export default function NotFoundPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0F141C]">
      <GlassNavbar />
      <main className="flex-1">
        <NotFound
          variant="magnetic"
          code="404"
          eyebrow="Trail Marker Not Found · 4,130 m"
          title="Off the Sanctuary Trail"
          description="The route or page you requested has moved or does not exist. Let us guide you back to Annapurna Guest House."
          homeLabel="Return Home"
          homeHref="/"
          browseLabel="Explore Rooms"
          browseHref="/rooms"
          statusIcon="compass"
        />
      </main>
      <Footer />
      <BookingModal />
      <AdminDashboard />
    </div>
  );
}
