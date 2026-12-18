// src/data/company.ts

export interface TeamPod {
  id: string;
  code: string;
  name: string;
  role: string;
  location: string;
  bio: string;
  focus: string[];
  email?: string;
}

export interface StudioLocation {
  slug: string;
  city: string;
  country: string;
  badge: string;
  timeZone: string;
  coordinates: string;
  lead: string;
  coverage: string;
  contextNote: string;
  highlights: string[];
}

export interface IndustryBenchmarkStat {
  id: string;
  metric: string;
  topic: string;
  source: string;
  legacyProblem: string;
  tapecutStandard: string;
}

export interface RealDeploymentRecord {
  domain: string;
  url: string;
  title: string;
  type: string;
  year: string;
  summary: string;
  stack: string[];
}

export interface LabExperiment {
  id: string;
  code: string;
  title: string;
  category: "AI & Voice" | "WebGL & Physics" | "Automation" | "FinTech Canvas";
  status: "Interactive Live" | "Internal R&D" | "Open Prototype";
  summary: string;
  tech: string[];
  insight: string;
  demoHref?: string;
}

export interface JournalArticle {
  slug: string;
  title: string;
  category: "Engineering" | "Design Systems" | "SEO & GEO" | "AI Architecture";
  date: string;
  readTime: string;
  author: string;
  authorRole: string;
  excerpt: string;
  sections: { heading: string; paragraphs: string[] }[];
}

export interface WhitepaperGuide {
  id: string;
  tag: string;
  title: string;
  pages: string;
  summary: string;
  takeaways: string[];
}

export interface CareerRole {
  id: string;
  title: string;
  department: "Engineering" | "Design" | "Growth & Sales" | "Academy";
  type: string;
  location: string;
  summary: string;
  requirements: string[];
}

export const REAL_SHIPPED_DEPLOYMENTS: RealDeploymentRecord[] = [
  {
    domain: "lakshyapgonlyforboys.co.in",
    url: "https://lakshyapgonlyforboys.co.in",
    title: "Lakshya Living — Resident & Fee Management Platform",
    type: "Live Client Production Deployment",
    year: "2026",
    summary:
      "Production full-stack web application combining public room discovery for incoming students and parents with Brevo email verification, monthly rent tracking, complaint ticketing, and a dedicated property admin console.",
    stack: ["Next.js", "TypeScript", "Supabase PostgreSQL", "Brevo API", "Vercel"],
  },
  {
    domain: "tapecut.online",
    url: "https://tapecut.online",
    title: "Tapecut Studio & Internal Operations Platform",
    type: "Live Agency & Internal Portal Deployment",
    year: "2026",
    summary:
      "Production web presence and passwordless OTP role-based internal sales and operations portal—built on the same modern edge architecture we deliver to clients.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase", "Brevo OTP"],
  },
];

