// src/lib/siteNavigation.ts

export interface NavSubItem {
  title: string;
  href: string;
  description: string;
  badge?: string;
}

export interface MegaMenuPillar {
  heading: string;
  href: string;
  items: NavSubItem[];
}

export interface MegaMenuConfig {
  id: "services" | "industries" | "company" | "resources";
  label: string;
  href: string;
  eyebrow: string;
  summary: string;
  featured: {
    tag: string;
    title: string;
    metric: string;
    href: string;
  };
  columns: MegaMenuPillar[];
}

export interface CommandPaletteEntry {
  id: string;
  title: string;
  subtitle: string;
  category:
    | "Core Pages"
    | "Services"
    | "Industries"
    | "Technologies"
    | "Interactive Tools"
    | "Insights & Company"
    | "Live Builds";
  href: string;
  keywords: string[];
  external?: boolean;
}

export const AGENCY_CONTACT = {
  name: "Tapecut Studios",
  legalName: "Tapecut Studios",
  domain: "tapecut.info",
  siteUrl: "https://tapecut.info",
  salesDemosUrl: "https://demos-one-livid.vercel.app/hotel-demo",
  email: "workplace4568@gmail.com",
  founderEmail: "pranaydauthal@gmail.com",
  phoneDisplay: "+91 79831 15325",
  phoneHref: "tel:+917983115325",
  whatsappNumber: "917983115325",
  hqLocation: "New Delhi, India",
  coordinates: "28.6139° N, 77.2090° E",
} as const;

export function buildAgencyWhatsAppUrl(message: string): string {
  return `https://wa.me/${AGENCY_CONTACT.whatsappNumber}?text=${encodeURIComponent(
    message
  )}`;
}

export interface LiveBuildShowcaseItem {
  title: string;
  category: string;
  description: string;
  url: string;
  kind: "Live Production" | "Interactive Demo";
}

export const LIVE_BUILDS_SHOWCASE: LiveBuildShowcaseItem[] = [
  {
    title: "Lakshya Living",
    category: "Hostels & Real Estate",
    description:
      "Live production student-housing site with Brevo verification, rent ledgers & complaint desk.",
    url: "https://lakshyapgonlyforboys.co.in",
    kind: "Live Production",
  },
  {
    title: "Tape Cut (tapecut.online)",
    category: "Browser Tools & Web Apps",
    description:
      "Nine zero-signup local browser tools for Image, PDF, Slides (PPT), Video compression, Transcription & TTS.",
    url: "https://tapecut.online",
    kind: "Live Production",
  },
  {
    title: "Boutique Hotel & PMS",
    category: "Hotels & Resorts",
    description:
      "7-page luxury hotel with direct booking, animated dining ingredients & live Owner PMS.",
    url: "https://demos-one-livid.vercel.app/hotel-demo",
    kind: "Interactive Demo",
  },
  {
    title: "Garden Estate Venue",
    category: "Weddings & Venues",
    description:
      "6-page botanical estate with seating layouts, animated dish ingredients & quote math.",
    url: "https://demos-one-livid.vercel.app/garden-estate",
    kind: "Interactive Demo",
  },
  {
    title: "Heritage Palace Weddings",
    category: "Weddings & Venues",
    description:
      "6-page palace buyout portal with 3-day itinerary, decor moods & royal kitchen menu.",
    url: "https://demos-one-livid.vercel.app/heritage-palace",
    kind: "Interactive Demo",
  },
  {
    title: "Urban Convention Hall",
    category: "Weddings & Venues",
    description:
      "Dual-track weddings/corporate hall with 5-mode seating & AV capacity calculator.",
    url: "https://demos-one-livid.vercel.app/urban-convention",
    kind: "Interactive Demo",
  },
  {
    title: "Dental Studio & Patient OS",
    category: "Dental & Clinics",
    description:
      "6-page clinical platform with symptom triage, 0% EMI estimator, chair slots & portal.",
    url: "https://demos-one-livid.vercel.app/dental-studio",
    kind: "Interactive Demo",
  },
  {
    title: "Performance Gym I",
    category: "Gyms & Fitness",
    description:
      "High-energy athletic club flagship with memberships, coaching tracks & trial flow.",
    url: "https://gym-demo-tapecut-studios.vercel.app/",
    kind: "Interactive Demo",
  },
  {
    title: "Athletic Studio II",
    category: "Gyms & Fitness",
    description:
      "Second-edition personal coaching & boutique gym showcase on Next.js.",
    url: "https://gym-demo-2-tapecut-studios.vercel.app/",
    kind: "Interactive Demo",
  },
  {
    title: "Specialty Café & Roastery",
    category: "Cafés & Dining",
    description:
      "Web-native interactive menu showcase & mobile-first roastery experience.",
    url: "https://cafe-demo-tapecut-studios.vercel.app/",
    kind: "Interactive Demo",
  },
  {
    title: "Apex Dental Flagship",
    category: "Dental & Clinics",
    description:
      "Minimalist specialist dental practice site built for mobile booking clarity.",
    url: "https://dental-demo-tapecut-studios.vercel.app/",
    kind: "Interactive Demo",
  },
];

