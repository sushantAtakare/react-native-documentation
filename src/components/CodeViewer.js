"use client";

import { useMemo } from "react";
import CopyButton from "@/components/CopyButton";
import { highlightCode } from "@/lib/highlight";

export default function CodeViewer({
  fileName,
  language = "javascript",
  code = "",
  showCopy = true,
  copyLabel = "Copy",
}) {
  const source = code || "";
  const lines = useMemo(() => highlightCode(source), [source]);
  const lineCount = Math.max(lines.length, 1);
  const title = fileName || language || "code";

  return (
    <div className="overflow-hidden rounded-md border-2 border-border bg-code-bg shadow-[4px_4px_0_var(--border)]">
      <div className="flex items-center justify-between gap-3 border-b-2 border-border bg-[var(--code-header)] px-3 py-2.5 text-[var(--on-accent)]">
        <div className="min-w-0">
          <p className="truncate font-mono text-sm font-bold">
            {title}
          </p>
          {fileName ? (
            <p className="text-[11px] font-bold uppercase tracking-wide opacity-70">
              {language}
            </p>
          ) : null}
        </div>
        {showCopy ? (
          <CopyButton
            text={source}
            label={copyLabel}
            successLabel="Copied!"
            className="nb-btn-soft shrink-0"
          />
        ) : null}
      </div>

      <div className="overflow-auto scrollbar-thin">
        <pre className="m-0 min-w-full p-0 text-[13px] leading-6">
          <code className="grid grid-cols-[auto_1fr] font-mono text-code-fg">
            <span
              aria-hidden="true"
              className="select-none border-r-2 border-border bg-[var(--code-line)] px-3 py-3 text-right text-[var(--code-line-fg)]"
            >
              {Array.from({ length: lineCount }, (_, index) => (
                <span key={index} className="block">
                  {index + 1}
                </span>
              ))}
            </span>
            <span className="overflow-x-auto px-4 py-3">
              {lines.map((line, index) => (
                <span
                  key={index}
                  className="block whitespace-pre"
                  dangerouslySetInnerHTML={{
                    __html: line.length ? line : "&nbsp;",
                  }}
                />
              ))}
            </span>
          </code>
        </pre>
      </div>
    </div>
  );
}
