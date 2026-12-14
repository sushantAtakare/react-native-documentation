"use client";

import { usePathname } from "next/navigation";
import { ChevronDown } from "lucide-react";
import { useState } from "react";
import HardLink from "@/components/HardLink";

export default function Sidebar({ title, items = [], sections = null }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(true);

  if (sections) {
    return (
      <aside className="nb-docs-sidebar w-[var(--sidebar-width)] shrink-0 border-r-2 border-border bg-sidebar">
        <div className="sticky top-16 max-h-[calc(100vh-64px)] overflow-y-auto p-4 scrollbar-thin">
          {sections.map((section) => (
            <div key={section.title} className="mb-5">
              <p className="nb-badge mb-2 bg-accent-soft">{section.title}</p>
              <div className="space-y-1.5">
                {section.items.map((item) => {
                  const active =
                    pathname === item.href ||
                    pathname.startsWith(`${item.href}/`);
                  return (
                    <HardLink
                      key={item.href}
                      href={item.href}
                      className={`nb-sidebar-link ${
                        active ? "nb-sidebar-link-active" : ""
                      }`}
                    >
                      {item.label}
                    </HardLink>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </aside>
    );
  }

  return (
    <aside className="nb-docs-sidebar w-[var(--sidebar-width)] shrink-0 border-r-2 border-border bg-sidebar">
      <div className="sticky top-16 max-h-[calc(100vh-64px)] overflow-y-auto p-4 scrollbar-thin">
        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          className="nb-badge mb-3 flex w-full items-center justify-between bg-accent-cyan"
        >
          {title}
          <ChevronDown
            className={`h-4 w-4 transition ${open ? "rotate-0" : "-rotate-90"}`}
          />
        </button>
        {open ? (
          <div className="space-y-1.5">
            {items.map((item) => {
              const active =
                pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <HardLink
                  key={item.href}
                  href={item.href}
                  className={`nb-sidebar-link ${
                    active ? "nb-sidebar-link-active" : ""
                  }`}
                >
                  {item.label}
                </HardLink>
              );
            })}
          </div>
        ) : null}
      </div>
    </aside>
  );
}
