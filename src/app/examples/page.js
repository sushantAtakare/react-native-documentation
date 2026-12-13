"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import AssignmentCard from "@/components/AssignmentCard";
import { assignments } from "@/content/assignments";

export default function ExamplesPage() {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return assignments;
    return assignments.filter((item) => {
      const haystack = [
        item.title,
        item.description,
        item.category,
        ...(item.tags || []),
        ...(item.files || []).map((file) => file.path),
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [query]);

  return (
    <div className="nb-content nb-pad py-8">
      <div className="nb-card nb-fill-secondary mb-6 p-5 sm:p-6">
        <h1 className="nb-display text-3xl font-bold tracking-tight sm:text-4xl">
          Practical Examples
        </h1>
        <p className="mt-2 max-w-3xl text-sm font-medium leading-relaxed opacity-85">
          Complete React Native implementation guides with step-by-step file
          workflows. Open an example, copy each file, paste into your project,
          and run.
        </p>
      </div>

      <div className="relative mb-3">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Filter examples by name, tag, or file..."
          className="nb-input py-3 pl-10 pr-3 text-sm font-semibold"
        />
      </div>

      <p className="nb-badge mb-4 bg-accent-soft">
        {filtered.length} example{filtered.length === 1 ? "" : "s"}
      </p>

      <div className="grid gap-4">
        {filtered.map((item) => (
          <AssignmentCard key={item.slug} assignment={item} />
        ))}
        {!filtered.length ? (
          <div className="nb-card nb-fill-tertiary p-8 text-center">
            <p className="text-sm font-bold">No examples match “{query}”.</p>
          </div>
        ) : null}
      </div>
    </div>
  );
}