export const INDUSTRY_REALITY_2026: IndustryBenchmarkStat[] = [
  {
    id: "php-runtime-cves",
    metric: "9.2 CVSSv4",
    topic: "Nov 2026 Critical PHP Runtime Advisories",
    source: "Cyber Security Agency of Singapore (AL-2026-167) & PHP Group, Nov 2026",
    legacyProblem:
      "Seven critical flaws in the PHP runtime itself (including CVE-2026-129289, CVE-2026-115560, and follow-ups to October's CVE-2026-109618/109619) exposed shared hosting servers to remote code execution, session corruption, and PHP-FPM request smuggling—meaning plugin updates alone could not patch affected sites.",
    tapecutStandard:
      "We deploy stateless Next.js and TypeScript architectures on isolated edge runtimes with zero PHP-FPM server pools, eliminating legacy runtime patching fires.",
  },
  {
    id: "wp-plugin-surface",
    metric: "91% / 5 hrs",
    topic: "Plugin Attack Surface & Mass Exploitation Speed",
    source: "Patchstack State of WordPress Security Report, 2026",
    legacyProblem:
      "91% of newly disclosed WordPress vulnerabilities originated in third-party plugins (with 9% in themes), high-risk exploitable flaws rose 113% year-over-year, and heavily targeted vulnerabilities reached automated mass exploitation in a median of just 5 hours.",
    tapecutStandard:
      "Zero third-party plugin stacks or marketplace themes. Every route, form, and dashboard is cleanly written in strictly typed TypeScript with minimal audited dependencies.",
  },
  {
    id: "webaim-wcag",
    metric: "95.9%",
    topic: "Websites Failing Baseline WCAG 2 Accessibility",
    source: "The WebAIM Million Report, March 2026",
    legacyProblem:
      "95.9% of the top 1,000,000 home pages failed automated WCAG 2 checks—led by low-contrast text (83.9%), missing image alt attributes (53.1%), missing form input labels (51%), and empty links (46.3%).",
    tapecutStandard:
      "High-contrast editorial daylight typography, explicit aria/form labels, semantic landmarks, and keyboard-first navigation (Cmd+K) engineered into every layout.",
  },
  {
    id: "http-archive-bloat",
    metric: "2,362 KB",
    topic: "Median Web Page Payload Bloat",
    source: "HTTP Archive Web Almanac — Page Weight Report",
    legacyProblem:
      "Median web page weight expanded 202.8% over the decade to 2,362 KB, weighed down by unused theme CSS, heavy tracking scripts, and unoptimized hero media that stall on 4G mobile networks.",
    tapecutStandard:
      "Server-rendered React Server Components, atomic Tailwind v4 CSS, zero-dependency Canvas/SVG motion, and strict mobile-first asset budgets.",
  },
];

export const LEADERSHIP_TEAM: TeamPod[] = [
  {
    id: "systems-pod",
    code: "POD 01",
    name: "Principal Systems & Architecture",
    role: "Full-Stack Engineering, Databases & Applied AI",
    location: "New Delhi, India",
    bio: "Leads technical architecture, Next.js App Router engineering, PostgreSQL schema design, and applied AI research. Focuses on eliminating legacy server maintenance and building fast, strictly typed web platforms.",
    focus: [
      "Next.js 16 & TypeScript Systems",
      "Supabase PostgreSQL & Row-Level Security",
      "Passwordless OTP & Webhook Pipelines",
      "Applied AI, RAG & Python Automation",
    ],
    email: "workplace4568@gmail.com",
  },
  {
    id: "strategy-pod",
    code: "POD 02",
    name: "Product Strategy & Partnerships",
    role: "Discovery, Commercial Scope & Delivery Operations",
    location: "New Delhi, India",
    bio: "Directs client discovery, milestone planning, vertical positioning, and outreach operations across Delhi NCR and international time zones—translating commercial goals into clear technical scopes.",
    focus: [
      "Technical Discovery & RFP Scoping",
      "50/50 Milestone Delivery Governance",
      "Direct Booking & Conversion Funnels",
      "Client Onboarding & Account Stewardship",
    ],
    email: "workplace4568@gmail.com",
  },
  {
    id: "interface-pod",
    code: "POD 03",
    name: "Interface & Motion Engineering",
    role: "Editorial UI/UX, Design Systems & Mobile Ergonomics",
    location: "New Delhi & Distributed",
    bio: "Crafts mobile-first layouts validated at 375px screens, WCAG-compliant token libraries, restrained GPU-composited motion, and bespoke visual direction tailored to each client's industry.",
    focus: [
      "375px Mobile-First Ergonomics",
      "Tokenized Design Systems",
      "Editorial Typography & Visual Hierarchy",
      "WCAG AA/AAA Contrast & Accessibility",
    ],
  },
  {
    id: "cloud-pod",
    code: "POD 04",
    name: "Cloud, SEO & Quality Assurance",
    role: "Edge Deployment, Technical SEO/GEO & Hardening",
    location: "New Delhi & Global Coverage",
    bio: "Manages staging previews, Core Web Vitals optimization, JSON-LD structured data for search and AI engines, HTTP security headers, and post-launch stabilization.",
    focus: [
      "Edge Caching & Zero-Downtime CI/CD",
      "Technical SEO & AI Citation Schema (GEO)",
      "Security Headers & Dependency Audits",
      "30-Day Post-Launch Stabilization",
    ],
  },
];

