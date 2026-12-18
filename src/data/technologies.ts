// src/data/technologies.ts

export type TechCategory =
  | "Frontend Frameworks"
  | "Backend & Infrastructure"
  | "CMS & Commerce"
  | "AI & Automation";

export interface TechItem {
  slug: string;
  name: string;
  category: TechCategory;
  tagline: string;
  description: string;
  tier: "Primary Stack" | "Production Proven" | "Specialized";
  whyWeUseIt: string;
  useCases: string[];
  architectureNotes: string[];
  relatedProjectSlugs: string[];
}

export interface EcosystemPartner {
  slug: string;
  name: string;
  tier: string;
  category: string;
  summary: string;
  capabilities: string[];
}

export const TECH_CATEGORIES: TechCategory[] = [
  "Frontend Frameworks",
  "Backend & Infrastructure",
  "CMS & Commerce",
  "AI & Automation",
];

export const TECHNOLOGIES: TechItem[] = [
  {
    slug: "nextjs",
    name: "Next.js (App Router)",
    category: "Frontend Frameworks",
    tagline: "Server-first React architecture for sub-second SEO and global edge delivery.",
    description:
      "Our primary framework for enterprise websites, SaaS dashboards, and headless storefronts. Leverages React Server Components, streaming SSR, Turbopack builds, and incremental static revalidation.",
    tier: "Primary Stack",
    whyWeUseIt:
      "Delivers instant HTML to search crawlers and mobile browsers while maintaining rich interactive client transitions.",
    useCases: [
      "Flagship agency & enterprise marketing sites",
      "Multi-tenant SaaS & role-based admin portals",
      "High-converting headless e-commerce storefronts",
    ],
    architectureNotes: [
      "Strict Server Component boundaries to keep client JavaScript minimal on phones.",
      "Dynamic metadata & JSON-LD generation for SEO and AI Answer Engines.",
      "Route Handlers for verified webhooks, OTP auth, and third-party APIs.",
    ],
    relatedProjectSlugs: [
      "luxury-hospitality-pms",
      "lakshya-resident-os",
      "tapecut-sales-portal",
    ],
  },
  {
    slug: "react-typescript",
    name: "React 19 & TypeScript",
    category: "Frontend Frameworks",
    tagline: "Strictly typed component architectures built to scale across teams.",
    description:
      "Every Tapecut repository enforces end-to-end TypeScript contracts from database tables to UI props—eliminating runtime regressions and making future handoffs effortless.",
    tier: "Primary Stack",
    whyWeUseIt:
      "Catches schema mismatches at compile time and guarantees clean, self-documenting codebases.",
    useCases: [
      "Tokenized enterprise design systems",
      "Interactive estimators, graders & financial tools",
      "Complex state-synchronized booking & PMS engines",
    ],
    architectureNotes: [
      "Zero implicit `any` policy across core business logic and API payloads.",
      "Modular atomic UI primitives aligned with WCAG keyboard accessibility.",
    ],
    relatedProjectSlugs: [
      "fsda-pharmacy-ledger",
      "pulse-vault-analytics",
      "tapecut-sales-portal",
    ],
  },
  {
    slug: "framer-motion-webgl",
    name: "Framer Motion, Lenis & WebGL",
    category: "Frontend Frameworks",
    tagline: "60fps spring physics, smooth scroll, and interactive 3D brand experiences.",
    description:
      "We pair Framer Motion's layout animations and spring physics with Lenis smooth scroll and custom Canvas/WebGL shaders—tuned specifically to run fluidly on mobile GPUs.",
    tier: "Primary Stack",
    whyWeUseIt:
      "Elevates brand perception from 'standard template' to flagship studio without hurting Core Web Vitals.",
    useCases: [
      "Touch-reactive 3D brand emblems & preloaders",
      "Scroll-driven editorial case studies",
      "Interactive Before/After comparators & showreels",
    ],
    architectureNotes: [
      "Transform & opacity-only GPU compositing to prevent layout thrashing.",
      "Automatic desktop-only pointer scoping so touch UX stays native.",
    ],
    relatedProjectSlugs: ["luxury-hospitality-pms", "vatika-heritage-banquet"],
  },
  {
    slug: "tailwind-css",
    name: "Tailwind CSS v4",
    category: "Frontend Frameworks",
    tagline: "Zero-runtime design-token styling with razor-thin CSS payloads.",
    description:
      "CSS-first @theme design tokens compile directly into atomic utility classes, giving us total visual precision with minimal stylesheet overhead.",
    tier: "Primary Stack",
    whyWeUseIt:
      "Enforces strict spacing, typography, and color consistency across dozens of pages.",
    useCases: [
      "Multi-brand design system playgrounds",
      "Mobile-first responsive layouts from 360px to 4K",
    ],
    architectureNotes: [
      "Semantic CSS variables inside `@theme` for instant theme switching.",
      "Zero unused CSS shipped in production bundles.",
    ],
    relatedProjectSlugs: ["luxury-hospitality-pms", "fsda-pharmacy-ledger"],
  },
  {
    slug: "supabase-postgresql",
    name: "Supabase & PostgreSQL",
    category: "Backend & Infrastructure",
    tagline: "Relational PostgreSQL backbone with Row-Level Security and real-time APIs.",
    description:
      "Battle-tested PostgreSQL storage powering user auth, resident ledgers, sales CRMs, invoice tracking, and vector embeddings via pgvector.",
    tier: "Primary Stack",
    whyWeUseIt:
      "Combines true relational integrity with rapid development velocity and portable open-source SQL.",
    useCases: [
      "Multi-tenant resident & client portals",
      "Role-based Admin vs. Sales internal dashboards",
      "RAG vector knowledge storage with pgvector",
    ],
    architectureNotes: [
      "Row-Level Security (RLS) policies enforced directly at the database layer.",
      "Indexed foreign keys and normalized audit trails for financial records.",
    ],
    relatedProjectSlugs: ["lakshya-resident-os", "tapecut-sales-portal"],
  },
  {
    slug: "nodejs-python",
    name: "Node.js & Python Services",
    category: "Backend & Infrastructure",
    tagline: "High-throughput APIs, Playwright automation, and AI data pipelines.",
    description:
      "TypeScript/Node.js powers low-latency web APIs and webhooks, while Python drives automated web scraping, B2B lead auditing, OCR, and LLM orchestration.",
    tier: "Primary Stack",
    whyWeUseIt:
      "Uses the strongest runtime for each job—Node for edge/web APIs, Python for AI and data extraction.",
    useCases: [
      "Automated website auditing & B2B extraction actors",
      "Payment gateway webhooks & transactional email routing",
      "Voice recognition & multimodal AI pipelines",
    ],
    architectureNotes: [
      "Structured schema validation on every incoming request.",
      "Retry-safe queue patterns for external email and webhook calls.",
    ],
    relatedProjectSlugs: ["tapecut-sales-portal", "lakshya-resident-os"],
  },
  {
    slug: "vercel-aws-cloudflare",
    name: "Vercel, AWS & Cloudflare",
    category: "Backend & Infrastructure",
    tagline: "Global edge deployment, instant previews, and resilient cloud scaling.",
    description:
      "Zero-downtime Git-based deployments with automatic PR preview environments, edge caching across global PoPs, and WAF DDoS protection.",
    tier: "Primary Stack",
    whyWeUseIt:
      "Gives Indian and global clients sub-100ms TTFB worldwide without maintaining fragile legacy servers.",
    useCases: [
      "Zero-downtime global storefront hosting",
      "Branch preview URLs for live client QA sign-off",
      "DDoS protection & edge geo-routing",
    ],
    architectureNotes: [
      "Immutable production builds with instant 1-click rollback.",
      "Environment-isolated secrets across Staging and Production.",
    ],
    relatedProjectSlugs: ["lakshya-resident-os", "luxury-hospitality-pms"],
  },
  {
    slug: "shopify-headless-cms",
    name: "Shopify Plus, Sanity & Contentful",
    category: "CMS & Commerce",
    tagline: "Headless commerce checkouts paired with structured visual content studios.",
    description:
      "Decoupled architectures that combine Shopify's rock-solid inventory and checkout reliability—or Sanity/Contentful's structured schemas—with bespoke Next.js frontends.",
    tier: "Production Proven",
    whyWeUseIt:
      "Empowers marketing and merchandising teams to move fast while engineering keeps the storefront blazing fast.",
    useCases: [
      "High-AOV luxury retail & D2C storefronts",
      "Multi-author blogs, whitepapers & case study hubs",
      "Localized multi-currency catalogs",
    ],
    architectureNotes: [
      "Storefront GraphQL API integration with webhook-driven ISR.",
      "Preview mode routes for reviewing draft content before going live.",
    ],
    relatedProjectSlugs: ["luxury-hospitality-pms"],
  },
  {
    slug: "ai-llm-pipelines",
    name: "Gemini API, OpenAI & Playwright",
    category: "AI & Automation",
    tagline: "Grounded LLM workflows, voice interfaces, and automated B2B intelligence.",
    description:
      "Production AI architectures built with structured tool calling, streaming responses, Playwright browser automation, and strict cost/hallucination guardrails.",
    tier: "Specialized",
    whyWeUseIt:
      "Automates hours of repetitive operational, research, and customer-support overhead directly inside client apps.",
    useCases: [
      "Grounded RAG customer & internal knowledge assistants",
      "Automated B2B lead discovery & website quality auditors",
      "Multimodal voice & OCR desktop/web workflows",
    ],
    architectureNotes: [
      "Strict JSON schema outputs for reliable UI rendering and database writes.",
      "Token budgeting, rate limiting, and zero-training enterprise API endpoints.",
    ],
    relatedProjectSlugs: ["tapecut-sales-portal"],
  },
];

