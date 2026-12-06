export interface CommercialItem {
  id: string;
  index: string;
  title: string;
  shortTitle: string;
  brand: string;
  category: "QSR / Food" | "Beauty / D2C" | "Startup Pitch";
  statusLabel: "SPEC COMMERCIAL" | "COMPETITION FILM";
  duration: string;
  stackSpec: string;
  videoSrc: string | null;
  realPosterSrc: string;
  summary: string;
  highlights: string[];
  proofAssets?: {
    label: string;
    tag: string;
    src: string;
  }[];
}

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const asset = (p: string) => `${BASE_PATH}${p}`;

export const AGENCY_CONTACT = {
  name: "AEclipse Creative Agency",
  tagline: "Smart Business Strategy + AI Video Creation",
  founder: "Md. Hasan Shahriar (Mukto)",
  location: "Dhaka, Bangladesh · Serving Nationwide Online",
  whatsappDisplay: "+880 1972-821317",
  whatsappHref:
    "https://wa.me/8801972821317?text=Hi%20AEclipse%20Creative%20Agency%2C%20I%20want%20to%20book%20the%20BDT%208%2C000%20Paid%20Pilot.",
  email: "shahriarmukto8800@gmail.com",
  competition: "DIU DBA Startup Challenge 2026 · Team Pathfinder",
  channels: [
    {
      id: "instagram",
      name: "Instagram",
      handle: "@aeclipse_1",
      url: "https://www.instagram.com/aeclipse_1",
    },
    {
      id: "facebook",
      name: "Facebook",
      handle: "aeclipse1",
      url: "https://www.facebook.com/aeclipse1/",
    },
    {
      id: "youtube",
      name: "YouTube",
      handle: "@AEclipse_1",
      url: "https://www.youtube.com/@AEclipse_1",
    },
    {
      id: "tiktok",
      name: "TikTok",
      handle: "@aeclipse.creative",
      url: "https://www.tiktok.com/@aeclipse.creative",
    },
  ],
};

export const COMMERCIAL_VAULT: CommercialItem[] = [
  {
    id: "bfc-commercial",
    index: "01",
    title: "BFC Commercial",
    shortTitle: "01 // BFC COMMERCIAL",
    brand: "BFC — Spec Commercial",
    category: "QSR / Food",
    statusLabel: "SPEC COMMERCIAL",
    duration: "00:20",
    stackSpec: "QSR · 20S · SPEC COMMERCIAL",
    videoSrc: asset("/videos/bfc-benchmark-20s.mp4"),
    realPosterSrc: asset("/posters/bfc-benchmark-poster.jpg"),
    summary:
      "A 20-second AI-directed QSR food commercial with slow-motion crunch physics, branded packaging continuity, and broadcast audio—produced without a physical studio shoot.",
    highlights: [
      "Zero studio or food-shoot cost",
      "9:16 Reels & Shorts ready",
      "Broadcast-mastered sound design",
    ],
  },
  {
    id: "klassy-missy-commercial",
    index: "02",
    title: "Klassy Missy Commercial",
    shortTitle: "02 // KLASSY MISSY COMMERCIAL",
    brand: "Klassy Missy — Spec Commercial",
    category: "Beauty / D2C",
    statusLabel: "SPEC COMMERCIAL",
    duration: "00:24",
    stackSpec: "BEAUTY · 24S · SPEC COMMERCIAL",
    videoSrc: asset("/videos/klassy-missy-v2-pro.mp4"),
    realPosterSrc: asset("/posters/klassy-missy-poster.jpg"),
    summary:
      "A D2C skincare concept commercial showcasing consistent character, Dhaka daylight environment, authentic product bottles, and Bangla kinetic hooks.",
    highlights: [
      "Consistent character & product lock",
      "Bangla hook & typography overlay",
      "Visual QA verified before delivery",
    ],
    proofAssets: [
      {
        label: "Look Lock Ref",
        tag: "LOOK",
        src: asset("/proof/cs09-look-ref.jpg"),
      },
      {
        label: "Character Sheet",
        tag: "CHARACTER",
        src: asset("/proof/nadia-character-sheet.jpg"),
      },
      {
        label: "Location Plate",
        tag: "LOCATION",
        src: asset("/proof/dhaka-vanity-location.jpg"),
      },
      {
        label: "Visual QA Sheet",
        tag: "QA",
        src: asset("/proof/klassy-missy-v2-qa-sheet.png"),
      },
    ],
  },
  {
    id: "team-pathfinder-pitch",
    index: "03",
    title: "Team Pathfinder Pitch",
    shortTitle: "03 // TEAM PATHFINDER PITCH",
    brand: "DIU DBA Startup Challenge 2026",
    category: "Startup Pitch",
    statusLabel: "COMPETITION FILM",
    duration: "01:37",
    stackSpec: "STARTUP CHALLENGE · 01:37",
    videoSrc: asset("/videos/team-pathfinder-pitch-reel.mp4"),
    realPosterSrc: asset("/posters/team-pathfinder-poster.jpg"),
    summary:
      "Our official competition pitch film for Team Pathfinder, showing how AEclipse delivers studio-grade AI commercials at 60%+ lower cost than traditional Dhaka agencies.",
    highlights: [
      "Full Bangla narrative pitch",
      "Custom motion-graphics overlays",
      "Live traction & business proof",
    ],
  },
];