export const CULTURE_PRINCIPLES = [
  {
    number: "01",
    title: "The Engineers Who Scope It, Build It",
    detail:
      "Zero bait-and-switch where a sales layer sells promises and hands off to disconnected freelancers. Clients speak directly with the builders writing production commits.",
  },
  {
    number: "02",
    title: "Mobile Screens Come First",
    detail:
      "Most real business traffic opens links on phones over cellular data. We design thumb reach, contrast, and sub-second rendering for 375px screens before widescreen polish.",
  },
  {
    number: "03",
    title: "No Legacy Plugin Stacks",
    detail:
      "We do not wrap fragile third-party plugin bundles or recycled themes and call them custom engineering. Every codebase is clean, typed, and built to stay secure.",
  },
  {
    number: "04",
    title: "50/50 Milestones & 100% IP Ownership",
    detail:
      "Written technical scopes, live weekly preview links, clear milestone accountability, and complete source code transfer to your own accounts at launch.",
  },
] as const;

export const STUDIO_LOCATIONS: StudioLocation[] = [
  {
    slug: "new-delhi",
    city: "New Delhi",
    country: "India (Primary Studio Base)",
    badge: "HQ • Engineering & Design",
    timeZone: "Asia/Kolkata",
    coordinates: "28.6139° N, 77.2090° E",
    lead: "Core Engineering & Strategy Team",
    coverage: "Delhi NCR, Gurugram, Noida, North India & Pan-India",
    contextNote:
      "Operating from India's National Capital Region—one of South Asia's densest corridors for enterprise technology, D2C commerce, hospitality, and institutional software—enabling direct workshops across Delhi NCR and seamless global remote delivery.",
    highlights: [
      "Primary engineering, UI/UX design, and R&D operations in IST (UTC+5:30)",
      "Direct in-person or hybrid discovery sessions for Delhi NCR businesses",
      "Real-time WhatsApp, Slack, and staging preview workflows",
    ],
  },
  {
    slug: "emea-coverage",
    city: "London & Dubai",
    country: "UK, Europe & GCC (Remote Coverage)",
    badge: "GMT / GST Overlap",
    timeZone: "Europe/London",
    coordinates: "51.5072° N, 0.1276° W",
    lead: "EMEA Remote Delivery Desk",
    coverage: "United Kingdom, European Union & UAE",
    contextNote:
      "IST overlaps directly with Gulf and European business hours, allowing same-day code reviews, live sprint demos, and rapid iteration without overnight communication delays.",
    highlights: [
      "4–6 hours of live daily business-hour overlap with UK & UAE teams",
      "Multi-currency storefront & GDPR-aware privacy architecture",
      "Weekly staging deployments reviewed live on client devices",
    ],
  },
  {
    slug: "americas-coverage",
    city: "New York & San Francisco",
    country: "North America (Remote Coverage)",
    badge: "EST / PST Async + Sync",
    timeZone: "America/New_York",
    coordinates: "40.7128° N, 74.0060° W",
    lead: "Americas Remote Delivery Desk",
    coverage: "United States & Canada",
    contextNote:
      "Structured around EST morning standups and overnight engineering execution—meaning North American teams wake up each morning to fresh live preview deployments ready for review.",
    highlights: [
      "Dedicated EST morning alignment windows for sprint check-ins",
      "Overnight engineering turnaround with continuous Vercel previews",
      "Clean USD milestone invoicing and full IP transfer agreements",
    ],
  },
];

