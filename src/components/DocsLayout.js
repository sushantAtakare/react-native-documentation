"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import DocContent from "@/components/DocContent";
import DocsPager from "@/components/DocsPager";
import DocsTOC from "@/components/DocsTOC";
import Sidebar from "@/components/Sidebar";
import { getDocHeadings, getDocNeighbors } from "@/lib/docStructure";

export default function DocsLayout({ section, page }) {
  const [mobileOpen, setMobileOpen] = useState(false);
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
        <button
          type="button"
          className="nb-btn nb-mobile-only mb-4 px-3 py-2 text-sm"
          onClick={() => setMobileOpen(true)}
        >
          <Menu className="h-4 w-4" />
          Docs menu
        </button>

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

      {mobileOpen ? (
        <div className="nb-mobile-only fixed inset-0 z-50">
          <button
            type="button"
            className="absolute inset-0 bg-black/50"
            aria-label="Close menu"
            onClick={() => setMobileOpen(false)}
          />
          <div className="absolute inset-y-0 left-0 w-[84%] max-w-sm overflow-y-auto border-r-2 border-border bg-surface p-4 shadow-[8px_0_0_var(--border)]">
            <div className="mb-4 flex items-center justify-between">
              <p className="nb-display font-bold text-foreground">{section.title}</p>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                className="nb-btn h-9 w-9"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="space-y-1.5">
              {items.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="nb-sidebar-link"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
