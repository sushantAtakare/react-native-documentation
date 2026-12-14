"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import HardLink from "@/components/HardLink";

export default function DocsMobileMenu({ title, items = [] }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        className="nb-btn nb-mobile-only mb-4 px-3 py-2 text-sm"
        onClick={() => setMobileOpen(true)}
      >
        <Menu className="h-4 w-4" />
        Docs menu
      </button>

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
              <p className="nb-display font-bold text-foreground">{title}</p>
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
                <HardLink
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="nb-sidebar-link"
                >
                  {item.label}
                </HardLink>
              ))}
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