export const FOUR_GATE_STEPS = [
  {
    gate: "01",
    title: "Story & Hook Lock",
    detail: "Customer tension, 3-second scroll hook, and Brand DNA locked first.",
  },
  {
    gate: "02",
    title: "Visual Look Lock",
    detail: "Color split (60:30:10), natural lighting, and cinema framing previewed.",
  },
  {
    gate: "03",
    title: "Asset Sheet Lock",
    detail: "Character, location, and product sheets frozen before rendering.",
  },
  {
    gate: "04",
    title: "Render & QA Master",
    detail: "AI cinema render, Bangla typography, audio master, and visual QA.",
  },
];

export const PRICING_TIERS = [
  {
    id: "pilot",
    tag: "TRIAL PACK",
    name: "Paid Pilot",
    price: "BDT 8,000",
    cadence: "One-Time · 2 Videos",
    featured: false,
    accent: "cobalt" as const,
    features: [
      "2 custom AI commercial shorts (15–20s)",
      "Bangla/English script, voice & subtitles",
      "Delivered in 48 hours",
    ],
  },
  {
    id: "starter",
    tag: "SME STARTER",
    name: "Starter Shorts",
    price: "BDT 25,000",
    cadence: "/ month · 8 Shorts",
    featured: false,
    accent: "ink" as const,
    features: [
      "8 story-first AI shorts per month",
      "Brand DNA color, voice & type lock",
      "24–48h turnaround + 1 revision/video",
    ],
  },
  {
    id: "growth",
    tag: "MOST POPULAR",
    name: "Growth Studio",
    price: "BDT 45,000",
    cadence: "/ month · 16 Shorts",
    featured: true,
    accent: "vermilion" as const,
    features: [
      "16 AI shorts/month across FB, IG, YT & TikTok",
      "Full Character & Product Asset Sheet Lock",
      "Weekly retention analytics + priority queue",
    ],
  },
];

export const TEAM_PATHFINDER = [
  {
    name: "Md. Hasan Shahriar (Mukto)",
    studentId: "251-11-177",
    role: "Founder & Creative Director",
  },
  {
    name: "Mushfiqur Rahman",
    studentId: "251-11-151",
    role: "CEO & Brand Research",
  },
  {
    name: "Ismail Jabiullah Tajim",
    studentId: "251-11-178",
    role: "Growth & Client Strategy",
  },
  {
    name: "Sharika Islam",
    studentId: "251-11-160",
    role: "Operations & Finance",
  },
];

export const STARTUP_FINANCIALS = [
  { year: "Year 1 (2027)", sales: "BDT 19.2L", margin: "27.1% Net" },
  { year: "Year 2 (2028)", sales: "BDT 47.4L", margin: "33.8% Net" },
  { year: "Year 3 (2029)", sales: "BDT 96.0L", margin: "36.3% Net" },
];
