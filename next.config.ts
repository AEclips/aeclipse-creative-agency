import type { NextConfig } from "next";

const isGithubPages = process.env.GITHUB_PAGES === "true";
const basePath = isGithubPages ? "/aeclipse-creative-agency" : "";

const nextConfig: NextConfig = {
  ...(isGithubPages
    ? {
        output: "export",
        trailingSlash: true,
        basePath,
        images: {
          unoptimized: true,
        },
      }
    : {
        serverExternalPackages: ["node:sqlite"],
      }),
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
    NEXT_PUBLIC_STATIC_EXPORT: isGithubPages ? "1" : "0",
  },
};

export default nextConfig;
