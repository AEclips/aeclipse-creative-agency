import { NextResponse } from "next/server";
import fs from "node:fs";
import path from "node:path";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import type { TrackerSnapshot, VideoEntry } from "@/lib/tracker-types";

export type { TrackerSnapshot, VideoEntry };

const execFileAsync = promisify(execFile);

const SNAPSHOT_PATH = path.join(process.cwd(), "src", "data", "tracker-snapshot.json");
const SHEET_ID = "11vjULze_qdSuoDAVcxxfYaFmOLGbHWCWUyJQ7pRCros";

function num(v: string | undefined): number {
  return Number(String(v ?? "0").replace(/,/g, "").trim()) || 0;
}

function parseSheetText(raw: string): TrackerSnapshot | null {
  const sections: Record<string, string[][]> = {};
  let cur: string | null = null;
  for (const line of raw.split(/\r?\n/)) {
    const m = line.match(/^--- (.+) ---$/);
    if (m) {
      cur = m[1];
      sections[cur] = [];
      continue;
    }
    if (cur) sections[cur].push(line.split("\t"));
  }
  const uploadRows = (sections["Upload Tracker"] ?? []).slice(1);
  const videos: VideoEntry[] = [];
  for (const r of uploadRows) {
    const id = parseInt((r[0] ?? "").trim(), 10);
    if (!id || Number.isNaN(id)) continue;
    const statusYT = (r[8] ?? "").trim();
    const statusFB = (r[12] ?? "").trim();
    const statusIG = (r[18] ?? "").trim();
    if (statusYT !== "Uploaded" && statusFB !== "Uploaded" && statusIG !== "Uploaded") continue;
    videos.push({
      videoNumber: id,
      day: (r[1] ?? "").trim(),
      uploadDate: (r[2] ?? "").trim(),
      title: (r[3] ?? "").trim(),
      totalViews: num(r[4]),
      totalLikes: num(r[5]),
      niche: (r[6] ?? "").trim(),
      durationSec: num(r[7]),
      ytUrl: (r[9] ?? "").trim(),
      ytViews: num(r[10]),
      ytLikes: num(r[11]),
      fbUrl: (r[13] ?? "").trim(),
      fbViews: num(r[14]),
      fbLikes: num(r[15]),
      fbShares: num(r[16]),
      igUrl: (r[19] ?? "").trim(),
      igViews: num(r[20]),
      igLikes: num(r[21]),
      igShares: num(r[22]),
    });
  }
  if (videos.length === 0) return null;

  const totalVideos = videos.length;
  const ytViews = videos.reduce((s, v) => s + v.ytViews, 0);
  const fbViews = videos.reduce((s, v) => s + v.fbViews, 0);
  const igViews = videos.reduce((s, v) => s + v.igViews, 0);
  const totalViews = ytViews + fbViews + igViews;
  const ytLikes = videos.reduce((s, v) => s + v.ytLikes, 0);
  const fbLikes = videos.reduce((s, v) => s + v.fbLikes, 0);
  const igLikes = videos.reduce((s, v) => s + v.igLikes, 0);
  const totalLikes = ytLikes + fbLikes + igLikes;
  const fbShares = videos.reduce((s, v) => s + v.fbShares, 0);
  const igShares = videos.reduce((s, v) => s + v.igShares, 0);
  const totalShares = fbShares + igShares;

  const nicheMap = new Map<string, { niche: string; videos: number; views: number; likes: number }>();
  for (const v of videos) {
    const key = v.niche || "Other";
    const entry = nicheMap.get(key) ?? { niche: key, videos: 0, views: 0, likes: 0 };
    entry.videos += 1;
    entry.views += v.totalViews;
    entry.likes += v.totalLikes;
    nicheMap.set(key, entry);
  }
  const niches = [...nicheMap.values()].sort((a, b) => b.views - a.views);
  const topVideos = [...videos].sort((a, b) => b.totalViews - a.totalViews).slice(0, 10);

  return {
    syncedAt: new Date().toISOString(),
    sourceSheetId: SHEET_ID,
    sourceSheetName: "AEclipse Content Tracker",
    adSpendBdt: 0,
    kpis: {
      totalVideos,
      targetVideos: 60,
      goalProgressPct: Number(((totalVideos / 60) * 100).toFixed(1)),
      totalViews,
      totalLikes,
      totalShares,
      totalEngagements: totalLikes + totalShares,
      avgViewsPerVideo: Math.round(totalViews / totalVideos),
      engagementRatePct: Number(((totalLikes / Math.max(totalViews, 1)) * 100).toFixed(2)),
    },
    platforms: [
      {
        id: "instagram",
        name: "Instagram",
        handle: "@aeclipse_1",
        url: "https://www.instagram.com/aeclipse_1",
        videos: totalVideos,
        views: igViews,
        likes: igLikes,
        shares: igShares,
        sharePct: Number(((igViews / Math.max(totalViews, 1)) * 100).toFixed(1)),
        avgViews: Math.round(igViews / totalVideos),
        engagementRatePct: Number(((igLikes / Math.max(igViews, 1)) * 100).toFixed(2)),
      },
      {
        id: "facebook",
        name: "Facebook",
        handle: "aeclipse1",
        url: "https://www.facebook.com/aeclipse1/",
        videos: totalVideos,
        views: fbViews,
        likes: fbLikes,
        shares: fbShares,
        sharePct: Number(((fbViews / Math.max(totalViews, 1)) * 100).toFixed(1)),
        avgViews: Math.round(fbViews / totalVideos),
        engagementRatePct: Number(((fbLikes / Math.max(fbViews, 1)) * 100).toFixed(2)),
      },
      {
        id: "youtube",
        name: "YouTube",
        handle: "@AEclipse_1",
        url: "https://www.youtube.com/@AEclipse_1",
        videos: totalVideos,
        views: ytViews,
        likes: ytLikes,
        shares: 0,
        sharePct: Number(((ytViews / Math.max(totalViews, 1)) * 100).toFixed(1)),
        avgViews: Math.round(ytViews / totalVideos),
        engagementRatePct: Number(((ytLikes / Math.max(ytViews, 1)) * 100).toFixed(2)),
      },
    ],
    niches,
    topVideos,
    timeline: videos.map((v) => ({
      n: v.videoNumber,
      date: v.uploadDate,
      total: v.totalViews,
      ig: v.igViews,
      fb: v.fbViews,
      yt: v.ytViews,
      title: v.title,
      niche: v.niche,
    })),
  };
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const refresh = searchParams.get("refresh") === "1";

  if (refresh) {
    try {
      const { stdout } = await execFileAsync(
        "gsheets",
        ["readonly", "read-all", SHEET_ID],
        { timeout: 15000, maxBuffer: 4 * 1024 * 1024 }
      );
      const parsed = parseSheetText(stdout);
      if (parsed) {
        fs.writeFileSync(SNAPSHOT_PATH, JSON.stringify(parsed, null, 2), "utf8");
        return NextResponse.json({ ...parsed, liveSynced: true });
      }
    } catch {
      // Fall back cleanly to the last verified synced snapshot when offline/hosted
    }
  }

  const cached = JSON.parse(fs.readFileSync(SNAPSHOT_PATH, "utf8")) as TrackerSnapshot;
  return NextResponse.json({ ...cached, liveSynced: false });
}
