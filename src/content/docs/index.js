import { section as reactNative } from "./react-native.js";
import { section as javascript } from "./javascript.js";
import { section as reactFundamentals } from "./react-fundamentals.js";
import { section as hooks } from "./hooks.js";
import { section as css } from "./css.js";
import { section as apiReference } from "./api-reference.js";
import { section as developerQa } from "./developer-qa.js";

export const docSections = [
  reactNative,
  javascript,
  reactFundamentals,
  hooks,
  css,
  apiReference,
  developerQa,
];

export function getDocSection(sectionSlug) {
  return docSections.find((s) => s.slug === sectionSlug) ?? null;
}

/**
 * Resolve a doc page. Omit pageSlug or pass the first page slug for the section landing URL.
 */
export function getDocPage(sectionSlug, pageSlug) {
  const section = getDocSection(sectionSlug);
  if (!section || section.pages.length === 0) {
    return null;
  }

  const firstPage = section.pages[0];

  if (!pageSlug || pageSlug === sectionSlug) {
    return { section, page: firstPage };
  }

  const page = section.pages.find((p) => p.slug === pageSlug);
  if (!page) {
    return null;
  }

  return { section, page };
}

export function getAllDocPages() {
  const entries = [];

  for (const section of docSections) {
    const firstPage = section.pages[0];
    if (!firstPage) continue;

    entries.push({
      sectionSlug: section.slug,
      pageSlug: firstPage.slug,
      sectionTitle: section.title,
      title: firstPage.title,
      description: firstPage.description,
      href: `/docs/${section.slug}`,
      isSectionRoot: true,
    });

    for (const page of section.pages) {
      entries.push({
        sectionSlug: section.slug,
        pageSlug: page.slug,
        sectionTitle: section.title,
        title: page.title,
        description: page.description,
        href: `/docs/${section.slug}/${page.slug}`,
        isSectionRoot: page.slug === firstPage.slug,
      });
    }
  }

  return entries;
}