import type { ServiceItem } from "@/context/CmsContext";

export function getServicePhoto(service: ServiceItem): {
  src: string;
  alt: string;
} {
  const title = service.title.toLowerCase();
  if (title.includes("dining") || title.includes("dal bhat")) {
    return {
      src: "/images/gallery/trekkers-warm-dalbhat-dinner.jpg",
      alt: "Trekkers enjoying hot Dal Bhat inside Annapurna Guest House",
    };
  }
  if (title.includes("helicopter") || title.includes("evacuation")) {
    return {
      src: "/images/gallery/abc-helicopter-sanctuary.jpg",
      alt: "Annapurna Base Camp helipad and mountain ridge",
    };
  }
  if (title.includes("shower")) {
    return {
      src: "/images/gallery/lodge-exterior-misty-peaks.jpg",
      alt: "Annapurna Guest House alpine lodge in the Himalayan mist",
    };
  }
  if (title.includes("wifi") || title.includes("starlink")) {
    return {
      src: "/images/gallery/restaurant-dining-hall-interior.jpg",
      alt: "Connected dining lounge at Annapurna Guest House",
    };
  }
  if (title.includes("guide") || title.includes("porter")) {
    return {
      src: "/images/gallery/himalayan-prayer-flags-abc.jpg",
      alt: "Annapurna Sanctuary trekking trail with prayer flags",
    };
  }
  if (title.includes("oxygen") || title.includes("medical")) {
    return {
      src: "/images/gallery/annapurna-peak-view.jpg",
      alt: "High-altitude views from Annapurna Base Camp safety station",
    };
  }
  return {
    src: "/images/gallery/guest-house-lodge-patio.jpg",
    alt: service.title,
  };
}
