"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { FileCode2, BookOpen, Code2, Search, X } from "lucide-react";
import { searchDocs } from "@/lib/search";

const PAGES_BASE = "/react-native-documentation";

function resolveHref(href) {
  if (!href?.startsWith("/")) return href;
  if (typeof window === "undefined") return href;
  if (window.location.pathname.startsWith(PAGES_BASE)) {
    return href.startsWith(PAGES_BASE) ? href : `${PAGES_BASE}${href}`;
  }
  return href;
}

const TYPE_ICON = {
  example: Code2,
  assignment: Code2,
  file: FileCode2,
  doc: BookOpen,
};

const TYPE_COLOR = {
  example: "bg-accent-soft",
  assignment: "bg-accent-soft",
  file: "bg-accent-cyan",
  doc: "bg-accent-pink",
};

function SearchPanel({ onClose }) {
  const inputRef = useRef(null);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const results = useMemo(() => searchDocs(query, 24), [query]);

  useEffect(() => {
    const id = window.setTimeout(() => inputRef.current?.focus(), 20);
    return () => window.clearTimeout(id);
  }, []);

  function goTo(href) {
    onClose();
    window.location.assign(resolveHref(href));
  }

  function onInputKeyDown(event) {
    if (event.key === "Escape") {
      event.preventDefault();
      onClose();
      return;
    }
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveIndex((index) =>
        Math.min(index + 1, Math.max(results.length - 1, 0)),
      );
      return;
    }
    if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex((index) => Math.max(index - 1, 0));
      return;
    }
    if (event.key === "Enter" && results[activeIndex]) {
      event.preventDefault();
      goTo(results[activeIndex].href);
    }
  }

  function onQueryChange(value) {
    setQuery(value);
    setActiveIndex(0);
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Search documentation"
      className="relative z-10 w-full max-w-2xl overflow-hidden rounded-md border-2 border-border bg-surface text-foreground shadow-[8px_8px_0_var(--border)]"
    >
      <div className="nb-fill-primary flex items-center gap-2 border-b-2 border-border px-3">
        <Search className="h-4 w-4" />
        <input
          ref={inputRef}
          value={query}
          onChange={(event) => onQueryChange(event.target.value)}
          onKeyDown={onInputKeyDown}
          placeholder="Search examples, files, topics..."
          className="h-14 w-full bg-transparent text-sm font-semibold text-[inherit] outline-none placeholder:opacity-60"
        />
        <button
          type="button"
          onClick={onClose}
          className="nb-btn h-9 w-9"
          aria-label="Close"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <div className="max-h-[50vh] overflow-y-auto p-3 scrollbar-thin">
        {results.length === 0 ? (
          <div className="nb-card nb-fill-tertiary mx-auto my-6 max-w-sm p-4 text-center">
            <p className="text-sm font-bold">No results for “{query}”.</p>
          </div>
        ) : (
          <ul className="flex flex-col gap-2">
            {results.map((item, index) => {
              const Icon = TYPE_ICON[item.type] || BookOpen;
              const active = index === activeIndex;
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onMouseEnter={() => setActiveIndex(index)}
                    onClick={() => goTo(item.href)}
                    className={`flex w-full items-start gap-3 rounded-md border-2 px-3 py-3 text-left transition ${
                      active
                        ? "border-border bg-accent-lime text-on-accent shadow-[3px_3px_0_var(--border)]"
                        : "border-transparent text-foreground hover:border-border hover:bg-muted-bg"
                    }`}
                  >
                    <span
                      className={`inline-flex h-8 w-8 shrink-0 items-center justify-center border-2 border-border text-on-accent ${TYPE_COLOR[item.type] || "bg-surface"}`}
                    >
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="min-w-0">
                      <span className="block truncate text-sm font-bold">
                        {item.title}
                      </span>
                      <span className="mt-0.5 block truncate text-xs font-medium opacity-75">
                        {item.type} · {item.description}
                      </span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </div>

      <div className="flex items-center gap-3 border-t-2 border-border bg-muted-bg px-3 py-2 text-[11px] font-bold uppercase tracking-wide text-foreground">
        <span>↑↓ navigate</span>
        <span>↵ open</span>
        <span>esc close</span>
      </div>
    </div>
  );
}

export default function SearchDialog({ open, onClose }) {
  useEffect(() => {
    function onKeyDown(event) {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        if (open) onClose();
        else window.dispatchEvent(new CustomEvent("rn-docs:open-search"));
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center bg-black/50 px-4 pt-[10vh]">
      <button
        type="button"
        className="absolute inset-0 cursor-default"
        aria-label="Close search"
        onClick={onClose}
      />
      <SearchPanel key="search-panel" onClose={onClose} />
    </div>
  );
}
