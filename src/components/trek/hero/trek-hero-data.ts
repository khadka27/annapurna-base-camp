export interface TrekHeroWaypoint {
  id: string;
  name: string;
  shortName: string;
  elevation: number;
  dayLabel: string;
  stepAnchor?: string;
  description: string;
  /** Schematic SVG coordinates inside a 600 x 210 canvas (not geographic GIS). */
  x: number;
  y: number;
}

export const TREK_HERO_WAYPOINTS: TrekHeroWaypoint[] = [
  {
    id: "pokhara",
    name: "Pokhara",
    shortName: "Pokhara",
    elevation: 820,
    dayLabel: "Start · Day 1",
    stepAnchor: "step-1",
    description:
      "Lakeside expedition starting point before driving up the Modi Khola valley to Nayapul.",
    x: 40,
    y: 184,
  },
  {
    id: "tikhedhunga",
    name: "Tikhedhunga",
    shortName: "Tikhedhunga",
    elevation: 1540,
    dayLabel: "Day 1",
    stepAnchor: "step-1",
    description:
      "Clear ACAP & TIMS permit checkpoints at Birethanti and cross Modi Khola suspension bridges.",
    x: 112,
    y: 158,
  },
  {
    id: "ghorepani",
    name: "Ghorepani",
    shortName: "Ghorepani",
    elevation: 2860,
    dayLabel: "Day 2",
    stepAnchor: "step-2",
    description:
      "Ascend the 3,300 stone steps of Ulleri through oak and scarlet rhododendron forests.",
    x: 190,
    y: 108,
  },
  {
    id: "chhomrong",
    name: "Chhomrong",
    shortName: "Chhomrong",
    elevation: 2170,
    dayLabel: "Day 4",
    stepAnchor: "step-4",
    description:
      "Historic Gurung hillside village perched beneath sacred Machhapuchhre (Fishtail Peak).",
    x: 268,
    y: 130,
  },
  {
    id: "dovan",
    name: "Dovan",
    shortName: "Dovan",
    elevation: 2600,
    dayLabel: "Day 5",
    stepAnchor: "step-5",
    description:
      "Descend Chhomrong stone stairs into the shaded bamboo sanctuary canyon.",
    x: 342,
    y: 110,
  },
  {
    id: "deurali",
    name: "Deurali",
    shortName: "Deurali",
    elevation: 3200,
    dayLabel: "Day 6",
    stepAnchor: "step-6",
    description:
      "Pass Hinku Cave overhang as sub-alpine woodland opens into glacial rock walls.",
    x: 416,
    y: 80,
  },
  {
    id: "mbc",
    name: "Machhapuchhre Base Camp",
    shortName: "MBC",
    elevation: 3700,
    dayLabel: "Day 7",
    stepAnchor: "step-7",
    description:
      "High alpine plateau beneath the north ridge of Machhapuchhre before entering the sanctuary.",
    x: 490,
    y: 50,
  },
  {
    id: "abc",
    name: "Annapurna Base Camp",
    shortName: "ABC",
    elevation: 4130,
    dayLabel: "Day 7 Arrival",
    stepAnchor: "step-7",
    description:
      "Reach 4,130m inside the 360° Annapurna amphitheater — home to Annapurna Guest House.",
    x: 562,
    y: 26,
  },
];

export const TREK_SCHEMATIC_PATH =
  "M 40 184 C 78 176, 84 166, 112 158 C 148 148, 162 114, 190 108 C 224 102, 240 138, 268 130 C 296 122, 314 118, 342 110 C 374 100, 386 88, 416 80 C 446 72, 462 56, 490 50 C 520 42, 536 30, 562 26";
