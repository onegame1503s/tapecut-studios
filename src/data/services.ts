// src/data/services.ts

export type ServicePillarId =
  | "strategy"
  | "design"
  | "engineering"
  | "emerging"
  | "scale";

export interface ServiceOffering {
  slug: string;
  pillarId: ServicePillarId;
  pillarLabel: string;
  title: string;
  shortTitle: string;
  eyebrow: string;
  summary: string;
  heroDescription: string;
  startingTimeline: string;
  engagementModel: string;
  idealFor: string[];
  deliverables: { title: string; detail: string }[];
  capabilitiesList: string[];
  techStack: string[];
  outcomes: { metric: string; label: string }[];
  faqs: { q: string; a: string }[];
}

export const SERVICE_PILLARS: {
  id: ServicePillarId;
  number: string;
  title: string;
  summary: string;
}[] = [
  {
    id: "strategy",
    number: "01",
    title: "Strategy & Discovery",
    summary:
      "Digital transformation roadmaps, technical architecture audits, user research, and AI-era SEO/GEO growth systems.",
  },
  {
    id: "design",
    number: "02",
    title: "Design & Experience",
    summary:
      "Flagship UI/UX, WCAG AAA component libraries, editorial brand systems, and 60fps interactive motion & 3D/WebGL.",
  },
  {
    id: "engineering",
    number: "03",
    title: "Engineering & Build",
    summary:
      "Custom full-stack Next.js applications, enterprise headless CMS, high-converting commerce, and resilient cloud DevOps.",
  },
  {
    id: "emerging",
    number: "04",
    title: "Emerging Tech & AI",
    summary:
      "Production LLM & RAG integration, autonomous B2B workflows, voice interfaces, and real-time operational telemetry.",
  },
  {
    id: "scale",
    number: "05",
    title: "Scale, Security & SLA",
    summary:
      "Dedicated engineering pods, 24/7 SLA maintenance, Core Web Vitals optimization, and security compliance hardening.",
  },
];

