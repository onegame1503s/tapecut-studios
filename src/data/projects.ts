// src/data/projects.ts

export type ProjectClassification =
  | "Live Production"
  | "Interactive Demo";

export interface ProjectMetric {
  value: string;
  label: string;
  detail: string;
}

export interface ProjectCaseStudy {
  slug: string;
  title: string;
  clientLabel: string;
  classification: ProjectClassification;
  industry: string;
  industrySlug: string;
  year: string;
  timeline: string;
  featured: boolean;
  tagline: string;
  summary: string;
  heroImage: string;
  galleryImages: string[];
  beforeImage: string;
  afterImage: string;
  beforeCaption: string;
  afterCaption: string;
  liveUrl?: string;
  liveCtaLabel?: string;
  services: string[];
  techStack: string[];
  metrics: ProjectMetric[];
  challenge: {
    heading: string;
    body: string[];
  };
  strategy: {
    heading: string;
    points: { title: string; detail: string }[];
  };
  designSystem: {
    heading: string;
    summary: string;
    tokens: { name: string; hex: string; role: string }[];
    typography: string;
  };
  engineering: {
    heading: string;
    summary: string;
    highlights: string[];
  };
  outcomeQuote: {
    quote: string;
    author: string;
    role: string;
  };
}

export const PROJECTS: ProjectCaseStudy[] = [
  // =========================================================================
  // 01. LIVE PRODUCTION — LAKSHYA LIVING
  // =========================================================================
  {
    slug: "lakshya-resident-os",
    title: "Lakshya Living — Resident & Fee Portal",
    clientLabel: "Lakshya PG Residences, Delhi NCR",
    classification: "Live Production",
    industry: "Hostels & Real Estate",
    industrySlug: "hostels-real-estate",
    year: "2026",
    timeline: "Shipped Live",
    featured: true,
    tagline:
      "Production student-housing platform combining public room discovery, Brevo-verified resident accounts, monthly fee ledgers, and complaint tracking.",
    summary:
      "Deployed live at lakshyapgonlyforboys.co.in. Replaced paper registers and scattered WhatsApp follow-ups with a full-stack Next.js and Supabase web app managing resident onboarding, rent tracking, complaint resolution, and property admin controls.",
    heroImage:
      "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1600&q=80",
    galleryImages: [
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0266?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1400&q=80",
    ],
    beforeImage:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1400&q=60",
    afterImage:
      "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1400&q=80",
    beforeCaption: "Paper fee registers & disconnected WhatsApp complaints",
    afterCaption: "Unified public showcase, verified resident portal & admin console",
    liveUrl: "https://lakshyapgonlyforboys.co.in",
    liveCtaLabel: "Visit Live Site",
    services: [
      "Custom Full-Stack Applications",
      "UI/UX Design & Systems",
      "Auth & Email Integration",
      "Local SEO Setup",
    ],
    techStack: [
      "Next.js App Router",
      "TypeScript",
      "Supabase PostgreSQL",
      "Brevo API",
      "Vercel",
    ],
    metrics: [
      {
        value: "Live",
        label: "Production Domain",
        detail: "Operating in production on lakshyapgonlyforboys.co.in.",
      },
      {
        value: "Brevo",
        label: "Email Verification",
        detail: "Automated transactional verification for resident accounts.",
      },
      {
        value: "Ledger",
        label: "Digital Fee Tracking",
        detail: "Structured monthly rent history replacing manual notebooks.",
      },
      {
        value: "Tickets",
        label: "Complaint Desk",
        detail: "Residents submit maintenance requests straight to admin.",
      },
    ],
    challenge: {
      heading: "Student housing run on notebooks creates daily friction for residents and owners.",
      body: [
        "Property operators tracked rent, occupancy, and maintenance tickets across paper registers and chat groups while visiting families lacked a credible mobile site to inspect rooms.",
      ],
    },
    strategy: {
      heading: "Public discovery + authenticated resident operations on one domain.",
      points: [
        {
          title: "Verified Resident Onboarding",
          detail: "Automated Brevo email verification keeps resident records accurate.",
        },
        {
          title: "Mobile-First Fee & Ticket Views",
          detail: "Built for everyday student smartphones to check rent status and log complaints in seconds.",
        },
      ],
    },
    designSystem: {
      heading: "Clear Trust Hierarchy for Families & Operators",
      summary: "Scannable room specs, transparent fee badges, and clean status colors.",
      tokens: [
        { name: "Slate Ink", hex: "#0F172A", role: "Navigation & Headers" },
        { name: "Clean Canvas", hex: "#F8FAFC", role: "Dashboard Surface" },
        { name: "Status Emerald", hex: "#10B981", role: "Paid & Resolved" },
      ],
      typography: "Inter UI + Tabular Numerals",
    },
    engineering: {
      heading: "Role-isolated PostgreSQL backend with Brevo delivery.",
      summary: "Residents view only their own ledgers while property admins manage the full building.",
      highlights: [
        "Supabase PostgreSQL schema for rooms, rent history, and maintenance logs.",
        "Brevo transactional verification & live Vercel deployment.",
      ],
    },
    outcomeQuote: {
      quote:
        "A live production build unifying room showcase, verified resident accounts, rent tracking, and maintenance resolution under one domain.",
      author: "Production Deployment",
      role: "Lakshya Living — Delhi NCR",
    },
  },

  // =========================================================================
  // 02. LIVE PRODUCTION — TAPECUT.ONLINE (9 BROWSER TOOLS, NO SIGNUP)
  // =========================================================================
  {
    slug: "tapecut-online-tools",
    title: "Tape Cut — 9 Browser Editing & Productivity Tools",
    clientLabel: "tapecut.online • Public Web App",
    classification: "Live Production",
    industry: "Browser Tools & Web Apps",
    industrySlug: "browser-tools-apps",
    year: "2026",
    timeline: "9 Browser Tools",
    featured: true,
    tagline:
      "Nine client-side image, PDF, video, and audio productivity tools running directly in the browser with zero signup, no login, and no database required.",
    summary:
      "Live at tapecut.online. Tape Cut offers nine fast, browser-based editing and productivity tools designed to run locally in your browser with no signup required: Background Remover (AI + refine brush & manual edge correction), Image Editor, Meme Generator, Image to PDF, PDF Merge/Split, AI Presentation Maker (5–12 slides downloadable as PPT), Video Compressor (with before/after slider), Video to Text (transcripts & subtitles), and Text to Speech.",
    heroImage:
      "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=1600&q=80",
    galleryImages: [
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1400&q=80",
    ],
    beforeImage:
      "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1400&q=60",
    afterImage:
      "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=1600&q=80",
    beforeCaption: "Paywalled online converters forcing signups & watermarks",
    afterCaption: "9 zero-signup browser tools for Image, PDF, Video & Audio",
    liveUrl: "https://tapecut.online",
    liveCtaLabel: "Open tapecut.online",
    services: [
      "Browser-Native Web Apps",
      "Client-Side Media & PDF Processing",
      "AI Tool Interfaces",
      "Zero-Friction UX",
    ],
    techStack: [
      "Next.js",
      "TypeScript",
      "Client-Side Canvas & PDF",
      "Browser Media APIs",
      "Tailwind CSS",
    ],
    metrics: [
      {
        value: "9 Tools",
        label: "All-In-One Suite",
        detail: "3 Image & Design, 3 PDF & Document, and 3 Video & Audio utilities.",
      },
      {
        value: "Zero Login",
        label: "No Signup Required",
        detail: "No accounts, no OTP walls, and no user database—open and edit immediately.",
      },
      {
        value: "Local",
        label: "Browser-First Execution",
        detail: "Built to process edits, PDF merges, and previews directly in the browser.",
      },
      {
        value: "PPT & SRT",
        label: "Instant Downloads",
        detail: "Export 5–12 slide decks as PPT, merged PDFs, compressed videos & transcripts.",
      },
    ],
    challenge: {
      heading: "Everyday editing tools bury basic tasks behind forced signups and slow uploads.",
      body: [
        "Users looking to strip an image background, merge a PDF, compress a clip, or draft a quick slide deck are routinely hit with account walls, watermarks, and sluggish server queues.",
        "Tape Cut brings nine high-utility tools together in one clean interface that opens and works immediately with zero account creation.",
      ],
    },
    strategy: {
      heading: "Three focused toolkits designed to work locally in the browser.",
      points: [
        {
          title: "Image & Design Tools",
          detail:
            "AI Background Remover with refine brush and manual edge correction; full Image Editor (crop, resize, rotate, text, filters, adjustments); and a fast Meme Generator with top and bottom text.",
        },
        {
          title: "PDF & Document Tools",
          detail:
            "Image to PDF converter for combining multiple images into one PDF; browser-side PDF Merge / Split to join files or extract specific pages; and an AI Presentation Maker generating 5–12 slide decks downloadable as PPT files.",
        },
        {
          title: "Video & Audio Tools",
          detail:
            "Video Compressor with a live before-and-after quality comparison slider; Video to Text extracting transcripts and subtitles (free tier up to 5 transcriptions/day for videos up to 15 mins); and Text to Speech converting text into natural-sounding audio.",
        },
      ],
    },
    designSystem: {
      heading: "Fast Utility Workspace & Clear Tool Navigation",
      summary: "Zero onboarding clutter—every tool opens straight into its interactive workspace.",
      tokens: [
        { name: "Workspace Dark", hex: "#0B0B0E", role: "Primary Canvas" },
        { name: "Tool Panel", hex: "#141419", role: "Controls & Inspectors" },
        { name: "Action Accent", hex: "#C81E1E", role: "Export & Run Buttons" },
      ],
      typography: "Space Grotesk + Inter + JetBrains Mono",
    },
    engineering: {
      heading: "Stateless, zero-database browser utility architecture.",
      summary:
        "No user login or database overhead—focused strictly on responsive client-side editing, previews, and clean file exports.",
      highlights: [
        "Background Remover with interactive refine brush and manual edge correction.",
        "Video Compressor featuring an interactive before-and-after comparison slider.",
        "AI Presentation Maker exporting structured 5–12 slide decks directly as PPT files.",
        "Browser-side PDF Merge/Split, Image to PDF, Video to Text, and Text to Speech.",
      ],
    },
    outcomeQuote: {
      quote:
        "Nine everyday image, PDF, video, and audio tools running cleanly at tapecut.online with zero login, zero signup, and zero database friction.",
      author: "Tapecut Studios",
      role: "Public Browser Utility Suite",
    },
  },

  // =========================================================================
  // 03. DEMO — LUXURY BOUTIQUE HOTEL & PMS
  // =========================================================================
  {
    slug: "luxury-hospitality-pms",
    title: "Boutique Luxury Hotel & Direct PMS",
    clientLabel: "Hotels & Boutique Resorts",
    classification: "Interactive Demo",
    industry: "Hotels & Resorts",
    industrySlug: "hotels-resorts",
    year: "2026",
    timeline: "7-Page Interactive Demo",
    featured: true,
    tagline:
      "Full hospitality platform with ambient video hero, suites showcase, interactive dining & ingredients menu, direct booking engine, guest concierge portal, and live Owner PMS.",
    summary:
      "Complete 7-route hotel ecosystem built to reclaim 18–22% OTA commissions. Guests browse suites, tap dining dishes to inspect ingredients and pairings, book direct with live savings, manage their stay in the Guest Portal, while owners adjust live tariffs and pause rooms inside the PIN-gated PMS.",
    heroImage:
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1600&q=80",
    galleryImages: [
      "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1400&q=80",
    ],
    beforeImage:
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1400&q=60",
    afterImage:
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1400&q=80",
    beforeCaption: "20% OTA commission bleed & slow PDF menus",
    afterCaption: "Direct booking engine + animated dish menus + live Owner PMS",
    liveUrl: "https://demos-one-livid.vercel.app/hotel-demo",
    liveCtaLabel: "Launch Hotel & PMS Demo",
    services: [
      "UI/UX Design & Systems",
      "Direct Booking Architecture",
      "Interactive Menus & Guest Portals",
      "Owner PMS Console",
    ],
    techStack: ["Next.js 16", "TypeScript", "Tailwind v4", "Framer Motion", "Live Sync PMS"],
    metrics: [
      { value: "7 Routes", label: "Full Property Suite", detail: "Home, Rooms, Dining & Spa, Events, Book, Guest Portal & Owner PMS." },
      { value: "18–22%", label: "OTA Fee Saved", detail: "Transparent direct vs. portal savings calculated live at checkout." },
      { value: "Live Sync", label: "Owner Tariff Control", detail: "Edit nightly rates or pause sold-out suites with instant public updates." },
      { value: "Interactive", label: "Dish Ingredients", detail: "Tap any dish in Dining to view ingredients, allergens & pairings." },
    ],
    challenge: {
      heading: "Boutique hotels lose 20% of revenue to aggregators when their own site feels dated.",
      body: [
        "Mobile guests abandon clunky hotel forms and book on travel apps instead. We engineered a complete white-label blueprint proving how luxury visuals and real front-desk operations live seamlessly under one domain.",
      ],
    },
    strategy: {
      heading: "Cinema-grade atmosphere backed by real booking & PMS synchronization.",
      points: [
        { title: "Direct Checkout + Stay Upsells", detail: "Guests configure suites, meal plans, airport pickup, and spa add-ons with instant digital vouchers." },
        { title: "Interactive Dining & Wellness", detail: "Animated dish modal reveals full ingredients, chef notes, pairings, and table booking." },
        { title: "Guest Concierge + Owner PMS", detail: "Concierge tickets sent by guests appear immediately in the PIN-locked Owner PMS." },
      ],
    },
    designSystem: {
      heading: "Obsidian Velvet, Warm Ivory & Champagne Gold",
      summary: "High-fashion hospitality framing designed for effortless mobile thumb reach.",
      tokens: [
        { name: "Obsidian", hex: "#0E0D0B", role: "Hero, Wellness & Footer" },
        { name: "Warm Ivory", hex: "#FAF8F5", role: "Editorial Surfaces" },
        { name: "Champagne Gold", hex: "#AD8B3A", role: "CTAs & Accents" },
      ],
      typography: "Cinzel Display + Cormorant Garamond + Plus Jakarta Sans",
    },
    engineering: {
      heading: "Synchronized multi-route state & resilient ambient media.",
      summary: "Built on Next.js App Router with graceful photography fallbacks over slow mobile networks.",
      highlights: [
        "Live rate override and room pause toggles synced between /admin and /book.",
        "Voucher lookup inside /guest linking directly to front-desk ticket queues.",
      ],
    },
    outcomeQuote: {
      quote: "Adjust a suite price inside Owner PMS or place a test booking—every screen across the hotel updates live.",
      author: "Tapecut Hospitality Lab",
      role: "Interactive Demo",
    },
  },

  // =========================================================================
  // 04. DEMO — GARDEN ESTATE VENUE
  // =========================================================================
  {
    slug: "garden-estate-venue",
    title: "Garden Estate — Botanical Wedding Venue",
    clientLabel: "Wedding Lawns & Outdoor Estates",
    classification: "Interactive Demo",
    industry: "Weddings & Venues",
    industrySlug: "weddings-banquets",
    year: "2026",
    timeline: "6-Page Interactive Demo",
    featured: true,
    tagline:
      "6-page botanical wedding estate with interactive seating floorplans, animated dish & ingredients menu, live per-plate quote calculator, and owner date blocker.",
    summary:
      "Built for open-air wedding lawns and glasshouse banquet estates. Replaces static PDF brochures with six mobile-first pages: Overview, Spaces & Seating, Interactive Culinary Menu with animated ingredient drawers, About & Map, Photo Lightbox, and a live Per-Plate Quote + Owner Desk.",
    heroImage:
      "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1600&q=80",
    galleryImages: [
      "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1400&q=80",
    ],
    beforeImage:
      "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1400&q=60",
    afterImage:
      "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1400&q=80",
    beforeCaption: "Pinch-zooming 25MB PDF menus on family WhatsApp groups",
    afterCaption: "6-page botanical showroom with animated ingredient drawers & quote math",
    liveUrl: "https://demos-one-livid.vercel.app/garden-estate",
    liveCtaLabel: "Launch Garden Estate",
    services: [
      "Multi-Page Editorial Design",
      "Interactive Dish & Ingredient Menus",
      "Per-Plate Quote Calculator",
      "Owner Date-Blocker Desk",
    ],
    techStack: ["Next.js 16", "TypeScript", "Tailwind v4", "Framer Motion"],
    metrics: [
      { value: "6 Pages", label: "Complete Venue Site", detail: "Overview, Spaces, Culinary Menu, About, Gallery & Book/Admin." },
      { value: "Animated", label: "Dish Ingredients", detail: "Tap any catering dish to reveal ingredients, allergens & shortlist." },
      { value: "Live ₹", label: "Per-Plate Estimator", detail: "Real-time headcount, live counter, suite & decor package calculator." },
    ],
    challenge: {
      heading: "Wedding venues lose high-budget families to vague rate calls and clunky PDFs.",
      body: [
        "Families compare venues on their phones late at night. Without clear capacities, food menus, and walkthrough scheduling, serious leads drift to listing aggregators.",
      ],
    },
    strategy: {
      heading: "Botanical elegance backed by instant self-serve event scoping.",
      points: [
        { title: "Interactive Culinary Menu & Tasting Shortlist", detail: "Families tap dishes to inspect full ingredients and shortlist favorites for tastings." },
        { title: "Live Quote & 1-Tap Owner Date Blocker", detail: "Calculates per-plate totals live while managers block booked wedding dates in one click." },
      ],
    },
    designSystem: {
      heading: "Botanical Ivory, Deep Forest Sage & Antique Brass",
      summary: "Airy organic palette tailored for open-air garden venues.",
      tokens: [
        { name: "Botanical Ivory", hex: "#FAF8F4", role: "Primary Canvas" },
        { name: "Forest Sage", hex: "#193529", role: "Primary Brand & CTAs" },
        { name: "Champagne Brass", hex: "#E8C991", role: "Warm Highlights" },
      ],
      typography: "Cormorant Garamond + Inter",
    },
    engineering: {
      heading: "Fluid Framer Motion route transitions & persistent owner pipeline.",
      summary: "Zero layout shift across mobile phones with localStorage-backed owner inquiries and date holds.",
      highlights: [
        "Deep-linked dish modals (?dish=...) with staggered ingredient animations.",
        "Shared quote calculator, tasting scheduler, and private owner console.",
      ],
    },
    outcomeQuote: {
      quote: "Turns a traditional wedding lawn into an interactive digital showroom where families shortlist dishes and book dusk tours in 60 seconds.",
      author: "Tapecut Venue Architecture",
      role: "Garden Estate Demo",
    },
  },

  // =========================================================================
  // 05. DEMO — HERITAGE PALACE DESTINATION WEDDINGS
  // =========================================================================
  {
    slug: "heritage-palace-weddings",
    title: "Heritage Palace — Destination Wedding Suite",
    clientLabel: "Royal Palaces & Multi-Day Venues",
    classification: "Interactive Demo",
    industry: "Weddings & Venues",
    industrySlug: "weddings-banquets",
    year: "2026",
    timeline: "6-Page Interactive Demo",
    featured: true,
    tagline:
      "6-page regal destination wedding portal featuring a 3-day residential itinerary timeline, decor mood switcher, royal thali menu with animated ingredients, and suite-block calculator.",
    summary:
      "Designed for multi-day destination wedding palaces with residential suites. Features arched architectural framing, an interactive Day 01–03 ceremony timeline, a 3-theme decor & lighting switcher, an interactive Royal Kitchens menu, and a complete quote + owner desk.",
    heroImage:
      "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1600&q=80",
    galleryImages: [
      "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=1400&q=80",
    ],
    beforeImage:
      "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1400&q=60",
    afterImage:
      "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1400&q=80",
    beforeCaption: "Generic banquet templates with no multi-day wedding story",
    afterCaption: "3-day destination itinerary, decor mood boards & royal menu explorer",
    liveUrl: "https://demos-one-livid.vercel.app/heritage-palace",
    liveCtaLabel: "Launch Heritage Palace",
    services: [
      "Luxury Brand Web Architecture",
      "3-Day Itinerary & Mood Boards",
      "Interactive Royal Menu",
      "Suite & Catering Estimator",
    ],
    techStack: ["Next.js 16", "TypeScript", "Tailwind v4", "Framer Motion"],
    metrics: [
      { value: "3-Day", label: "Ceremony Planner", detail: "Interactive Day 01–03 timeline from Mehendi to starlit Pheras." },
      { value: "3 Moods", label: "Decor Switcher", detail: "Preview Crimson Durbar, Marigold & Ivory Candlelight palettes live." },
      { value: "24 Suites", label: "Buyout Estimator", detail: "Calculates guest suites, royal feasts, and live stations together." },
    ],
    challenge: {
      heading: "Destination wedding families need to visualize three full days before flying in.",
      body: [
        "Standard banquet sites only list one hall photo. Multi-day wedding palaces need to show how Mehendi, Haldi, Sangeet, and 24 guest suites flow together effortlessly.",
      ],
    },
    strategy: {
      heading: "Story-driven destination planning with unmistakable royal identity.",
      points: [
        { title: "Interactive 3-Day Flow & Decor Moods", detail: "Lets couples preview ceremonies and color palettes across courtyard and Durbar Hall." },
        { title: "Royal Kitchens Ingredient Explorer", detail: "Heirloom starters, live halwai counters, and shahi mains with animated ingredient drawers." },
      ],
    },
    designSystem: {
      heading: "Royal Sandstone, Deep Maroon & Burnished Gold",
      summary: "Arched palace framing and warm sandstone surfaces evoking heirloom hospitality.",
      tokens: [
        { name: "Royal Sandstone", hex: "#FAF5EE", role: "Warm Editorial Canvas" },
        { name: "Deep Maroon", hex: "#541B25", role: "Regal Primary Brand" },
        { name: "Burnished Gold", hex: "#C29B47", role: "Accents & CTAs" },
      ],
      typography: "Playfair Display + Plus Jakarta Sans",
    },
    engineering: {
      heading: "Smooth layoutId tab transitions and mobile floating concierge dock.",
      summary: "Zero clutter on 375px screens with full lightbox archive and owner date management.",
      highlights: [
        "Dedicated /grounds, /itinerary, /menu, /gallery, and /book routes.",
        "Real-time per-plate & 24-suite buyout calculator with private owner desk.",
      ],
    },
    outcomeQuote: {
      quote: "Showcases a multi-day palace buyout with the warmth and operational depth expected by high-ticket destination wedding families.",
      author: "Tapecut Venue Architecture",
      role: "Heritage Palace Demo",
    },
  },

  // =========================================================================
  // 06. DEMO — URBAN CONVENTION HALL
  // =========================================================================
  {
    slug: "urban-convention-hall",
    title: "Urban Convention — Grand Ballroom & AV Venue",
    clientLabel: "Convention Centers & City Ballrooms",
    classification: "Interactive Demo",
    industry: "Weddings & Venues",
    industrySlug: "weddings-banquets",
    year: "2026",
    timeline: "6-Page Interactive Demo",
    featured: true,
    tagline:
      "Dual-track Weddings & Corporate Summits venue featuring an interactive 5-mode Seating & AV Fit Calculator, dual-track catering menu, and direct quote desk.",
    summary:
      "Built for metropolitan pillar-free ballrooms that host 650-seat corporate summits by day and 1,100-guest wedding receptions by night. Features a live Weddings ↔ Corporate hero toggle and an interactive seating calculator testing Banquet, Theater, Cluster, U-Shape, and Reception layouts against your headcount.",
    heroImage:
      "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=1600&q=80",
    galleryImages: [
      "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1400&q=80",
    ],
    beforeImage:
      "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&w=1400&q=60",
    afterImage:
      "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=1400&q=80",
    beforeCaption: "Confusing single-track venue pages missing AV & seating specs",
    afterCaption: "Dual-track Weddings/Corporate switch + 5-mode seating calculator",
    liveUrl: "https://demos-one-livid.vercel.app/urban-convention",
    liveCtaLabel: "Launch Convention Hall",
    services: [
      "Dual-Audience UX Architecture",
      "Interactive Seating & AV Calculator",
      "Gala & Executive Catering Menu",
      "Owner Operations Console",
    ],
    techStack: ["Next.js 16", "TypeScript", "Tailwind v4", "Framer Motion"],
    metrics: [
      { value: "5 Modes", label: "Seating Fit Tool", detail: "Tests Banquet, Theater, Cluster, U-Shape & Reception against headcount." },
      { value: "Dual Track", label: "Weddings & Summits", detail: "Live hero and menu switcher adapting copy for families or corporate planners." },
      { value: "6 Pages", label: "Full Venue Portal", detail: "Overview, Halls & AV, Menus, About & Map, Gallery, and Book." },
    ],
    challenge: {
      heading: "City ballrooms struggle to appeal to both wedding families and corporate planners.",
      body: [
        "Corporate event teams need ceiling heights, 4K LED rigging, and theater counts; wedding hosts want warm hospitality and live food stations. Mixing both poorly converts neither.",
      ],
    },
    strategy: {
      heading: "One sleek interface that adapts seamlessly to both buyers.",
      points: [
        { title: "Interactive Layout Fit Checker", detail: "Slide your target guest count (60–1,100) to see immediately which halls fit in Theater, Cluster, or Banquet mode." },
        { title: "Dual-Track Gala & Executive Hi-Tea Menu", detail: "Filter dishes by Wedding Gala or Corporate Break with animated ingredient inspection." },
      ],
    },
    designSystem: {
      heading: "Champagne Alabaster, Deep Graphite & Warm Terracotta",
      summary: "Contemporary architectural aesthetic balancing corporate sharpness with evening warmth.",
      tokens: [
        { name: "Alabaster", hex: "#F7F5F2", role: "Primary Canvas" },
        { name: "Deep Graphite", hex: "#17161B", role: "Editorial Contrast" },
        { name: "Warm Terracotta", hex: "#B85038", role: "Signature Accent" },
      ],
      typography: "DM Serif Display + Plus Jakarta Sans",
    },
    engineering: {
      heading: "Real-time headcount validation and 5-column floorplan matrix.",
      summary: "Built mobile-first with smooth layoutId toggles and persistent booking desk sync.",
      highlights: [
        "Interactive guest-count fit badges across all 3 venue spaces.",
        "Dedicated /halls, /menu, /about, /gallery, and /book routes.",
      ],
    },
    outcomeQuote: {
      quote: "Gives corporate planners exact AV & theater capacities while giving wedding families an effortless quote and menu tasting flow.",
      author: "Tapecut Venue Architecture",
      role: "Convention Hall Demo",
    },
  },

  // =========================================================================
  // 07. DEMO — MULTI-SPECIALTY DENTAL STUDIO
  // =========================================================================
  {
    slug: "dental-studio-portal",
    title: "Multi-Specialty Dental Studio & Patient OS",
    clientLabel: "Implant, Cosmetic & Microscope Dentistry",
    classification: "Interactive Demo",
    industry: "Dental & Clinics",
    industrySlug: "clinics-healthcare",
    year: "2026",
    timeline: "6-Page Clinical Demo",
    featured: true,
    tagline:
      "6-page hospital-clean dental platform with quick symptom triage, animated step-by-step clinical protocol modals, 0% EMI cost estimator, live chair booking, Patient Portal, and Reception Admin.",
    summary:
      "Built to eliminate dental patient anxiety through clarity. Patients start from symptoms, tap any procedure to inspect step-by-step protocols and upfront fees, estimate 0% EMI budgets, book an exact open chair slot, track multi-visit progress in the Patient Portal, while reception blocks chairs live in Clinic Admin.",
    heroImage:
      "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1600&q=80",
    galleryImages: [
      "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=1400&q=80",
    ],
    beforeImage:
      "https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&w=1400&q=60",
    afterImage:
      "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1400&q=80",
    beforeCaption: "Opaque fees, phone-only booking & crowded waiting rooms",
    afterCaption: "Upfront EMI estimator, live chair slots & digital Patient Portal",
    liveUrl: "https://demos-one-livid.vercel.app/dental-studio",
    liveCtaLabel: "Launch Dental Studio",
    services: [
      "Clinical UX & Patient Portals",
      "Interactive Cost & EMI Estimator",
      "Live Chair-Slot Scheduler",
      "Front-Desk Reception Admin",
    ],
    techStack: ["Next.js 16", "TypeScript", "Tailwind v4", "Framer Motion"],
    metrics: [
      { value: "6 Pages", label: "Full Clinical Suite", detail: "Overview, Treatments & EMI, Specialists, Book, Patient Portal & Admin." },
      { value: "Live Slots", label: "Chair Synchronization", detail: "Slots paused in Clinic Admin disable immediately on the booking screen." },
      { value: "Class-B", label: "Trust Transparency", detail: "4-stage sterilization proof, MDS profiles & written fee ranges upfront." },
    ],
    challenge: {
      heading: "Dental patients hesitate when fees, pain comfort, and doctor credentials are hidden.",
      body: [
        "Most clinic sites show stock smiles with zero pricing or real booking availability. Patients want calm, clinical transparency before stepping into a dental chair.",
      ],
    },
    strategy: {
      heading: "Hospital-clean clarity from symptom triage to post-op care.",
      points: [
        { title: "Step-by-Step Procedure Modals & EMI Calculator", detail: "Demystifies root canals, implants, and aligners with comfort notes and 6/12-month EMI math." },
        { title: "Synced Chair Booking, Patient Portal & Clinic Admin", detail: "Bookings automatically generate a digital care plan inside /portal and appear live in /admin." },
      ],
    },
    designSystem: {
      heading: "Porcelain White, Clinical Ice & Deep Botanical Teal",
      summary: "Serene Swiss-clinical palette built for high WCAG readability on any phone.",
      tokens: [
        { name: "Clinical Ice", hex: "#F4F8F7", role: "Calm Surface Canvas" },
        { name: "Botanical Teal", hex: "#0B4F4A", role: "Primary Medical Brand" },
        { name: "Mint Accent", hex: "#0D9488", role: "Active Clinical Indicators" },
      ],
      typography: "Space Grotesk + Plus Jakarta Sans + JetBrains Mono",
    },
    engineering: {
      heading: "Real-time slot conflict checks and persistent patient care records.",
      summary: "Shared state layer linking booking, digital patient milestones, and PIN-gated reception controls.",
      highlights: [
        "1-tap chair slot blocker in /admin reflected immediately in /book.",
        "Digital progress bar, fee balance, and post-op checklist in /portal.",
      ],
    },
    outcomeQuote: {
      quote: "Demonstrates how modern dental clinics replace phone-tag and patient anxiety with upfront transparency and digital continuity.",
      author: "Tapecut Clinical Practice",
      role: "Dental OS Demo",
    },
  },

  // =========================================================================
  // 08. DEMO — PERFORMANCE GYM I
  // =========================================================================
  {
    slug: "performance-gym-portal",
    title: "Performance Gym & Fitness Hub (Edition I)",
    clientLabel: "Gyms, Fitness Clubs & Coaching Brands",
    classification: "Interactive Demo",
    industry: "Gyms & Fitness",
    industrySlug: "fitness-wellness",
    year: "2026",
    timeline: "Standalone Demo",
    featured: true,
    tagline:
      "High-energy fitness club flagship combining membership plans, training programs, coach rosters, and instant mobile trial sign-ups.",
    summary:
      "Deployed live at gym-demo-tapecut-studios.vercel.app. Built for modern gyms and multi-branch fitness brands needing bold athletic visual storytelling, clear membership comparison, trainer spotlights, and effortless trial sign-ups on mobile.",
    heroImage:
      "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1600&q=80",
    galleryImages: [
      "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1400&q=80",
    ],
    beforeImage:
      "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?auto=format&fit=crop&w=1400&q=60",
    afterImage:
      "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1400&q=80",
    beforeCaption: "Instagram-only gym pages with zero membership clarity",
    afterCaption: "High-impact fitness flagship with programs, trainers & instant pass sign-up",
    liveUrl: "https://gym-demo-tapecut-studios.vercel.app/",
    liveCtaLabel: "Launch Fitness Hub I",
    services: ["Brand Flagship Design", "Membership & Trial Funnels", "Motion Typography"],
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    metrics: [
      { value: "Kinetic", label: "Athletic Motion", detail: "High-contrast dark visual energy tuned for fitness audiences." },
      { value: "Mobile", label: "1-Tap Trial Flow", detail: "Built for prospects discovering gyms via Instagram or Google Maps." },
    ],
    challenge: {
      heading: "Most gyms rely solely on Instagram bios and lose walk-in trial leads.",
      body: [
        "Prospective members want to inspect equipment zones, trainer backgrounds, timings, and membership tiers quickly before committing to a visit.",
      ],
    },
    strategy: {
      heading: "Bold athletic presence paired with structured membership conversion.",
      points: [
        { title: "Program & Coach Clarity", detail: "Highlights strength, conditioning, and personal training tracks cleanly." },
        { title: "Direct Trial & Membership Capture", detail: "Turns mobile visitors into booked floor tours and paid memberships." },
      ],
    },
    designSystem: {
      heading: "Carbon Black, Steel Contrast & High-Energy Accent",
      summary: "Designed to feel intense, crisp, and unmistakable on OLED smartphones.",
      tokens: [
        { name: "Carbon Ink", hex: "#08080A", role: "Primary Athletic Canvas" },
        { name: "Pure White", hex: "#FFFFFF", role: "Kinetic Headlines" },
        { name: "Energy Accent", hex: "#F59E0B", role: "Trial CTAs" },
      ],
      typography: "Bold Geometric Display + Inter",
    },
    engineering: {
      heading: "GPU-composited animations with responsive image optimization.",
      summary: "Fast mobile delivery without heavy video stalls.",
      highlights: [
        "Standalone production deployment on Vercel.",
        "Interactive program exploration and streamlined trial booking.",
      ],
    },
    outcomeQuote: {
      quote: "Gives independent gyms and fitness chains a flagship digital presence that sells memberships before the first floor visit.",
      author: "Tapecut Fitness Practice",
      role: "Fitness Demo I",
    },
  },

  // =========================================================================
  // 09. DEMO — ATHLETIC STUDIO II
  // =========================================================================
  {
    slug: "athletic-studio-v2",
    title: "Athletic Training Studio (Edition II)",
    clientLabel: "Boutique Studios & Personal Training",
    classification: "Interactive Demo",
    industry: "Gyms & Fitness",
    industrySlug: "fitness-wellness",
    year: "2026",
    timeline: "Standalone Demo",
    featured: true,
    tagline:
      "Second-generation boutique gym & personal coaching showcase built with editorial pacing, class schedules, and direct booking clarity.",
    summary:
      "Deployed live at gym-demo-2-tapecut-studios.vercel.app. A distinct second visual direction for performance gyms and strength studios—demonstrating how Tapecut crafts completely different aesthetics within the same industry.",
    heroImage:
      "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1600&q=80",
    galleryImages: [
      "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1400&q=80",
    ],
    beforeImage:
      "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&w=1400&q=60",
    afterImage:
      "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1400&q=80",
    beforeCaption: "Recycled stock fitness templates",
    afterCaption: "Bespoke boutique training aesthetic & mobile class discovery",
    liveUrl: "https://gym-demo-2-tapecut-studios.vercel.app/",
    liveCtaLabel: "Launch Fitness Studio II",
    services: ["Bespoke Brand Art Direction", "Class & Coaching Architecture", "Mobile-First UI"],
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    metrics: [
      { value: "Edition II", label: "Distinct Art Direction", detail: "Proves zero template recycling across competing gym brands." },
      { value: "Instant", label: "Mobile UX", detail: "Crisp tap targets and fluid scroll pacing on phones." },
    ],
    challenge: {
      heading: "Boutique fitness studios need premium positioning to justify higher coaching memberships.",
      body: [
        "Generic discount-gym templates undercut premium personal training pricing. Visual craft signals coaching rigor immediately.",
      ],
    },
    strategy: {
      heading: "Editorial strength aesthetics with frictionless onboarding.",
      points: [
        { title: "Distinct Brand Identity", detail: "Fresh typography, rhythm, and layout completely distinct from Edition I." },
      ],
    },
    designSystem: {
      heading: "Editorial Charcoal, Crisp White & Precision Accents",
      summary: "Focused layout emphasizing coaching results, schedules, and membership value.",
      tokens: [
        { name: "Studio Ink", hex: "#0D0D0F", role: "Primary Canvas" },
        { name: "Chalk White", hex: "#F7F7F5", role: "High-Contrast Type" },
        { name: "Pulse Accent", hex: "#EF4444", role: "Key Actions" },
      ],
      typography: "Display Grotesk + Clean Sans",
    },
    engineering: {
      heading: "Fast Next.js architecture deployed globally on Vercel.",
      summary: "Built for immediate visual impact and smooth mobile scrolling.",
      highlights: [
        "Zero template bloat with custom component architecture.",
        "Responsive class and membership sections engineered for smartphones.",
      ],
    },
    outcomeQuote: {
      quote: "Two live gym deployments side-by-side show prospective fitness owners we craft original brand worlds—never copy-paste clones.",
      author: "Tapecut Fitness Practice",
      role: "Fitness Demo II",
    },
  },

  // =========================================================================
  // 10. DEMO — SPECIALTY CAFÉ & ROASTERY
  // =========================================================================
  {
    slug: "specialty-cafe-experience",
    title: "Artisanal Café & Roastery Experience",
    clientLabel: "Specialty Cafés, Bakeries & Bistros",
    classification: "Interactive Demo",
    industry: "Cafés & Dining",
    industrySlug: "cafes-dining",
    year: "2026",
    timeline: "Standalone Demo",
    featured: true,
    tagline:
      "Atmosphere-first specialty café website featuring interactive web-native menus, coffee craft storytelling, and mobile table discovery.",
    summary:
      "Deployed live at cafe-demo-tapecut-studios.vercel.app. Replaces unreadable Instagram menu highlights and slow PDF QR codes with a warm, tactile web-native café showcase built for specialty coffee roasters, artisanal bakeries, and neighborhood bistros.",
    heroImage:
      "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1600&q=80",
    galleryImages: [
      "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1400&q=80",
    ],
    beforeImage:
      "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=1400&q=60",
    afterImage:
      "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1400&q=80",
    beforeCaption: "Pinch-to-zoom PDF menus & third-party delivery app markups",
    afterCaption: "Warm web-native menu showcase & direct café atmosphere",
    liveUrl: "https://cafe-demo-tapecut-studios.vercel.app/",
    liveCtaLabel: "Launch Café Demo",
    services: ["Hospitality & F&B Web Design", "Web-Native Interactive Menus", "Mobile QR Discovery UX"],
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    metrics: [
      { value: "Web-Native", label: "Zero PDF Menus", detail: "Instant scannable brews, pastries & kitchen plates on any phone." },
      { value: "QR Ready", label: "Table-Side Speed", detail: "Opens fast on 4G when guests scan table QR stands." },
    ],
    challenge: {
      heading: "Great cafés deserve better than blurry menu photos on aggregator apps.",
      body: [
        "Diners check a café's vibe, hours, and signature dishes on their phones before driving over. Slow PDF links or bare aggregator listings flatten the entire in-person experience.",
      ],
    },
    strategy: {
      heading: "Tactile warmth paired with effortless menu browsing.",
      points: [
        { title: "Atmosphere-First Editorial Framing", detail: "Captures roast notes, bakehouse freshness, and neighborhood character immediately." },
        { title: "Instant Mobile Menu Navigation", detail: "Zero pinch-zooming—built specifically for table-side and on-the-go mobile checks." },
      ],
    },
    designSystem: {
      heading: "Warm Espresso, Roasted Crema & Linen",
      summary: "Inviting editorial F&B palette tuned for food & coffee photography.",
      tokens: [
        { name: "Roast Espresso", hex: "#1C1410", role: "Warm Contrast & Type" },
        { name: "Cafe Linen", hex: "#F7F2EA", role: "Soft Menu Surface" },
        { name: "Crema Amber", hex: "#B57B3E", role: "Highlights & Badges" },
      ],
      typography: "Editorial Serif + Clean Sans",
    },
    engineering: {
      heading: "Edge-cached F&B showcase engineered for instant QR opens.",
      summary: "Lightweight responsive assets ensure smooth browsing even inside low-signal indoor seating.",
      highlights: [
        "Standalone production deployment on Vercel.",
        "Mobile-first menu layout, location details, and direct guest discovery.",
      ],
    },
    outcomeQuote: {
      quote: "Turns casual Maps searches and table QR scans into a tactile brand experience that elevates perceived menu value.",
      author: "Tapecut Hospitality Practice",
      role: "Café & F&B Demo",
    },
  },

  // =========================================================================
  // 11. DEMO — APEX DENTAL FLAGSHIP
  // =========================================================================
  {
    slug: "specialist-dental-clinic",
    title: "Apex Dental — Specialist Clinic Flagship",
    clientLabel: "Boutique Dental Practices",
    classification: "Interactive Demo",
    industry: "Dental & Clinics",
    industrySlug: "clinics-healthcare",
    year: "2026",
    timeline: "Standalone Demo",
    featured: true,
    tagline:
      "Minimalist clinical dental flagship focused on doctor authority, smile restoration showcases, and frictionless mobile appointment capture.",
    summary:
      "Deployed live at dental-demo-tapecut-studios.vercel.app. Built around clean editorial whitespace, instant consultation conversion, treatment clarity, and high-trust medical typography.",
    heroImage:
      "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=1600&q=80",
    galleryImages: [
      "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1400&q=80",
    ],
    beforeImage:
      "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&w=1400&q=60",
    afterImage:
      "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=1400&q=80",
    beforeCaption: "Cluttered local clinic directories",
    afterCaption: "Minimalist high-trust dental flagship built for mobile booking",
    liveUrl: "https://dental-demo-tapecut-studios.vercel.app/",
    liveCtaLabel: "Launch Apex Dental",
    services: ["Healthcare Web Design", "Mobile Conversion UX", "Local SEO Architecture"],
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    metrics: [
      { value: "Minimal", label: "Clinical Aesthetic", detail: "Zero clutter so patients focus directly on care quality and booking." },
      { value: "Fast", label: "Edge Deployed", detail: "Instant load on mobile search and Google Maps click-throughs." },
    ],
    challenge: {
      heading: "Local clinics need a calm, authoritative web presence that converts Google Maps traffic.",
      body: [
        "Patients searching on Maps click a clinic website for 15 seconds to judge hygiene, doctor expertise, and ease of booking.",
      ],
    },
    strategy: {
      heading: "Clean whitespace and instant consultation clarity.",
      points: [
        { title: "Immediate Authority Signals", detail: "Surfaces core treatments, clinical technology, and booking CTAs right above the fold." },
      ],
    },
    designSystem: {
      heading: "Clean Clinical White & Deep Medical Slate",
      summary: "Restrained spacing and crisp readability tailored for medical trust.",
      tokens: [
        { name: "Pure Porcelain", hex: "#FFFFFF", role: "Primary Canvas" },
        { name: "Medical Slate", hex: "#0F172A", role: "Typography & Structure" },
        { name: "Clinical Accent", hex: "#0EA5E9", role: "Interactive Actions" },
      ],
      typography: "Inter + Clean Geometric Headings",
    },
    engineering: {
      heading: "Lightweight edge-rendered clinical pages.",
      summary: "Optimized for rapid local search indexing and frictionless smartphone navigation.",
      highlights: [
        "Standalone Vercel production deployment.",
        "Mobile-first appointment funnels and crisp responsive cards.",
      ],
    },
    outcomeQuote: {
      quote: "An alternative minimalist direction for solo and boutique dental practices prioritizing speed and calm credibility.",
      author: "Tapecut Clinical Practice",
      role: "Standalone Dental Demo",
    },
  },
];

export function getProjectBySlug(slug: string): ProjectCaseStudy | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}

export function getFeaturedProjects(): ProjectCaseStudy[] {
  return PROJECTS.filter((p) => p.featured);
}
