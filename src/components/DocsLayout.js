import DocContent from "@/components/DocContent";
import DocsMobileMenu from "@/components/DocsMobileMenu";
import DocsPager from "@/components/DocsPager";
import DocsTOC from "@/components/DocsTOC";
import Sidebar from "@/components/Sidebar";
import { getDocHeadings, getDocNeighbors } from "@/lib/docStructure";

export default function DocsLayout({ section, page }) {
  const items = (section.pages || []).map((entry) => ({
    label: entry.title,
    href: `/docs/${section.slug}/${entry.slug}`,
  }));
  const headings = getDocHeadings(page.content || []);
  const { prev, next } = getDocNeighbors(section, page.slug);

  return (
    <div className="nb-shell grid grid-cols-1 lg:grid-cols-[var(--sidebar-width)_minmax(0,1fr)] xl:grid-cols-[var(--sidebar-width)_minmax(0,1fr)_var(--toc-width)]">
      <Sidebar title={section.title} items={items} />

      <div className="nb-pad min-w-0 py-6 lg:px-8 xl:px-10">
        <DocsMobileMenu title={section.title} items={items} />

        <div className="nb-docs-main">
          <div className="nb-card mb-6 p-5 sm:p-6">
            <p className="nb-badge mb-3 bg-accent-soft">{section.title}</p>
            <h1 className="nb-display mb-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              {page.title}
            </h1>
            {page.description ? (
              <p className="max-w-3xl text-sm font-medium leading-relaxed text-muted">
                {page.description}
              </p>
            ) : null}
          </div>

          <div className="nb-card p-5 sm:p-6">
            <DocContent blocks={page.content || []} />
            <DocsPager prev={prev} next={next} />
          </div>
        </div>
      </div>

      <DocsTOC headings={headings} />
    </div>
  );
}
