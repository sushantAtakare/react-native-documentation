"use client";

import { Search } from "lucide-react";

export default function HomeSearch() {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new CustomEvent("rn-docs:open-search"))}
      className="nb-card nb-card-hover mx-auto flex w-full max-w-xl items-center gap-3 px-4 py-4 text-left"
    >
      <span className="inline-flex h-9 w-9 items-center justify-center border-2 border-border bg-accent-soft text-on-accent shadow-[2px_2px_0_var(--border)]">
        <Search className="h-4 w-4" />
      </span>
      <span className="flex-1 text-sm font-semibold text-muted">
        Search docs, components, APIs...
      </span>
      <span className="nb-kbd">Ctrl K</span>
    </button>
  );
}
