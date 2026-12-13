/** Build prev/next links within a documentation section. */
export function getDocNeighbors(section, pageSlug) {
  const pages = section?.pages || [];
  const index = pages.findIndex((page) => page.slug === pageSlug);
  if (index < 0) return { prev: null, next: null };

  const prevPage = index > 0 ? pages[index - 1] : null;
  const nextPage = index < pages.length - 1 ? pages[index + 1] : null;

  return {
    prev: prevPage
      ? {
          title: prevPage.title,
          href: `/docs/${section.slug}/${prevPage.slug}`,
        }
      : null,
    next: nextPage
      ? {
          title: nextPage.title,
          href: `/docs/${section.slug}/${nextPage.slug}`,
        }
      : null,
  };
}

/** Extract TOC headings from content blocks. */
export function getDocHeadings(blocks = []) {
  return blocks
    .filter((block) => block.type === "heading" && block.text)
    .map((block) => ({
      text: block.text,
      id: slugifyHeading(block.text),
    }));
}

export function slugifyHeading(text) {
  return String(text)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

/**
 * Helpers to assemble theory-first documentation blocks consistently.
 */
export function intro(paragraphs) {
  return [
    { type: "heading", text: "Introduction" },
    ...paragraphs.map((text) => ({ type: "paragraph", text })),
  ];
}

export function howItWorks(paragraphs, steps) {
  const blocks = [
    { type: "heading", text: "How it works" },
    ...paragraphs.map((text) => ({ type: "paragraph", text })),
  ];
  if (steps?.length) {
    blocks.push({
      type: "diagram",
      kind: "flow",
      title: "Step-by-step",
      steps,
    });
  }
  return blocks;
}

export function syntaxTable(headers, rows, note) {
  const blocks = [
    { type: "heading", text: "Syntax and structure" },
    { type: "table", headers, rows },
  ];
  if (note) blocks.push({ type: "callout", tone: "info", text: note });
  return blocks;
}

export function mistakes(items) {
  return [
    { type: "heading", text: "Common mistakes" },
    { type: "list", items },
  ];
}

export function bestPractices(items) {
  return [
    { type: "heading", text: "Best practices" },
    { type: "list", items },
  ];
}

export function useCases(items) {
  return [
    { type: "heading", text: "Real-world use cases" },
    { type: "list", items },
  ];
}

export function related(links) {
  return [{ type: "related", links }];
}
