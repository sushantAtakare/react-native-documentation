import { notFound } from "next/navigation";
import { Suspense } from "react";
import MachineCodingLayout from "@/components/MachineCodingLayout";
import { assignments, getAssignmentBySlug } from "@/content/assignments";

export function generateStaticParams() {
  return assignments.map((assignment) => ({ slug: assignment.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const assignment = getAssignmentBySlug(slug);
  if (!assignment) {
    return { title: "Example not found" };
  }
  return {
    title: assignment.title,
    description: assignment.description,
  };
}

async function ExampleContent({ params }) {
  const { slug } = await params;
  const assignment = getAssignmentBySlug(slug);
  if (!assignment) notFound();

  return <MachineCodingLayout key={slug} assignment={assignment} />;
}

export default function ExamplePage({ params }) {
  return (
    <Suspense
      fallback={
        <div className="nb-pad py-10 text-sm text-muted">Loading example...</div>
      }
    >
      <ExampleContent params={params} />
    </Suspense>
  );
}
