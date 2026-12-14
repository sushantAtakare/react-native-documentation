"use client";

import { usePathname } from "next/navigation";
import { Menu, Search, X } from "lucide-react";
import { useState } from "react";
import HardLink from "@/components/HardLink";
import ThemeToggle from "@/components/ThemeToggle";
import { MAIN_NAV, getSectionFromPath } from "@/lib/navigation";
import { siteConfig } from "@/lib/site";

function GitHubIcon({ className = "h-4 w-4" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={className}
      fill="currentColor"
    >
      <path d="M12 .5a12 12 0 0 0-3.79 23.4c.6.11.82-.26.82-.58v-2.02c-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.33-1.76-1.33-1.76-1.09-.74.08-.73.08-.73 1.2.08 1.84 1.24 1.84 1.24 1.07 1.83 2.8 1.3 3.49.99.11-.78.42-1.3.76-1.6-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.12-.3-.54-1.52.12-3.17 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.65.24 2.87.12 3.17.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.62-5.49 5.92.43.37.81 1.1.81 2.22v3.29c0 .32.22.7.83.58A12 12 0 0 0 12 .5Z" />
    </svg>
  );
}

export default function Navbar({ onOpenSearch }) {
  const pathname = usePathname();
  const activeSection = getSectionFromPath(pathname);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b-2 border-border bg-nav-bg">
      <div className="nb-shell nb-pad flex h-16 items-center gap-2 sm:gap-3">
        <button
          type="button"
          className="nb-btn nb-mobile-only h-10 w-10 shrink-0"
          onClick={() => setMobileOpen((open) => !open)}
          aria-label={mobileOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>

        <HardLink
          href="/"
          className="nb-display nb-fill-solid shrink-0 border-2 border-border px-3 py-1.5 text-sm font-bold tracking-tight shadow-[3px_3px_0_var(--border)]"
        >
          RN Docs
        </HardLink>

        <nav
          className="nb-desktop-nav nb-nav-scroll min-w-0 flex-1 items-center gap-1"
          aria-label="Primary"
        >
          {MAIN_NAV.map((item) => {
            const active = activeSection === item.section;
            return (
              <HardLink
                key={item.href}
                href={item.href}
                className={`nb-nav-link shrink-0 whitespace-nowrap ${
                  active ? "nb-nav-link-active" : ""
                }`}
              >
                {item.label}
              </HardLink>
            );
          })}
        </nav>

        <div className="ml-auto flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={onOpenSearch}
            className="nb-btn px-3 py-2 text-sm"
          >
            <Search className="h-4 w-4" />
            <span className="hidden sm:inline">Search</span>
            <span className="nb-kbd hidden xl:inline">Ctrl K</span>
          </button>
          <a
            href={siteConfig.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="nb-btn h-10 w-10"
            aria-label="Open project source repository on GitHub"
            title="Source repository"
          >
            <GitHubIcon className="h-4 w-4" />
          </a>
          <ThemeToggle />
        </div>
      </div>

      {mobileOpen ? (
        <div className="nb-mobile-only border-t-2 border-border bg-surface px-4 py-3">
          <div className="flex w-full flex-col gap-2">
            {MAIN_NAV.map((item) => {
              const active = activeSection === item.section;
              return (
                <HardLink
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`nb-sidebar-link ${
                    active ? "nb-sidebar-link-active" : ""
                  }`}
                >
                  {item.label}
                </HardLink>
              );
            })}
            <a
              href={siteConfig.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="nb-sidebar-link inline-flex items-center gap-2"
              onClick={() => setMobileOpen(false)}
            >
              <GitHubIcon className="h-4 w-4" />
              Source repository
            </a>
          </div>
        </div>
      ) : null}
    </header>
  );
}
