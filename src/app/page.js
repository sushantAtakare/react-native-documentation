import { ArrowRight, BookOpen, Layers } from "lucide-react";
import HardLink from "@/components/HardLink";
import HomeSearch from "@/components/HomeSearch";
import { DOC_CATEGORIES } from "@/lib/navigation";

const QUICK_LINKS = [
  { label: "FlatList", href: "/docs/react-native/flatlist" },
  { label: "TextInput", href: "/docs/react-native/textinput" },
  { label: "useEffect", href: "/docs/hooks/useeffect" },
  { label: "Fetch API", href: "/docs/api-reference/fetch" },
  { label: "Box Styling (CSS)", href: "/docs/css/styled-box" },
  { label: "React Components", href: "/docs/react-fundamentals/components" },
  { label: "Async JavaScript", href: "/docs/javascript/promises" },
  { label: "Navigation Q&A", href: "/docs/developer-qa/navigation" },
];

export default function HomePage() {
  return (
    <div>
      <section className="border-b-2 border-border bg-accent-soft">
        <div className="nb-content nb-pad py-14 sm:py-20">
          <span className="nb-badge mb-4 bg-accent-cyan">Documentation</span>
          <h1 className="nb-display max-w-3xl text-4xl font-bold tracking-tight text-foreground sm:text-6xl">
            React Native Documentation
          </h1>
          <p className="mt-4 max-w-2xl text-base font-medium leading-relaxed text-muted sm:text-lg">
            Technical references for React Native components, React, JavaScript,
            Hooks, CSS, API integration, and developer Q&amp;A — written for
            day-to-day implementation work.
          </p>
          <div className="mt-8">
            <HomeSearch />
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <HardLink
              href="/docs/react-native"
              className="nb-btn nb-btn-primary px-5 py-3 text-sm"
            >
              Browse React Native docs
              <ArrowRight className="h-4 w-4" />
            </HardLink>
            <HardLink
              href="/docs/api-reference"
              className="nb-btn nb-btn-soft px-5 py-3 text-sm"
            >
              API reference
            </HardLink>
          </div>
        </div>
      </section>

      <section className="nb-shell nb-pad py-10">
        <div className="mb-6 flex items-end justify-between gap-3">
          <div>
            <h2 className="nb-display text-3xl font-bold tracking-tight">
              Documentation categories
            </h2>
            <p className="mt-2 max-w-2xl text-sm font-medium text-muted">
              Start with the reference that matches the problem you are solving.
            </p>
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {DOC_CATEGORIES.map((category) => (
            <HardLink
              key={category.href}
              href={category.href}
              className={`nb-card nb-card-hover ${category.tone} block p-5`}
            >
              <BookOpen className="mb-3 h-5 w-5" />
              <h3 className="nb-display text-xl font-bold">{category.title}</h3>
              <p className="mt-2 text-sm font-medium opacity-85">
                {category.description}
              </p>
            </HardLink>
          ))}
        </div>
      </section>

      <section className="nb-shell nb-pad pb-10">
        <div className="nb-card p-5 sm:p-6">
          <div className="mb-4 flex items-center gap-2">
            <Layers className="h-5 w-5" />
            <h2 className="nb-display text-2xl font-bold tracking-tight">
              Useful references
            </h2>
          </div>
          <p className="mb-4 text-sm font-medium text-muted">
            Jump straight into frequently used topics.
          </p>
          <div className="flex flex-wrap gap-2">
            {QUICK_LINKS.map((link) => (
              <HardLink
                key={link.href}
                href={link.href}
                className="nb-btn px-3 py-2 text-xs"
              >
                {link.label}
              </HardLink>
            ))}
          </div>
        </div>
      </section>

      <section className="nb-shell nb-pad border-t-2 border-border py-10 pb-16">
        <div className="nb-card p-5 sm:p-6">
          <p className="nb-badge mb-3 bg-muted-bg">Supporting resources</p>
          <h2 className="nb-display text-2xl font-bold tracking-tight">
            Practical Examples
          </h2>
          <p className="mt-2 max-w-2xl text-sm font-medium leading-relaxed text-muted">
            Optional implementation walkthroughs with full copy-paste React Native
            source. Useful after you have the core documentation context.
          </p>
          <HardLink
            href="/examples"
            className="nb-btn mt-5 inline-flex px-4 py-2.5 text-sm"
          >
            Browse practical examples
            <ArrowRight className="h-4 w-4" />
          </HardLink>
        </div>
      </section>
    </div>
  );
}
