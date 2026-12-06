"use client";

import React, { useState } from "react";
import { ArrowUpRight, Check, MessageSquare } from "lucide-react";
import {
  AGENCY_CONTACT,
  FOUR_GATE_STEPS,
  PRICING_TIERS,
  STARTUP_FINANCIALS,
  TEAM_PATHFINDER,
} from "@/data/agency-data";

interface EngineAndPricingSectionProps {
  selectedTier: string;
  onSelectTier: (tierName: string) => void;
}

export default function EngineAndPricingSection({
  selectedTier,
  onSelectTier,
}: EngineAndPricingSectionProps) {
  const [brandName, setBrandName] = useState("");
  const [contactName, setContactName] = useState("");
  const [contactChannel, setContactChannel] = useState("");
  const [goal, setGoal] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitState, setSubmitState] = useState<
    { type: "idle" } | { type: "ok"; message: string } | { type: "err"; message: string }
  >({ type: "idle" });

  const dealValueMap: Record<string, number> = {
    "Paid Pilot (BDT 8,000)": 8000,
    "Starter Shorts (BDT 25,000/mo)": 25000,
    "Growth Studio (BDT 45,000/mo)": 45000,
  };

  const whatsappDirectUrl = `https://wa.me/8801972821317?text=${encodeURIComponent(
    `Hi AEclipse Creative Agency! I'm ${contactName || "a founder"} from ${
      brandName || "my brand"
    }. Interested in: ${selectedTier}. ${goal}`
  )}`;

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    setSubmitState({ type: "idle" });

    if (process.env.NEXT_PUBLIC_STATIC_EXPORT === "1") {
      window.open(whatsappDirectUrl, "_blank", "noopener,noreferrer");
      setSubmitState({
        type: "ok",
        message: `Opened WhatsApp for ${brandName.trim() || "your brand"} with prefilled brief.`,
      });
      setSubmitting(false);
      return;
    }

    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: contactName.trim(),
          company: brandName.trim(),
          channel: `Portfolio (${contactChannel.trim()})`,
          stage: "New Lead",
          deal_value: dealValueMap[selectedTier] ?? 8000,
          pain_point: `${selectedTier} — ${goal.trim()}`,
          next_action: "Follow up within 4 hours",
        }),
      });

      if (!res.ok) throw new Error("Could not save brief");

      setSubmitState({
        type: "ok",
        message: `Brief saved for ${brandName.trim()}. Click Send on WhatsApp for instant response.`,
      });
      setBrandName("");
      setContactName("");
      setContactChannel("");
      setGoal("");
    } catch {
      setSubmitState({
        type: "err",
        message: "Use Send on WhatsApp below to reach Mukto directly.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      {/* 4-GATE PROCESS (Minimal Strip) */}
      <section
        id="engine"
        className="deferred-section w-full border-b-2 border-[#0A0A0B] bg-[#F2EFE9]"
      >
        <div className="border-b-2 border-[#0A0A0B] px-4 py-5 lg:px-8 lg:py-6 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <h2 className="font-display text-[clamp(2.8rem,5.2vw,4.8rem)] leading-[0.88] tracking-[0.04em] [word-spacing:0.12em] text-[#0A0A0B]">
            4-GATE PRODUCTION ENGINE
          </h2>
          <span className="font-mono-tech text-[11px] font-bold text-[#1438FF] uppercase">
            60%+ LOWER COST VS TRADITIONAL AGENCIES
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 divide-y-2 sm:divide-y-0 sm:divide-x-2 divide-[#0A0A0B]">
          {FOUR_GATE_STEPS.map((step, i) => (
            <div
              key={step.gate}
              className={`p-5 lg:p-6 bg-[#F2EFE9] ${
                i < 2 ? "sm:border-b-2 xl:border-b-0 border-[#0A0A0B]" : ""
              }`}
            >
              <span className="font-mono-tech text-[11px] font-bold bg-[#0A0A0B] text-[#F2EFE9] px-2 py-0.5">
                GATE {step.gate}
              </span>
              <h3 className="mt-3 font-display text-[2rem] leading-[0.95] tracking-[0.04em] text-[#0A0A0B]">
                {step.title}
              </h3>
              <p className="mt-2 text-[14px] leading-relaxed text-[#3D3C39]">
                {step.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* PRICING (Clean 3-Column Ladder) */}
      <section
        id="pricing"
        className="deferred-section w-full border-b-2 border-[#0A0A0B] bg-[#F2EFE9]"
      >
        <div className="border-b-2 border-[#0A0A0B] px-4 py-5 lg:px-8 lg:py-6 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <h2 className="font-display text-[clamp(2.8rem,5.2vw,4.8rem)] leading-[0.88] tracking-[0.04em] [word-spacing:0.12em] text-[#0A0A0B]">
            PACKAGES &amp; PRICING (BDT)
          </h2>
          <span className="font-mono-tech text-[11px] font-bold text-[#3D3C39] uppercase">
            50% ADVANCE · BANK OR BKASH MERCHANT
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 border-b-2 border-[#0A0A0B] divide-y-2 lg:divide-y-0 lg:divide-x-2 divide-[#0A0A0B]">
          {PRICING_TIERS.map((tier) => {
            const tierOption = `${tier.name} (${tier.price}${
              tier.cadence.includes("month") ? "/mo" : ""
            })`;
            return (
              <div
                key={tier.id}
                className={`p-5 lg:p-7 flex flex-col justify-between ${
                  tier.featured
                    ? "bg-[#0A0A0B] text-[#F2EFE9]"
                    : "bg-[#F2EFE9] text-[#0A0A0B]"
                }`}
              >
                <div>
                  <span
                    className={`font-mono-tech text-[10px] font-bold px-2 py-0.5 uppercase ${
                      tier.featured
                        ? "bg-[#D92E14] text-white"
                        : tier.accent === "cobalt"
                          ? "bg-[#1438FF] text-white"
                          : "bg-[#0A0A0B] text-[#F2EFE9]"
                    }`}
                  >
                    {tier.tag}
                  </span>

                  <h3 className="mt-3 font-display text-[2.2rem] leading-none tracking-[0.04em]">
                    {tier.name}
                  </h3>
                  <p className="mt-2 font-display text-[3.1rem] leading-none tabular">
                    {tier.price}
                  </p>
                  <p
                    className={`mt-1 font-mono-tech text-[11px] font-bold uppercase ${
                      tier.featured ? "text-[#F2EFE9]/75" : "text-[#3D3C39]"
                    }`}
                  >
                    {tier.cadence}
                  </p>

                  <ul className="mt-5 space-y-2 text-[14px]">
                    {tier.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2">
                        <Check
                          className={`w-4 h-4 mt-0.5 shrink-0 ${
                            tier.featured ? "text-[#FF8A75]" : "text-[#1438FF]"
                          }`}
                          aria-hidden="true"
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href="#book"
                  onClick={() => onSelectTier(tierOption)}
                  className={`mt-6 w-full py-2.5 px-4 text-center font-mono-tech text-[12px] font-bold uppercase tracking-[0.06em] block ${
                    tier.featured
                      ? "btn-vermilion"
                      : tier.accent === "cobalt"
                        ? "btn-cobalt"
                        : "btn-ink"
                  }`}
                >
                  SELECT {tier.name.toUpperCase()}
                </a>
              </div>
            );
          })}
        </div>

        <div className="px-4 py-3.5 lg:px-8 bg-[#E8E3D9]/60 font-mono-tech text-[11px] font-bold flex flex-wrap items-center justify-between gap-2 text-[#0A0A0B]">
          <span>
            ALSO AVAILABLE: AI WORKFLOW SPRINT (BDT 35,000) · CORPORATE AI
            TRAINING (BDT 1.5L–1.75L) · IN-HOUSE STUDIO (BDT 3L–4L)
          </span>
          <span className="text-[#1438FF]">FULL MP4 OWNERSHIP</span>
        </div>
      </section>

      {/* TEAM PATHFINDER (Compact Venture Dossier) */}
      <section
        id="venture"
        className="deferred-section w-full border-b-2 border-[#0A0A0B] bg-[#0A0A0B] text-[#F2EFE9]"
      >
        <div className="border-b border-[#F2EFE9]/20 px-4 py-5 lg:px-8 lg:py-6 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <h2 className="font-display text-[clamp(2.8rem,5.2vw,4.8rem)] leading-[0.88] tracking-[0.04em] [word-spacing:0.12em] text-[#F2EFE9]">
              TEAM PATHFINDER
            </h2>
            <p className="mt-1.5 font-mono-tech text-[11px] text-[#F2EFE9]/70 uppercase">
              DIU DBA STARTUP CHALLENGE 2026 · BATCH 68, SEC D
            </p>
          </div>
          <div className="flex flex-wrap gap-3 font-mono-tech text-[11px] font-bold">
            {STARTUP_FINANCIALS.map((f) => (
              <span
                key={f.year}
                className="border border-[#F2EFE9]/35 px-2.5 py-1 text-[#7FA0FF]"
              >
                {f.year.split(" ")[0]} {f.year.split(" ")[1]}: {f.sales} (
                {f.margin})
              </span>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#F2EFE9]/20">
          {TEAM_PATHFINDER.map((member) => (
            <div key={member.studentId} className="p-5">
              <p className="font-mono-tech text-[11px] font-bold text-[#7FA0FF]">
                {member.studentId}
              </p>
              <h3 className="mt-1 font-display text-[1.95rem] leading-none tracking-[0.04em] text-[#F2EFE9]">
                {member.name}
              </h3>
              <p className="mt-1.5 font-mono-tech text-[11px] font-bold text-[#FF8A75] uppercase">
                {member.role}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* BOOKING & OFFICIAL CHANNELS */}
      <section
        id="book"
        className="deferred-section w-full border-b-2 border-[#0A0A0B] bg-[#F2EFE9]"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-5 border-b-2 lg:border-b-0 lg:border-r-2 border-[#0A0A0B] p-5 lg:p-8 flex flex-col justify-between bg-[#E8E3D9]/55">
            <div>
              <h2 className="font-display text-[clamp(2.8rem,4.5vw,4.2rem)] leading-[0.88] tracking-[0.04em] [word-spacing:0.12em] text-[#0A0A0B]">
                START A PROJECT
              </h2>
              <p className="mt-3 text-[15px] text-[#3D3C39] max-w-[40ch]">
                Book a BDT 8,000 Paid Pilot or reach out directly via WhatsApp,
                email, or our social channels.
              </p>

              <div className="mt-5 space-y-2.5 border-2 border-[#0A0A0B] bg-[#F2EFE9] p-4 font-mono-tech text-[12px]">
                <a
                  href={AGENCY_CONTACT.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block font-bold text-[#1438FF] hover:underline text-[15px]"
                >
                  WHATSAPP: {AGENCY_CONTACT.whatsappDisplay}
                </a>
                <a
                  href={`mailto:${AGENCY_CONTACT.email}`}
                  className="block font-bold text-[#0A0A0B] hover:text-[#1438FF] break-all"
                >
                  EMAIL: {AGENCY_CONTACT.email}
                </a>
              </div>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-2">
              {AGENCY_CONTACT.channels.map((ch) => (
                <a
                  key={ch.id}
                  href={ch.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border-2 border-[#0A0A0B] bg-[#F2EFE9] hover:bg-[#0A0A0B] hover:text-[#F2EFE9] px-3 py-2 font-mono-tech text-[11px] font-bold flex items-center justify-between transition-colors"
                >
                  <span>
                    {ch.name.toUpperCase()}
                    <span className="block text-[10px] opacity-75">
                      {ch.handle}
                    </span>
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7 p-5 lg:p-8 bg-[#F2EFE9]">
            <form
              onSubmit={handleSubmit}
              aria-labelledby="brief-form-heading"
              className="space-y-4"
            >
              <h3
                id="brief-form-heading"
                className="font-display text-[2.1rem] leading-none tracking-[0.04em] text-[#0A0A0B] pb-2 border-b-2 border-[#0A0A0B]"
              >
                QUICK BRIEF
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="brief-name"
                    className="block font-mono-tech text-[11px] font-bold uppercase text-[#0A0A0B] mb-1"
                  >
                    Your Name
                  </label>
                  <input
                    id="brief-name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    placeholder="Your name"
                    className="press-input w-full border-2 border-[#0A0A0B] bg-[#F7F4EE] px-3 py-2 text-[14px]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="brief-brand"
                    className="block font-mono-tech text-[11px] font-bold uppercase text-[#0A0A0B] mb-1"
                  >
                    Brand Name
                  </label>
                  <input
                    id="brief-brand"
                    name="company"
                    type="text"
                    required
                    autoComplete="organization"
                    value={brandName}
                    onChange={(e) => setBrandName(e.target.value)}
                    placeholder="Brand or page name"
                    className="press-input w-full border-2 border-[#0A0A0B] bg-[#F7F4EE] px-3 py-2 text-[14px]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="brief-contact"
                    className="block font-mono-tech text-[11px] font-bold uppercase text-[#0A0A0B] mb-1"
                  >
                    WhatsApp / Email
                  </label>
                  <input
                    id="brief-contact"
                    name="contact"
                    type="text"
                    required
                    autoComplete="tel"
                    value={contactChannel}
                    onChange={(e) => setContactChannel(e.target.value)}
                    placeholder="+880 1XXX-XXXXXX"
                    className="press-input w-full border-2 border-[#0A0A0B] bg-[#F7F4EE] px-3 py-2 text-[14px]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="brief-tier"
                    className="block font-mono-tech text-[11px] font-bold uppercase text-[#0A0A0B] mb-1"
                  >
                    Package
                  </label>
                  <select
                    id="brief-tier"
                    name="tier"
                    value={selectedTier}
                    onChange={(e) => onSelectTier(e.target.value)}
                    className="w-full border-2 border-[#0A0A0B] bg-[#F7F4EE] px-3 py-2 font-mono-tech text-[12px] font-bold"
                  >
                    <option value="Paid Pilot (BDT 8,000)">
                      Paid Pilot (BDT 8,000)
                    </option>
                    <option value="Starter Shorts (BDT 25,000/mo)">
                      Starter Shorts (BDT 25,000/mo)
                    </option>
                    <option value="Growth Studio (BDT 45,000/mo)">
                      Growth Studio (BDT 45,000/mo)
                    </option>
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="brief-goal"
                  className="block font-mono-tech text-[11px] font-bold uppercase text-[#0A0A0B] mb-1"
                >
                  What do you want to promote?
                </label>
                <textarea
                  id="brief-goal"
                  name="goal"
                  rows={2}
                  required
                  value={goal}
                  onChange={(e) => setGoal(e.target.value)}
                  placeholder="Product & goal..."
                  className="press-input w-full border-2 border-[#0A0A0B] bg-[#F7F4EE] px-3 py-2 text-[14px] resize-y"
                />
              </div>

              {submitState.type !== "idle" && (
                <div
                  role="status"
                  aria-live="polite"
                  className={`border-2 border-[#0A0A0B] px-3 py-2 font-mono-tech text-[12px] font-bold ${
                    submitState.type === "ok"
                      ? "bg-[#1438FF] text-white"
                      : "bg-[#D92E14] text-white"
                  }`}
                >
                  {submitState.message}
                </div>
              )}

              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  type="submit"
                  disabled={submitting}
                  className="btn-cobalt flex-1 py-2.5 px-5 font-mono-tech text-[12px] font-bold uppercase tracking-[0.06em] cursor-pointer disabled:opacity-60"
                >
                  {submitting ? "SAVING..." : "SUBMIT BRIEF"}
                </button>
                <a
                  href={whatsappDirectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-ink py-2.5 px-5 font-mono-tech text-[12px] font-bold uppercase tracking-[0.06em] inline-flex items-center justify-center gap-2"
                >
                  <MessageSquare className="w-4 h-4" aria-hidden="true" />
                  <span>SEND ON WHATSAPP</span>
                </a>
              </div>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
