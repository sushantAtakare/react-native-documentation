import { ChevronLeft, ChevronRight } from "lucide-react";
import HardLink from "@/components/HardLink";

export default function DocsPager({ prev, next }) {
  if (!prev && !next) return null;

  return (
    <nav
      aria-label="Documentation pagination"
      className="not-prose mt-8 grid gap-3 border-t-2 border-border pt-6 sm:grid-cols-2"
    >
      {prev ? (
        <HardLink
          href={prev.href}
          className="nb-card nb-card-hover flex items-center gap-3 p-4"
        >
          <ChevronLeft className="h-4 w-4 shrink-0" />
          <span>
            <span className="block text-[10px] font-extrabold uppercase tracking-wide text-muted">
              Previous
            </span>
            <span className="text-sm font-bold text-foreground">{prev.title}</span>
          </span>
        </HardLink>
      ) : (
        <span />
      )}
      {next ? (
        <HardLink
          href={next.href}
          className="nb-card nb-card-hover flex items-center justify-end gap-3 p-4 text-right"
        >
          <span>
            <span className="block text-[10px] font-extrabold uppercase tracking-wide text-muted">
              Next
            </span>
            <span className="text-sm font-bold text-foreground">{next.title}</span>
          </span>
          <ChevronRight className="h-4 w-4 shrink-0" />
        </HardLink>
      ) : null}
    </nav>
  );
}
