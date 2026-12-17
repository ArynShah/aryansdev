export const PALETTE_SWATCHES = [
  "#16262B", // Storms in Paris
  "#233635", // Cascades
  "#2A3E3B", // Deep River Green
  "#2B4344", // Pacific Sea Teal
  "#264A45", // Mallard Green
  "#485D60", // Yorktowne Green
];

export const PROFILE = {
  brand: "ARYAN SHAH",
  domain: "ARYANS.DEV",
  role: "FULL-STACK & AI DEVELOPER",
  location: "WATERLOO, ON",
  status: "CS @ LAURIER · CO-OP",
  bio: "Building practical software at the intersection of full-stack engineering, AI systems, and refined UI. Shipping production web applications, reinforcement learning simulations, and technical breakdowns.",
  phoneDisplay: "647-507-2505",
  phoneHref: "tel:+16475072505",
  links: [
    { label: "GITHUB", href: "https://github.com/arynshah" },
    { label: "LINKEDIN", href: "https://www.linkedin.com/in/aryan-shah-b70381203/" },
    { label: "YOUTUBE", href: "https://www.youtube.com/Crifzer" },
    { label: "EMAIL", href: "mailto:shah8623@mylaurier.ca", meta: "shah8623@mylaurier.ca" },
    { label: "PHONE", href: "tel:+16475072505", meta: "647-507-2505", isPhone: true },
  ],
};

