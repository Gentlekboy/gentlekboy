export type ProjectStatus = "shipped" | "ongoing";
export type ProjectBadge = "development" | "testing" | "deployment" | "live";
export type Platform = "web" | "mobile" | "desktop";

export interface Project {
  slug: string;
  title: string;
  role: string;
  status: ProjectStatus;
  badge: ProjectBadge;
  featured?: boolean;
  platforms: Platform[];
  stage?: string;
  blurb: string;
  tags: string[];
  image?: string;
  images?: string[];
  links?: {
    website?: string;
    appStore?: string;
    playStore?: string;
    admin?: string;
    merchantPortal?: string;
    github?: string;
    /** Overrides the "App Store" label, e.g. when a project has several apps. */
    appStoreLabel?: string;
    /** Any further links that don't fit the named slots above. */
    extra?: { href: string; label: string }[];
  };
}

export const projects: Project[] = [
  {
    slug: "piggyvest",
    title: "PiggyVest",
    role: "Mobile Engineer",
    status: "shipped",
    badge: "live",
    featured: true,
    platforms: ["mobile"],
    blurb:
      "Nigeria's savings and investment app, used by over 6 million people: automated savings, locked funds with interest paid upfront, group savings goals, and vetted investment opportunities. I build and ship React Native features for the iOS and Android apps.",
    tags: ["React Native", "TypeScript"],
    image: "/projects/piggyvest.jpg",
    images: [
      "/projects/piggyvest-1.jpg",
      "/projects/piggyvest-2.jpg",
      "/projects/piggyvest-3.jpg",
    ],
    links: {
      website: "https://www.piggyvest.com",
      appStore: "https://apps.apple.com/ng/app/piggyvest/id1263117994",
      playStore: "https://play.google.com/store/apps/details?id=com.piggybankng.piggy",
    },
  },
  {
    slug: "pocket",
    title: "Pocket",
    role: "Mobile Engineer",
    status: "shipped",
    badge: "live",
    featured: true,
    platforms: ["mobile"],
    blurb:
      "PiggyVest's payments app: send money to any Nigerian bank, get paid through Personal, Business, or Group Pockets, pay bills, and budget your salary with Salary Manager. I build and ship React Native features for the iOS and Android apps.",
    tags: ["React Native", "TypeScript"],
    image: "/projects/pocket.jpg",
    images: [
      "/projects/pocket-1.jpg",
      "/projects/pocket-2.jpg",
      "/projects/pocket-3.jpg",
    ],
    links: {
      website: "https://pocketapp.com",
      appStore: "https://apps.apple.com/ng/app/pocketapp-send-manage-money/id1532676793",
      playStore: "https://play.google.com/store/apps/details?id=com.abegapp",
    },
  },
  {
    slug: "social-contract",
    title: "Social Contract",
    role: "Frontend (solo)",
    status: "shipped",
    badge: "live",
    featured: true,
    platforms: ["mobile"],
    blurb:
      "A relationship app built on explicit standards and commitments instead of swipe mechanics. Design and backend by a small team. Live on iOS and Android.",
    tags: ["React Native", "Expo", "Firebase"],
    image: "/projects/social-contract.jpg",
    images: [
      "/projects/social-contract-1.jpg",
      "/projects/social-contract-2.jpg",
      "/projects/social-contract-3.jpg",
    ],
    links: {
      website: "https://socialcontractapp.com/",
      appStore: "https://apps.apple.com/ng/app/social-contract/id6759468493",
      playStore:
        "https://play.google.com/store/apps/details?id=com.socialcontract&pcampaignid=web_share",
    },
  },
  {
    slug: "etnowe",
    title: "Etnowe",
    role: "Contributor",
    status: "shipped",
    badge: "live",
    platforms: ["mobile", "web"],
    blurb:
      "An African & Caribbean grocery and restaurant delivery platform: customer and merchant mobile apps, a marketing site, a merchant support portal, and an internal admin dashboard. I fixed bugs and built order placement and refund features across the stack.",
    tags: ["React Native", "Next.js"],
    image: "/projects/etnowe.jpg",
    images: [
      "/projects/etnowe-1.jpg",
      "/projects/etnowe-2.jpg",
      "/projects/etnowe-3.jpg",
      "/projects/etnowe-website.jpg",
      "/projects/etnowe-support.jpg",
      "/projects/etnowe-admin.jpg",
    ],
    links: {
      website: "https://etnowe.com/",
      appStore: "https://apps.apple.com/us/app/etnowe-grocery-delivery/id1531814543",
      playStore:
        "https://play.google.com/store/apps/details?id=com.teyematics.etnowe",
      merchantPortal: "https://www.support.etnowe.com/",
      admin: "https://admin.etnowe.com/",
    },
  },
  {
    slug: "buxe",
    title: "Buxe",
    role: "Full-stack (solo)",
    status: "shipped",
    badge: "live",
    platforms: ["mobile"],
    blurb:
      "A ride-hailing platform with two apps: riders book trips, track drivers live, pay in-app, and share trip status with trusted contacts; drivers accept trips, navigate, and track earnings. Both live on the App Store.",
    tags: ["Expo", "Firebase", "Google Maps"],
    image: "/projects/buxe.jpg",
    images: [
      "/projects/buxe-1.jpg",
      "/projects/buxe-2.jpg",
      "/projects/buxe-3.jpg",
      "/projects/buxe-driver-1.jpg",
      "/projects/buxe-driver-2.jpg",
      "/projects/buxe-driver-3.jpg",
    ],
    links: {
      appStore: "https://apps.apple.com/ng/app/buxe/id6749169171",
      appStoreLabel: "App Store (Rider)",
      extra: [
        {
          href: "https://apps.apple.com/ng/app/buxe-driver/id6753883343",
          label: "App Store (Driver)",
        },
      ],
    },
  },
  {
    slug: "sedl",
    title: "Sedl",
    role: "Frontend (solo)",
    status: "shipped",
    badge: "live",
    platforms: ["mobile"],
    blurb:
      "A blockchain-based money transfer app: converts currency to USDC for near-instant, low-fee wallet-to-wallet transfers, with facial recognition and two-factor security. Live on iOS and Android.",
    tags: ["React Native", "Expo", "Firebase"],
    image: "/projects/sedl.jpg",
    images: [
      "/projects/sedl-1.jpg",
      "/projects/sedl-2.jpg",
      "/projects/sedl-3.jpg",
    ],
    links: {
      website: "https://sedlapp.com/",
      appStore: "https://apps.apple.com/ng/app/sedl-app/id6744427872",
      playStore: "https://play.google.com/store/apps/details?id=com.sedlapp.sedlapp",
    },
  },
  {
    slug: "vaf-eligibility-calculator",
    title: "VAF Eligibility Calculator",
    role: "Frontend Engineer",
    status: "shipped",
    badge: "live",
    platforms: ["web"],
    blurb:
      "A multi-step eligibility calculator for Stanbic IBTC's Vehicle Asset Finance (car loan) product: walks customers through personal, employment, vehicle, and financial details, then returns an instant eligibility decision. Built as an Angular SPA embedded in the bank's website.",
    tags: ["Angular", "TypeScript", "RxJS"],
    links: {
      website:
        "https://www.stanbicibtcbank.com/nigeriabank/personal/products-and-services/all-loans/vehicle-and-asset-finance",
    },
  },
  {
    slug: "networth-tracker",
    title: "Net Worth Tracker",
    role: "Frontend Engineer",
    status: "shipped",
    badge: "live",
    platforms: ["web"],
    blurb:
      "A personal finance dashboard for Stanbic IBTC customers: log assets and liabilities and track net worth over time, with downloadable and emailed reports. Built as an Angular SPA and the host site for the VAF Eligibility Calculator.",
    tags: ["Angular", "TypeScript", "RxJS"],
    image: "/projects/networth-tracker.jpg",
    links: {
      website: "https://mynetworth.stanbicibtcbank.com",
    },
  },
  {
    slug: "branch-locator",
    title: "Branch Locator",
    role: "Frontend Engineer",
    status: "shipped",
    badge: "live",
    platforms: ["mobile"],
    blurb:
      "A branch, ATM, agent, and affluent lounge locator for the Stanbic IBTC mobile app: real-time distance and availability status, with quick actions like scheduling a visit or getting directions.",
    tags: ["React Native", "Google Maps SDK"],
    image: "/projects/branch-locator.jpg",
    images: [
      "/projects/branch-locator-1.jpg",
      "/projects/branch-locator-2.jpg",
      "/projects/branch-locator-3.jpg",
    ],
    links: {
      appStore: "https://apps.apple.com/ng/app/stanbic-ibtc-mobile-3-0/id6477922208",
      playStore: "https://play.google.com/store/apps/details?id=com.StanbicMobile",
    },
  },
  {
    slug: "spend-and-save",
    title: "Spend & Save",
    role: "Frontend Engineer",
    status: "shipped",
    badge: "live",
    platforms: ["mobile"],
    blurb:
      "An automated micro-savings feature for the Stanbic IBTC mobile app: sets aside a percentage of every transaction into a savings balance, with an adjustable rate and full transaction history.",
    tags: ["React Native"],
    image: "/projects/spend-and-save.jpg",
    images: [
      "/projects/spend-and-save-1.jpg",
      "/projects/spend-and-save-2.jpg",
      "/projects/spend-and-save-3.jpg",
    ],
    links: {
      appStore: "https://apps.apple.com/ng/app/stanbic-ibtc-mobile-3-0/id6477922208",
      playStore: "https://play.google.com/store/apps/details?id=com.StanbicMobile",
    },
  },
  {
    slug: "n1-savings-challenge",
    title: "N1 Savings Challenge",
    role: "Frontend Engineer",
    status: "shipped",
    badge: "live",
    platforms: ["web"],
    blurb:
      "A gamified micro-savings web experience for Stanbic IBTC: starts users at ₦1 a day and scales up, with a plan builder, projected returns, and a dashboard tracking progress toward a savings goal.",
    tags: ["Angular"],
    links: {
      website: "https://mysavingschallenge.stanbicibtcbank.com",
    },
    image: "/projects/n1-savings-challenge.jpg",
  },
  {
    slug: "coc-odogunyan",
    title: "COC Odogunyan",
    role: "Full-stack (solo)",
    status: "ongoing",
    badge: "development",
    stage: "Active development",
    platforms: ["web", "desktop"],
    blurb:
      "A full platform for a church community: public website, a secretariat admin portal for membership and duty rosters, and an offline Bible quiz app.",
    tags: ["Next.js", "React", "Supabase", "Electron"],
  },
  {
    slug: "fikowo",
    title: "Fikowo",
    role: "Full-stack (solo)",
    status: "ongoing",
    badge: "development",
    stage: "Early development",
    platforms: ["mobile", "web"],
    blurb:
      "A kakeibo-inspired budgeting app for young Nigerian professionals, built around salary cycles instead of calendar months.",
    tags: ["Expo", "Next.js", "Supabase"],
  },
  {
    slug: "saroni",
    title: "Saroni",
    role: "Frontend (solo)",
    status: "ongoing",
    badge: "testing",
    stage: "Pre-launch",
    platforms: ["mobile"],
    blurb:
      "A symptom tracker for lupus and chronic illness: daily logging, flare tracking, and an at-a-glance health dashboard. Design and backend by a small team.",
    tags: ["React Native"],
  },
];

