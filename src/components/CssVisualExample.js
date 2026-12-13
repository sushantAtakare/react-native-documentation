"use client";

import CodeViewer from "@/components/CodeViewer";
import { getCssExample } from "@/content/css-examples";

/**
 * Renders a CSS example from the shared registry:
 * 1) live preview styled only by example.css
 * 2) copyable CSS (exact same string)
 * 3) optional HTML markup with its own Copy button
 * 4) property table + explanation
 */
export default function CssVisualExample({ id, showMeta = true }) {
  const example = getCssExample(id);

  if (!example) {
    return (
      <div className="nb-note nb-note-warning not-prose mb-4">
        Unknown CSS example: {id}
      </div>
    );
  }

  return (
    <div className="not-prose mb-6 space-y-5">
      <style dangerouslySetInnerHTML={{ __html: example.css }} />

      {showMeta ? (
        <>
          <h2 className="nb-display text-2xl font-bold tracking-tight text-foreground">
            Live visual result
          </h2>
          <p className="text-sm font-medium leading-relaxed text-muted">
            This preview is styled only by the CSS below. What you see is what
            the copied source produces when the class is applied.
          </p>
        </>
      ) : null}

      <div className="css-example-stage" aria-label={`${example.title} live preview`}>
        {example.innerHtml ? (
          <div
            className={example.className}
            dangerouslySetInnerHTML={{ __html: example.innerHtml }}
          />
        ) : (
          <div className={example.className}>{example.label}</div>
        )}
      </div>

      <div>
        <h2 className="nb-display mb-3 text-2xl font-bold tracking-tight text-foreground">
          Complete CSS source
        </h2>
        <CodeViewer
          fileName={example.fileName}
          language="css"
          code={example.css}
          copyLabel="Copy"
        />
      </div>

      {example.html ? (
        <div>
          <h2 className="nb-display mb-3 text-2xl font-bold tracking-tight text-foreground">
            HTML markup
          </h2>
          <p className="mb-3 text-sm font-medium leading-relaxed text-muted">
            Apply the class from the CSS above to an element like this:
          </p>
          <CodeViewer
            fileName={example.htmlFileName || "example.html"}
            language="html"
            code={example.html}
            copyLabel="Copy"
          />
        </div>
      ) : null}

      <div className="nb-note nb-note-info">
        Colours use CSS variables from this site&apos;s theme, with hex
        fallbacks so the same rules still render if you paste them into another
        project.
      </div>

      {example.properties?.length ? (
        <div>
          <h2 className="nb-display mb-3 text-2xl font-bold tracking-tight text-foreground">
            Property reference
          </h2>
          <div className="nb-table-wrap">
            <table className="nb-table">
              <thead>
                <tr>
                  <th>CSS property</th>
                  <th>Explanation</th>
                </tr>
              </thead>
              <tbody>
                {example.properties.map(([property, explanation]) => (
                  <tr key={property}>
                    <td>{property}</td>
                    <td>{explanation}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : null}

      {example.explanation ? (
        <div>
          <h2 className="nb-display mb-3 text-2xl font-bold tracking-tight text-foreground">
            How it works
          </h2>
          <p className="text-sm font-medium leading-relaxed text-muted">
            {example.explanation}
          </p>
        </div>
      ) : null}

      {example.tips?.length ? (
        <div>
          <h3 className="nb-display mb-2 text-lg font-bold text-foreground">
            Try this
          </h3>
          <ul className="list-disc space-y-1 pl-5 text-sm font-medium leading-relaxed text-muted">
            {example.tips.map((tip) => (
              <li key={tip}>{tip}</li>
            ))}
          </ul>
        </div>
      ) : null}
    </div>
  );
}
