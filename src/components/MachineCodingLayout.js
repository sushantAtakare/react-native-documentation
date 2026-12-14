"use client";

import { useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import HardLink from "@/components/HardLink";
import {
  ChevronLeft,
  ChevronRight,
  Clock3,
  Files,
  ListTree,
  Menu,
  X,
} from "lucide-react";
import CodeTabs from "@/components/CodeTabs";
import CodeViewer from "@/components/CodeViewer";
import CopyButton from "@/components/CopyButton";
import RightTOC from "@/components/RightTOC";
import StepNavigation from "@/components/StepNavigation";
import { assignments, getAssignmentFilesBundle } from "@/content/assignments";

export default function MachineCodingLayout({ assignment }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [mobileSidebar, setMobileSidebar] = useState(false);

  const steps = useMemo(() => assignment.steps || [], [assignment.steps]);
  const files = useMemo(() => assignment.files || [], [assignment.files]);

  const fileFromQuery = searchParams.get("file");
  const stepFromQuery = searchParams.get("step");

  const initialFilePath =
    fileFromQuery && files.some((file) => file.path === fileFromQuery)
      ? fileFromQuery
      : files[0]?.path || "";

  const initialStepId = (() => {
    if (stepFromQuery && steps.some((step) => step.id === stepFromQuery)) {
      return stepFromQuery;
    }
    const matchingStep = steps.find((step) => step.filePath === initialFilePath);
    return matchingStep?.id || steps[0]?.id;
  })();

  const [activeStepId, setActiveStepId] = useState(initialStepId);
  const [activeFilePath, setActiveFilePath] = useState(initialFilePath);

  const activeStep = useMemo(
    () => steps.find((step) => step.id === activeStepId) || steps[0],
    [steps, activeStepId],
  );

  const activeFile = useMemo(() => {
    const fromStep =
      activeStep?.type === "code" && activeStep.filePath
        ? files.find((file) => file.path === activeStep.filePath)
        : null;
    return (
      fromStep ||
      files.find((file) => file.path === activeFilePath) ||
      files[0] ||
      null
    );
  }, [activeStep, files, activeFilePath]);

  const stepIndex = steps.findIndex((step) => step.id === activeStep?.id);
  const prevStep = stepIndex > 0 ? steps[stepIndex - 1] : null;
  const nextStep =
    stepIndex >= 0 && stepIndex < steps.length - 1 ? steps[stepIndex + 1] : null;

  const allFilesBundle = useMemo(
    () => getAssignmentFilesBundle(assignment),
    [assignment],
  );

  function selectStep(stepId) {
    setActiveStepId(stepId);
    setMobileSidebar(false);
    const step = steps.find((item) => item.id === stepId);
    if (step?.type === "code" && step.filePath) {
      setActiveFilePath(step.filePath);
    }
  }

  function selectFile(path) {
    setActiveFilePath(path);
    const matchingStep = steps.find((step) => step.filePath === path);
    if (matchingStep) setActiveStepId(matchingStep.id);
  }

  return (
    <div className="nb-shell grid grid-cols-1 gap-0 lg:grid-cols-[var(--sidebar-width)_minmax(0,1fr)] xl:grid-cols-[var(--sidebar-width)_minmax(0,1fr)_var(--toc-width)]">
      <aside className="nb-docs-sidebar border-r-2 border-border bg-sidebar">
        <div className="sticky top-16 max-h-[calc(100vh-64px)] overflow-y-auto p-4 scrollbar-thin">
          <p className="nb-badge mb-3 bg-accent-soft">
            Examples
          </p>
          <div className="mb-5 space-y-1.5">
            {assignments.map((item) => (
              <HardLink
                key={item.slug}
                href={`/examples/${item.slug}`}
                className={`nb-sidebar-link ${
                  item.slug === assignment.slug ? "nb-sidebar-link-active" : ""
                }`}
              >
                {item.shortTitle || item.title}
              </HardLink>
            ))}
          </div>

          <p className="nb-badge mb-3 bg-accent-cyan">Steps</p>
          <StepNavigation
            steps={steps}
            activeStepId={activeStep?.id}
            onSelect={selectStep}
          />

          <p className="nb-badge mb-3 mt-6 bg-accent-pink">
            Files
          </p>
          <div className="space-y-1.5">
            {files.map((file) => (
              <button
                key={file.path}
                type="button"
                onClick={() => selectFile(file.path)}
                className={`nb-sidebar-link truncate font-mono text-xs ${
                  file.path === activeFile?.path ? "nb-sidebar-link-active" : ""
                }`}
              >
                {file.path}
              </button>
            ))}
          </div>
        </div>
      </aside>

      <div className="nb-pad min-w-0 py-6 lg:px-8 xl:px-10">
        <div className="nb-mobile-only mb-4 w-full items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => setMobileSidebar(true)}
            className="nb-btn px-3 py-2 text-sm"
          >
            <Menu className="h-4 w-4" />
            Steps & files
          </button>
          <button
            type="button"
            onClick={() => {
              const base = window.location.pathname.startsWith(
                "/react-native-documentation",
              )
                ? "/react-native-documentation"
                : "";
              window.location.assign(`${base}/examples/`);
            }}
            className="nb-btn nb-btn-lime px-3 py-2 text-xs"
          >
            All examples
          </button>
        </div>

        <div className="nb-card mb-6 bg-surface p-5">
          <h1 className="nb-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            {assignment.title}
          </h1>
          <p className="mt-3 max-w-3xl text-sm font-medium leading-relaxed text-muted">
            {assignment.overview || assignment.description}
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-3 text-xs font-bold uppercase tracking-wide text-foreground">
            <span className="nb-badge bg-accent-soft text-foreground">
              {assignment.difficulty}
            </span>
            <span className="inline-flex items-center gap-1">
              <Clock3 className="h-3.5 w-3.5" />
              {assignment.estimatedTime}
            </span>
            <span className="inline-flex items-center gap-1">
              <Files className="h-3.5 w-3.5" />
              {files.length} files
            </span>
            <span className="inline-flex items-center gap-1">
              <ListTree className="h-3.5 w-3.5" />
              {steps.length} steps
            </span>
            <CopyButton
              text={allFilesBundle}
              label="Copy All Files"
              successLabel="Copied!"
            />
          </div>

          {(assignment.notes || []).length ? (
            <div className="mt-4 space-y-2">
              {assignment.notes.map((note) => (
                <div key={note} className="nb-note nb-note-warning">
                  {note}
                </div>
              ))}
            </div>
          ) : null}
        </div>

        <section className="nb-card mb-8 bg-surface p-5">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <h2 className="nb-display text-2xl font-bold tracking-tight">
              Step {stepIndex + 1} — {activeStep?.title}
            </h2>
            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={!prevStep}
                onClick={() => prevStep && selectStep(prevStep.id)}
                className="nb-btn px-2.5 py-1.5 text-xs disabled:opacity-40"
              >
                <ChevronLeft className="h-3.5 w-3.5" />
                Prev
              </button>
              <button
                type="button"
                disabled={!nextStep}
                onClick={() => nextStep && selectStep(nextStep.id)}
                className="nb-btn nb-btn-primary px-2.5 py-1.5 text-xs disabled:opacity-40"
              >
                Next
                <ChevronRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          {activeStep?.description ? (
            <p className="mb-4 text-sm font-medium leading-relaxed text-muted">
              {activeStep.description}
            </p>
          ) : null}

          {activeStep?.type === "commands" ? (
            <CodeViewer
              fileName="terminal"
              language="bash"
              code={(activeStep.commands || []).join("\n")}
              copyLabel="Copy"
            />
          ) : null}

          {activeStep?.type === "structure" ? (
            <CodeViewer
              fileName="folder-structure"
              language="text"
              code={activeStep.structure || assignment.folderStructure || ""}
            />
          ) : null}

          {activeStep?.type === "checklist" ? (
            <ul className="nb-card space-y-2 bg-accent-lime p-4">
              {(activeStep.checklist || []).map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2 text-sm font-semibold text-foreground"
                >
                  <span className="mt-1 h-3 w-3 shrink-0 border-2 border-border bg-accent-soft" />
                  {item}
                </li>
              ))}
            </ul>
          ) : null}

          {activeStep?.type === "code" || (!activeStep?.type && activeFile) ? (
            <div>
              <CodeTabs
                files={files}
                activePath={activeFile?.path}
                onChange={selectFile}
              />
              {activeFile ? (
                <CodeViewer
                  fileName={activeFile.path}
                  language={activeFile.language || "javascript"}
                  code={activeFile.code}
                  copyLabel="Copy"
                />
              ) : null}
            </div>
          ) : null}
        </section>

        <section className="nb-card docs-prose bg-surface p-5">
          <h2>Requirements</h2>
          <ul>
            {(assignment.requirements || []).map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>

          <h2>Prerequisites</h2>
          <ul>
            {(assignment.prerequisites || []).map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>

          <h2>Expected behavior</h2>
          <ul>
            {(assignment.expectedBehavior || []).map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>

          <h2>Common errors</h2>
          <ul>
            {(assignment.commonErrors || []).map((item) => (
              <li key={item.problem}>
                <strong className="text-foreground">{item.problem}:</strong>{" "}
                {item.solution}
              </li>
            ))}
          </ul>
        </section>
      </div>

      <div className="hidden border-l-2 border-border bg-sidebar px-3 py-6 xl:block xl:px-4">
        <RightTOC
          assignment={assignment}
          activeStep={activeStep}
          activeFilePath={activeFile?.path}
          onSelectStep={selectStep}
          onSelectFile={selectFile}
        />
      </div>

      {mobileSidebar ? (
        <div className="nb-mobile-only fixed inset-0 z-50">
          <button
            type="button"
            className="absolute inset-0 bg-black/50"
            aria-label="Close sidebar"
            onClick={() => setMobileSidebar(false)}
          />
          <div className="absolute inset-y-0 left-0 w-[86%] max-w-sm overflow-y-auto border-r-2 border-border bg-surface p-4 shadow-[8px_0_0_var(--border)]">
            <div className="mb-4 flex items-center justify-between">
              <p className="nb-display font-bold">Example navigation</p>
              <button
                type="button"
                onClick={() => setMobileSidebar(false)}
                className="nb-btn h-9 w-9"
                aria-label="Close"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <p className="nb-badge mb-2 bg-accent-soft">
              Examples
            </p>
            <div className="mb-4 space-y-1.5">
              {assignments.map((item) => (
                <HardLink
                  key={item.slug}
                  href={`/examples/${item.slug}`}
                  onClick={() => setMobileSidebar(false)}
                  className={`nb-sidebar-link ${
                    item.slug === assignment.slug ? "nb-sidebar-link-active" : ""
                  }`}
                >
                  {item.shortTitle || item.title}
                </HardLink>
              ))}
            </div>
            <p className="nb-badge mb-2 bg-accent-cyan">Steps</p>
            <StepNavigation
              steps={steps}
              activeStepId={activeStep?.id}
              onSelect={selectStep}
            />
          </div>
        </div>
      ) : null}
    </div>
  );
}
