import Link from "next/link";

export default function NotFound() {
  return (
    <div className="nb-pad mx-auto flex min-h-[60vh] max-w-xl flex-col items-center justify-center text-center">
      <span className="nb-badge mb-4 bg-accent-orange">404</span>
      <div className="nb-card w-full p-8">
        <h1 className="nb-display text-3xl font-bold tracking-tight text-foreground">
          Page not found
        </h1>
        <p className="mt-3 text-sm font-medium text-muted">
          The page you requested is not in RN Docs. Try Practical Examples or search
          with Ctrl + K.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link
            href="/examples"
            className="nb-btn nb-btn-primary px-4 py-2 text-sm"
          >
            Practical Examples
          </Link>
          <Link href="/" className="nb-btn nb-btn-cyan px-4 py-2 text-sm">
            Home
          </Link>
        </div>
      </div>
    </div>
  );
}
