"use client";

export default function CodeTabs({ files = [], activePath, onChange }) {
  if (!files.length) return null;

  return (
    <div className="mb-3 flex gap-2 overflow-x-auto pb-1 scrollbar-thin">
      {files.map((file) => {
        const active = file.path === activePath;
        const name = file.path.split("/").pop();
        return (
          <button
            key={file.path}
            type="button"
            onClick={() => onChange(file.path)}
            className={`shrink-0 rounded-md border-2 border-border px-3 py-1.5 font-mono text-xs font-bold transition ${
              active
                ? "bg-accent-soft text-on-accent shadow-[3px_3px_0_var(--border)]"
                : "bg-surface text-foreground hover:translate-x-[-1px] hover:translate-y-[-1px] hover:shadow-[3px_3px_0_var(--border)]"
            }`}
            title={file.path}
          >
            {name}
          </button>
        );
      })}
    </div>
  );
}
