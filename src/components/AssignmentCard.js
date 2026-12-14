import { ArrowRight, Clock3, Files } from "lucide-react";
import HardLink from "@/components/HardLink";

const difficultyColor = {
  Beginner: "bg-accent-cyan",
  Intermediate: "bg-accent-soft",
  Advanced: "bg-accent-pink",
};

export default function AssignmentCard({ assignment }) {
  const fileCount = assignment.files?.length || 0;
  const tone = difficultyColor[assignment.difficulty] || "bg-accent-lime";

  return (
    <HardLink
      href={`/examples/${assignment.slug}`}
      className="nb-card nb-card-hover group block p-5"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="mb-3 flex flex-wrap items-center gap-2">
            <span className={`nb-badge ${tone}`}>{assignment.difficulty}</span>
            <span className="nb-badge bg-muted-bg text-foreground">
              {assignment.category}
            </span>
          </div>
          <h3 className="nb-display text-xl font-bold tracking-tight text-foreground">
            {assignment.title}
          </h3>
          <p className="mt-2 max-w-3xl text-sm font-medium leading-relaxed text-muted">
            {assignment.description}
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-4 text-xs font-bold uppercase tracking-wide text-foreground">
            <span className="inline-flex items-center gap-1">
              <Clock3 className="h-3.5 w-3.5" />
              {assignment.estimatedTime}
            </span>
            <span className="inline-flex items-center gap-1">
              <Files className="h-3.5 w-3.5" />
              {fileCount} files
            </span>
            <span>{assignment.steps?.length || 0} steps</span>
          </div>
        </div>
        <span className="nb-btn nb-btn-soft px-3 py-2 text-xs">
          Open
          <ArrowRight className="h-4 w-4" />
        </span>
      </div>
    </HardLink>
  );
}