export const SALES_DEMO_SHOWCASE = LIVE_BUILDS_SHOWCASE.slice(0, 3);

export const MEGA_MENUS: MegaMenuConfig[] = [
  {
    id: "services",
    label: "Services",
    href: "/services",
    eyebrow: "End-to-End Product Lifecycle",
    summary:
      "Principal engineers and designers taking platforms from zero-to-one architecture to global scale.",
    featured: {
      tag: "Interactive Utility",
      title: "Project Scope & Cost Estimator",
      metric: "Instant ballpark range & sprint timeline",
      href: "/estimator",
    },
    columns: [
      {
        heading: "Strategy & Experience",
        href: "/services#strategy",
        items: [
          {
            title: "Digital Transformation & Strategy",
            href: "/services/product-strategy",
            description: "Roadmaps, technical audits & growth architecture",
          },
          {
            title: "UI/UX & Design Systems",
            href: "/services/ui-ux-design-systems",
            description: "WCAG AAA component libraries & Figma tokens",
          },
          {
            title: "Motion Design & 3D / WebGL",
            href: "/services/motion-3d-webgl",
            description: "Interactive brand experiences at 60fps",
          },
          {
            title: "Technical SEO, GEO & AEO",
            href: "/services/seo-geo-optimization",
            description: "Search & AI answer engine visibility",
          },
        ],
      },
      {
        heading: "Engineering & Emerging Tech",
        href: "/services#engineering",
        items: [
          {
            title: "Custom Full-Stack Applications",
            href: "/services/custom-web-applications",
            description: "Next.js, React, Node.js, Python & cloud backends",
          },
          {
            title: "Headless Commerce & CMS",
            href: "/services/headless-ecommerce-cms",
            description: "Shopify Plus, Sanity, Contentful & custom checkout",
          },
          {
            title: "AI, LLM & Autonomous Agents",
            href: "/services/ai-llm-integration",
            description: "RAG pipelines, voice assistants & workflow automation",
            badge: "2026",
          },
          {
            title: "Dedicated Pods & 24/7 SLA",
            href: "/services/dedicated-teams-sla",
            description: "Core Web Vitals tuning, security & staff augmentation",
          },
        ],
      },
    ],
  },
  {
    id: "industries",
    label: "Industries",
    href: "/industries",
    eyebrow: "Shipped Verticals & Live Systems",
    summary:
      "Every vertical below maps directly to live production builds and interactive demos engineered by Tapecut Studios.",
    featured: {
      tag: "Live Web Suite",
      title: "Tape Cut (tapecut.online)",
      metric: "9 zero-signup browser editing & AI tools",
      href: "https://tapecut.online",
    },
    columns: [
      {
        heading: "CORE VERTICALS",
        href: "/industries",
        items: [
          {
            title: "Hotels & Boutique Resorts",
            href: "/industries/hotels-resorts",
            description: "Direct booking engines, dish menus & live Owner PMS",
          },
          {
            title: "Weddings, Venues & Conventions",
            href: "/industries/weddings-banquets",
            description: "6-page estates, seating/AV math & 1-tap date blockers",
          },
          {
            title: "Dental & Multi-Specialty Clinics",
            href: "/industries/clinics-healthcare",
            description: "Symptom triage, 0% EMI plans, chair slots & portals",
          },
          {
            title: "Browser Tools & Web Apps",
            href: "/industries/browser-tools-apps",
            description: "Zero-signup local Image, PDF, Video & AI utilities",
          },
        ],
      },
      {
        heading: "LIFESTYLE & REAL ESTATE",
        href: "/industries",
        items: [
          {
            title: "Gyms & Fitness Clubs",
            href: "/industries/fitness-wellness",
            description: "Two distinct athletic editions, plans & trial funnels",
          },
          {
            title: "Cafés, Bakeries & Dining",
            href: "/industries/cafes-dining",
            description: "Web-native interactive menus & fast QR table speed",
          },
          {
            title: "Hostels & Real Estate Portals",
            href: "/industries/hostels-real-estate",
            description: "Brevo-verified resident portals, fee ledgers & admin",
          },
        ],
      },
    ],
  },
  {
    id: "company",
    label: "Company",
    href: "/about",
    eyebrow: "Independent Digital Architecture Studio",
    summary:
      "Founded in New Delhi and shipping globally—direct collaboration with the principals writing your production code.",
    featured: {
      tag: "Live Production",
      title: "Lakshya Living Portal",
      metric: "lakshyapgonlyforboys.co.in",
      href: "https://lakshyapgonlyforboys.co.in",
    },
    columns: [
      {
        heading: "Inside Tapecut",
        href: "/about",
        items: [
          {
            title: "Our Story & Manifesto",
            href: "/about",
            description: "How we build without agency bloat or handoff friction",
          },
          {
            title: "Leadership & Partners",
            href: "/about/leadership",
            description: "Meet the founders & principal engineers",
          },
          {
            title: "Culture & Sprints",
            href: "/about/culture",
            description: "Hybrid workflows, design sprints & code standards",
          },
          {
            title: "Awards & Recognition",
            href: "/about/awards",
            description: "Craft benchmarks, live builds & verified outcomes",
          },
        ],
      },
      {
        heading: "Global Presence & Growth",
        href: "/about/locations",
        items: [
          {
            title: "Offices & Global Hubs",
            href: "/about/locations",
            description: "New Delhi HQ, London & New York client coverage",
          },
          {
            title: "ESG & Green Web Impact",
            href: "/about/impact",
            description: "Low-carbon edge hosting & accessibility standards",
          },
          {
            title: "Careers & Academy",
            href: "/careers",
            description: "Open engineering roles, process & fellowships",
          },
          {
            title: "Press & Brand Media Kit",
            href: "/press",
            description: "Vector logos, press releases & boilerplate",
          },
        ],
      },
    ],
  },
  {
    id: "resources",
    label: "Tools & Insights",
    href: "/insights",
    eyebrow: "Utilities, Research & Client Access",
    summary:
      "Run live diagnostics on your current site, test our design system, or read deep engineering notes.",
    featured: {
      tag: "Free Diagnostic",
      title: "Website Speed & WCAG Grader",
      metric: "Audit Core Web Vitals, SEO & accessibility live",
      href: "/audit-tool",
    },
    columns: [
      {
        heading: "Interactive Tools",
        href: "/estimator",
        items: [
          {
            title: "Project Scope & Cost Estimator",
            href: "/estimator",
            description: "Interactive budget & milestone calculator",
            badge: "Popular",
          },
          {
            title: "Live Website Audit Grader",
            href: "/audit-tool",
            description: "Instant performance, SEO & WCAG check",
          },
          {
            title: "Design System Playground",
            href: "/design-system",
            description: "Test typography scales, tokens & live components",
          },
          {
            title: "Client Portal Login",
            href: "/portal",
            description: "Sprints, staging links & milestone invoices",
          },
        ],
      },
      {
        heading: "Editorial & Support",
        href: "/insights",
        items: [
          {
            title: "Engineering Journal",
            href: "/insights",
            description: "Deep technical articles by senior builders",
          },
          {
            title: "Whitepapers & RFP Playbooks",
            href: "/insights#reports",
            description: "Enterprise migration & headless commerce guides",
          },
          {
            title: "Webinars & Talks",
            href: "/events",
            description: "Live architecture sessions & recordings",
          },
          {
            title: "FAQ & Legal Center",
            href: "/faq",
            description: "IP ownership, NDAs, timelines & compliance",
          },
        ],
      },
    ],
  },
];