export const PROJECTS = [
  {
    id: "creatoros",
    index: "01",
    title: "CreatorOS",
    category: "SAAS · CLOUD · ETL",
    timeline: "APR 2026 — PRESENT",
    shortStat: "2.5K+ ROWS",
    accent: "#264A45", // Mallard Green
    dotColor: "#7C9496",
    coverImage: "/images/1/cover.png",
    description:
      "Zero-cleanup analytics studio for YouTube creators. Drop raw Studio ZIP exports to normalize 2,500+ video rows into drag-and-drop dashboards—backed by Docker, AWS ECS Fargate, and Jest/Playwright CI/CD.",
    metrics: [
      { label: "RECORDS", value: "2,500+" },
      { label: "METRICS/VID", value: "20+" },
      { label: "DEPLOY", value: "AWS ECS" },
    ],
    stack: [
      "Next.js 15",
      "TypeScript",
      "PostgreSQL",
      "Prisma",
      "Recharts",
      "Docker",
      "AWS ECS",
      "GitHub Actions",
      "Jest",
      "Playwright",
    ],
    youtubeId: "", // Add YouTube video ID e.g. "dQw4w9WgXcQ"
    screenshots: [
      { src: "/images/1/1.png", alt: "Drag-and-drop analytics studio overview" },
      { src: "/images/1/2.png", alt: "ZIP archive ingestion & CSV normalization flow" },
      { src: "/images/1/3.png", alt: "CI/CD pipeline & AWS ECS deployment telemetry" },
    ],
    ctaLabel: "CASE STUDY",
    liveUrl: "https://github.com/arynshah",
    sourceUrl: "https://github.com/arynshah",
    isEmpty: false,
  },
  {
    id: "aurai",
    index: "02",
    title: "Aurai",
    category: "AI · RL · SIMULATION",
    timeline: "FEB 2026 — PRESENT",
    shortStat: "30+ STATIONS",
    accent: "#2B4344", // Pacific Sea Teal
    dotColor: "#9AB0B1",
    coverImage: "/images/2/cover.png",
    description:
      "Interactive TTC subway simulator modeling 5 lines and 30+ stations as a weighted graph. A Q-learning dispatch agent adapts train frequencies in real time to hit target rider satisfaction within 1% error.",
    metrics: [
      { label: "NETWORK", value: "5 LINES" },
      { label: "STATIONS", value: "30+" },
      { label: "RL ERROR", value: "< 1%" },
    ],
    stack: [
      "Python 3",
      "NetworkX",
      "NumPy",
      "Pygame",
      "Q-Learning",
      "A* Routing",
      "Gemini API",
    ],
    youtubeId: "",
    screenshots: [
      { src: "/images/2/1.png", alt: "Real-time TTC 5-line subway simulation canvas" },
      { src: "/images/2/2.png", alt: "Rush-hour congestion wave & dispatch control panel" },
      { src: "/images/2/3.png", alt: "Gemini API plain-English operational recap" },
    ],
    ctaLabel: "VIEW SOURCE",
    liveUrl: "https://github.com/arynshah",
    sourceUrl: "https://github.com/arynshah",
    isEmpty: false,
  },
  {
    id: "mediclear",
    index: "03",
    title: "MediClear",
    category: "REAL-TIME · HEALTH",
    timeline: "MAR 2026 — MAY 2026",
    shortStat: "SSE <200MS",
    accent: "#485D60", // Yorktowne Green (most neutral slate-teal)
    dotColor: "#B7C8C8",
    coverImage: "/images/3/cover.png",
    description:
      "Dual-portal ER communication platform bridging nurse triage and waiting-room anxiety. Streams live queue position, MRI/X-Ray status, and treatment stages to patient phones via Server-Sent Events.",
    metrics: [
      { label: "SYNC", value: "SSE LIVE" },
      { label: "LATENCY", value: "< 200ms" },
      { label: "PORTALS", value: "2 ROLES" },
    ],
    stack: [
      "React",
      "Vite",
      "Tailwind",
      "Node.js",
      "Express",
      "MongoDB Atlas",
      "SSE",
      "RBAC",
    ],
    youtubeId: "",
    screenshots: [
      { src: "/images/3/1.png", alt: "Mobile-first patient portal with live queue status" },
      { src: "/images/3/2.png", alt: "Desktop nurse command center & MRI toggles" },
      { src: "/images/3/3.png", alt: "Guided wait-room breathing pacer UI" },
    ],
    ctaLabel: "VIEW SOURCE",
    liveUrl: "https://github.com/arynshah",
    sourceUrl: "https://github.com/arynshah",
    isEmpty: false,
  },
  {
    id: "any-percent",
    index: "04",
    title: "Any%",
    category: "LIVE APP · SOCIAL",
    timeline: "MAR 2026 — PRESENT",
    shortStat: "211 RUNNERS",
    accent: "#2A3E3B", // Deep River Green
    dotColor: "#8FA6A5",
    coverImage: "/images/4/cover.png",
    description:
      "Competitive speedrunning for everyday chores. Features a LiveSplit-style timer, global/friends leaderboards, and VOD proof verification—scaled organically to 211 registered runners and 500+ runs.",
    metrics: [
      { label: "RUNNERS", value: "211" },
      { label: "RUNS", value: "500+" },
      { label: "ZONES", value: "6" },
    ],
    stack: [
      "React",
      "Vite",
      "Tailwind",
      "Firebase Auth",
      "Cloud Firestore",
      "Vercel",
    ],
    youtubeId: "",
    screenshots: [
      { src: "/images/4/1.png", alt: "LiveSplit-style chore speedrun timer" },
      { src: "/images/4/2.png", alt: "Global & friends leaderboard with VOD proof" },
      { src: "/images/4/3.png", alt: "Six categorized task zones grid" },
    ],
    ctaLabel: "OPEN / TRY IT",
    liveUrl: "https://any-percent.vercel.app",
    sourceUrl: "https://github.com/arynshah",
    isEmpty: false,
  },
  {
    id: "slot-05",
    index: "05",
    title: "Slot 05",
    category: "RESERVED",
    timeline: "TBD",
    shortStat: "IN PROGRESS",
    accent: "#485D60",
    dotColor: "#5D7477",
    coverImage: "/images/5/cover.png",
    isEmpty: true,
    emptyNote:
      "Reserved slot. Add assets under public/images/5/ and flip isEmpty to false in src/data/projects.js.",
  },
  {
    id: "slot-06",
    index: "06",
    title: "Slot 06",
    category: "RESERVED",
    timeline: "TBD",
    shortStat: "IN PROGRESS",
    accent: "#485D60",
    dotColor: "#5D7477",
    coverImage: "/images/6/cover.png",
    isEmpty: true,
    emptyNote:
      "Reserved slot. Add assets under public/images/6/ and flip isEmpty to false in src/data/projects.js.",
  },
];