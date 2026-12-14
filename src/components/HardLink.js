"use client";

import Link from "next/link";

/**
 * Next.js Link wrapper for `output: "export"` on static hosts (GitHub Pages).
 * Soft RSC navigations can throw `enqueueModel is not a function` when segment
 * payloads fail or are huge; a full document load always works.
 */
export default function HardLink({
  href,
  className,
  children,
  onClick,
  ...rest
}) {
  return (
    <Link
      href={href}
      className={className}
      prefetch={false}
      onClick={(event) => {
        onClick?.(event);
        if (event.defaultPrevented) return;
        if (
          event.metaKey ||
          event.ctrlKey ||
          event.shiftKey ||
          event.altKey ||
          event.button !== 0
        ) {
          return;
        }
        event.preventDefault();
        const next = event.currentTarget.getAttribute("href");
        if (next) window.location.assign(next);
      }}
      {...rest}
    >
      {children}
    </Link>
  );
}
