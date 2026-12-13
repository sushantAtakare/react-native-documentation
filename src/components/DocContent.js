import CodeViewer from "@/components/CodeViewer";
import CssVisualExample from "@/components/CssVisualExample";

export default function DocContent({ blocks = [] }) {
  return (
    <div className="docs-prose">
      {blocks.map((block, index) => {
        const key = `${block.type}-${index}`;

        if (block.type === "heading") {
          return <h2 key={key}>{block.text}</h2>;
        }

        if (block.type === "subheading") {
          return <h3 key={key}>{block.text}</h3>;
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

        if (block.type === "callout") {
          const tone =
            block.tone === "warning" ? "nb-note nb-note-warning" : "nb-note nb-note-info";
          return (
            <div key={key} className={`mb-4 ${tone}`}>
              {block.text}
            </div>
          );
        }

        if (block.type === "code") {
          return (
            <div key={key} className="mb-5 not-prose">
              <CodeViewer
                fileName={block.fileName || "example.js"}
                language={block.language || "javascript"}
                code={block.code || ""}
                copyLabel="Copy"
              />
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
          return <CssVisualExample key={key} id={block.id} />;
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