export const ECOSYSTEM_PARTNERS: EcosystemPartner[] = [
  {
    slug: "vercel",
    name: "Vercel Edge Ecosystem",
    tier: "Core Deployment Stack",
    category: "Frontend Cloud & Edge",
    summary:
      "Global edge network, Next.js App Router optimization, instant staging previews, and real-time Core Web Vitals telemetry.",
    capabilities: [
      "Zero-downtime CI/CD rollouts",
      "Edge Middleware & Geo-Routing",
      "Preview URLs for every sprint",
    ],
  },
  {
    slug: "supabase",
    name: "Supabase & PostgreSQL",
    tier: "Primary Database Stack",
    category: "Data, Auth & Vectors",
    summary:
      "Managed open-source PostgreSQL with Row-Level Security, real-time subscriptions, and pgvector AI search.",
    capabilities: [
      "Multi-tenant RBAC schemas",
      "Automated backups & migrations",
      "Vector embeddings for RAG",
    ],
  },
  {
    slug: "shopify",
    name: "Shopify Headless Commerce",
    tier: "Commerce Architecture",
    category: "E-Commerce & Checkout",
    summary:
      "Storefront GraphQL API integrations enabling custom Next.js luxury storefronts backed by Shopify's global checkout.",
    capabilities: [
      "Custom React/Next.js storefronts",
      "Cart, discounts & multi-currency",
      "Webhook-synced ISR inventory",
    ],
  },
  {
    slug: "google-cloud-ai",
    name: "Google Cloud & Gemini AI",
    tier: "Applied AI Stack",
    category: "LLMs & Multimodal Intelligence",
    summary:
      "Production multimodal reasoning, long-context document parsing, and low-latency streaming AI assistants.",
    capabilities: [
      "Structured JSON tool calling",
      "Multimodal OCR & voice flows",
      "Enterprise zero-retention APIs",
    ],
  },
  {
    slug: "brevo",
    name: "Brevo Transactional Engine",
    tier: "Verified Comms Stack",
    category: "Passwordless Auth & CRM",
    summary:
      "High-deliverability SMTP & REST API infrastructure powering passwordless OTP logins, invoice dispatches, and lead alerts.",
    capabilities: [
      "Sub-second OTP email delivery",
      "Branded HTML invoice templates",
      "Automated CRM webhook triggers",
    ],
  },
  {
    slug: "cloudflare-aws",
    name: "AWS & Cloudflare Security",
    tier: "Enterprise Infrastructure",
    category: "Cloud, DNS & WAF",
    summary:
      "Hardened DNS, edge Web Application Firewalls, S3/R2 object storage, and scalable cloud compute for high-traffic launches.",
    capabilities: [
      "WAF & DDoS mitigation",
      "Global object & video CDN",
      "Custom VPC & compliance hosting",
    ],
  },
];

export function getTechBySlug(slug: string): TechItem | undefined {
  return TECHNOLOGIES.find((t) => t.slug === slug);
}