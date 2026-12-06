export interface VideoEntry {
  videoNumber: number;
  day: string;
  uploadDate: string;
  title: string;
  totalViews: number;
  totalLikes: number;
  niche: string;
  durationSec: number;
  ytUrl: string;
  ytViews: number;
  ytLikes: number;
  fbUrl: string;
  fbViews: number;
  fbLikes: number;
  fbShares: number;
  igUrl: string;
  igViews: number;
  igLikes: number;
  igShares: number;
}

export interface TrackerSnapshot {
  syncedAt: string;
  sourceSheetId: string;
  sourceSheetName: string;
  adSpendBdt: number;
  kpis: {
    totalVideos: number;
    targetVideos: number;
    goalProgressPct: number;
    totalViews: number;
    totalLikes: number;
    totalShares: number;
    totalEngagements: number;
    avgViewsPerVideo: number;
    engagementRatePct: number;
  };
  platforms: {
    id: string;
    name: string;
    handle: string;
    url: string;
    videos: number;
    views: number;
    likes: number;
    shares: number;
    sharePct: number;
    avgViews: number;
    engagementRatePct: number;
  }[];
  niches: {
    niche: string;
    videos: number;
    views: number;
    likes: number;
  }[];
  topVideos: VideoEntry[];
  timeline: {
    n: number;
    date: string;
    total: number;
    ig: number;
    fb: number;
    yt: number;
    title: string;
    niche: string;
  }[];
}
