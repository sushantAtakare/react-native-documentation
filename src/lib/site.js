/**
 * Central site configuration.
 * Update `githubRepo` only — all GitHub links derive from it.
 * Format: "owner/repository-name" (never a profile-only path).
 */
const githubRepo = "sushantAtakare/react-native-documentation";

export const siteConfig = {
  name: "RN Docs",
  shortName: "RN Docs",
  title: "RN Docs — React Native Developer Documentation",
  description:
    "React Native developer documentation: components, hooks, APIs, React, JavaScript, CSS, and practical references.",
  /** owner/name — single source of truth for the project repository */
  githubRepo,
  /** Full repository URL (not a personal profile) */
  githubUrl: `https://github.com/${githubRepo}`,
  githubPagesRepoName: githubRepo.split("/")[1],
  siteUrl: `https://${githubRepo.split("/")[0]}.github.io/${githubRepo.split("/")[1]}`,
};
