import CodeViewer from "@/components/CodeViewer";
import CssVisualExample from "@/components/CssVisualExample";
import DocDiagram from "@/components/DocDiagram";
import HardLink from "@/components/HardLink";
import { slugifyHeading } from "@/lib/docStructure";

export default function DocContent({ blocks = [] }) {
  return (
    <div className="docs-prose">
      {blocks.map((block, index) => {
        const key = `${block.type}-${index}`;

        if (block.type === "heading") {
          const id = slugifyHeading(block.text);
          return (
            <h2 key={key} id={id}>
              {block.text}
            </h2>
          );
        }

        if (block.type === "subheading") {
          const id = slugifyHeading(block.text);
          return (
            <h3 key={key} id={id}>
              {block.text}
            </h3>
          );
        }

        if (block.type === "paragraph") {
          return <p key={key}>{block.text}</p>;
        }

        if (block.type === "list") {
          return (
            <ul key={key}>
              {(block.items || []).map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          );
        }

        if (block.type === "ordered-list") {
          return (
            <ol key={key}>
              {(block.items || []).map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ol>
          );
        }

        if (block.type === "callout") {
          const tone =
            block.tone === "warning"
              ? "nb-note nb-note-warning"
              : block.tone === "tip"
                ? "nb-note nb-note-info"
                : "nb-note nb-note-info";
          return (
            <div key={key} className={`mb-4 ${tone}`}>
              {block.title ? (
                <p className="mb-1 font-extrabold text-foreground">{block.title}</p>
              ) : null}
              {block.text}
            </div>
          );
        }

        if (block.type === "code") {
          return (
            <div key={key} className="mb-5 not-prose">
              {block.caption ? (
                <p className="mb-2 text-xs font-bold uppercase tracking-wide text-muted">
                  {block.caption}
                </p>
              ) : null}
              <CodeViewer
                fileName={block.fileName || "example.js"}
                language={block.language || "javascript"}
                code={block.code || ""}
                copyLabel="Copy"
              />
              {block.explain ? (
                <p className="mt-2 text-sm font-medium leading-relaxed text-muted">
                  {block.explain}
                </p>
              ) : null}
            </div>
          );
        }

        if (block.type === "table") {
          const headers = block.headers || [];
          const rows = block.rows || [];
          return (
            <div key={key} className="nb-table-wrap not-prose">
              <table className="nb-table">
                <thead>
                  <tr>
                    {headers.map((header) => (
                      <th key={header}>{header}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {rows.map((row) => (
                    <tr key={row.join("|")}>
                      {row.map((cell, cellIndex) => (
                        <td key={`${cell}-${cellIndex}`}>{cell}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          );
        }

        if (block.type === "css-example") {
          return <CssVisualExample key={key} id={block.id} showMeta={block.showMeta !== false} />;
        }

        if (block.type === "css-gallery") {
          return (
            <div key={key} className="not-prose mb-6 space-y-8">
              {(block.ids || []).map((id) => (
                <CssVisualExample key={id} id={id} />
              ))}
            </div>
          );
        }

        if (block.type === "diagram") {
          return (
            <DocDiagram
              key={key}
              kind={block.kind}
              title={block.title}
              steps={block.steps}
              nodes={block.nodes}
              items={block.items}
              caption={block.caption}
            />
          );
        }

        if (block.type === "related") {
          return (
            <div key={key} className="not-prose mb-5">
              <h2 id="related-topics" className="nb-display mb-3 text-2xl font-bold tracking-tight text-foreground">
                Related topics
              </h2>
              <div className="flex flex-wrap gap-2">
                {(block.links || []).map((link) => (
                  <HardLink key={link.href} href={link.href} className="nb-btn px-3 py-2 text-xs">
                    {link.label}
                  </HardLink>
                ))}
              </div>
            </div>
          );
        }

        if (block.type === "qa") {
          return (
            <div key={key} className="nb-card nb-fill-primary mb-5 p-4">
              <p className="mb-2 font-bold">Q: {block.question}</p>
              <p className="text-sm font-medium leading-relaxed opacity-85">
                A: {block.answer}
              </p>
            </div>
          );
        }

        return null;
      })}
    </div>
  );
}
