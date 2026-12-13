"use client";

import { Check } from "lucide-react";

export default function RightTOC({
  assignment,
  activeStep,
  activeFilePath,
  onSelectStep,
  onSelectFile,
}) {
  const files = assignment.files || [];
  const steps = assignment.steps || [];

  return (
    <aside className="hidden xl:block">
      <div className="sticky top-[80px] max-h-[calc(100vh-96px)] space-y-4 overflow-y-auto pr-1 scrollbar-thin">
        <section className="nb-card nb-fill-primary p-3">
          <h2 className="mb-2 text-xs font-extrabold uppercase tracking-wide">
            On this page
          </h2>
          <p className="text-sm font-bold">{activeStep?.title || "Overview"}</p>
          <p className="mt-1 text-xs font-semibold opacity-75">
            Step {(steps.findIndex((step) => step.id === activeStep?.id) || 0) + 1}{" "}
            of {steps.length}
          </p>
        </section>

        <section className="nb-card p-3">
          <h2 className="mb-2 text-xs font-extrabold uppercase tracking-wide text-foreground">
            Steps
          </h2>
          <ul className="space-y-1">
            {steps.map((step, index) => (
              <li key={step.id}>
                <button
                  type="button"
                  onClick={() => onSelectStep(step.id)}
                  className={`block w-full truncate rounded-md border-2 px-2 py-1 text-left text-xs font-semibold transition ${
                    step.id === activeStep?.id
                      ? "border-border bg-accent-cyan text-on-accent shadow-[2px_2px_0_var(--border)]"
                      : "border-transparent text-muted hover:border-border hover:bg-muted-bg hover:text-foreground"
                  }`}
                >
                  {index + 1}. {step.title}
                </button>
              </li>
            ))}
          </ul>
        </section>

        <section className="nb-card p-3">
          <h2 className="mb-2 text-xs font-extrabold uppercase tracking-wide text-foreground">
            File checklist
          </h2>
          <ul className="space-y-1">
            {files.map((file) => {
              const active = file.path === activeFilePath;
              return (
                <li key={file.path}>
                  <button
                    type="button"
                    onClick={() => onSelectFile(file.path)}
                    className={`flex w-full items-center gap-2 rounded-md border-2 px-2 py-1.5 text-left text-xs font-semibold transition ${
                      active
                        ? "border-border bg-accent-lime text-on-accent shadow-[2px_2px_0_var(--border)]"
                        : "border-transparent text-muted hover:border-border hover:bg-muted-bg hover:text-foreground"
                    }`}
                  >
                    <Check className={`h-3.5 w-3.5 ${active ? "opacity-100" : "opacity-30"}`} />
                    <span className="truncate font-mono">{file.path.split("/").pop()}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </section>

        <section className="nb-card p-3">
          <h2 className="mb-2 text-xs font-extrabold uppercase tracking-wide text-foreground">
            Dependencies
          </h2>
          <ul className="space-y-1.5">
            {(assignment.packages || []).map((pkg) => (
              <li
                key={pkg}
                className="rounded-md border-2 border-border bg-accent-pink px-2 py-1 font-mono text-[11px] font-bold text-on-accent shadow-[2px_2px_0_var(--border)]"
              >
                {pkg}
              </li>
            ))}
            {!(assignment.packages || []).length ? (
              <li className="text-xs font-semibold text-muted">No extra packages</li>
            ) : null}
          </ul>
        </section>
      </div>
    </aside>
  );
}
