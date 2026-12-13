"use client";

export default function StepNavigation({
  steps = [],
  activeStepId,
  onSelect,
}) {
  return (
    <div className="space-y-1.5">
      {steps.map((step, index) => {
        const active = step.id === activeStepId;

        return (
          <button
            key={step.id}
            type="button"
            onClick={() => onSelect(step.id)}
            className={`nb-sidebar-link flex items-start gap-2 ${
              active ? "nb-sidebar-link-active" : ""
            }`}
          >
            <span
              className={`mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center border-2 border-border text-[11px] font-bold ${
                active ? "bg-accent-soft text-foreground" : "bg-surface"
              }`}
            >
              {index + 1}
            </span>
            <span className="min-w-0">
              <span className="block leading-5">{step.title}</span>
              {step.filePath ? (
                <span className="mt-0.5 block truncate font-mono text-[11px] opacity-80">
                  {step.filePath.split("/").pop()}
                </span>
              ) : null}
            </span>
          </button>
        );
      })}
    </div>
  );
}
