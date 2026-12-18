// src/components/navigation/Navbar.tsx
"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Calculator,
  ChevronDown,
  Command,
  Menu,
  MessageCircle,
  Search,
  Sparkles,
  X,
} from "lucide-react";
import { TapecutMark } from "@/components/brand/TapecutLogo3D";
import { openCommandPalette } from "@/components/navigation/CommandPalette";
import {
  AGENCY_CONTACT,
  MEGA_MENUS,
  MegaMenuConfig,
  buildAgencyWhatsAppUrl,
} from "@/lib/siteNavigation";

export function Navbar() {
  const pathname = usePathname() || "/";
  const [scrolled, setScrolled] = useState(false);
  const [activeDesktopMenu, setActiveDesktopMenu] = useState<
    MegaMenuConfig["id"] | null
  >(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(
    "services"
  );

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setActiveDesktopMenu(null);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const currentMegaConfig =
    MEGA_MENUS.find((m) => m.id === activeDesktopMenu) || null;

  const whatsappDirectUrl = buildAgencyWhatsAppUrl(
    "Hi Tapecut Studios, I'm exploring your website and would like to discuss a project."
  );

  return (
    <>
      <header
        onMouseLeave={() => setActiveDesktopMenu(null)}
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled || activeDesktopMenu || mobileOpen
            ? "bg-white/95 backdrop-blur-xl border-b border-[#e4e1da] shadow-[0_4px_24px_-18px_rgba(17,17,19,0.14)]"
            : "bg-[#f9f8f6]/90 backdrop-blur-md border-b border-[#e4e1da]/60"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-3">
          {/* Brand Monogram + Wordmark */}
          <Link
            href="/"
            className="flex items-center gap-2.5 sm:gap-3 group shrink-0"
          >
            <TapecutMark
              size={32}
              variant="light"
              className="transition-transform duration-300 group-hover:scale-105"
            />
            <div className="leading-none">
              <div className="font-display text-sm sm:text-base font-bold tracking-[0.18em] uppercase text-[#111113]">
                Tapecut
              </div>
              <div className="font-mono text-[9px] tracking-[0.26em] uppercase text-[#71717a] mt-0.5">
                Studios
              </div>
            </div>
          </Link>

          {/* Desktop Center Navigation */}
          <nav
            className="hidden lg:flex items-center gap-1"
            aria-label="Primary Navigation"
          >
            <Link
              href="/work"
              onMouseEnter={() => setActiveDesktopMenu(null)}
              className={`px-3.5 py-2 rounded-lg text-xs font-medium tracking-wide transition-colors ${
                pathname.startsWith("/work")
                  ? "text-[#111113] bg-[#f0eee9] font-semibold"
                  : "text-[#52525b] hover:text-[#111113] hover:bg-[#f0eee9]/70"
              }`}
            >
              Work
            </Link>

            {MEGA_MENUS.map((menu) => {
              const isOpen = activeDesktopMenu === menu.id;
              const isCurrent = pathname.startsWith(menu.href);
              return (
                <div
                  key={menu.id}
                  onMouseEnter={() => setActiveDesktopMenu(menu.id)}
                  className="relative"
                >
                  <Link
                    href={menu.href}
                    className={`px-3.5 py-2 rounded-lg text-xs font-medium tracking-wide inline-flex items-center gap-1.5 transition-colors ${
                      isOpen || isCurrent
                        ? "text-[#111113] bg-[#f0eee9] font-semibold"
                        : "text-[#52525b] hover:text-[#111113] hover:bg-[#f0eee9]/70"
                    }`}
                  >
                    <span>{menu.label}</span>
                    <ChevronDown
                      className={`w-3.5 h-3.5 text-[#71717a] transition-transform duration-200 ${
                        isOpen ? "rotate-180 text-[#c81e1e]" : ""
                      }`}
                    />
                  </Link>
                </div>
              );
            })}

            <Link
              href="/labs"
              onMouseEnter={() => setActiveDesktopMenu(null)}
              className={`px-3.5 py-2 rounded-lg text-xs font-medium tracking-wide inline-flex items-center gap-1.5 transition-colors ${
                pathname.startsWith("/labs")
                  ? "text-[#111113] bg-[#f0eee9] font-semibold"
                  : "text-[#52525b] hover:text-[#111113] hover:bg-[#f0eee9]/70"
              }`}
            >
              <span>Labs</span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#c81e1e]" />
            </Link>
          </nav>

          {/* Desktop Right Utilities */}
          <div className="hidden lg:flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={openCommandPalette}
              className="px-3 py-2 rounded-lg bg-[#f9f8f6] hover:bg-[#f0eee9] border border-[#e4e1da] text-xs text-[#52525b] hover:text-[#111113] inline-flex items-center gap-2 transition-colors"
              aria-label="Open command search"
            >
              <Search className="w-3.5 h-3.5 text-[#71717a]" />
              <span>Search</span>
              <kbd className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-white border border-[#e4e1da] text-[#71717a] inline-flex items-center gap-0.5">
                <Command className="w-2.5 h-2.5" />K
              </kbd>
            </button>

            <Link
              href="/estimator"
              className="px-3.5 py-2 rounded-lg bg-white hover:bg-[#f0eee9] border border-[#e4e1da] text-xs font-medium text-[#111113] transition-colors"
            >
              Estimator
            </Link>

            <Link
              href="/contact"
              className="px-4 py-2 rounded-lg bg-[#111113] hover:bg-[#c81e1e] text-white text-xs font-semibold inline-flex items-center gap-1.5 transition-colors"
            >
              <span>Start a Project</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Mobile Controls */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              type="button"
              onClick={openCommandPalette}
              aria-label="Search site"
              className="p-2.5 rounded-lg bg-white border border-[#e4e1da] text-[#111113]"
            >
              <Search className="w-4 h-4" />
            </button>

            <Link
              href="/contact"
              className="hidden sm:inline-flex px-3.5 py-2 rounded-lg bg-[#111113] text-white text-xs font-semibold items-center gap-1.5"
            >
              Start Project
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              className="p-2.5 rounded-lg bg-white border border-[#e4e1da] text-[#111113]"
            >
              {mobileOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>

        {/* Desktop Swiss Editorial Mega-Menu */}
        <AnimatePresence>
          {currentMegaConfig && (
            <motion.div
              key={currentMegaConfig.id}
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18, ease: [0.19, 1, 0.22, 1] }}
              onMouseEnter={() => setActiveDesktopMenu(currentMegaConfig.id)}
              onMouseLeave={() => setActiveDesktopMenu(null)}
              className="hidden lg:block border-t border-[#e4e1da] bg-white shadow-[0_28px_70px_-24px_rgba(17,17,19,0.18)]"
            >
              <div className="max-w-7xl mx-auto px-8 py-8 grid grid-cols-12 gap-8">
                <div className="col-span-4 flex flex-col justify-between pr-6 border-r border-[#e4e1da] space-y-6">
                  <div className="space-y-2.5">
                    <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#c81e1e] font-medium">
                      {currentMegaConfig.eyebrow}
                    </div>
                    <h3 className="font-display text-xl font-bold text-[#111113]">
                      {currentMegaConfig.label}
                    </h3>
                    <p className="text-xs text-[#52525b] leading-relaxed">
                      {currentMegaConfig.summary}
                    </p>
                  </div>

                  <Link
                    href={currentMegaConfig.featured.href}
                    className="group p-4 rounded-xl bg-[#f9f8f6] hover:bg-[#f0eee9] border border-[#e4e1da] hover:border-[#c81e1e]/40 transition-all space-y-2"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[9px] uppercase tracking-[0.2em] px-2 py-0.5 rounded bg-[#c81e1e]/10 text-[#c81e1e] font-semibold">
                        {currentMegaConfig.featured.tag}
                      </span>
                      <ArrowUpRight className="w-4 h-4 text-[#71717a] group-hover:text-[#111113] transition-colors" />
                    </div>
                    <div className="text-sm font-semibold text-[#111113]">
                      {currentMegaConfig.featured.title}
                    </div>
                    <div className="text-[11px] text-[#52525b]">
                      {currentMegaConfig.featured.metric}
                    </div>
                  </Link>
                </div>

                <div className="col-span-8 grid grid-cols-2 gap-8">
                  {currentMegaConfig.columns.map((col) => (
                    <div key={col.heading} className="space-y-3.5">
                      <Link
                        href={col.href}
                        className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-[#71717a] hover:text-[#111113] transition-colors"
                      >
                        <span>{col.heading}</span>
                        <ArrowRight className="w-3 h-3" />
                      </Link>

                      <div className="space-y-1">
                        {col.items.map((item) => (
                          <Link
                            key={item.href}
                            href={item.href}
                            className="group block p-2.5 -mx-2.5 rounded-lg hover:bg-[#f9f8f6] transition-colors"
                          >
                            <div className="flex items-center gap-2">
                              <span className="text-xs font-semibold text-[#111113] group-hover:text-[#c81e1e] transition-colors">
                                {item.title}
                              </span>
                              {item.badge && (
                                <span className="font-mono text-[9px] uppercase tracking-wider px-1.5 py-0.2 bg-[#c81e1e] text-white rounded">
                                  {item.badge}
                                </span>
                              )}
                            </div>
                            <p className="text-[11px] text-[#52525b] mt-0.5 leading-snug">
                              {item.description}
                            </p>
                          </Link>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Mobile Full-Screen Light Editorial Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.24, ease: [0.19, 1, 0.22, 1] }}
            className="lg:hidden fixed inset-0 z-40 pt-16 bg-[#f9f8f6] text-[#111113] flex flex-col justify-between overflow-y-auto"
          >
            <div className="px-4 sm:px-6 py-5 space-y-3 flex-1">
              <div className="grid grid-cols-2 gap-2.5">
                <Link
                  href="/work"
                  onClick={() => setMobileOpen(false)}
                  className="p-3.5 rounded-xl bg-white border border-[#e4e1da] flex items-center justify-between"
                >
                  <span className="text-sm font-semibold">Work & Cases</span>
                  <ArrowUpRight className="w-4 h-4 text-[#c81e1e]" />
                </Link>
                <Link
                  href="/labs"
                  onClick={() => setMobileOpen(false)}
                  className="p-3.5 rounded-xl bg-white border border-[#e4e1da] flex items-center justify-between"
                >
                  <span className="text-sm font-semibold">R&D Labs</span>
                  <Sparkles className="w-4 h-4 text-[#c81e1e]" />
                </Link>
              </div>

              <div className="divide-y divide-[#e4e1da] border-y border-[#e4e1da]">
                {MEGA_MENUS.map((section) => {
                  const expanded = mobileExpanded === section.id;
                  return (
                    <div key={section.id} className="py-1">
                      <button
                        type="button"
                        onClick={() =>
                          setMobileExpanded(expanded ? null : section.id)
                        }
                        className="w-full py-3.5 flex items-center justify-between text-left"
                      >
                        <div>
                          <div className="text-base font-semibold text-[#111113]">
                            {section.label}
                          </div>
                          <div className="text-[11px] text-[#71717a]">
                            {section.eyebrow}
                          </div>
                        </div>
                        <ChevronDown
                          className={`w-4 h-4 text-[#71717a] transition-transform duration-200 ${
                            expanded ? "rotate-180 text-[#c81e1e]" : ""
                          }`}
                        />
                      </button>

                      <AnimatePresence initial={false}>
                        {expanded && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.22 }}
                            className="overflow-hidden"
                          >
                            <div className="pb-4 space-y-4">
                              {section.columns.map((col) => (
                                <div key={col.heading} className="space-y-1.5">
                                  <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#c81e1e]">
                                    {col.heading}
                                  </div>
                                  <div className="space-y-1.5">
                                    {col.items.map((item) => (
                                      <Link
                                        key={item.href}
                                        href={item.href}
                                        onClick={() => setMobileOpen(false)}
                                        className="block py-2.5 px-3 rounded-lg bg-white border border-[#e4e1da]"
                                      >
                                        <div className="text-xs font-semibold text-[#111113]">
                                          {item.title}
                                        </div>
                                        <div className="text-[11px] text-[#52525b]">
                                          {item.description}
                                        </div>
                                      </Link>
                                    ))}
                                  </div>
                                </div>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>

              <a
                href={AGENCY_CONTACT.salesDemosUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3.5 rounded-xl bg-white border border-[#e4e1da] flex items-center justify-between"
              >
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#71717a]">
                    Live Client Sandboxes
                  </div>
                  <div className="text-xs font-semibold text-[#111113] mt-0.5">
                    Open Interactive Industry Demos
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#c81e1e]" />
              </a>
            </div>

            <div className="p-4 sm:p-6 border-t border-[#e4e1da] bg-white space-y-2.5 pb-24">
              <div className="grid grid-cols-2 gap-2.5">
                <Link
                  href="/estimator"
                  onClick={() => setMobileOpen(false)}
                  className="py-3 px-3 rounded-lg bg-[#f9f8f6] border border-[#e4e1da] text-xs font-semibold text-[#111113] inline-flex items-center justify-center gap-1.5"
                >
                  <Calculator className="w-3.5 h-3.5 text-[#c81e1e]" />
                  Cost Estimator
                </Link>
                <a
                  href={whatsappDirectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-3 px-3 rounded-lg bg-[#f9f8f6] border border-[#e4e1da] text-xs font-semibold text-[#111113] inline-flex items-center justify-center gap-1.5"
                >
                  <MessageCircle className="w-3.5 h-3.5 text-emerald-600" />
                  WhatsApp Us
                </a>
              </div>

              <Link
                href="/contact"
                onClick={() => setMobileOpen(false)}
                className="w-full py-3.5 rounded-lg bg-[#111113] text-white text-xs font-semibold uppercase tracking-[0.18em] flex items-center justify-center gap-2"
              >
                Start a Project
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default Navbar;