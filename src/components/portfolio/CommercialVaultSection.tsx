"use client";

import React from "react";
import { Play, Plus, ZoomIn } from "lucide-react";
import { COMMERCIAL_VAULT, type CommercialItem } from "@/data/agency-data";

interface ProofPreview {
  label: string;
  tag: string;
  src: string;
}

interface CommercialVaultSectionProps {
  onOpenCinema: (item: CommercialItem) => void;
  onOpenProof: (proof: ProofPreview) => void;
}

export default function CommercialVaultSection({
  onOpenCinema,
  onOpenProof,
}: CommercialVaultSectionProps) {
  const klassyProofs = COMMERCIAL_VAULT[1]?.proofAssets ?? [];

  return (
    <section
      id="commercials"
      className="deferred-section w-full border-b-2 border-[#0A0A0B] bg-[#F2EFE9]"
    >
      {/* Minimal Header */}
      <div className="border-b-2 border-[#0A0A0B] px-4 py-5 lg:px-8 lg:py-6 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <h2 className="font-display text-[clamp(2.8rem,5.2vw,4.8rem)] leading-[0.88] tracking-[0.04em] [word-spacing:0.12em] text-[#0A0A0B]">
            COMMERCIAL VAULT
          </h2>
          <p className="mt-2 font-mono-tech text-[12px] text-[#3D3C39] uppercase">
            SELECTED AI COMMERCIALS &amp; PITCH WORK
          </p>
        </div>
        <span className="font-mono-tech text-[11px] font-bold border-2 border-[#0A0A0B] bg-[#0A0A0B] text-[#F2EFE9] px-3 py-1.5 self-start sm:self-auto">
          CLICK ANY REEL TO SCREEN
        </span>
      </div>

      {/* Minimal 3-Column Commercial Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 border-b-2 border-[#0A0A0B] divide-y-2 lg:divide-y-0 lg:divide-x-2 divide-[#0A0A0B]">
        {COMMERCIAL_VAULT.map((item) => (
          <article
            key={item.id}
            className="p-5 lg:p-6 flex flex-col justify-between gap-4 bg-[#F2EFE9]"
          >
            <div>
              <div className="flex items-center justify-between gap-2 font-mono-tech text-[11px] font-bold">
                <span className="text-[#3D3C39]">{item.category}</span>
                <span
                  className={`px-2 py-0.5 text-[10px] ${
                    item.statusLabel === "COMPETITION FILM"
                      ? "bg-[#1438FF] text-white"
                      : "bg-[#0A0A0B] text-[#F2EFE9]"
                  }`}
                >
                  {item.statusLabel}
                </span>
              </div>

              <h3 className="mt-2.5 font-display text-[2.3rem] leading-[0.94] tracking-[0.04em] text-[#0A0A0B]">
                {item.title}
              </h3>

              <button
                type="button"
                onClick={() => onOpenCinema(item)}
                className="group relative mt-4 w-full aspect-[16/10] bg-[#0F1214] border-2 border-[#0A0A0B] overflow-hidden cursor-pointer block"
                aria-label={`Watch ${item.title}`}
              >
                <img
                  src={item.realPosterSrc}
                  alt={item.title}
                  width={720}
                  height={450}
                  loading="lazy"
                  className="w-full h-full object-cover object-center group-hover:scale-[1.03] transition-transform duration-300"
                />
                <span className="btn-vermilion absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 font-mono-tech text-[12px] font-bold">
                  <Play className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                  PLAY {item.duration}
                </span>
              </button>

              <p className="mt-4 text-[14px] leading-relaxed text-[#3D3C39]">
                {item.summary}
              </p>
            </div>

            <button
              type="button"
              onClick={() => onOpenCinema(item)}
              className="btn-cobalt w-full py-2.5 px-4 font-mono-tech text-[12px] font-bold uppercase tracking-[0.06em] cursor-pointer"
            >
              WATCH {item.title.toUpperCase()}
            </button>
          </article>
        ))}
      </div>

      {/* Single Minimal Drop-In Notice */}
      <div className="px-4 py-4 lg:px-8 border-b-2 border-[#0A0A0B] bg-[#E8E3D9]/55 flex flex-wrap items-center justify-between gap-3 font-mono-tech text-[11px] font-bold">
        <span className="flex items-center gap-2 text-[#0A0A0B]">
          <Plus className="w-4 h-4 text-[#1438FF]" aria-hidden="true" />
          READY FOR MORE COMMERCIALS — DROP NEW MP4S INTO PUBLIC/VIDEOS/
        </span>
        <span className="text-[#3D3C39]">BFC · KLASSY MISSY · PATHFINDER</span>
      </div>

      {/* Compact 4-Plate Visual Continuity Strip */}
      <div className="bg-[#0A0A0B] text-[#F2EFE9] p-4 lg:p-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-4 border-b border-[#F2EFE9]/20">
          <h3 className="font-display text-[2.2rem] leading-none tracking-[0.04em] text-[#F2EFE9]">
            4-GATE PRODUCTION PROOF
          </h3>
          <p className="font-mono-tech text-[11px] text-[#F2EFE9]/70 uppercase">
            REAL STUDIO SHEETS · CLICK TO INSPECT
          </p>
        </div>

        <div className="mt-4 grid grid-cols-2 lg:grid-cols-4 gap-3">
          {klassyProofs.map((proof) => (
            <button
              key={proof.tag}
              type="button"
              onClick={() => onOpenProof(proof)}
              className="group text-left border-2 border-[#F2EFE9]/30 hover:border-[#1438FF] bg-[#141518] overflow-hidden cursor-pointer transition-colors"
            >
              <div className="flex items-center justify-between px-2.5 py-1.5 border-b border-[#F2EFE9]/20 font-mono-tech text-[10px]">
                <span className="font-bold text-[#F2EFE9]">{proof.label}</span>
                <span className="bg-[#1438FF] text-white px-1.5 py-0.5 font-bold">
                  {proof.tag}
                </span>
              </div>
              <div className="relative aspect-[16/10] w-full bg-[#0A0A0B] overflow-hidden">
                <img
                  src={proof.src}
                  alt={proof.label}
                  width={640}
                  height={400}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                />
                <span className="absolute bottom-2 right-2 bg-[#0A0A0B]/90 border border-[#F2EFE9]/50 p-1 text-[#F2EFE9]">
                  <ZoomIn className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