export const AWARDS_AND_BENCHMARKS = [
  {
    id: "shipped-lakshya",
    category: "Live Production",
    title: "Lakshya Living — Full-Stack Resident & Fee Portal",
    issuer: "Shipped Production Domain (lakshyapgonlyforboys.co.in)",
    year: "2026",
    metric: "Live Production",
    projectSlug: "lakshya-resident-os",
    summary:
      "End-to-end Next.js, Supabase, and Brevo verification system managing public room discovery, resident accounts, fee ledgers, and maintenance tickets.",
  },
  {
    id: "shipped-tapecut",
    category: "Internal Platform",
    title: "Tapecut Command — Passwordless RBAC Sales & Admin OS",
    issuer: "Shipped Internal Platform (tapecut.online)",
    year: "2026",
    metric: "0 Stored Passwords",
    projectSlug: "tapecut-sales-portal",
    summary:
      "Role-isolated agency operations console utilizing Brevo OTP authentication and PostgreSQL schemas without static staff passwords.",
  },
  {
    id: "std-zero-php",
    category: "Security Posture",
    title: "Zero Legacy PHP / Plugin Attack Surface",
    issuer: "Aligned With 2026 Patchstack & CSA Advisories",
    year: "2026",
    metric: "0 WP Plugins",
    projectSlug: "fsda-pharmacy-ledger",
    summary:
      "Eliminates the third-party plugin ecosystem responsible for 91% of WordPress vulnerabilities and avoids shared PHP-FPM runtime flaws.",
  },
  {
    id: "std-wcag",
    category: "Accessibility & Speed",
    title: "High-Contrast Editorial & Zero-Bloat Frontend Standard",
    issuer: "Aligned With 2026 WebAIM & HTTP Archive Benchmarks",
    year: "2026",
    metric: "WCAG AA Focus",
    projectSlug: "luxury-hospitality-pms",
    summary:
      "Built to beat the 95.9% homepage accessibility failure rate and 2.3MB median page weight documented across the modern web.",
  },
] as const;

export const ESG_IMPACT_PILLARS = [
  {
    title: "Leaner Code = Lower Digital Energy Footprint",
    metric: "Beats 2,362 KB Median",
    detail:
      "HTTP Archive data shows median web pages crossed 2,362 KB—wasting bandwidth and server energy on bloated themes. Shipping server-rendered HTML, atomic Tailwind v4 CSS, and GPU-cached vectors keeps data transfer tight.",
  },
  {
    title: "Closing the 95.9% Accessibility Gap",
    metric: "WebAIM 2026 Response",
    detail:
      "With 83.9% of top home pages failing contrast thresholds and over half missing alt text or form labels, we treat readable contrast, semantic landmarks, and keyboard navigation as baseline engineering—not optional add-ons.",
  },
  {
    title: "Transparent Engineering & Local Talent Growth",
    metric: "New Delhi Studio",
    detail:
      "We publish honest architecture notes, avoid artificial lock-in, and mentor emerging developers in Delhi NCR on production TypeScript, Git workflows, and clean software delivery.",
  },
] as const;

export const LABS_EXPERIMENTS: LabExperiment[] = [
  {
    id: "ts-blade-physics",
    code: "LAB-01",
    title: "GPU-Cached 3D Blade-Cut Vector Physics",
    category: "WebGL & Physics",
    status: "Interactive Live",
    summary:
      "Zero-WebGL-overhead 3D monogram engine splitting vector geometry into GPU-cached compositing layers with an auto-sleeping rAF loop and tactile click/tap shear recoil.",
    tech: ["GPU Transform Layers", "SVG Clip Planes", "Auto-Sleeping rAF"],
    insight:
      "Proves tactile 3D brand craft can run at native refresh rates without shipping 600KB WebGL libraries.",
    demoHref: "/",
  },
  {
    id: "chris-voice-agent",
    code: "LAB-02",
    title: "Multimodal Voice & Screen OCR Desktop Agent",
    category: "AI & Voice",
    status: "Internal R&D",
    summary:
      "Local desktop assistant prototype fusing Whisper speech recognition, Tesseract screen OCR, and Gemini tool-calling for hands-free interface navigation and workflow execution.",
    tech: ["Python", "Whisper ASR", "Tesseract OCR", "Gemini API"],
    insight:
      "Informs our client voice-agent and multimodal workflow automation architectures.",
  },
  {
    id: "pulse-canvas",
    code: "LAB-03",
    title: "Pulse Vault — Deterministic Canvas Equity Engine",
    category: "FinTech Canvas",
    status: "Open Prototype",
    summary:
      "Zero-dependency HTML5 Canvas financial engine plotting real-time compounding curves and exchange fee drag with device-pixel-ratio retina scaling.",
    tech: ["TypeScript", "HTML5 Canvas", "High-DPI Retina Scaling"],
    insight:
      "Eliminates heavy third-party charting packages for responsive mobile FinTech tools.",
    demoHref: "/work/pulse-vault-analytics",
  },
  {
    id: "b2b-audit-actors",
    code: "LAB-04",
    title: "Automated Web Quality & Technical Audit Scripts",
    category: "Automation",
    status: "Internal R&D",
    summary:
      "Headless Playwright and server-side inspection tooling that checks HTTPS posture, TTFB latency, metadata, and accessibility signals automatically.",
    tech: ["Python", "Playwright", "Node.js", "Structured Extraction"],
    insight:
      "Powers our live /audit-tool grader and custom client data pipelines.",
    demoHref: "/audit-tool",
  },
  {
    id: "bio-snn-sim",
    code: "LAB-05",
    title: "Spiking Neural Network Edge Simulations",
    category: "AI & Voice",
    status: "Internal R&D",
    summary:
      "Exploratory research on consumer GPU hardware studying Spiking Neural Networks (SNNs) and Hebbian plasticity for low-power edge inference.",
    tech: ["Python", "PyTorch", "Edge Inference", "Hebbian Learning"],
    insight:
      "Keeps our R&D bench tracking efficient next-generation compute architectures.",
  },
];

