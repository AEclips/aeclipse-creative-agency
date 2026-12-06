import { execSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const apiDir = path.join(root, "src", "app", "api");
const backupDir = path.join(root, ".tmp-api-backup");
const nextDir = path.join(root, ".next");
const outDir = path.join(root, "out");

function cleanDir(dir) {
  if (fs.existsSync(dir)) {
    fs.rmSync(dir, { recursive: true, force: true });
  }
}

try {
  cleanDir(backupDir);
  cleanDir(nextDir);
  cleanDir(outDir);

  if (fs.existsSync(apiDir)) {
    fs.renameSync(apiDir, backupDir);
  }

  execSync("npx.cmd next build", {
    stdio: "inherit",
    env: {
      ...process.env,
      GITHUB_PAGES: "true",
    },
  });

  if (!fs.existsSync(outDir)) {
    throw new Error("Static export did not produce ./out directory");
  }

  fs.writeFileSync(path.join(outDir, ".nojekyll"), "", "utf8");
  console.log("Static GitHub Pages export ready in ./out (with .nojekyll).");
} finally {
  if (fs.existsSync(backupDir) && !fs.existsSync(apiDir)) {
    fs.renameSync(backupDir, apiDir);
  }
}
