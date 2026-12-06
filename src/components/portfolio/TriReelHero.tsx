"use client";

import React, { useEffect, useRef, useState } from "react";
import { Maximize2, Pause, Play, Volume2, VolumeX } from "lucide-react";
import type { CommercialItem } from "@/data/agency-data";
import type { TrackerSnapshot } from "@/lib/tracker-types";

interface TriReelHeroProps {
  commercials: CommercialItem[];
  tracker: TrackerSnapshot;
  onOpenCinema: (item: CommercialItem) => void;
  onBookPilot: () => void;
}

function RegistrationCross({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className={`w-5 h-5 text-[#1438FF] shrink-0 select-none ${className}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
    >
      <line x1="12" y1="2" x2="12" y2="22" />
      <line x1="2" y1="12" x2="22" y2="12" />
    </svg>
  );
}

function formatClock(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return "00:00";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

interface ReelBayProps {
  item: CommercialItem;
  isActive: boolean;
  onActivate: () => void;
  onDeactivate: () => void;
  onExpand: () => void;
  isLast?: boolean;
}

function ReelSpecimenBay({
  item,
  isActive,
  onActivate,
  onDeactivate,
  onExpand,
  isLast = false,
}: ReelBayProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [muted, setMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (!isActive && !video.paused) {
      video.pause();
      setIsPlaying(false);
    }
  }, [isActive]);

  const handleTogglePlay = async () => {
    const video = videoRef.current;
    if (!video) return;
    if (isPlaying) {
      video.pause();
      setIsPlaying(false);
      onDeactivate();
      return;
    }
    onActivate();
    video.muted = muted;
    try {
      await video.play();
      setIsPlaying(true);
    } catch {
      // Fallback to muted playback if browser autoplay policy requires it
      video.muted = true;
      setMuted(true);
      await video.play();
      setIsPlaying(true);
    }
  };

  const handleToggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    const video = videoRef.current;
    const nextMuted = !muted;
    setMuted(nextMuted);
    if (video) {
      video.muted = nextMuted;
    }
  };

  const handleExpand = (e: React.MouseEvent) => {
    e.stopPropagation();
    const video = videoRef.current;
    if (video && !video.paused) {
      video.pause();
      setIsPlaying(false);
    }
    onExpand();
  };

  return (
    <article
      className={`flex flex-col justify-between bg-[#F2EFE9] px-3.5 py-3 lg:px-4 lg:py-3.5 ${
        isLast ? "" : "lg:border-r-2 border-b-2 lg:border-b-0 border-[#0A0A0B]"
      }`}
    >
      {/* Top Specimen Index Header */}
      <div className="flex items-center justify-between gap-2 pb-2.5">
        <p className="font-mono-tech text-[12px] xl:text-[13px] font-bold tracking-[0.04em] text-[#0A0A0B] uppercase truncate">
          {item.shortTitle}
        </p>
        <button
          type="button"
          onClick={handleExpand}
          aria-label={`Open ${item.title} in fullscreen cinema room`}
          className="p-1 text-[#0A0A0B] hover:bg-[#0A0A0B] hover:text-[#F2EFE9] transition-colors cursor-pointer shrink-0"
          title="Open Cinema Room & Case Brief"
        >
          <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
        </button>
      </div>

      {/* Real 9:16 Vertical Commercial Cinema Frame */}
      <div className="relative w-full aspect-[9/15.2] bg-[#0F1214] overflow-hidden border-2 border-[#0A0A0B] group">
        <video
          ref={videoRef}
          src={item.videoSrc ?? undefined}
          poster={item.realPosterSrc}
          width={720}
          height={1280}
          playsInline
          preload="metadata"
          onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
          onEnded={() => {
            setIsPlaying(false);
            setCurrentTime(0);
            onDeactivate();
          }}
          onClick={handleTogglePlay}
          className="w-full h-full object-cover cursor-pointer"
          aria-label={`${item.title} — ${item.statusLabel}`}
        >
          Your browser does not support HTML5 video playback.
        </video>

        {/* Subtle Dark Scrim on Bottom Edge for High-Contrast Control Readability */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/75 via-black/25 to-transparent"
        />

        {/* Top-Left Live Status Tag when Playing */}
        {isPlaying && (
          <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5 bg-[#0A0A0B]/90 border border-[#F2EFE9]/40 px-2 py-1 text-[11px] font-mono-tech font-bold text-[#F2EFE9] tracking-wider">
            <span className="live-dot !w-2 !h-2" aria-hidden="true" />
            <span>{formatClock(currentTime)} / {item.duration}</span>
          </div>
        )}

        {/* Bottom-Left Audio Toggle (visible when playing) */}
        {isPlaying && (
          <button
            type="button"
            onClick={handleToggleMute}
            aria-label={muted ? `Unmute ${item.title}` : `Mute ${item.title}`}
            className="absolute bottom-3 left-3 flex items-center justify-center w-9 h-9 bg-[#0A0A0B] text-[#F2EFE9] border-2 border-[#F2EFE9] hover:bg-[#1438FF] transition-colors cursor-pointer"
          >
            {muted ? (
              <VolumeX className="w-4 h-4" aria-hidden="true" />
            ) : (
              <Volume2 className="w-4 h-4" aria-hidden="true" />
            )}
          </button>
        )}

        {/* Signature Vermilion PLAY / PAUSE Stamp (Exact Comp 2 Position) */}
        <button
          type="button"
          onClick={handleTogglePlay}
          aria-label={
            isPlaying
              ? `Pause ${item.title}`
              : `Play ${item.title} (${item.duration})`
          }
          className="btn-vermilion absolute bottom-3 right-3 flex items-center gap-1.5 px-3 py-1.5 font-mono-tech text-[12px] xl:text-[13px] font-bold tracking-[0.06em] uppercase cursor-pointer"
        >
          {isPlaying ? (
            <>
              <Pause className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
              <span>PAUSE</span>
            </>
          ) : (
            <>
              <Play className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
              <span>PLAY {item.duration}</span>
            </>
          )}
        </button>
      </div>

      {/* Bottom Technical Metadata Spec Strip */}
      <div className="flex items-center justify-between gap-2 pt-2.5">
        <p className="font-mono-tech text-[11px] xl:text-[12px] font-semibold tracking-[0.06em] text-[#0A0A0B] uppercase">
          {item.stackSpec}
        </p>
        <button
          type="button"
          onClick={handleExpand}
          className="font-mono-tech text-[11px] font-bold text-[#1438FF] hover:underline uppercase cursor-pointer"
        >
          CASE BRIEF
        </button>
      </div>
    </article>
  );
}

export default function TriReelHero({
  commercials,
  tracker,
  onOpenCinema,
  onBookPilot,
}: TriReelHeroProps) {
  const [activeId, setActiveId] = useState<string | null>(null);

  const ig = tracker.platforms.find((p) => p.id === "instagram");
  const fb = tracker.platforms.find((p) => p.id === "facebook");
  const yt = tracker.platforms.find((p) => p.id === "youtube");

  return (
    <section
      id="top"
      className="w-full border-b-2 border-[#0A0A0B] bg-[#F2EFE9]"
      aria-label="AEclipse Creative Agency Showreel Broadsheet"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* LEFT ARCHITECTURAL PRESS SPINE (Exact Comp 2 Proportions: ~26.5% -> 3/12 + padding) */}
        <div className="lg:col-span-3 flex flex-col justify-between border-b-2 lg:border-b-0 lg:border-r-2 border-[#0A0A0B] px-4 py-3.5 xl:px-5 xl:py-4 relative bg-[#F2EFE9]">
          {/* Top Registration Crosshairs */}
          <div className="flex items-center justify-between mb-2">
            <RegistrationCross />
            <span className="font-mono-tech text-[10px] font-bold tracking-[0.14em] text-[#3D3C39] uppercase">
              DHAKA · 64 DISTRICTS
            </span>
            <RegistrationCross />
          </div>

          {/* Monumental Spaced Compressed Display Masthead (Fixed word/letter spacing per founder feedback!) */}
          <div className="my-2 xl:my-3 text-center">
            <h1 className="font-display text-[#0A0A0B] leading-[0.88] tracking-[0.03em]">
              <span className="block text-[clamp(4.4rem,6.4vw,6.2rem)]">
                AECLIPSE
              </span>
              <span className="block mt-2 text-[clamp(2.65rem,3.65vw,3.6rem)] leading-[0.94] tracking-[0.045em] [word-spacing:0.16em]">
                AI CINEMA
              </span>
              <span className="block mt-0.5 text-[clamp(2.65rem,3.65vw,3.6rem)] leading-[0.94] tracking-[0.055em]">
                STUDIO
              </span>
            </h1>
          </div>

          {/* Mid Registration Crosshairs */}
          <div className="flex items-center justify-between my-1.5">
            <RegistrationCross />
            <span className="font-mono-tech text-[10px] font-semibold tracking-[0.12em] text-[#1438FF] uppercase">
              TEAM PATHFINDER · DIU 2026
            </span>
            <RegistrationCross />
          </div>

          {/* Press-Proof Verification Receipt (Synced Live from AEclipse Content Tracker) */}
          <div className="border-2 border-[#0A0A0B] bg-[#F2EFE9] divide-y-2 divide-[#0A0A0B] my-2">
            <div className="px-2.5 py-1.5 text-center font-mono-tech text-[11px] font-bold tracking-[0.06em] uppercase text-[#0A0A0B]">
              PRESS-PROOF VERIFICATION RECEIPT
            </div>
            <div className="px-2.5 py-2 flex items-center justify-center gap-2 font-mono-tech text-[14px] xl:text-[15px] font-bold tracking-[0.03em] text-[#0A0A0B]">
              <span className="live-dot" aria-hidden="true" />
              <span>{tracker.kpis.totalViews.toLocaleString()} ORGANIC VIEWS</span>
            </div>
            <div className="px-2.5 py-1.5 text-center font-mono-tech text-[12px] font-bold tracking-[0.04em] text-[#0A0A0B]">
              {tracker.kpis.totalVideos} VIDEOS · BDT {tracker.adSpendBdt} AD SPEND
            </div>
            <div className="px-2.5 py-1.5 text-center font-mono-tech text-[11px] xl:text-[12px] font-semibold tracking-[0.03em] text-[#0A0A0B]">
              IG {ig?.sharePct ?? 47.1}% · FB {fb?.sharePct ?? 42.2}% · YT{" "}
              {yt?.sharePct ?? 10.7}%
            </div>
          </div>

          {/* Primary Cobalt Action Button */}
          <div className="mt-2">
            <button
              type="button"
              onClick={onBookPilot}
              className="btn-cobalt w-full py-3 px-2.5 font-display text-[clamp(1.2rem,1.42vw,1.48rem)] tracking-[0.05em] [word-spacing:0.1em] leading-none whitespace-nowrap cursor-pointer"
            >
              LAUNCH PAID PILOT — BDT 8,000
            </button>
          </div>

          {/* Bottom Registration Crosshairs */}
          <div className="flex items-center justify-between mt-2.5">
            <RegistrationCross />
            <a
              href="#tracker"
              className="font-mono-tech text-[10px] font-bold tracking-[0.1em] text-[#0A0A0B] hover:text-[#1438FF] underline underline-offset-4 uppercase"
            >
              VERIFY LIVE LEDGER ↓
            </a>
            <RegistrationCross />
          </div>
        </div>

        {/* RIGHT TRI-REEL 9:16 REAL VIDEO SPECIMEN BAYS (~73.5% -> 9/12 split 3/3/3) */}
        <div className="lg:col-span-9 grid grid-cols-1 md:grid-cols-3">
          {commercials.slice(0, 3).map((item, idx) => (
            <ReelSpecimenBay
              key={item.id}
              item={item}
              isActive={activeId === item.id}
              onActivate={() => setActiveId(item.id)}
              onDeactivate={() => setActiveId(null)}
              onExpand={() => onOpenCinema(item)}
              isLast={idx === 2}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
