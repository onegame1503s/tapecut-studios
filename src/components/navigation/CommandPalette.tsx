// src/components/navigation/CommandPalette.tsx
"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Command,
  Search,
  Sparkles,
  X,
} from "lucide-react";
import {
  COMMAND_PALETTE_ITEMS,
  CommandPaletteEntry,
} from "@/lib/siteNavigation";
import { TapecutMark } from "@/components/brand/TapecutLogo3D";

export function openCommandPalette() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent("tc:open-command-palette"));
  }
}

export default function CommandPalette() {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setOpen(false);
      }
    };

    const onCustomOpen = () => setOpen(true);

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("tc:open-command-palette", onCustomOpen);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("tc:open-command-palette", onCustomOpen);
    };
  }, []);

  useEffect(() => {
    if (open) {
      setQuery("");
      setSelectedIndex(0);
      document.body.style.overflow = "hidden";
      const t = window.setTimeout(() => inputRef.current?.focus(), 40);
      return () => window.clearTimeout(t);
    } else {
      document.body.style.overflow = "";
    }
  }, [open]);

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return COMMAND_PALETTE_ITEMS.slice(0, 14);
    }
    return COMMAND_PALETTE_ITEMS.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.keywords.some((k) => k.includes(q))
    );
  }, [query]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  const handleSelect = (entry: CommandPaletteEntry) => {
    setOpen(false);
    if (entry.external) {
      window.open(entry.href, "_blank", "noopener,noreferrer");
      return;
    }
    router.push(entry.href);
  };

  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIndex((prev) =>
        filteredItems.length ? (prev + 1) % filteredItems.length : 0
      );
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIndex((prev) =>
        filteredItems.length
          ? (prev - 1 + filteredItems.length) % filteredItems.length
          : 0
      );
    } else if (e.key === "Enter" && filteredItems[selectedIndex]) {
      e.preventDefault();
      handleSelect(filteredItems[selectedIndex]);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-[90] bg-black/80 backdrop-blur-md flex items-start justify-center p-3 sm:p-6 pt-14 sm:pt-24"
          role="dialog"
          aria-modal="true"
          aria-label="Global Command Search"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -8 }}
            transition={{ duration: 0.2, ease: [0.19, 1, 0.22, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl rounded-2xl bg-[#0b0b0e] border border-white/15 shadow-[0_32px_90px_rgba(0,0,0,0.9)] overflow-hidden"
          >
            {/* Search Input Header */}
            <div className="flex items-center gap-3 px-4 sm:px-5 py-4 border-b border-white/10">
              <Search className="w-4 h-4 text-[#dc2626] shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={handleInputKeyDown}
                placeholder="Jump to services, industries, case studies, estimator, or demos..."
                className="flex-1 bg-transparent text-sm sm:text-base text-white placeholder:text-white/35 focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  className="text-xs font-mono text-white/45 hover:text-white px-2 py-1"
                >
                  Clear
                </button>
              )}
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close command palette"
                className="p-1.5 rounded-lg border border-white/10 text-white/60 hover:text-white hover:border-white/25 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Quick Filter Chips */}
            <div className="px-4 sm:px-5 py-2.5 border-b border-white/[0.07] bg-white/[0.015] flex items-center gap-2 overflow-x-auto tc-no-scrollbar">
              <span className="font-mono text-[10px] uppercase tracking-widest text-white/35 shrink-0">
                Quick:
              </span>
              {[
                { label: "Cost Estimator", q: "estimator" },
                { label: "Site Audit", q: "audit" },
                { label: "AI & LLMs", q: "ai" },
                { label: "Hotel Demo", q: "hotel" },
                { label: "Start Project", q: "contact" },
              ].map((chip) => (
                <button
                  key={chip.label}
                  type="button"
                  onClick={() => setQuery(chip.q)}
                  className="px-2.5 py-1 rounded-md bg-white/[0.05] hover:bg-[#dc2626]/20 border border-white/10 hover:border-[#dc2626]/45 text-[11px] text-white/80 hover:text-white shrink-0 transition-colors"
                >
                  {chip.label}
                </button>
              ))}
            </div>

            {/* Results List */}
            <div className="max-h-[60vh] overflow-y-auto p-2 space-y-1">
              {filteredItems.length === 0 ? (
                <div className="py-12 px-4 text-center space-y-2">
                  <Sparkles className="w-5 h-5 text-[#dc2626] mx-auto" />
                  <div className="text-sm font-medium text-white">
                    No matching routes for “{query}”
                  </div>
                  <p className="text-xs text-white/45">
                    Try searching for Next.js, FinTech, Estimator, Audit, or
                    Contact.
                  </p>
                </div>
              ) : (
                filteredItems.map((item, idx) => {
                  const active = idx === selectedIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onMouseEnter={() => setSelectedIndex(idx)}
                      onClick={() => handleSelect(item)}
                      className={`w-full text-left px-3.5 py-3 rounded-xl flex items-center justify-between gap-3 transition-colors ${
                        active
                          ? "bg-white/[0.08] border border-white/15"
                          : "border border-transparent hover:bg-white/[0.04]"
                      }`}
                    >
                      <div className="min-w-0 space-y-0.5">
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-[9px] uppercase tracking-[0.2em] px-2 py-0.5 rounded bg-white/[0.06] text-white/60">
                            {item.category}
                          </span>
                          <span className="text-sm font-medium text-white truncate">
                            {item.title}
                          </span>
                        </div>
                        <p className="text-xs text-white/50 truncate">
                          {item.subtitle}
                        </p>
                      </div>

                      <div className="shrink-0 text-white/50">
                        {item.external ? (
                          <ArrowUpRight className="w-4 h-4 text-[#dc2626]" />
                        ) : (
                          <ArrowRight
                            className={`w-4 h-4 transition-transform ${
                              active ? "translate-x-0.5 text-white" : ""
                            }`}
                          />
                        )}
                      </div>
                    </button>
                  );
                })
              )}
            </div>

            {/* Footer Hints */}
            <div className="px-4 sm:px-5 py-3 border-t border-white/10 bg-[#08080a] flex items-center justify-between text-[11px] text-white/40">
              <div className="flex items-center gap-2">
                <TapecutMark size={16} />
                <span className="font-mono text-[10px] uppercase tracking-widest">
                  Tapecut Directory
                </span>
              </div>
              <div className="hidden sm:flex items-center gap-3 font-mono text-[10px]">
                <span>↑↓ Navigate</span>
                <span>↵ Open</span>
                <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-white/5 border border-white/10">
                  <Command className="w-2.5 h-2.5" />K
                </span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}