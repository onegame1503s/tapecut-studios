// src/data/industries.ts

export interface IndustryVertical {
  slug: string;
  title: string;
  shortTitle: string;
  eyebrow: string;
  tagline: string;
  summary: string;
  heroImage: string;
  complianceStandards: string[];
  challenges: { title: string; detail: string }[];
  solutions: { title: string; detail: string }[];
  featuredProjectSlug: string;
  liveDemoUrl?: string;
  metrics: { value: string; label: string }[];
  techStack: string[];
}

export const INDUSTRIES: IndustryVertical[] = [
  {
    slug: "hotels-resorts",
    title: "Hotels & Boutique Resorts",
    shortTitle: "Hotels & Resorts",
    eyebrow: "Vertical 01 // Direct Hospitality Systems",
    tagline:
      "Direct zero-commission booking engines, interactive dining menus, guest portals, and live Owner PMS consoles.",
    summary:
      "Independent hotels and boutique resorts lose 18–22% of room revenue to aggregators when their own websites feel sluggish. We craft editorial hospitality flagships with ambient video reels, mobile booking sheets, interactive menus, and live tariff control.",
    heroImage:
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1600&q=85",
    complianceStandards: [
      "Zero-Commission Direct Checkout",
      "Live Direct-vs-OTA Savings Clarity",
      "Guest Pre-Arrival Concierge Portal",
      "PIN-Locked Owner Tariff & Room Pause PMS",
    ],
    challenges: [
      { title: "18–22% Margin Leakage to Booking Apps", detail: "Clunky hotel websites push mobile travelers straight back to OTAs instead of booking direct." },
      { title: "Slow Agency Turnaround For Tariff Edits", detail: "Property managers wait days just to adjust weekend suite rates or mark sold-out villas." },
    ],
    solutions: [
      { title: "Direct Checkout + Stay Upsells", detail: "Guests book suites, meal plans, airport transfers, and spa rituals in 3 mobile taps." },
      { title: "Live Owner PMS & Guest Concierge", detail: "Update nightly tariffs, pause rooms, and fulfill guest concierge requests from any phone." },
    ],
    featuredProjectSlug: "luxury-hospitality-pms",
    liveDemoUrl: "https://demos-one-livid.vercel.app/hotel-demo",
    metrics: [
      { value: "18–22%", label: "Commission Reclaimed" },
      { value: "7 Routes", label: "Full Hospitality Suite" },
      { value: "Live Sync", label: "Owner PMS Tariffs" },
    ],
    techStack: ["Next.js 16", "TypeScript", "Tailwind v4", "Framer Motion"],
  },
  {
    slug: "weddings-banquets",
    title: "Weddings, Venues & Conventions",
    shortTitle: "Weddings & Venues",
    eyebrow: "Vertical 02 // Estates, Palaces & Ballrooms",
    tagline:
      "Multi-page venue showrooms, seating & AV fit calculators, animated catering ingredient menus, and live per-plate quote desks.",
    summary:
      "From botanical wedding estates and 3-day heritage palaces to pillar-free corporate convention halls, we replace bulky PDF brochures with mobile-first venues that let families and planners explore spaces, inspect dishes, and calculate quotes directly.",
    heroImage:
      "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1600&q=85",
    complianceStandards: [
      "Interactive Dish & Ingredient Drawers",
      "5-Mode Seating & AV Capacity Calculator",
      "Real-Time Per-Plate & Suite Quote Math",
      "Private Owner 1-Tap Date Blocker",
    ],
    challenges: [
      { title: "Heavy PDF Brochures Kill Mobile Excitement", detail: "Families share venue links on WhatsApp—pinching through 30MB PDFs loses tours." },
      { title: "Unqualified Rate Calls Waste Manager Time", detail: "Without structured plate calculators, venue desks field dozens of vague calls daily." },
    ],
    solutions: [
      { title: "Multi-Page Venue Architecture (6 Dedicated Routes)", detail: "Tailored pages for Grounds/Halls, Culinary Menus, 3-Day Itineraries, Gallery, and Direct Booking." },
      { title: "Private Owner Lead & Date Desk", detail: "Quote briefs arrive with headcount, menu tier, and estimated value alongside 1-tap date blocking." },
    ],
    featuredProjectSlug: "garden-estate-venue",
    liveDemoUrl: "https://demos-one-livid.vercel.app/garden-estate",
    metrics: [
      { value: "3 Live", label: "Estate, Palace & Ballroom" },
      { value: "Live ₹", label: "Per-Plate Quote Math" },
      { value: "Zero PDFs", label: "Mobile-First Menus" },
    ],
    techStack: ["Next.js 16", "TypeScript", "Framer Motion", "Tailwind v4"],
  },
  {
    slug: "clinics-healthcare",
    title: "Dental & Multi-Specialty Clinics",
    shortTitle: "Dental & Clinics",
    eyebrow: "Vertical 03 // High-Trust Clinical UX",
    tagline:
      "Hospital-clean clinic platforms with symptom triage, step-by-step procedure modals, EMI cost estimators, live chair slots, and patient portals.",
    summary:
      "Patients judge clinical hygiene and doctor care within seconds of opening a clinic website on their phone. We build WCAG-accessible medical platforms that demystify treatments upfront, display clear fee ranges, and synchronize chair bookings with front-desk admin panels.",
    heroImage:
      "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1600&q=85",
    complianceStandards: [
      "WCAG AA/AAA Clinical Readability",
      "Upfront Procedure Fees & 0% EMI Math",
      "Class-B Sterilization Transparency",
      "Live Doctor & Chair-Slot Sync",
    ],
    challenges: [
      { title: "Patient Anxiety Around Hidden Costs & Pain", detail: "Opaque clinic websites leave patients hesitant to book root canals, implants, or aligners." },
      { title: "Crowded Waiting Rooms & Phone-Tag Booking", detail: "Manual diary booking creates double-booked chairs and frustrated walk-in patients." },
    ],
    solutions: [
      { title: "Quick Triage + Step-By-Step Clinical Modals", detail: "Patients tap any procedure to review comfort protocols, duration, aftercare, and EMI options." },
      { title: "Synced Chair Scheduler, Patient Portal & Clinic Admin", detail: "Reception blocks surgical slots in 1 tap while patients track care plans and recall reminders." },
    ],
    featuredProjectSlug: "dental-studio-portal",
    liveDemoUrl: "https://demos-one-livid.vercel.app/dental-studio",
    metrics: [
      { value: "2 Live", label: "Full OS & Minimal Builds" },
      { value: "Live Sync", label: "Chair Slot Blocker" },
      { value: "WCAG AA+", label: "Calm High Contrast" },
    ],
    techStack: ["Next.js 16", "TypeScript", "Tailwind v4", "Framer Motion"],
  },
  {
    slug: "browser-tools-apps",
    title: "Browser Tools & Web Apps",
    shortTitle: "Browser Tools",
    eyebrow: "Vertical 04 // Zero-Signup Client-Side Utilities",
    tagline:
      "Fast, zero-signup browser suites for AI image editing, PDF merging/splitting, slide generation, video compression, and audio tools.",
    summary:
      "Proven live at tapecut.online—running nine local browser editing and productivity tools with zero signup, no login, and no database overhead across Image & Design, PDF & Document, and Video & Audio workflows.",
    heroImage:
      "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=1600&q=80",
    complianceStandards: [
      "Zero Signup & Zero Login Friction",
      "Client-Side Local Browser Processing",
      "AI Background Removal & Slide Deck Export",
      "Interactive Before/After Video Compression",
    ],
    challenges: [
      { title: "Account Walls & Watermarks Slow Down Simple Edits", detail: "Users waste minutes registering accounts just to compress a video, merge two PDFs, or remove a background." },
      { title: "Heavy Server Uploads Stall On Cellular Connections", detail: "Round-tripping large media files to remote servers makes everyday edits painfully slow." },
    ],
    solutions: [
      { title: "9 Tools In One Stateless Browser App", detail: "Image Editor, AI Background Remover, Meme Generator, Image to PDF, PDF Merge/Split, AI Presentation Maker (PPT), Video Compressor, Video to Text, and Text to Speech." },
      { title: "Zero Database & Instant Execution", detail: "Runs cleanly in the browser without requiring logins, OTPs, or user accounts." },
    ],
    featuredProjectSlug: "tapecut-online-tools",
    liveDemoUrl: "https://tapecut.online",
    metrics: [
      { value: "9 Tools", label: "Image, PDF, Video & Audio" },
      { value: "0 Signups", label: "No Login Or Database" },
      { value: "Local", label: "Runs In Browser" },
    ],
    techStack: ["Next.js", "TypeScript", "Canvas & PDF APIs", "Browser Media APIs"],
  },
  {
    slug: "fitness-wellness",
    title: "Gyms & Fitness Clubs",
    shortTitle: "Gyms & Fitness",
    eyebrow: "Vertical 05 // Athletic Brands & Coaching",
    tagline:
      "High-energy fitness club flagships, membership comparison tiers, trainer showcases, and instant mobile trial sign-ups.",
    summary:
      "Modern gyms and boutique strength studios compete on atmosphere and coaching credibility. We engineer bold, kinetic athletic websites that convert Instagram and Google Maps traffic into floor tours, trial passes, and recurring memberships.",
    heroImage:
      "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1600&q=80",
    complianceStandards: [
      "High-Contrast OLED Dark Systems",
      "Clear Membership & PT Tier Flows",
      "Trainer Roster & Program Pages",
      "1-Tap Mobile Trial Registration",
    ],
    challenges: [
      { title: "Relying Only On Social Feeds Loses Serious Members", detail: "Prospects want clear membership value, class schedules, and coach credentials before walking in." },
    ],
    solutions: [
      { title: "Bespoke Athletic Art Direction", detail: "Two completely distinct live editions proving zero template recycling across competing gym brands." },
    ],
    featuredProjectSlug: "performance-gym-portal",
    liveDemoUrl: "https://gym-demo-tapecut-studios.vercel.app/",
    metrics: [
      { value: "2 Live", label: "Distinct Gym Editions" },
      { value: "60fps", label: "Kinetic Mobile Motion" },
      { value: "1-Tap", label: "Floor Trial Capture" },
    ],
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
  },
  {
    slug: "cafes-dining",
    title: "Cafés, Bakeries & Dining",
    shortTitle: "Cafés & Dining",
    eyebrow: "Vertical 06 // Specialty Coffee & Culinary",
    tagline:
      "Atmosphere-first café flagships, web-native interactive dish menus, ingredient stories, and QR table-side speed.",
    summary:
      "Specialty roasters, neighborhood cafés, and fine-dining kitchens should never trap their craft inside blurry PDF menus. We build tactile, fast-loading culinary websites designed for both Google Maps discovery and instant QR table scans.",
    heroImage:
      "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1600&q=85",
    complianceStandards: [
      "Zero Pinch-Zoom Web-Native Menus",
      "Fast 4G Indoor QR Load Speed",
      "Direct Discovery & Hours Clarity",
    ],
    challenges: [
      { title: "Unreadable PDF Menus Frustrate Table-Side Guests", detail: "Heavy PDF downloads stall on indoor cellular connections and look clumsy on smartphones." },
    ],
    solutions: [
      { title: "Tactile Editorial Menu Architecture", detail: "Interactive dishes with warm photography, ingredients, allergen tags, and instant mobile browsing." },
    ],
    featuredProjectSlug: "specialty-cafe-experience",
    liveDemoUrl: "https://cafe-demo-tapecut-studios.vercel.app/",
    metrics: [
      { value: "0 PDFs", label: "Web-Native Menus" },
      { value: "QR Fast", label: "Table-Side Speed" },
      { value: "Mobile", label: "Maps-to-Table UX" },
    ],
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
  },
  {
    slug: "hostels-real-estate",
    title: "Hostels & Real Estate Portals",
    shortTitle: "Hostels & Real Estate",
    eyebrow: "Vertical 07 // Resident Portals & Property Systems",
    tagline:
      "Production resident portals with Brevo email verification, monthly rent ledgers, complaint desks, and property admin controls.",
    summary:
      "Shipped live at lakshyapgonlyforboys.co.in. We replace paper registers and scattered resident chats with unified Next.js + Supabase web platforms combining public room discovery with authenticated resident and admin dashboards.",
    heroImage:
      "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1600&q=85",
    complianceStandards: [
      "Brevo Email Verification",
      "Supabase PostgreSQL Ledgers",
      "Digital Monthly Rent Tracking",
      "Resident Maintenance Ticket Queues",
    ],
    challenges: [
      { title: "Paper Registers & Disconnected Resident Chats", detail: "Rent records, occupancy, and maintenance tickets slip through the cracks across manual tools." },
    ],
    solutions: [
      { title: "Unified Public Showcase + Resident OS", detail: "One fast domain converts visiting families while powering secure daily resident and admin dashboards." },
    ],
    featuredProjectSlug: "lakshya-resident-os",
    liveDemoUrl: "https://lakshyapgonlyforboys.co.in",
    metrics: [
      { value: "Live", label: "lakshyapgonlyforboys.co.in" },
      { value: "Brevo", label: "Verified Onboarding" },
      { value: "100%", label: "Digital Fee Tracking" },
    ],
    techStack: ["Next.js App Router", "Supabase PostgreSQL", "Brevo API", "TypeScript"],
  },
];

export function getIndustryBySlug(slug: string): IndustryVertical | undefined {
  return INDUSTRIES.find((ind) => ind.slug === slug);
}
