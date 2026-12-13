import { assignments } from "@/content/assignments";
import { getAllDocPages } from "@/content/docs";

function normalize(value) {
  return String(value || "")
    .toLowerCase()
    .replace(/\s+/g, " ")
    .trim();
}

function scoreMatch(query, fields, boost = 1) {
  const q = normalize(query);
  if (!q) return 0;

  let score = 0;
  for (const field of fields) {
    const text = normalize(field);
    if (!text) continue;
    if (text === q) score += 100 * boost;
    else if (text.startsWith(q)) score += 60 * boost;
    else if (text.includes(q)) score += 30 * boost;
    else {
      const parts = q.split(" ").filter(Boolean);
      if (parts.every((part) => text.includes(part))) score += 18 * boost;
    }
  }
  return score;
}

export function buildSearchIndex() {
  const items = [];

  for (const assignment of assignments) {
    items.push({
      id: `example:${assignment.slug}`,
      type: "example",
      title: assignment.title,
      description: assignment.description,
      href: `/examples/${assignment.slug}`,
      keywords: [
        assignment.category,
        ...(assignment.tags || []),
        assignment.difficulty,
      ],
      priority: 3,
    });

    for (const file of assignment.files || []) {
      items.push({
        id: `file:${assignment.slug}:${file.path}`,
        type: "file",
        title: file.path,
        description: `${assignment.title} · ${file.path}`,
        href: `/examples/${assignment.slug}?file=${encodeURIComponent(file.path)}`,
        keywords: [assignment.title, assignment.slug, file.language],
        priority: 2,
      });
    }
  }

  for (const page of getAllDocPages()) {
    if (page.isSectionRoot && page.href.split("/").length === 3) {
      // keep section roots; skip duplicate first-page deep links later via id uniqueness
    }
    items.push({
      id: `doc:${page.href}`,
      type: "doc",
      title: page.title,
      description: `${page.sectionTitle} — ${page.description || ""}`,
      href: page.href,
      keywords: [page.sectionTitle, page.pageSlug, page.sectionSlug],
      priority: 1,
    });
  }

  return items;
}

export function searchDocs(query, limit = 20) {
  const index = buildSearchIndex();
  const q = normalize(query);
  if (!q) {
    return index
      .filter((item) => item.type === "example")
      .slice(0, limit);
  }

  return index
    .map((item) => {
      const score =
        scoreMatch(q, [item.title], 3 * item.priority) +
        scoreMatch(q, [item.description], 1.5 * item.priority) +
        scoreMatch(q, item.keywords || [], item.priority);
      return { ...item, score };
    })
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score || b.priority - a.priority)
    .slice(0, limit);
}
