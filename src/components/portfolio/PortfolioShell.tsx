"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import {
  AGENCY_CONTACT,
  COMMERCIAL_VAULT,
  type CommercialItem,
} from "@/data/agency-data";
import type { TrackerSnapshot } from "@/lib/tracker-types";
import TriReelHero from "./TriReelHero";
import LiveTrackerDashboard from "./LiveTrackerDashboard";
import CommercialVaultSection from "./CommercialVaultSection";
import EngineAndPricingSection from "./EngineAndPricingSection";
import CinemaDialog, { type ProofModalItem } from "./CinemaDialog";

interface PortfolioShellProps {
  initialTracker: TrackerSnapshot;
}

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const NAV_ITEMS = [
  { href: "#commercials", label: "COMMERCIALS" },
  { href: "#tracker", label: "LIVE TRACKER" },
  { href: "#engine", label: "4-GATE ENGINE" },
  { href: "#pricing", label: "PRICING" },
];

export default function PortfolioShell({
  initialTracker,
}: PortfolioShellProps) {
  const [tracker, setTracker] = useState<TrackerSnapshot>(initialTracker);
  const [activeCommercial, setActiveCommercial] =
    useState<CommercialItem | null>(null);
  const [activeProof, setActiveProof] = useState<ProofModalItem | null>(null);
  const [selectedTier, setSelectedTier] = useState<string>(
    "Paid Pilot (BDT 8,000)"
  );
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const progressRef = useRef<HTMLDivElement | null>(null);

  // Progressive fallback for CSS Scroll-Driven Animation progress bar
  useEffect(() => {
    const el = progressRef.current;
    if (!el) return;
    if (typeof CSS !== "undefined" && CSS.supports("animation-timeline", "scroll()")) {
      return;
    }
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const onScroll = () => {
      const scrollable =
        document.documentElement.scrollHeight - window.innerHeight;
      const pct = scrollable > 0 ? window.scrollY / scrollable : 0;
      el.style.transform = `scaleX(${Math.min(1, Math.max(0, pct))})`;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToBook = () => {
    setMobileNavOpen(false);
    const el = document.getElementById("book");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen bg-[#F2EFE9] text-[#0A0A0B] flex flex-col">
      {/* Accessible Skip Link */}
      <a
        href="#main-content"
        className="visually-hidden fixed top-2 left-2 z-[100] bg-[#1438FF] text-white px-4 py-2 font-mono-tech text-[12px] font-bold border-2 border-[#0A0A0B]"
      >
        Skip to main content
      </a>

      {/* Scroll-Driven Top Cobalt Registration Progress Bar */}
      <div
        ref={progressRef}
        aria-hidden="true"
        className="scroll-progress-bar"
      />

      {/* TOP ARCHITECTURAL HEADER BAR (Exact Comp 2 Anatomy) */}
      <header className="sticky top-0 z-50 bg-[#F2EFE9] border-b-2 border-[#0A0A0B]">
        <div className="h-[74px] px-3 sm:px-4 lg:px-6 flex items-center justify-between gap-2 sm:gap-4">
          {/* Left Official Locked AEclipse Studio Logo Plate */}
          <a
            href="#top"
            className="flex items-center shrink-0 group bg-[#141416] border-2 border-[#0A0A0B] px-3 sm:px-3.5 py-1.5 hover:border-[#1438FF] transition-colors"
            aria-label="AEclipse Creative Agency — Back to top"
          >
            <img
              src={`${BASE_PATH}/brand/aeclipse-logo-lockup-white.png`}
              alt="AEclipse Creative Agency"
              width={136}
              height={48}
              className="h-8 sm:h-10 w-auto object-contain select-none"
            />
          </a>

          {/* Center Stark Monospace Navigation */}
          <nav
            aria-label="Primary"
            className="hidden lg:flex items-center gap-3 xl:gap-5 font-mono-tech text-[14px] font-bold tracking-[0.06em] text-[#0A0A0B]"
          >
            {NAV_ITEMS.map((item, idx) => (
              <React.Fragment key={item.href}>
                {idx > 0 && (
                  <span aria-hidden="true" className="text-[#0A0A0B]/45">
                    /
                  </span>
                )}
                <a
                  href={item.href}
                  className="hover:text-[#1438FF] underline-offset-4 hover:underline transition-colors py-1"
                >
                  {item.label}
                </a>
              </React.Fragment>
            ))}
          </nav>

          {/* Right Cobalt Pilot CTA + Mobile Toggle */}
          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
            <button
              type="button"
              onClick={scrollToBook}
              className="btn-cobalt px-2.5 sm:px-5 py-2 sm:py-2.5 font-mono-tech text-[11px] sm:text-[13px] font-bold tracking-[0.04em] sm:tracking-[0.06em] uppercase cursor-pointer whitespace-nowrap"
            >
              <span className="sm:hidden">8K PILOT</span>
              <span className="hidden sm:inline">BOOK BDT 8K PILOT</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileNavOpen((prev) => !prev)}
              aria-expanded={mobileNavOpen}
              aria-controls="mobile-press-nav"
              aria-label={mobileNavOpen ? "Close menu" : "Open navigation menu"}
              className="lg:hidden border-2 border-[#0A0A0B] p-1.5 sm:p-2 bg-[#F2EFE9] text-[#0A0A0B] hover:bg-[#0A0A0B] hover:text-[#F2EFE9] cursor-pointer"
            >
              {mobileNavOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Navigation */}
        {mobileNavOpen && (
          <nav
            id="mobile-press-nav"
            aria-label="Mobile"
            className="lg:hidden border-t-2 border-[#0A0A0B] bg-[#F2EFE9] divide-y-2 divide-[#0A0A0B]"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileNavOpen(false)}
                className="block px-4 py-3 font-mono-tech text-[13px] font-bold tracking-[0.06em] hover:bg-[#1438FF] hover:text-white"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#venture"
              onClick={() => setMobileNavOpen(false)}
              className="block px-4 py-3 font-mono-tech text-[13px] font-bold tracking-[0.06em] hover:bg-[#1438FF] hover:text-white"
            >
              TEAM PATHFINDER DOSSIER
            </a>
          </nav>
        )}
      </header>

      {/* MAIN CONTENT LANDMARK */}
      <main id="main-content" className="flex-1">
        <TriReelHero
          commercials={COMMERCIAL_VAULT}
          tracker={tracker}
          onOpenCinema={(item) => {
            setActiveProof(null);
            setActiveCommercial(item);
          }}
          onBookPilot={scrollToBook}
        />

        <LiveTrackerDashboard
          initialData={tracker}
          onDataUpdated={(fresh) => setTracker(fresh)}
        />

        <CommercialVaultSection
          onOpenCinema={(item) => {
            setActiveProof(null);
            setActiveCommercial(item);
          }}
          onOpenProof={(proof) => {
            setActiveCommercial(null);
            setActiveProof(proof);
          }}
        />

        <EngineAndPricingSection
          selectedTier={selectedTier}
          onSelectTier={(tier) => setSelectedTier(tier)}
        />
      </main>

      {/* MONUMENTAL NEO-BRUTALIST BROADSHEET FOOTER */}
      <footer className="bg-[#0A0A0B] text-[#F2EFE9]">
        <div className="px-4 py-8 lg:px-8 lg:py-10 border-b-2 border-[#F2EFE9]/20 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <img
              src={`${BASE_PATH}/brand/aeclipse-logo-lockup-white.png`}
              alt="AEclipse Creative Agency"
              width={240}
              height={84}
              className="h-14 sm:h-18 w-auto object-contain mb-4 select-none"
            />
            <p className="font-mono-tech text-[11px] font-bold text-[#7FA0FF] uppercase tracking-[0.08em]">
              WHERE BUSINESS STRATEGY MEETS AI EXECUTION · DHAKA, BANGLADESH
            </p>
            <p className="mt-2 font-display text-[clamp(2.8rem,7vw,6.4rem)] leading-[0.84] tracking-[0.03em] text-[#F2EFE9]">
              AECLIPSE CREATIVE AGENCY
            </p>
          </div>
          <div className="flex flex-col items-start lg:items-end gap-2 font-mono-tech text-[12px]">
            <p className="font-bold text-[#F2EFE9]">
              {AGENCY_CONTACT.founder} · FOUNDER &amp; CREATIVE DIRECTOR
            </p>
            <p className="text-[#F2EFE9]/75">{AGENCY_CONTACT.competition}</p>
            <div className="flex flex-wrap gap-3 pt-1">
              {AGENCY_CONTACT.channels.map((ch) => (
                <a
                  key={ch.id}
                  href={ch.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline underline-offset-4 hover:text-[#7FA0FF]"
                >
                  {ch.name.toUpperCase()} ({ch.handle})
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="px-4 py-4 lg:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 font-mono-tech text-[11px] text-[#F2EFE9]/70">
          <p>
            © 2026 AECLIPSE CREATIVE AGENCY · ALL SPEC COMMERCIALS CLEARLY
            ATTRIBUTED · LIVE TRACKER VERIFIED
          </p>
          <div className="flex items-center gap-4">
            <Link
              href="/os"
              className="underline underline-offset-4 hover:text-white"
            >
              INTERNAL AGENCY OS (/OS)
            </Link>
            <a
              href="#top"
              className="underline underline-offset-4 hover:text-white"
            >
              BACK TO TOP ↑
            </a>
          </div>
        </div>
      </footer>

      {/* NATIVE <dialog> MODAL CINEMA SCREENING ROOM & PROOF VIEWER */}
      <CinemaDialog
        commercial={activeCommercial}
        proof={activeProof}
        onClose={() => {
          setActiveCommercial(null);
          setActiveProof(null);
        }}
        onBookFromModal={scrollToBook}
      />
    </div>
  );
}
