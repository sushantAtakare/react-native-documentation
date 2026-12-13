"use client";

/**
 * Neo-Brutalist technical diagrams for documentation.
 * kinds: box-model | flow | tree | lifecycle | compare-labels
 */
export default function DocDiagram({ kind, title, steps, nodes, items, caption }) {
  if (kind === "box-model") {
    return (
      <figure className="not-prose mb-6">
        {title ? (
          <figcaption className="nb-display mb-3 text-sm font-bold text-foreground">
            {title}
          </figcaption>
        ) : null}
        <div className="overflow-x-auto rounded-md border-2 border-border bg-muted-bg p-4 shadow-[4px_4px_0_var(--border)]">
          <div className="mx-auto max-w-md border-2 border-dashed border-border bg-accent-pink/40 p-3">
            <p className="mb-2 text-center text-[11px] font-extrabold uppercase tracking-wide text-on-accent">
              Margin
            </p>
            <div className="border-2 border-border bg-accent-orange/50 p-3">
              <p className="mb-2 text-center text-[11px] font-extrabold uppercase tracking-wide text-on-accent">
                Border
              </p>
              <div className="border-2 border-border bg-accent-cyan/60 p-3">
                <p className="mb-2 text-center text-[11px] font-extrabold uppercase tracking-wide text-on-accent">
                  Padding
                </p>
                <div className="border-2 border-border bg-accent-soft px-4 py-6 text-center">
                  <p className="text-sm font-extrabold text-on-accent">Content</p>
                  <p className="mt-1 text-xs font-semibold text-on-accent opacity-80">
                    width × height
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        {caption ? (
          <p className="mt-2 text-xs font-semibold text-muted">{caption}</p>
        ) : null}
      </figure>
    );
  }

  if (kind === "flow") {
    const list = steps || [];
    return (
      <figure className="not-prose mb-6">
        {title ? (
          <figcaption className="nb-display mb-3 text-sm font-bold text-foreground">
            {title}
          </figcaption>
        ) : null}
        <ol className="space-y-2">
          {list.map((step, index) => (
            <li
              key={`${step}-${index}`}
              className="flex items-stretch gap-2"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center border-2 border-border bg-accent-soft text-sm font-extrabold text-on-accent shadow-[2px_2px_0_var(--border)]">
                {index + 1}
              </span>
              <span className="flex flex-1 items-center border-2 border-border bg-surface px-3 py-2 text-sm font-semibold text-foreground shadow-[2px_2px_0_var(--border)]">
                {step}
              </span>
            </li>
          ))}
        </ol>
        {caption ? (
          <p className="mt-2 text-xs font-semibold text-muted">{caption}</p>
        ) : null}
      </figure>
    );
  }

  if (kind === "tree") {
    const list = nodes || [];
    return (
      <figure className="not-prose mb-6">
        {title ? (
          <figcaption className="nb-display mb-3 text-sm font-bold text-foreground">
            {title}
          </figcaption>
        ) : null}
        <ul className="space-y-2 rounded-md border-2 border-border bg-surface p-4 shadow-[4px_4px_0_var(--border)]">
          {list.map((node) => (
            <li
              key={node.label}
              className="border-2 border-border bg-muted-bg px-3 py-2 text-sm font-semibold text-foreground"
              style={{ marginLeft: `${(node.level || 0) * 1.25}rem` }}
            >
              <span className="font-mono text-xs font-bold text-muted">
                {node.kind || "node"}
              </span>
              <span className="ml-2">{node.label}</span>
            </li>
          ))}
        </ul>
        {caption ? (
          <p className="mt-2 text-xs font-semibold text-muted">{caption}</p>
        ) : null}
      </figure>
    );
  }

  if (kind === "lifecycle") {
    const list = items || steps || [];
    return (
      <figure className="not-prose mb-6">
        {title ? (
          <figcaption className="nb-display mb-3 text-sm font-bold text-foreground">
            {title}
          </figcaption>
        ) : null}
        <div className="grid gap-2 sm:grid-cols-3">
          {list.map((item, index) => (
            <div
              key={`${item}-${index}`}
              className="border-2 border-border bg-accent-soft p-3 text-center shadow-[3px_3px_0_var(--border)]"
            >
              <p className="text-[10px] font-extrabold uppercase tracking-wide text-on-accent opacity-70">
                Phase {index + 1}
              </p>
              <p className="mt-1 text-sm font-bold text-on-accent">{item}</p>
            </div>
          ))}
        </div>
        {caption ? (
          <p className="mt-2 text-xs font-semibold text-muted">{caption}</p>
        ) : null}
      </figure>
    );
  }

  if (kind === "compare-labels") {
    return (
      <figure className="not-prose mb-6 grid gap-3 sm:grid-cols-2">
        {(items || []).map((item) => (
          <div
            key={item.label}
            className="border-2 border-border bg-surface p-3 shadow-[3px_3px_0_var(--border)]"
          >
            <p className="nb-badge mb-2 bg-accent-cyan">{item.label}</p>
            <p className="text-sm font-semibold text-muted">{item.text}</p>
          </div>
        ))}
        {caption ? (
          <p className="mt-1 text-xs font-semibold text-muted sm:col-span-2">
            {caption}
          </p>
        ) : null}
      </figure>
    );
  }

  if (kind === "folder-tree") {
    const list = nodes || [];
    return (
      <figure className="not-prose mb-6">
        {title ? (
          <figcaption className="nb-display mb-3 text-sm font-bold text-foreground">
            {title}
          </figcaption>
        ) : null}
        <div className="overflow-x-auto rounded-md border-2 border-border bg-surface p-4 font-mono shadow-[4px_4px_0_var(--border)]">
          <ul className="space-y-1.5">
            {list.map((node, index) => {
              const isFolder = node.kind === "folder";
              const isRoot = node.kind === "root";
              const badgeClass = isRoot
                ? "bg-accent-soft"
                : isFolder
                  ? "bg-accent-cyan"
                  : "bg-accent-lime";
              return (
                <li
                  key={`${node.label}-${index}`}
                  className="flex items-center gap-2 text-sm font-semibold text-foreground"
                  style={{ paddingLeft: `${(node.level || 0) * 1.15}rem` }}
                >
                  <span
                    className={`nb-badge shrink-0 ${badgeClass}`}
                    style={{ fontSize: "10px" }}
                  >
                    {isRoot || isFolder ? "folder" : "file"}
                  </span>
                  <span className={isFolder || isRoot ? "font-extrabold" : ""}>
                    {node.label}
                  </span>
                  {node.note ? (
                    <span className="text-xs font-medium text-muted">
                      — {node.note}
                    </span>
                  ) : null}
                </li>
              );
            })}
          </ul>
        </div>
        {caption ? (
          <p className="mt-2 text-xs font-semibold text-muted">{caption}</p>
        ) : null}
      </figure>
    );
  }

  return null;
}