export const INSIGHTS_ARTICLES: JournalArticle[] = [
  {
    slug: "why-mobile-first-architecture-wins-enterprise-conversion",
    title: "Why Designing for 375px Phones First Beats Desktop-Down Agency Sites",
    category: "Design Systems",
    date: "Dec 2026",
    readTime: "6 min read",
    author: "Tapecut Interface Pod",
    authorRole: "UI/UX & Mobile Architecture",
    excerpt:
      "Most websites look polished on studio monitors and collapse into cramped walls of text on smartphones. Here is how thumb-zone ergonomics and lean CSS fix mobile drop-off.",
    sections: [
      {
        heading: "The Desktop Review Blind Spot",
        paragraphs: [
          "Stakeholders almost always review agency mockups on a laptop, yet real customer traffic—especially from WhatsApp shares, Google Maps, and local search—lands overwhelmingly on smartphones.",
          "Shrinking a multi-column desktop grid onto a 375px screen leaves tiny tap targets, buried calls to action, and slow cellular rendering.",
        ],
      },
      {
        heading: "Thumb-Zone Action Architecture & Lean Payloads",
        paragraphs: [
          "With HTTP Archive documenting median web pages swelling past 2,362 KB, cutting bloated stylesheets and anchoring key navigation cleanly within thumb reach makes an immediate tactile difference on everyday phones.",
        ],
      },
    ],
  },
  {
    slug: "php-2026-vulnerabilities-and-the-shift-to-edge-nextjs",
    title: "After 2026's Critical PHP & Plugin Advisories: Why Modern Teams Move to Edge Next.js",
    category: "Engineering",
    date: "Dec 2026",
    readTime: "7 min read",
    author: "Tapecut Systems Pod",
    authorRole: "Full-Stack & Security Engineering",
    excerpt:
      "When critical flaws hit the runtime itself and 91% of CMS bugs stem from third-party plugins, bolt-on security scanners aren't enough. A practical architectural look at stateless edge stacks.",
    sections: [
      {
        heading: "Why Plugin Updates Couldn't Stop Late-2026 Runtime Flaws",
        paragraphs: [
          "In late 2026, multiple CVSS 9.2 vulnerabilities were disclosed in the PHP runtime itself—spanning memory handling, session corruption, and PHP-FPM request smuggling. Even organizations that kept their CMS themes updated remained exposed until underlying server binaries were patched.",
          "Combined with Patchstack's 2026 finding that 91% of WordPress vulnerabilities come from third-party plugins and heavily targeted flaws hit mass exploitation in a median of 5 hours, maintaining legacy monolith stacks has become an expensive security treadmill.",
        ],
      },
      {
        heading: "The Stateless Edge Alternative",
        paragraphs: [
          "Deploying pre-rendered Next.js pages on global edge networks backed by strictly scoped PostgreSQL Row-Level Security removes shared PHP-FPM workers and sprawling plugin marketplaces from the equation entirely.",
        ],
      },
    ],
  },
  {
    slug: "geo-and-aeo-getting-cited-in-ai-search-2026",
    title: "GEO & Technical SEO in 2026: Structuring Websites for Search & AI Citations",
    category: "SEO & GEO",
    date: "Nov 2026",
    readTime: "6 min read",
    author: "Tapecut Growth & SEO Pod",
    authorRole: "Search & Answer Engine Architecture",
    excerpt:
      "Buyers increasingly ask AI assistants who to hire before clicking search links. Learn the semantic HTML and JSON-LD patterns that help crawlers parse your real capabilities.",
    sections: [
      {
        heading: "Verifiable Entities Over Keyword Stuffing",
        paragraphs: [
          "Both Google and generative answer engines reward clean semantic headings, fast server-rendered HTML, verifiable technical facts, and machine-readable JSON-LD Service and FAQ schemas over repetitive marketing copy.",
        ],
      },
    ],
  },
  {
    slug: "passwordless-otp-and-rls-for-modern-client-portals",
    title: "Zero Static Passwords: Role-Based Portals With Supabase & Brevo OTP",
    category: "AI Architecture",
    date: "Oct 2026",
    readTime: "5 min read",
    author: "Tapecut Systems Pod",
    authorRole: "Auth & Database Architecture",
    excerpt:
      "How we replace fragile staff passwords in real estate and internal sales portals using time-limited email OTP codes and PostgreSQL Row-Level Security.",
    sections: [
      {
        heading: "Enforcing Permissions At The Database Layer",
        paragraphs: [
          "Hiding admin controls in React UI is never real security. Enforcing Row-Level Security directly inside PostgreSQL ensures every query is isolated to the authenticated role while passwordless Brevo OTP removes credential reuse risk.",
        ],
      },
    ],
  },
];

