const repoName = "react-native-documentation";
const pagesBase = `/${repoName}`;

// Local `next dev` stays at http://localhost:3000/ (no basePath).
// Any production static export must use the GitHub Pages project subdirectory
// so CSS/JS resolve under /react-native-documentation/_next/...
const isDev = process.env.NODE_ENV === "development";
const useGithubPagesBase =
  process.env.GITHUB_PAGES === "true" ||
  (!isDev && process.env.GITHUB_PAGES !== "false");

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  // Hide the Next.js Dev Tools badge in development.
  devIndicators: false,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  // basePath alone prefixes routes and static assets for `output: 'export'`.
  // Do not also set assetPrefix to the same value — that can confuse tooling
  // and is unnecessary for GitHub Pages static hosting.
  ...(useGithubPagesBase
    ? {
        basePath: pagesBase,
      }
    : {}),
};

export default nextConfig;
