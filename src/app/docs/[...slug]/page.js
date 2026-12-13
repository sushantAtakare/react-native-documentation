import { notFound } from "next/navigation";
import { Suspense } from "react";
import DocsLayout from "@/components/DocsLayout";
import { docSections, getDocPage, getDocSection } from "@/content/docs";

export function generateStaticParams() {
  const params = [];

  for (const section of docSections) {
    params.push({ slug: [section.slug] });
    for (const page of section.pages) {
      params.push({ slug: [section.slug, page.slug] });
    }
  }

  return params;
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const [sectionSlug, pageSlug] = slug || [];
  const resolved = getDocPage(sectionSlug, pageSlug);
  if (!resolved) return { title: "Docs" };
  return {
    title: resolved.page.title,
    description: resolved.page.description,
  };
}

async function DocsContent({ params }) {
  const { slug } = await params;
  const [sectionSlug, pageSlug] = slug || [];

  if (!sectionSlug || !getDocSection(sectionSlug)) {
    notFound();
  }

  const resolved = getDocPage(sectionSlug, pageSlug);
  if (!resolved) notFound();

  const { section, page } = resolved;

  return <DocsLayout section={section} page={page} />;
}

export default function DocsCatchAllPage({ params }) {
  return (
    <Suspense
      fallback={<div className="nb-pad py-10 text-sm text-muted">Loading docs...</div>}
    >
      <DocsContent params={params} />
    </Suspense>
  );
}
