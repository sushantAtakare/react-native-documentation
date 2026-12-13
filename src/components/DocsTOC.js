"use client";

export default function DocsTOC({ headings = [] }) {
  if (!headings.length) return null;

  return (
    <aside className="hidden w-[var(--toc-width)] shrink-0 border-l-2 border-border bg-sidebar xl:block">
      <div className="sticky top-20 max-h-[calc(100vh-96px)] overflow-y-auto p-4 scrollbar-thin">
        <p className="nb-badge mb-3 bg-accent-pink">On this page</p>
        <ul className="space-y-1.5">
          {headings.map((heading) => (
            <li key={heading.id}>
              <a
                href={`#${heading.id}`}
                className="nb-sidebar-link truncate text-xs"
              >
                {heading.text}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}