export const COMMAND_PALETTE_ITEMS: CommandPaletteEntry[] = [
  {
    id: "home",
    title: "Home — Flagship Overview",
    subtitle: "Interactive 3D logo, live builds, verticals & metrics",
    category: "Core Pages",
    href: "/",
    keywords: ["home", "index", "main", "tapecut"],
  },
  {
    id: "work",
    title: "Work & Case Studies Archive",
    subtitle: "All 11 live builds & interactive demos",
    category: "Core Pages",
    href: "/work",
    keywords: ["portfolio", "projects", "case studies", "work"],
  },
  {
    id: "estimator",
    title: "Project Scope & Cost Estimator",
    subtitle: "Interactive budget, deliverables & sprint timeline calculator",
    category: "Interactive Tools",
    href: "/estimator",
    keywords: ["calculator", "price", "cost", "budget", "estimator"],
  },
  {
    id: "audit-tool",
    title: "Website Speed, SEO & WCAG Grader",
    subtitle: "Enter any URL for an instant technical audit",
    category: "Interactive Tools",
    href: "/audit-tool",
    keywords: ["audit", "speed", "lighthouse", "seo", "wcag", "grader"],
  },
  {
    id: "portal",
    title: "Active Client Portal Login",
    subtitle: "Sprints, staging URLs & milestone invoices",
    category: "Interactive Tools",
    href: "/portal",
    keywords: ["portal", "client", "login", "invoice", "staging"],
  },
  ...LIVE_BUILDS_SHOWCASE.map((b, idx) => ({
    id: `live-${idx}`,
    title: `${b.kind}: ${b.title}`,
    subtitle: b.description,
    category: "Live Builds" as const,
    href: b.url,
    keywords: [b.title.toLowerCase(), b.category.toLowerCase(), "live", "demo"],
    external: true,
  })),
];

