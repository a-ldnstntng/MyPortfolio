export interface ProjectItem {
  slug: string;
  name: string;
  season: string;
  addedOn: string; // Portfolio listing date, YYYY-MM-DD
  tagline: string; // One-line description under card
  subtitle: string;
  featuredWide?: boolean; // Makes LIGTAS METRO slightly wider as the top project
  cover: string; // Public path to the project cover
  github?: string;
  liveUrl?: string;
  tags: string[];
  overview: string[];
  features: { title: string; detail: string }[];
  accentColor: string;
  mockupVariant: "ligtas" | "resetaph" | "pila" | "rxpill" | "helix" | "txguard" | "yung-sampay";
}

export interface CitationItem {
  key: string;
  name: string;
  role: string;
  dates: string;
  summary: string;
  href?: string;
  badgeText: string;
}

// ─────────────────────────────────────────────────────────────────────────────
// SITE CONFIGURATION & CLEARLY MARKED PLACEHOLDERS
// Edit your links, handle, or email below in one place.
// ─────────────────────────────────────────────────────────────────────────────
export const SITE_CONFIG = {
  name: "Ali Andrei Tanting",
  shortName: "Ali Andrei",
  tagline: "leveling up with agents",
  location: "Manila, Philippines",
  university: "Polytechnic University of the Philippines",
  socials: [
    {
      label: "github",
      href: "https://github.com/a-ldnstntng", // PLACEHOLDER: update if your GitHub URL changes
    },
    {
      label: "linkedin",
      href: "https://www.linkedin.com/in/ali-andrei-tanting-126a7140b",
    },
    {
      label: "x",
      href: "https://x.com/liandrei_",
    },
    {
      label: "email",
      href: "mailto:andreiladines1901@gmail.com", // PLACEHOLDER: replace with your preferred email address
    },
  ],
};

// ─────────────────────────────────────────────────────────────────────────────
// INLINE HOVER CITATIONS FOR HOME PAGE BIO
// ─────────────────────────────────────────────────────────────────────────────
export const CITATIONS: Record<string, CitationItem> = {
  pup: {
    key: "pup",
    name: "PUP Manila",
    role: "BS Computer Science (Research Track)",
    dates: "2024–Present",
    summary:
      "Focusing on graph algorithms, intelligent systems, and civic software engineering for Philippine urban infrastructure.",
    href: "https://www.pup.edu.ph/",
    badgeText: "P",
  },
  aiNative: {
    key: "aiNative",
    name: "AI-Native Engineering",
    role: "Directing, Reviewing & Shipping with Agents",
    dates: "Daily Practice",
    summary:
      "Engineering full-stack systems and LLM-grounded pipelines with AI coding agents in the loop — focusing on architecture specs, deterministic verification, and rapid iteration.",
    href: "/projects",
    badgeText: "A",
  },
  ligtas: {
    key: "ligtas",
    name: "LIGTAS METRO",
    role: "Flood-Aware Commute Radar",
    dates: "Fall 2026",
    summary:
      "Real-time Metro Manila flood bypass radar combining 3D MapLibre GL hazard mapping, hydrological telemetry, and vehicle passability thresholds.",
    href: "/projects/ligtas-metro",
    badgeText: "L",
  },
  resetaph: {
    key: "resetaph",
    name: "ResetaPH",
    role: "Prescription Scanner & Price Comparator",
    dates: "Fall 2026",
    summary:
      "Reads handwritten Philippine prescriptions, compares generic medicine prices across local pharmacies, and outputs a Taglish care schedule.",
    href: "/projects/resetaph",
    badgeText: "R",
  },
};

