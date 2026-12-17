export type TimeOfDayId = "sunrise" | "afternoon" | "evening" | "night";

export interface HeroExperienceMoment {
  id: TimeOfDayId;
  label: string;
  time: string;
  headingLine1: string;
  headingLine2Italic: string;
  description: string;
  image: string;
  imageAlt: string;
  objectPosition: string;
}

export const HERO_INTRO_COPY = {
  locationEyebrow: "ANNAPURNA BASE CAMP, NEPAL",
  elevationEyebrow: "4,130 M ABOVE SEA LEVEL",
  headingLine1: "Experience the",
  headingLine2Italic: "Extraordinary.",
  description:
    "From the first golden light on the peaks to quiet nights beneath the stars, discover life at Annapurna Base Camp.",
} as const;

export const HERO_EXPERIENCE_MOMENTS: HeroExperienceMoment[] = [
  {
    id: "sunrise",
    label: "Sunrise",
    time: "05:30 AM",
    headingLine1: "Wake Up Above",
    headingLine2Italic: "the Clouds.",
    description:
      "Watch the first light of the morning transform the Annapurna mountains into gold.",
    image: "/images/gallery/annapurna-alpenglow-sunrise.jpg",
    imageAlt:
      "Golden morning sunlight touching the snow peaks surrounding Annapurna Base Camp",
    objectPosition: "50% 45%",
  },
  {
    id: "afternoon",
    label: "Afternoon",
    time: "01:00 PM",
    headingLine1: "A Taste of",
    headingLine2Italic: "the Himalayas.",
    description:
      "Enjoy freshly prepared Nepali meals surrounded by breathtaking mountain scenery.",
    image: "/images/gallery/trekkers-warm-dalbhat-dinner.jpg",
    imageAlt:
      "Trekkers enjoying authentic Nepali Dal Bhat meals in the dining hall at 4,130m",
    objectPosition: "50% 50%",
  },
  {
    id: "evening",
    label: "Evening",
    time: "04:00 PM",
    headingLine1: "Slow Down and",
    headingLine2Italic: "Breathe.",
    description:
      "Rest after your trek and enjoy a peaceful evening in the heart of the mountains.",
    image: "/images/gallery/fishtail-machhapuchhre-golden-sunset.jpg",
    imageAlt:
      "Peaceful evening sunset light glowing across sacred Machhapuchhre peak",
    objectPosition: "50% 45%",
  },
  {
    id: "night",
    label: "Night",
    time: "08:30 PM",
    headingLine1: "Under a Sky",
    headingLine2Italic: "Full of Stars.",
    description:
      "Experience the quiet beauty of the Himalayas after the sun disappears behind the peaks.",
    image: "/images/gallery/annapurna-evening-ambience.jpg",
    imageAlt:
      "Quiet evening ambience beneath snow-covered Himalayan amphitheater",
    objectPosition: "50% 50%",
  },
];
