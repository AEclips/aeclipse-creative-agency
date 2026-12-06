"use client";

import React, { useEffect, useRef } from "react";
import { X } from "lucide-react";
import type { CommercialItem } from "@/data/agency-data";

export interface ProofModalItem {
  label: string;
  tag: string;
  src: string;
}

interface CinemaDialogProps {
  commercial: CommercialItem | null;
  proof: ProofModalItem | null;
  onClose: () => void;
  onBookFromModal: () => void;
}

export default function CinemaDialog({
  commercial,
  proof,
  onClose,
  onBookFromModal,
}: CinemaDialogProps) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const pressedOutsideRef = useRef(false);

  const isOpen = Boolean(commercial || proof);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      if (videoRef.current) {
        videoRef.current.pause();
      }
      dialog.close();
    }
  }, [isOpen]);

  const isOutside = (e: React.PointerEvent<HTMLDialogElement>) => {
    const dialog = dialogRef.current;
    if (!dialog) return false;
    const r = dialog.getBoundingClientRect();
    return (
      e.clientX < r.left ||
      e.clientX > r.right ||
      e.clientY < r.top ||
      e.clientY > r.bottom
    );
  };

  const handleClose = () => {
    if (videoRef.current) {
      videoRef.current.pause();
    }
    onClose();
  };

  return (
    <dialog
      ref={dialogRef}
      {...({ closedby: "any" } as Record<string, string>)}
      aria-labelledby="cinema-dialog-title"
      onClose={handleClose}
      onPointerDown={(e) => {
        pressedOutsideRef.current = isOutside(e);
      }}
      onPointerUp={(e) => {
        if (pressedOutsideRef.current && isOutside(e)) {
          handleClose();
        }
      }}
      className="press-dialog"
    >
      {commercial && (
        <div className="flex flex-col">
          <div className="flex items-center justify-between gap-4 border-b-2 border-[#0A0A0B] bg-[#0A0A0B] text-[#F2EFE9] px-4 py-3 sm:px-6">
            <div className="min-w-0">
              <h1
                id="cinema-dialog-title"
                className="font-display text-[1.9rem] sm:text-[2.3rem] leading-none tracking-[0.04em] truncate"
              >
                {commercial.title}
              </h1>
              <p className="mt-1 font-mono-tech text-[11px] text-[#F2EFE9]/75 uppercase">
                {commercial.brand} · {commercial.duration}
              </p>
            </div>
            <button
              type="button"
              onClick={handleClose}
              autoFocus
              aria-label="Close cinema screening room"
              className="border-2 border-[#F2EFE9] px-3 py-1.5 font-mono-tech text-[12px] font-bold hover:bg-[#D92E14] hover:border-[#D92E14] inline-flex items-center gap-1.5 cursor-pointer shrink-0"
            >
              <X className="w-4 h-4" aria-hidden="true" />
              <span>CLOSE</span>
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-6 bg-[#0F1214] border-b-2 lg:border-b-0 lg:border-r-2 border-[#0A0A0B] p-4 flex items-center justify-center">
              <video
                ref={videoRef}
                key={commercial.id}
                src={commercial.videoSrc ?? undefined}
                poster={commercial.realPosterSrc}
                width={720}
                height={1280}
                controls
                playsInline
                preload="metadata"
                className="w-full max-w-[340px] max-h-[70dvh] aspect-[9/16] border-2 border-[#F2EFE9]/30 bg-black object-contain"
              >
                Your browser does not support HTML5 video playback.
              </video>
            </div>

            <div className="lg:col-span-6 p-5 sm:p-6 bg-[#F2EFE9] flex flex-col justify-between gap-5">
              <div className="space-y-4">
                <p className="text-[15px] leading-relaxed text-[#0A0A0B]">
                  {commercial.summary}
                </p>

                <ul className="space-y-2 font-mono-tech text-[12px] font-bold">
                  {commercial.highlights.map((h) => (
                    <li
                      key={h}
                      className="border-2 border-[#0A0A0B] bg-[#E8E3D9] px-3 py-2"
                    >
                      + {h}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap gap-3 pt-2 border-t-2 border-[#0A0A0B]">
                <button
                  type="button"
                  onClick={() => {
                    handleClose();
                    onBookFromModal();
                  }}
                  className="btn-cobalt px-5 py-2.5 font-mono-tech text-[12px] font-bold uppercase tracking-[0.06em] cursor-pointer"
                >
                  BOOK BDT 8K PILOT
                </button>
                <button
                  type="button"
                  onClick={handleClose}
                  className="btn-outline px-4 py-2.5 font-mono-tech text-[12px] font-bold uppercase cursor-pointer"
                >
                  CLOSE
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {proof && !commercial && (
        <div className="flex flex-col">
          <div className="flex items-center justify-between gap-4 border-b-2 border-[#0A0A0B] bg-[#0A0A0B] text-[#F2EFE9] px-4 py-3 sm:px-6">
            <h1
              id="cinema-dialog-title"
              className="font-display text-[1.9rem] leading-none tracking-[0.04em]"
            >
              {proof.label} — {proof.tag}
            </h1>
            <button
              type="button"
              onClick={handleClose}
              autoFocus
              aria-label="Close production plate viewer"
              className="border-2 border-[#F2EFE9] px-3 py-1.5 font-mono-tech text-[12px] font-bold hover:bg-[#D92E14] hover:border-[#D92E14] inline-flex items-center gap-1.5 cursor-pointer shrink-0"
            >
              <X className="w-4 h-4" aria-hidden="true" />
              <span>CLOSE</span>
            </button>
          </div>
          <div className="bg-[#0F1214] p-4 sm:p-6 flex items-center justify-center">
            <img
              src={proof.src}
              alt={proof.label}
              className="max-h-[76dvh] w-auto object-contain border-2 border-[#F2EFE9]/30"
            />
          </div>
        </div>
      )}
    </dialog>
  );
}