// ─────────────────────────────────────────────────────────────────────────────
// PROJECTS DATA (for ties on the same date, earlier items rank newer)
// Drop real cover images at /public/projects/[slug]/cover.png at any time.
// ─────────────────────────────────────────────────────────────────────────────
export const PROJECTS: ProjectItem[] = [
  {
    slug: "ligtas-metro",
    addedOn: "2026-10-27",
    name: "LIGTAS METRO",
    season: "Fall 2026", // PLACEHOLDER: edit season label as needed
    tagline: "Flood-aware commute radar and road passability platform for Metro Manila.",
    subtitle: "Metro Manila Flood-Safe Commute & Emergency Bypass Radar",
    featuredWide: true,
    cover: "/projects/ligtas-metro/cover.png",
    github: "https://github.com/a-ldnstntng/LIGTAS",
    liveUrl: "", // PLACEHOLDER: add deployed URL when live
    tags: [
      "React 19",
      "Vite",
      "Tailwind CSS",
      "MapLibre GL",
      "Mapillary JS",
      "Gemini API",
      "Capacitor",
      "OSM Nominatim",
    ],
    accentColor: "#EBF728",
    mockupVariant: "ligtas",
    overview: [
      "Metro Manila's major thoroughfares flood within minutes during Habagat and typhoon season, leaving commuters and motorists stranded without localized ground-truth data. LIGTAS METRO is a flood-aware commute radar and road passability platform engineered for the National Capital Region, grounded in Project NOAH, DOST-PAGASA, MMDA EFCOS, and Open-Meteo GLoFAS hydrological telemetry.",
      "The platform pairs a high-contrast MapLibre GL 3D spatial hazard radar (supporting dynamic pitch tilt, flood elevation polygons, and OpenFreeMap vector tiles) with 360° street-level baselines via Mapillary v4 so commuters can visually compare dry-weather road clearances against live water gauges across España, Sta. Mesa, Araneta, Taft, Katipunan, and the Marikina River Basin.",
      "It computes a deterministic vehicle passability matrix for Pedestrians (<0.15m), Sedans (<0.20m), and SUVs/4x4s (<0.50m), alongside a 9-column rainfall trend matrix, river discharge forecasts, one-tap emergency dispatch hotlines (911, MMDA 136, Red Cross 143), and a deterministic RAG safety advisor powered by Gemini Flash.",
    ],
    features: [
      {
        title: "Roadway Ground Truth & Passability Matrix",
        detail:
          "Live water depth gauges with deterministic clearance thresholds for Pedestrians, Sedans, and SUVs/4x4s across flood-prone NCR corridors.",
      },
      {
        title: "MapLibre GL 3D Flood Radar",
        detail:
          "Interactive 2D/3D vector basemap overlaying flood hazard polygons, river stage stations, and rainfall intensity contours.",
      },
      {
        title: "360° Photometric Street View Baselines",
        detail:
          "Integrated Mapillary v4 street-level panoramic imagery and compass bearings for verifying physical roadway elevation.",
      },
      {
        title: "Deterministic RAG Safety Advisor",
        detail:
          "Conversational route safety assistant powered by Gemini API with an offline hydrological fallback engine and official PAGASA alert citations.",
      },
    ],
  },
  {
    slug: "resetaph",
    addedOn: "2026-10-27",
    name: "ResetaPH",
    season: "Fall 2026", // PLACEHOLDER: edit season label as needed
    tagline: "Prescription scanner that decodes doctor reseta, compares PH generic drug prices, and builds a Taglish care guide.",
    subtitle: "AI Prescription Reader & Generic Medicine Price Comparator",
    featuredWide: false,
    cover: "/projects/resetaph/cover.png",
    github: "https://github.com/a-ldnstntng/resetaPH",
    liveUrl: "", // PLACEHOLDER: add deployed URL when live
    tags: [
      "React 19",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "Node.js",
      "Express",
      "Gemini API",
      "Leaflet",
      "Kotlin",
      "Docker",
    ],
    accentColor: "#38bdf8",
    mockupVariant: "resetaph",
    overview: [
      "Deciphering handwritten medical prescriptions (reseta) and navigating steep out-of-pocket drug prices at the pharmacy counter are everyday obstacles for Filipino patients, seniors, and caregivers. ResetaPH is a prescription scanner, generic medicine price comparator, and Taglish care guide tailored to Philippine clinical shorthand and commercial drug formulations.",
      "Using server-side multimodal Gemini Vision (@google/genai) with structured schema extraction and multi-model fallback, ResetaPH transcribes handwritten prescription lines—translating Latin medical shorthand (OD, BID, TID, PC, AC, PRN) into clear Taglish instructions while flagging any ambiguous cursive as an editable UncertainField for pharmacist verification.",
      "Once decoded, ResetaPH cross-references catalog pricing across Mercury Drug, South Star Drug, and Rose Pharmacy to surface generic equivalents that save up to 62%. It includes a full-screen Pharmacist Counter Mode card, an interactive Leaflet pharmacy branch locator, and a daily medication schedule with spoken audio reminders (Umaga, Tanghali, Gabi).",
    ],
    features: [
      {
        title: "Multimodal Rx Vision Decoder",
        detail:
          "Extracts brand/generic names, strengths, quantities, and sig frequencies from handwritten Philippine prescriptions with uncertain-field safety flags.",
      },
      {
        title: "PH Generic Price Comparison",
        detail:
          "Compares medicine prices across Mercury Drug, South Star Drug, and Rose Pharmacy to highlight affordable generic alternatives.",
      },
      {
        title: "Full-Screen Pharmacist Counter Card",
        detail:
          "High-contrast, large-print display mode designed to be handed directly to pharmacy counter staff for frictionless ordering.",
      },
      {
        title: "Taglish Care Guide & Spoken Schedule",
        detail:
          "Translates clinical abbreviations into a daily Umaga / Tanghali / Gabi timeline with bilingual Tagalog/English toggle and voice playback.",
      },
    ],
  },
  {
    slug: "pila",
    addedOn: "2026-12-21",
    name: "Pila",
    season: "Dec 2026",
    tagline: "Book a visit, check in, and see how many people are ahead of you.",
    subtitle: "Multi-branch booking and queue management",
    cover: "/projects/pila/cover.png",
    github: "https://github.com/Lucero-Na-Pusa/Multi-Branch_Management_system",
    tags: ["Node.js", "Express", "Prisma", "PostgreSQL", "Playwright"],
    accentColor: "#2942FA",
    mockupVariant: "pila",
    overview: [
      "Pila connects appointment booking with the queue at each branch. Customers can find a service near them, reserve a time, and get a numbered ticket when they check in.",
      "Staff see the waiting list for their branch. As they call tickets and finish visits, customers can follow their place in line.",
    ],
    features: [
      { title: "Branch search", detail: "Search by service, organization, or address and review available times in Manila time." },
      { title: "Check-in", detail: "Turn a confirmed appointment into a queue ticket on the day of the visit." },
      { title: "Repeat visits", detail: "Pick a past visit to book the same service at the same branch for a new date." },
    ],
  },
  {
    slug: "rxpill",
    addedOn: "2026-12-21",
    name: "RxPill",
    season: "Dec 2026",
    tagline: "A bilingual medication reminder prototype with a garden that grows as you log doses.",
    subtitle: "Illustrated mobile reminder prototype",
    cover: "/projects/rxpill/cover.png",
    tags: ["Figma", "HTML", "CSS", "JavaScript"],
    accentColor: "#00865A",
    mockupVariant: "rxpill",
    overview: [
      "RxPill explores a simple question people face when following a daily schedule. Did I already log this dose? The Today screen pairs each scheduled medicine with a time and shows which entries are complete.",
      "The prototype uses fictional schedules and simulated reminders. Each entry adds flowers to a small garden, giving the day a visual record.",
    ],
    features: [
      { title: "Today view", detail: "Check the next scheduled entry and review what has already been logged." },
      { title: "Garden progress", detail: "Watch the garden fill with flowers against a sky that changes from morning to night." },
      { title: "Language options", detail: "Explore the main flow in Filipino or preview it in English." },
    ],
  },
  {
    slug: "helix",
    addedOn: "2026-12-21",
    name: "HELIX",
    season: "Dec 2026",
    tagline: "A browser IDE for writing and testing clinical rules against synthetic data.",
    subtitle: "HELIX Studio and rule evaluator",
    cover: "/projects/helix/cover.png",
    github: "https://github.com/a-ldnstntng/HELIX",
    tags: ["C11", "WebAssembly", "Emscripten", "Monaco Editor"],
    accentColor: "#BBD7B2",
    mockupVariant: "helix",
    overview: [
      "HELIX Studio puts a rule editor, sample data, and evaluation results in one workspace. Start with a preset, change a condition or an input value, and run the rule again to see which records trigger an alert.",
      "The C lexer, parser, and evaluator run in the browser as WebAssembly. Monaco handles editing and syntax highlighting while a worker runs the language engine.",
    ],
    features: [
      { title: "Rule analysis", detail: "Check source code for errors before running it against a dataset." },
      { title: "Typed inputs", detail: "Mark a value as missing to test how a rule handles it differently from zero, false, or an empty string." },
      { title: "Repeatable examples", detail: "Each preset pairs synthetic records with a fixed evaluation time so results can be compared across edits." },
    ],
  },
  {
    slug: "txguard",
    addedOn: "2026-12-21",
    name: "TxGuard Studio",
    season: "Dec 2026",
    tagline: "Step through nested transactions and see how each savepoint changes the stack.",
    subtitle: "Interactive transaction scope validator",
    cover: "/projects/txguard/cover.png",
    tags: ["React", "TypeScript", "Vite", "Monaco Editor", "Zustand", "GSAP"],
    accentColor: "#DDF45A",
    mockupVariant: "txguard",
    overview: [
      "What happens when you roll back to an earlier savepoint? TxGuard Studio lets students write a sequence of transaction commands and watch a deterministic pushdown automaton (DPDA) process it one step at a time.",
      "The simulator runs in the browser using a simplified transaction model. In the example shown here, rolling back to a removes the newer savepoint b. Releasing a then lets the transaction commit.",
    ],
    features: [
      { title: "Sequence editor", detail: "Write a sequence or load an example to explore nested transactions, duplicate savepoint names, and missing rollback targets." },
      { title: "State diagram", detail: "Follow the active state and transition rule alongside the current command and stack." },
      { title: "Trace playback", detail: "Advance by one statement or one transition to see how a single rollback can take several steps." },
    ],
  },
  {
    slug: "yung-sampay",
    addedOn: "2026-11-25",
    name: "Nanay’s Rooftop Laundry",
    season: "Fall 2026",
    tagline: "A Filipino 3D rooftop arcade game about rescuing laundry before the monsoon hits.",
    subtitle: "Filipino Rooftop Arcade Game",
    cover: "/projects/yung-sampay/cover.png",
    tags: ["Godot 4.7", "GDScript", "Blender"],
    accentColor: "#26332f",
    mockupVariant: "yung-sampay",
    overview: [
      "Nanay’s Rooftop Laundry brings a Filipino neighborhood to life as a blocky, high-angle 3D diorama inspired by Unrailed! Grab the sinampay from clotheslines, toss it into the blue batya, and work around gusts, barbecue smoke, and cats that steal laundry.",
      "The seven-day campaign starts at Nanay’s laundry counter. Take customer orders, make your way to the rooftop, and end the day with a receipt and grade. Bagyo Rush and Daily Forecast offer shorter ways to play.",
    ],
    features: [
      {
        title: "Seven-Day Laundry Campaign",
        detail: "Each day changes the rooftop routine with new hazards and tools, including clothesline pulleys, wind-catching baskets, and movable drying racks.",
      },
      {
        title: "3D Filipino Neighborhood",
        detail: "A high-angle camera frames blocky Blender-made characters, corrugated roofs, and familiar details like the batya and neighborhood tindahan.",
      },
      {
        title: "English and Tagalog",
        detail: "Switch the interface between English and Tagalog and play with a controller or remappable keyboard controls.",
      },
    ],
  },
];

// Placeholder array for future Hackathon photo archives on /gallery
export const GALLERY_ARCHIVES: {
  id: string;
  title: string;
  event: string;
  date: string;
  src: string;
}[] = [];