export const SERVICES: ServiceOffering[] = [
  {
    slug: "product-strategy",
    pillarId: "strategy",
    pillarLabel: "Strategy & Discovery",
    title: "Digital Transformation & Product Strategy",
    shortTitle: "Product Strategy",
    eyebrow: "Pillar 01 // Discovery & Architecture",
    summary:
      "De-risk high-stakes builds before writing a single line of code through technical audits, user research, and phased sprint roadmaps.",
    heroDescription:
      "Before committing capital to engineering, our principals audit your existing stack, map conversion leaks, and deliver an executive blueprint covering system architecture, user journeys, and ROI milestones.",
    startingTimeline: "1 – 2 Weeks",
    engagementModel: "Fixed-Scope Sprint or Phase 0 Blueprint",
    idealFor: [
      "Enterprises migrating off brittle legacy monoliths or WordPress",
      "Founders scoping a zero-to-one SaaS or marketplace MVP",
      "Leadership teams preparing formal RFP technical specifications",
    ],
    deliverables: [
      {
        title: "Technical & Conversion Architecture Audit",
        detail:
          "Line-by-line inspection of Core Web Vitals, checkout drop-offs, database bottlenecks, and mobile UX friction.",
      },
      {
        title: "Information Architecture & Wireframe Flows",
        detail:
          "Interactive low-fidelity journeys validated against real buyer intent across mobile and desktop.",
      },
      {
        title: "System Spec & Phased Delivery Roadmap",
        detail:
          "Clear technology selection, API schemas, cost projections, and milestone sprint schedules.",
      },
    ],
    capabilitiesList: [
      "Digital Transformation",
      "Product Strategy",
      "User Research & Usability Testing",
      "Technical Stack Audits",
      "Enterprise RFP Architecture",
    ],
    techStack: ["Figma", "Linear", "Lighthouse CI", "PostgreSQL Modeling", "OpenAPI"],
    outcomes: [
      { metric: "40%", label: "Less Engineering Rework" },
      { metric: "10 Days", label: "Blueprint Turnaround" },
      { metric: "100%", label: "Code & Spec Ownership" },
    ],
    faqs: [
      {
        q: "Can we hire Tapecut strictly for Strategy & Discovery before committing to a full build?",
        a: "Yes. Every discovery engagement concludes with a standalone architecture document, Figma wireframes, and sprint roadmap you own outright—whether you build with us or an internal team.",
      },
      {
        q: "Who leads the discovery workshops?",
        a: "Directly our founding engineers and product architects—never junior account managers handing off notes to a separate dev team.",
      },
    ],
  },
  {
    slug: "seo-geo-optimization",
    pillarId: "strategy",
    pillarLabel: "Strategy & Discovery",
    title: "Technical SEO, GEO & Answer Engine Optimization",
    shortTitle: "SEO, GEO & AEO",
    eyebrow: "Pillar 01 // Search & AI Visibility",
    summary:
      "Capture high-intent search traffic and get your brand cited inside Google AI Overviews, ChatGPT, Gemini, and Perplexity answers.",
    heroDescription:
      "Modern discovery happens across both traditional search rankings and generative AI answers. We engineer crawlable Next.js SSR architectures, rich JSON-LD schema graphs, sub-second Core Web Vitals, and authoritative content structures.",
    startingTimeline: "2 – 4 Weeks + Retainer",
    engagementModel: "Technical Overhaul or Monthly Growth Pod",
    idealFor: [
      "Delhi NCR & global B2B firms invisible in Google and AI search answers",
      "E-commerce catalogs losing organic traffic to slow client-side rendering",
      "Agencies and SaaS companies scaling programmatic landing page matrices",
    ],
    deliverables: [
      {
        title: "Generative Engine Optimization (GEO) & Entity Schema",
        detail:
          "Structured JSON-LD Knowledge Graphs, FAQPage/Service/Product schemas, and citation-ready authority architecture.",
      },
      {
        title: "Core Web Vitals & Edge SSR Tuning",
        detail:
          "Eliminating render-blocking JS, optimizing LCP/CLS/INP for 95+ mobile Lighthouse scores.",
      },
      {
        title: "Programmatic SEO Hub Architecture",
        detail:
          "Dynamic location, industry, and capability landing pages engineered for clean indexing without duplicate bloat.",
      },
    ],
    capabilitiesList: [
      "Technical SEO",
      "Generative Engine Optimization (GEO)",
      "Answer Engine Optimization (AEO)",
      "Core Web Vitals Engineering",
      "Local & International Search",
    ],
    techStack: [
      "Next.js SSR / ISR",
      "JSON-LD Schema",
      "Google Search Console",
      "Cloudflare Edge",
      "Core Web Vitals",
    ],
    outcomes: [
      { metric: "95+", label: "Target Lighthouse SEO" },
      { metric: "Sub-1.2s", label: "Mobile Page Load" },
      { metric: "AI-Ready", label: "Citation Architecture" },
    ],
    faqs: [
      {
        q: "How is GEO different from traditional SEO?",
        a: "Traditional SEO targets ten blue links. GEO structures your site's entities, verifiable facts, clean semantic HTML, and schema markup so LLMs like Gemini, ChatGPT, and Perplexity accurately cite your brand when buyers ask for recommendations.",
      },
    ],
  },
  {
    slug: "ui-ux-design-systems",
    pillarId: "design",
    pillarLabel: "Design & Experience",
    title: "UI/UX Design & Enterprise Design Systems",
    shortTitle: "UI/UX & Design Systems",
    eyebrow: "Pillar 02 // Interface Craft",
    summary:
      "Bespoke mobile-first interfaces, multi-brand Figma token libraries, and accessible WCAG AAA React component systems.",
    heroDescription:
      "We reject cookie-cutter themes. Every interface is crafted from first principles around mobile thumb ergonomics, typographic authority, and tokenized React components your team can scale for years.",
    startingTimeline: "2 – 4 Weeks",
    engagementModel: "Design Sprint or Full Product Design",
    idealFor: [
      "Brands outgrowing generic templates and seeking category-leader perception",
      "Multi-product SaaS teams needing a unified Figma-to-React component library",
      "High-ticket hospitality, FinTech, and healthcare portals demanding instant trust",
    ],
    deliverables: [
      {
        title: "Mobile-First High-Fidelity Prototypes",
        detail:
          "Clickable prototypes validated at 375px phone viewports first before scaling up to widescreen displays.",
      },
      {
        title: "Tokenized Figma & Code Component Library",
        detail:
          "Synchronized color, spacing, elevation, and typography tokens mapped 1:1 to Tailwind v4 and TypeScript components.",
      },
      {
        title: "WCAG AA / AAA Accessibility Compliance",
        detail:
          "Keyboard navigation, screen-reader landmarks, focus rings, and strict contrast ratios baked in from day one.",
      },
    ],
    capabilitiesList: [
      "UI/UX Design",
      "Design Systems & Component Libraries",
      "Digital Brand Identity",
      "Mobile-First Ergonomics",
      "WCAG AAA Accessibility",
    ],
    techStack: ["Figma", "Tailwind CSS v4", "Radix Primitives", "Storybook", "TypeScript"],
    outcomes: [
      { metric: "2.5×", label: "Faster Feature Shipping" },
      { metric: "WCAG AA+", label: "Accessibility Standard" },
      { metric: "Zero", label: "Template Reuse" },
    ],
    faqs: [
      {
        q: "Do we receive all Figma source files and design tokens?",
        a: "Yes. Upon milestone completion, 100% of editable Figma libraries, SVG brand assets, and coded React components transfer to your organization.",
      },
    ],
  },
  {
    slug: "motion-3d-webgl",
    pillarId: "design",
    pillarLabel: "Design & Experience",
    title: "Motion Design, Interactive Brand & 3D / WebGL",
    shortTitle: "Motion & 3D / WebGL",
    eyebrow: "Pillar 02 // Kinetic Storytelling",
    summary:
      "Restrained, GPU-accelerated Framer Motion choreography, tactile 3D emblems, and interactive product showcases engineered for 60fps.",
    heroDescription:
      "Motion should communicate precision—never cartoonish distraction. We build spring-driven micro-interactions, touch-responsive 3D brand sculptures, and scroll-linked editorial transitions that feel smooth on both flagship monitors and mid-range smartphones.",
    startingTimeline: "1 – 3 Weeks",
    engagementModel: "Standalone Enhancement or Flagship Build",
    idealFor: [
      "Luxury brands, agencies, and funded startups launching flagship sites",
      "Hardware and retail brands showcasing interactive 3D product views",
      "Marketing teams upgrading flat landing pages into memorable launches",
    ],
    deliverables: [
      {
        title: "Interactive Brand Marks & Preloader Choreography",
        detail:
          "Touch and hover-reactive vector/3D emblems that establish brand authority in the first 3 seconds.",
      },
      {
        title: "Scroll-Linked Editorial Transitions",
        detail:
          "Lenis smooth scrolling paired with GPU-composited Framer Motion reveals that respect prefers-reduced-motion.",
      },
      {
        title: "WebGL / Canvas Shaders & Interactive Sliders",
        detail:
          "Custom shaders, interactive Before/After comparators, and lightweight canvas visualizations.",
      },
    ],
    capabilitiesList: [
      "Framer Motion Choreography",
      "Interactive 3D / WebGL",
      "Lenis Smooth Scroll",
      "Micro-Interaction Systems",
      "Autoplay Video & Cinema Reels",
    ],
    techStack: ["Framer Motion", "Three.js / R3F", "GLSL Shaders", "Lenis", "SVG Physics"],
    outcomes: [
      { metric: "60fps", label: "GPU-Composited Motion" },
      { metric: "< 15KB", label: "Vector Physics Footprint" },
      { metric: "100%", label: "Mobile Touch Support" },
    ],
    faqs: [
      {
        q: "Will heavy animations slow down our mobile visitors?",
        a: "Never. We composite strictly on transform and opacity properties, disable desktop-only effects like magnetic cursors on touch devices, and provide automatic fallbacks for reduced-motion preferences.",
      },
    ],
  },
  {
    slug: "custom-web-applications",
    pillarId: "engineering",
    pillarLabel: "Engineering & Build",
    title: "Custom Full-Stack Web Applications",
    shortTitle: "Full-Stack Web Apps",
    eyebrow: "Pillar 03 // Core Engineering",
    summary:
      "Production-grade Next.js, React, TypeScript, Node.js, and PostgreSQL applications engineered for reliability, speed, and scale.",
    heroDescription:
      "From multi-tenant client portals and booking engines to internal CRMs and operational dashboards, we architect clean, strictly typed full-stack platforms deployed on global edge infrastructure.",
    startingTimeline: "3 – 8 Weeks",
    engagementModel: "50/50 Milestone Build or Dedicated Pod",
    idealFor: [
      "Businesses replacing spreadsheets and manual WhatsApp workflows with custom portals",
      "Startups shipping production SaaS web apps with real authentication and billing",
      "Enterprises needing rock-solid APIs, role-based dashboards, and audit logs",
    ],
    deliverables: [
      {
        title: "Next.js App Router & TypeScript Frontend",
        detail:
          "Server-rendered, edge-cached interfaces with strict type safety and modular architecture.",
      },
      {
        title: "PostgreSQL / Supabase & API Architecture",
        detail:
          "Normalized relational schemas, Row-Level Security (RLS), passwordless OTP/OAuth, and webhook pipelines.",
      },
      {
        title: "Automated CI/CD & Production Monitoring",
        detail:
          "Zero-downtime Vercel/AWS deployments, preview branches, and clean handover documentation.",
      },
    ],
    capabilitiesList: [
      "Custom Web Applications",
      "Full-Stack Development",
      "Multi-Tenant Portals & CRMs",
      "Role-Based Access Control (RBAC)",
      "Cloud & DevOps Pipelines",
    ],
    techStack: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Node.js",
      "Python",
      "Supabase / PostgreSQL",
      "Vercel / AWS",
    ],
    outcomes: [
      { metric: "99.98%", label: "Edge Infrastructure Uptime" },
      { metric: "50/50", label: "Milestone Payment Clarity" },
      { metric: "100%", label: "Source Code IP Transfer" },
    ],
    faqs: [
      {
        q: "Do we own the GitHub repository and full source code?",
        a: "Always. On final milestone sign-off, 100% of the GitHub repository, database migrations, and deployment infrastructure belong to you with zero vendor lock-in.",
      },
    ],
  },
  {
    slug: "headless-ecommerce-cms",
    pillarId: "engineering",
    pillarLabel: "Engineering & Build",
    title: "Headless E-Commerce & Enterprise CMS",
    shortTitle: "Headless Commerce & CMS",
    eyebrow: "Pillar 03 // Commerce & Content",
    summary:
      "Sub-second headless storefronts on Shopify Plus, Sanity, and Contentful engineered to lift checkout conversion and editorial speed.",
    heroDescription:
      "Decouple your brand experience from rigid storefront templates. We pair lightning-fast Next.js frontends with best-in-class headless commerce and structured CMS backends so marketing teams publish in seconds without touching code.",
    startingTimeline: "3 – 6 Weeks",
    engagementModel: "Fixed-Scope Migration or New Storefront",
    idealFor: [
      "D2C and luxury retail brands hitting conversion ceilings on slow themes",
      "Content-heavy organizations moving from WordPress to Sanity or Contentful",
      "Multi-region brands requiring INR/USD/GBP currencies and UPI + Stripe checkout",
    ],
    deliverables: [
      {
        title: "Custom Headless Storefront & Cart UX",
        detail:
          "Instant collection filtering, slide-out drawers, upsell modules, and 1-tap UPI/card checkouts.",
      },
      {
        title: "Structured Enterprise CMS Setup",
        detail:
          "Custom Sanity, Contentful, or Strapi schemas with live visual preview and role-based publishing.",
      },
      {
        title: "Zero-Downtime SEO Migration",
        detail:
          "301 redirect matrices, canonical preservation, and automated product feed syncing.",
      },
    ],
    capabilitiesList: [
      "Headless E-Commerce (Shopify Plus)",
      "Enterprise CMS (Sanity, Contentful, Strapi)",
      "Custom Checkout & UPI / Razorpay / Stripe",
      "Multi-Currency & Localization",
      "Direct Hospitality Booking Engines",
    ],
    techStack: ["Shopify Storefront API", "Next.js", "Sanity", "Contentful", "Razorpay / Stripe"],
    outcomes: [
      { metric: "+38%", label: "Avg Mobile Checkout Speed" },
      { metric: "Sub-1s", label: "Catalog Filter Latency" },
      { metric: "Zero", label: "CMS Developer Dependency" },
    ],
    faqs: [
      {
        q: "Can our non-technical team update banners, blogs, and product prices themselves?",
        a: "Yes. Every CMS and commerce build includes a clean visual editor and recorded walkthrough so your team manages content and inventory independently.",
      },
    ],
  },
  {
    slug: "ai-llm-integration",
    pillarId: "emerging",
    pillarLabel: "Emerging Tech & AI",
    title: "AI, LLM Integration & Autonomous Workflows",
    shortTitle: "AI & LLM Systems",
    eyebrow: "Pillar 04 // Applied Intelligence",
    summary:
      "Production Gemini & OpenAI pipelines, custom RAG knowledge assistants, voice agents, and automated B2B data workflows.",
    heroDescription:
      "Move past novelty chat widgets. We engineer practical AI systems embedded directly into your web application—grounded in your private documents, connected to real APIs, and guarded with strict latency and cost controls.",
    startingTimeline: "2 – 5 Weeks",
    engagementModel: "AI Proof-of-Concept or Production Build",
    idealFor: [
      "SaaS products adding intelligent copilots, document parsing, or semantic search",
      "Operations teams automating B2B lead enrichment, auditing, and CRM routing",
      "Customer-facing platforms deploying accurate, citation-backed support agents",
    ],
    deliverables: [
      {
        title: "Grounded RAG Knowledge & Search Pipelines",
        detail:
          "Vector search over your company docs, catalogs, or manuals with verifiable source citations.",
      },
      {
        title: "Automated B2B Data & Scraping Actors",
        detail:
          "Playwright and Python extraction pipelines feeding clean, audited leads straight into your CRM.",
      },
      {
        title: "Voice & Multimodal Interface Prototypes",
        detail:
          "Low-latency Whisper/Gemini voice workflows and structured JSON tool-calling endpoints.",
      },
    ],
    capabilitiesList: [
      "AI & LLM Integration",
      "Custom RAG & Vector Search",
      "Voice & Multimodal Agents",
      "B2B Data Automation & Playwright",
      "AI Cost & Guardrail Engineering",
    ],
    techStack: ["Gemini API", "OpenAI API", "Python", "pgvector / Supabase", "Playwright"],
    outcomes: [
      { metric: "70%", label: "Manual Ops Time Reduced" },
      { metric: "Grounded", label: "Hallucination Guardrails" },
      { metric: "Edge", label: "Streaming Token UX" },
    ],
    faqs: [
      {
        q: "Is our company data used to train public AI models?",
        a: "No. We deploy strictly over enterprise API tiers with zero-data-retention policies, or run local/VPC inference setups when regulatory requirements demand full isolation.",
      },
    ],
  },
  {
    slug: "dedicated-teams-sla",
    pillarId: "scale",
    pillarLabel: "Scale, Security & SLA",
    title: "Dedicated Product Teams, Optimization & 24/7 SLA",
    shortTitle: "Dedicated Pods & SLA",
    eyebrow: "Pillar 05 // Continuous Scale",
    summary:
      "Embedded senior engineers, continuous Core Web Vitals optimization, security hardening, and SLA-backed post-launch stewardship.",
    heroDescription:
      "Launching is Day One. Our retained engineering pods keep your platform fast, secure, and continuously shipping new conversion experiments with guaranteed response SLAs and transparent weekly sprint reports.",
    startingTimeline: "Monthly Retainer",
    engagementModel: "Dedicated Pod or Tiered SLA",
    idealFor: [
      "Scaling companies needing immediate senior Next.js & design capacity without 4-month hiring cycles",
      "Mission-critical web platforms requiring uptime monitoring and rapid security patches",
      "Marketing teams running continuous A/B landing page and funnel velocity",
    ],
    deliverables: [
      {
        title: "Guaranteed Response SLA & Uptime Stewardship",
        detail:
          "Proactive dependency updates, error tracking, and rapid incident response.",
      },
      {
        title: "Continuous Performance & Security Audits",
        detail:
          "Monthly Lighthouse regression checks, CSP header hardening, and API rate-limiting.",
      },
      {
        title: "Weekly Sprint Delivery in Slack / WhatsApp / Linear",
        detail:
          "Direct async communication with engineers pushing daily preview deployments.",
      },
    ],
    capabilitiesList: [
      "Dedicated Product Teams",
      "SLA Maintenance & Support",
      "Core Web Vitals Optimization",
      "Security & Compliance Audits",
      "Continuous Feature Velocity",
    ],
    techStack: ["GitHub Actions", "Sentry", "Vercel Analytics", "Cloudflare WAF", "Linear"],
    outcomes: [
      { metric: "< 4 hrs", label: "Priority Incident TAT" },
      { metric: "Weekly", label: "Production Releases" },
      { metric: "Zero", label: "Hiring Overhead" },
    ],
    faqs: [
      {
        q: "What happens during the first 30 days after a new website launches?",
        a: "Every Tapecut build includes a complimentary post-launch stabilization window covering bug fixes, minor copy adjustments, and performance telemetry monitoring before optional SLA retainers begin.",
      },
    ],
  },
];

export function getServiceBySlug(slug: string): ServiceOffering | undefined {
  return SERVICES.find((s) => s.slug === slug);
}