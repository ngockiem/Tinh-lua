import type { NextConfig } from "next";

const isGithubPages = process.env.GITHUB_PAGES === "true";

const nextConfig: NextConfig = {
  ...(isGithubPages
    ? {
        output: "export",
        trailingSlash: true,
      }
    : {}),
  images: isGithubPages
    ? {
        loader: "custom",
        loaderFile: "./src/lib/ghPagesImageLoader.ts",
      }
    : {
        unoptimized: true,
      },
};

export default nextConfig;
