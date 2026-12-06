import fs from "node:fs";
import path from "node:path";
import PortfolioShell from "@/components/portfolio/PortfolioShell";
import type { TrackerSnapshot } from "@/lib/tracker-types";

function loadTrackerSnapshot(): TrackerSnapshot {
  const filePath = path.join(
    process.cwd(),
    "src",
    "data",
    "tracker-snapshot.json"
  );
  const raw = fs.readFileSync(filePath, "utf8");
  return JSON.parse(raw) as TrackerSnapshot;
}

export default function HomePage() {
  const tracker = loadTrackerSnapshot();
  return <PortfolioShell initialTracker={tracker} />;
}
