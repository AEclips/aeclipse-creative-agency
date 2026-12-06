"use client";

import React, { useMemo, useState } from "react";
import { ArrowUpRight, RefreshCw } from "lucide-react";
import type { TrackerSnapshot } from "@/lib/tracker-types";

interface LiveTrackerDashboardProps {
  initialData: TrackerSnapshot;
  onDataUpdated: (data: TrackerSnapshot) => void;
}

type PlatformFilter = "total" | "ig" | "fb" | "yt";

const PLATFORM_TABS: { id: PlatformFilter; label: string; color: string }[] = [
  { id: "total", label: "ALL", color: "#0A0A0B" },
  { id: "ig", label: "IG", color: "#1438FF" },
  { id: "fb", label: "FB", color: "#D92E14" },
  { id: "yt", label: "YT", color: "#B87A00" },
];

export default function LiveTrackerDashboard({
  initialData,
  onDataUpdated,
}: LiveTrackerDashboardProps) {
  const [data, setData] = useState<TrackerSnapshot>(initialData);
  const [filter, setFilter] = useState<PlatformFilter>("total");
  const [selectedIdx, setSelectedIdx] = useState<number>(
    Math.max(0, initialData.timeline.length - 2)
  );
  const [syncing, setSyncing] = useState(false);
  const [syncNotice, setSyncNotice] = useState<string>("");

  const handleLiveSync = async () => {
    setSyncing(true);
    setSyncNotice("");
    if (process.env.NEXT_PUBLIC_STATIC_EXPORT === "1") {
      setSyncNotice(
        "Verified snapshot active (77 videos · 86,645 organic views · BDT 0 ad spend)."
      );
      setSyncing(false);
      return;
    }
    try {
      const res = await fetch("/api/tracker?refresh=1", { cache: "no-store" });
      if (!res.ok) throw new Error("Sync failed");
      const updated = (await res.json()) as TrackerSnapshot & {
        liveSynced?: boolean;
      };
      setData(updated);
      onDataUpdated(updated);
      setSyncNotice(
        updated.liveSynced
          ? "Live data refreshed from AEclipse Content Tracker."
          : "Showing latest verified tracker snapshot."
      );
    } catch {
      setSyncNotice("Showing latest verified tracker snapshot.");
    } finally {
      setSyncing(false);
    }
  };

  const chartSeries = useMemo(() => {
    return data.timeline.map((point) => ({
      ...point,
      value:
        filter === "total"
          ? point.total
          : filter === "ig"
            ? point.ig
            : filter === "fb"
              ? point.fb
              : point.yt,
    }));
  }, [data.timeline, filter]);

  const maxVal = useMemo(
    () => Math.max(1, ...chartSeries.map((p) => p.value)),
    [chartSeries]
  );

  const activePoint =
    chartSeries[selectedIdx] ?? chartSeries[chartSeries.length - 1];

  const activeColor =
    PLATFORM_TABS.find((t) => t.id === filter)?.color ?? "#0A0A0B";

  return (
    <section
      id="tracker"
      className="w-full border-b-2 border-[#0A0A0B] bg-[#F2EFE9]"
    >
      {/* Minimal Header */}
      <div className="border-b-2 border-[#0A0A0B] px-4 py-5 lg:px-8 lg:py-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h2 className="font-display text-[clamp(2.8rem,5.2vw,4.8rem)] leading-[0.88] tracking-[0.04em] [word-spacing:0.12em] text-[#0A0A0B]">
            LIVE CONTENT TRACKER LEDGER
          </h2>
          <p className="mt-2 font-mono-tech text-[12px] text-[#3D3C39] uppercase">
            VERIFIED ORGANIC TRACTION · BDT {data.adSpendBdt} AD SPEND
          </p>
        </div>

        <button
          type="button"
          onClick={handleLiveSync}
          disabled={syncing}
          className="btn-ink px-4 py-2 font-mono-tech text-[12px] font-bold uppercase tracking-[0.06em] flex items-center gap-2 cursor-pointer self-start sm:self-auto disabled:opacity-60"
        >
          <RefreshCw
            className={`w-3.5 h-3.5 ${syncing ? "animate-spin" : ""}`}
            aria-hidden="true"
          />
          <span>{syncing ? "SYNCING..." : "SYNC LIVE SHEET"}</span>
        </button>
      </div>

      {syncNotice && (
        <div
          role="status"
          aria-live="polite"
          className="border-b-2 border-[#0A0A0B] bg-[#1438FF] text-white px-4 py-2 lg:px-8 font-mono-tech text-[12px] font-medium"
        >
          {syncNotice}
        </div>
      )}

      {/* Clean 4-Metric KPI Bar */}
      <div className="grid grid-cols-2 lg:grid-cols-4 border-b-2 border-[#0A0A0B]">
        {[
          {
            label: "TOTAL ORGANIC VIEWS",
            value: data.kpis.totalViews.toLocaleString(),
            sub: "BDT 0 AD SPEND",
            highlight: true,
          },
          {
            label: "PUBLISHED VIDEOS",
            value: String(data.kpis.totalVideos),
            sub: "CROSS-PLATFORM",
          },
          {
            label: "AVG VIEWS / VIDEO",
            value: data.kpis.avgViewsPerVideo.toLocaleString(),
            sub: "ORGANIC REACH",
          },
          {
            label: "LIKES & SHARES",
            value: `${data.kpis.totalLikes.toLocaleString()} / ${data.kpis.totalShares}`,
            sub: `#1 PEAK: ${(data.topVideos[0]?.totalViews ?? 8737).toLocaleString()} VIEWS`,
          },
        ].map((kpi, idx) => (
          <div
            key={kpi.label}
            className={`p-4 lg:p-6 border-b-2 lg:border-b-0 border-[#0A0A0B] ${
              idx % 2 === 0 ? "border-r-2" : "lg:border-r-2"
            } ${idx === 3 ? "lg:border-r-0" : ""} ${
              kpi.highlight ? "bg-[#0A0A0B] text-[#F2EFE9]" : "bg-[#F2EFE9]"
            }`}
          >
            <p
              className={`font-mono-tech text-[11px] font-bold tracking-[0.06em] uppercase ${
                kpi.highlight ? "text-[#F2EFE9]/75" : "text-[#3D3C39]"
              }`}
            >
              {kpi.label}
            </p>
            <p
              className={`mt-1 font-display text-[clamp(2.4rem,3.6vw,3.5rem)] leading-none tracking-[0.03em] tabular ${
                kpi.highlight ? "text-[#F2EFE9]" : "text-[#0A0A0B]"
              }`}
            >
              {kpi.value}
            </p>
            <p
              className={`mt-1.5 font-mono-tech text-[10px] font-bold tracking-[0.05em] uppercase ${
                kpi.highlight ? "text-[#FF8A75]" : "text-[#1438FF]"
              }`}
            >
              {kpi.sub}
            </p>
          </div>
        ))}
      </div>

      {/* Telemetry Split: 77-Video Chart + 3 Live Channels */}
      <div className="grid grid-cols-1 xl:grid-cols-12">
        <div className="xl:col-span-8 border-b-2 xl:border-b-0 xl:border-r-2 border-[#0A0A0B] p-4 lg:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b-2 border-[#0A0A0B]">
            <h3 className="font-display text-[1.9rem] leading-none tracking-[0.04em] text-[#0A0A0B]">
              GROWTH VELOCITY (V1 → V{data.kpis.totalVideos})
            </h3>

            <div
              role="group"
              aria-label="Filter growth chart by social platform"
              className="flex flex-wrap gap-1.5"
            >
              {PLATFORM_TABS.map((tab) => {
                const active = filter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setFilter(tab.id)}
                    className={`px-2.5 py-1 font-mono-tech text-[11px] font-bold border-2 border-[#0A0A0B] cursor-pointer transition-colors ${
                      active
                        ? "bg-[#0A0A0B] text-[#F2EFE9]"
                        : "bg-[#F2EFE9] text-[#0A0A0B] hover:bg-[#E8E3D9]"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {activePoint && (
            <div className="my-3 border-2 border-[#0A0A0B] bg-[#E8E3D9] px-3 py-2 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <p
                lang="bn"
                className="font-bangla text-[13px] font-bold text-[#0A0A0B] truncate"
              >
                V{activePoint.n} · {activePoint.title}
              </p>
              <span className="font-mono-tech text-[12px] font-bold text-[#1438FF] shrink-0">
                {activePoint.total.toLocaleString()} VIEWS
              </span>
            </div>
          )}

          <div className="border-2 border-[#0A0A0B] bg-[#F7F4EE] p-3 relative">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-3 top-3 bottom-8 flex flex-col justify-between"
            >
              {[1, 0.5, 0].map((step) => (
                <div
                  key={step}
                  className="w-full border-t border-dashed border-[#0A0A0B]/20 flex justify-end"
                >
                  <span className="font-mono-tech text-[10px] text-[#3D3C39] bg-[#F7F4EE] px-1 -mt-2">
                    {Math.round(maxVal * step).toLocaleString()}
                  </span>
                </div>
              ))}
            </div>

            <div
              className="relative z-10 h-48 sm:h-52 flex items-end gap-[2px] pt-4 pr-12"
              role="list"
              aria-label="Views per published video"
            >
              {chartSeries.map((pt, i) => {
                const pct = Math.max(2, (pt.value / maxVal) * 100);
                const isSelected = i === selectedIdx;
                return (
                  <button
                    key={pt.n}
                    type="button"
                    onMouseEnter={() => setSelectedIdx(i)}
                    onFocus={() => setSelectedIdx(i)}
                    onClick={() => setSelectedIdx(i)}
                    aria-label={`Video ${pt.n}: ${pt.value.toLocaleString()} views`}
                    style={{
                      height: `${pct}%`,
                      backgroundColor: isSelected ? "#1438FF" : activeColor,
                    }}
                    className={`flex-1 min-w-[2px] cursor-pointer ${
                      isSelected ? "opacity-100 ring-1 ring-[#0A0A0B]" : "opacity-80 hover:opacity-100"
                    }`}
                  />
                );
              })}
            </div>

            <div className="mt-2 pt-2 border-t-2 border-[#0A0A0B] flex items-center justify-between font-mono-tech text-[10px] font-bold text-[#3D3C39]">
              <span>V1 (OCT 13)</span>
              <span>V{data.kpis.totalVideos} (DEC 05)</span>
            </div>
          </div>
        </div>

        {/* Official Channels Stack */}
        <div className="xl:col-span-4 flex flex-col divide-y-2 divide-[#0A0A0B]">
          {data.platforms.map((platform) => {
            const barColor =
              platform.id === "instagram"
                ? "#1438FF"
                : platform.id === "facebook"
                  ? "#D92E14"
                  : "#B87A00";
            return (
              <a
                key={platform.id}
                href={platform.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group p-4 lg:p-5 flex flex-col justify-between bg-[#F2EFE9] hover:bg-[#E8E3D9] transition-colors flex-1"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="font-mono-tech text-[11px] font-bold uppercase text-[#3D3C39]">
                      {platform.name} · {platform.handle}
                    </span>
                    <p className="font-display text-[2.3rem] leading-none tracking-[0.03em] text-[#0A0A0B] mt-1">
                      {platform.views.toLocaleString()}{" "}
                      <span className="text-[1.1rem] text-[#3D3C39]">VIEWS</span>
                    </p>
                  </div>
                  <span className="border-2 border-[#0A0A0B] p-1.5 group-hover:bg-[#1438FF] group-hover:text-white group-hover:border-[#1438FF] transition-colors">
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </span>
                </div>

                <div className="mt-3">
                  <div className="h-2.5 w-full border-2 border-[#0A0A0B] bg-[#F7F4EE]">
                    <div
                      style={{
                        width: `${platform.sharePct}%`,
                        backgroundColor: barColor,
                      }}
                      className="h-full"
                    />
                  </div>
                  <p className="mt-1.5 font-mono-tech text-[11px] font-bold text-[#0A0A0B]">
                    {platform.sharePct}% SHARE · {platform.likes} LIKES
                  </p>
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