export const WHITEPAPERS_AND_GUIDES: WhitepaperGuide[] = [
  {
    id: "rfp-playbook",
    tag: "Executive Playbook",
    title: "How to Write an Enterprise Web RFP Without Buying a Recycled Template",
    pages: "Technical Checklist",
    summary:
      "Practical questions for founders and CTOs covering IP ownership, plugin security risk, mobile performance budgets, and realistic milestone schedules.",
    takeaways: [
      "Technical checks that reveal whether an agency is reselling a template",
      "Standard 50/50 milestone & source-code handover terms",
      "Comparing legacy PHP/plugin maintenance vs. stateless Next.js",
    ],
  },
  {
    id: "monolith-to-headless",
    tag: "2026 Architecture Guide",
    title: "Migrating Off Legacy WordPress & PHP Stacks to Edge Next.js",
    pages: "Migration Blueprint",
    summary:
      "Step-by-step plan for preserving existing search rankings via 301 redirect matrices while eliminating plugin maintenance overhead.",
    takeaways: [
      "Zero-downtime DNS & canonical preservation checklist",
      "Choosing between Sanity, Contentful, and Supabase backends",
      "Hardening HTTP headers and WCAG 2.2 accessibility during rebuilds",
    ],
  },
];

export const UPCOMING_EVENTS = [
  {
    id: "evt-security",
    type: "Technical Briefing",
    date: "Jan 2027 • Online Session",
    title: "Moving Past Legacy Plugin Stacks: Stateless Next.js & Edge Security",
    speaker: "Tapecut Systems Architecture Pod",
    summary:
      "Reviewing lessons from late-2026 runtime & plugin advisories and how modern teams migrate safely without losing organic rankings.",
  },
  {
    id: "evt-mobile",
    type: "UI/UX Workshop",
    date: "Feb 2027 • Online Session",
    title: "Mobile-First 375px Ergonomics & Fixing the 95.9% WCAG Failure Rate",
    speaker: "Tapecut Interface Engineering Pod",
    summary:
      "Live teardown of contrast ratios, thumb-zone booking flows, and zero-bloat motion tuning for everyday smartphones.",
  },
] as const;