export const shippedProjects = projects.filter((p) => p.status === "shipped");
export const ongoingProjects = projects.filter((p) => p.status === "ongoing");
export const featuredProjects = projects.filter((p) => p.featured);

/** The single best destination for a project: its site, else a store listing. */
export function primaryLink(project: Project): string | undefined {
  const l = project.links;
  return (
    l?.website ?? l?.appStore ?? l?.playStore ?? l?.merchantPortal ?? l?.admin ?? l?.github
  );
}

const host = (href: string) => new URL(href).hostname.replace(/^www\./, "");

/** Every link a project has, labelled for display, in a stable order. */
export function projectLinks(project: Project): { href: string; label: string }[] {
  const l = project.links ?? {};
  const out: { href: string; label: string }[] = [];
  if (l.website) out.push({ href: l.website, label: host(l.website) });
  if (l.appStore) out.push({ href: l.appStore, label: l.appStoreLabel ?? "App Store" });
  if (l.playStore) out.push({ href: l.playStore, label: "Google Play" });
  if (l.merchantPortal) out.push({ href: l.merchantPortal, label: host(l.merchantPortal) });
  if (l.admin) out.push({ href: l.admin, label: host(l.admin) });
  if (l.github) out.push({ href: l.github, label: "GitHub" });
  if (l.extra) out.push(...l.extra);
  return out;
}

/** Images to show in the lightbox: the screenshots, or the cover alone if there are none. */
export function gallery(project: Project): string[] {
  if (project.images && project.images.length > 0) return project.images;
  return project.image ? [project.image] : [];
}