export function getContextualCtaForPath(pathname: string): {
  badge: string;
  headline: string;
  primaryLabel: string;
  primaryHref: string;
  secondaryLabel: string;
  secondaryHref: string;
} {
  if (pathname.startsWith("/industries/browser-tools-apps")) {
    return {
      badge: "Browser Tools & Web Apps",
      headline: "Building a fast client-side tool or AI utility? Let's scope it.",
      primaryLabel: "Start Project Brief",
      primaryHref: "/contact",
      secondaryLabel: "Try tapecut.online",
      secondaryHref: "https://tapecut.online",
    };
  }
  if (pathname.startsWith("/industries/clinics-healthcare")) {
    return {
      badge: "Dental & Multi-Specialty Clinics",
      headline: "Need a calm clinical portal with live chair slots & EMI math?",
      primaryLabel: "Start Project Brief",
      primaryHref: "/contact",
      secondaryLabel: "Launch Dental Studio",
      secondaryHref: "https://demos-one-livid.vercel.app/dental-studio",
    };
  }
  if (pathname.startsWith("/industries/hotels-resorts")) {
    return {
      badge: "Hotels & Boutique Resorts",
      headline: "Eliminate 18–22% OTA commissions with a direct booking flagship.",
      primaryLabel: "Request Custom Build",
      primaryHref: "/contact",
      secondaryLabel: "Launch Hotel & PMS",
      secondaryHref: "https://demos-one-livid.vercel.app/hotel-demo",
    };
  }
  if (pathname.startsWith("/industries/weddings-banquets")) {
    return {
      badge: "Venues & Conventions",
      headline: "Replace PDF brochures with interactive seating, menus & date blockers.",
      primaryLabel: "Start Project Brief",
      primaryHref: "/contact",
      secondaryLabel: "Launch Garden Estate",
      secondaryHref: "https://demos-one-livid.vercel.app/garden-estate",
    };
  }
  if (pathname.startsWith("/industries/fitness-wellness")) {
    return {
      badge: "Gyms & Fitness Clubs",
      headline: "Turn Instagram & Maps traffic into trials with a custom athletic site.",
      primaryLabel: "Start Project Brief",
      primaryHref: "/contact",
      secondaryLabel: "Launch Gym Demo I",
      secondaryHref: "https://gym-demo-tapecut-studios.vercel.app/",
    };
  }
  if (pathname.startsWith("/industries/cafes-dining")) {
    return {
      badge: "Cafés & Dining",
      headline: "Upgrade QR & Maps visitors with a fast, web-native interactive menu.",
      primaryLabel: "Start Project Brief",
      primaryHref: "/contact",
      secondaryLabel: "Launch Café Demo",
      secondaryHref: "https://cafe-demo-tapecut-studios.vercel.app/",
    };
  }
  if (pathname.startsWith("/industries/hostels-real-estate")) {
    return {
      badge: "Hostels & Real Estate",
      headline: "Replace paper registers with verified resident portals & fee ledgers.",
      primaryLabel: "Start Project Brief",
      primaryHref: "/contact",
      secondaryLabel: "Visit Lakshya Living",
      secondaryHref: "https://lakshyapgonlyforboys.co.in",
    };
  }
  return {
    badge: "Direct Principal Engineering",
    headline:
      "Ready to ship a flagship web platform? Scope your build in under a minute.",
    primaryLabel: "Start a Project",
    primaryHref: "/contact",
    secondaryLabel: "Cost Estimator",
    secondaryHref: "/estimator",
  };
}