export const CAREER_ROLES: CareerRole[] = [
  {
    id: "fe-engineer",
    title: "Frontend & Interface Engineer",
    department: "Engineering",
    type: "Project Pod / Full-Time • New Delhi or Remote",
    location: "New Delhi / Remote (India)",
    summary:
      "Build crisp Next.js 16, TypeScript, and Tailwind v4 interfaces engineered for mobile speed and zero layout shift.",
    requirements: [
      "Live portfolio of custom, non-template web builds",
      "Strong command of React Server Components, TypeScript & CSS",
      "Eye for editorial typography, contrast, and responsive polish",
    ],
  },
  {
    id: "fullstack-ai",
    title: "Full-Stack & Automation Engineer",
    department: "Engineering",
    type: "Project Pod / Full-Time • Remote",
    location: "New Delhi / Remote",
    summary:
      "Architect Supabase PostgreSQL schemas, Brevo/payment webhooks, Python automation scripts, and grounded LLM features.",
    requirements: [
      "Production experience with Next.js API routes, Node.js, or Python",
      "Solid understanding of database RLS, auth flows & API security",
      "High ownership working directly in a lean engineering studio",
    ],
  },
  {
    id: "product-designer",
    title: "Brand & Product UI/UX Designer",
    department: "Design",
    type: "Contract / Pod • Remote",
    location: "India / Remote",
    summary:
      "Design editorial brand systems, tokenized Figma libraries, and intuitive mobile journeys across hospitality, healthcare, and SaaS.",
    requirements: [
      "High typographic discipline and clean component systems",
      "Proven mobile-first (375px) UI/UX thinking",
      "Comfortable collaborating directly alongside engineers",
    ],
  },
  {
    id: "b2b-growth",
    title: "B2B Partnerships & Outreach Associate",
    department: "Growth & Sales",
    type: "Performance + Base • Delhi NCR / Remote",
    location: "New Delhi / Remote",
    summary:
      "Lead consultative client discovery, walk prospects through live interactive prototypes, and manage structured outreach pipelines.",
    requirements: [
      "Clear, honest communication across email, calls, and WhatsApp",
      "Ability to demo live web applications confidently to owners",
      "Disciplined pipeline tracking inside our internal operations portal",
    ],
  },
  {
    id: "academy-fellow",
    title: "Tapecut Engineering Fellowship (Academy)",
    department: "Academy",
    type: "12-Week Mentorship Track",
    location: "New Delhi / Hybrid",
    summary:
      "Hands-on track for ambitious student builders learning production Git workflows, Next.js App Router, Tailwind systems, and real QA.",
    requirements: [
      "Solid fundamentals in JavaScript/TypeScript or Python",
      "Self-driven shipped projects showing curiosity and persistence",
      "Eagerness to learn clean production standards",
    ],
  },
];

export const HIRING_PROCESS = [
  {
    step: "01",
    title: "Live Work Review",
    duration: "48 Hours",
    detail:
      "Skip generic resumes. Share 2–3 live URLs, prototypes, or design files you genuinely built.",
  },
  {
    step: "02",
    title: "Studio Alignment Call",
    duration: "25 Mins",
    detail:
      "Direct conversation with our engineering and strategy leads covering how you think through trade-offs.",
  },
  {
    step: "03",
    title: "Focused Practical Pairing",
    duration: "Half-Day",
    detail:
      "No unpaid 40-hour take-home exams. We evaluate real craft via a tight practical exercise or live pairing session.",
  },
  {
    step: "04",
    title: "Offer & Onboarding",
    duration: "Same Week",
    detail:
      "Clear compensation, direct tooling access, and immediate ownership on client or R&D Labs builds.",
  },
] as const;

export const CAREER_BENEFITS = [
  "Zero agency bureaucracy—ship real code directly to production",
  "Remote-first flexibility with optional Delhi NCR sprint sessions",
  "Direct mentorship from senior systems and UI engineers",
  "Performance incentives tied clearly to delivered milestones",
  "Dedicated time for Tapecut Labs experiments and prototyping",
  "Clean engineering credit and case study documentation",
] as const;

