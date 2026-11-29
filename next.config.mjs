const repositoryName = process.env.GITHUB_REPOSITORY?.split("/").pop();
const isUserOrOrgSite = Boolean(repositoryName?.endsWith(".github.io"));
const useGitHubPages = process.env.GITHUB_PAGES === "true";
const basePath = useGitHubPages && repositoryName && !isUserOrOrgSite ? `/${repositoryName}` : "";

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  trailingSlash: true,
  basePath,
  assetPrefix: basePath || undefined,
  images: {
    unoptimized: true,
  },
  reactStrictMode: true,
  // The live preview is served from an e2b.app subdomain; localhost is useful for local QA.
  allowedDevOrigins: ["*.e2b.app", "127.0.0.1"],
  devIndicators: false,
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
};

export default nextConfig;