export const FAQ_CATEGORIES = [
  {
    category: "Pricing & Billing",
    items: [
      {
        q: "How does Tapecut Studios structure project pricing and payments?",
        a: "We work on fixed-scope milestones—typically 50% upfront to begin architecture and design, and 50% upon staging approval prior to final production launch. Use our /estimator tool for an immediate ballpark range.",
      },
      {
        q: "Are there hidden recurring platform or agency lock-in fees?",
        a: "No. Hosting, database, domain, and transactional email accounts (Vercel, Supabase, Brevo, etc.) are provisioned directly under your company's own billing so you control 100% of operational costs.",
      },
    ],
  },
  {
    category: "IP Ownership & Technology",
    items: [
      {
        q: "Who owns the source code, design files, and intellectual property?",
        a: "You do—100%. Once final milestones settle, complete ownership of the source repository, database schemas, and design assets transfers unconditionally to your business.",
      },
      {
        q: "Why do you build on Next.js & TypeScript instead of WordPress/PHP themes?",
        a: "Public 2026 security data shows 91% of WordPress vulnerabilities come from third-party plugins, and late-2026 PHP runtime flaws exposed shared servers to critical remote code execution. Custom stateless Next.js architectures load faster on phones, cut attack surface dramatically, and don't break on weekly plugin updates.",
      },
    ],
  },
  {
    category: "Timelines & Process",
    items: [
      {
        q: "How fast can you take a flagship website or web app to launch?",
        a: "Focused flagship sites typically launch in 2 to 4 weeks. Custom full-stack portals, booking engines, and headless commerce platforms run 4 to 8 weeks with live preview links shared every week.",
      },
      {
        q: "Who actually builds our website after we sign?",
        a: "The exact engineers and designers who scope your project with you. We don't run a separate sales department that hands your brief off to mystery contractors.",
      },
    ],
  },
  {
    category: "Security, NDAs & Post-Launch Support",
    items: [
      {
        q: "Will you sign a mutual NDA before we share internal specs or RFPs?",
        a: "Yes. We routinely sign mutual NDAs before technical discovery and keep all client repositories, staging URLs, and credentials strictly private.",
      },
      {
        q: "What happens after our website launches?",
        a: "Every build includes a complimentary 30-day post-launch stabilization window covering bug fixes, minor polish, and performance monitoring. Afterward, your team can run it independently or retain us on an optional support plan.",
      },
    ],
  },
] as const;

export const LEGAL_SECTIONS = [
  {
    id: "privacy",
    title: "Privacy Policy",
    updated: "December 2026",
    paragraphs: [
      "Tapecut Studios respects your privacy and collects only the information you explicitly submit via our inquiry forms, discovery schedulers, or direct email/WhatsApp correspondence.",
      "We never sell, broker, or share prospect data with third-party advertising networks. Submitted briefs are used solely to evaluate project scope, prepare proposals, and communicate regarding requested services.",
      "To request deletion or export of any contact details you have shared, email workplace4568@gmail.com and our team will process your request within 72 hours.",
    ],
  },
  {
    id: "terms",
    title: "Terms of Service",
    updated: "December 2026",
    paragraphs: [
      "Interactive utilities on tapecut.info—including the Project Scope Estimator and Live Website Audit Grader—provide indicative technical estimates and diagnostics for informational purposes. Binding timelines, deliverables, and pricing are governed exclusively by a signed Statement of Work (SOW).",
      "Interactive vertical prototypes hosted on Tapecut's showcase domain use illustrative placeholder company names and sample figures strictly for software demonstration.",
    ],
  },
  {
    id: "cookies",
    title: "Cookie & Local Storage Preferences",
    updated: "December 2026",
    paragraphs: [
      "Tapecut Studios avoids invasive third-party ad trackers. We use minimal browser sessionStorage strictly for essential interface state—such as remembering that you have already viewed the studio intro animation during your current session.",
    ],
  },
  {
    id: "accessibility",
    title: "Accessibility Statement",
    updated: "December 2026",
    paragraphs: [
      "We engineer tapecut.info and client deliverables toward WCAG 2.1/2.2 Level AA accessibility—including keyboard navigation (Cmd/Ctrl+K directory), semantic HTML landmarks, readable contrast ratios, and reduced-motion respect.",
    ],
  },
  {
    id: "security",
    title: "Security, NDAs & Engineering Standards",
    updated: "December 2026",
    paragraphs: [
      "Production systems engineered by Tapecut Studios prioritize stateless edge deployments, HTTPS/TLS encryption, environment-isolated secrets, parameterized SQL queries, and database Row-Level Security (RLS). Mutual NDAs are available prior to RFP review.",
    ],
  },
] as const;

export function getArticleBySlug(slug: string): JournalArticle | undefined {
  return INSIGHTS_ARTICLES.find((a) => a.slug === slug);
}