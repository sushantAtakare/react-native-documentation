const KEYWORDS = new Set([
  "import",
  "from",
  "export",
  "default",
  "const",
  "let",
  "var",
  "function",
  "return",
  "if",
  "else",
  "switch",
  "case",
  "break",
  "continue",
  "for",
  "while",
  "do",
  "try",
  "catch",
  "finally",
  "throw",
  "new",
  "class",
  "extends",
  "async",
  "await",
  "typeof",
  "instanceof",
  "in",
  "of",
  "true",
  "false",
  "null",
  "undefined",
  "this",
  "super",
  "static",
  "get",
  "set",
  "yield",
  "delete",
  "void",
  "with",
  "debugger",
]);

const OPERATORS = new Set([
  "+",
  "-",
  "*",
  "/",
  "%",
  "=",
  "!",
  "?",
  ":",
  "&",
  "|",
  "^",
  "~",
  "<",
  ">",
]);

function escapeHtml(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

function tokenizeLine(line) {
  const tokens = [];
  let i = 0;

  while (i < line.length) {
    if (line[i] === "/" && line[i + 1] === "/") {
      tokens.push({ type: "comment", value: line.slice(i) });
      break;
    }

    if (line[i] === "/" && line[i + 1] === "*") {
      let j = i + 2;
      while (j < line.length - 1 && !(line[j] === "*" && line[j + 1] === "/")) {
        j += 1;
      }
      j = Math.min(j + 2, line.length);
      tokens.push({ type: "comment", value: line.slice(i, j) });
      i = j;
      continue;
    }

    if (line[i] === "'" || line[i] === '"' || line[i] === "`") {
      const quote = line[i];
      let j = i + 1;
      let escaped = false;
      while (j < line.length) {
        if (escaped) {
          escaped = false;
        } else if (line[j] === "\\") {
          escaped = true;
        } else if (line[j] === quote) {
          j += 1;
          break;
        }
        j += 1;
      }
      tokens.push({ type: "string", value: line.slice(i, j) });
      i = j;
      continue;
    }

    if (/[0-9]/.test(line[i])) {
      let j = i + 1;
      while (j < line.length && /[0-9._xXa-fA-F]/.test(line[j])) j += 1;
      tokens.push({ type: "number", value: line.slice(i, j) });
      i = j;
      continue;
    }

    if (/[A-Za-z_$]/.test(line[i])) {
      let j = i + 1;
      while (j < line.length && /[A-Za-z0-9_$]/.test(line[j])) j += 1;
      const word = line.slice(i, j);
      const nextNonSpace = line.slice(j).match(/^\s*(\()/);
      if (KEYWORDS.has(word)) {
        tokens.push({ type: "keyword", value: word });
      } else if (nextNonSpace) {
        tokens.push({ type: "function", value: word });
      } else {
        tokens.push({ type: "plain", value: word });
      }
      i = j;
      continue;
    }

    if (OPERATORS.has(line[i])) {
      let j = i + 1;
      while (j < line.length && OPERATORS.has(line[j])) j += 1;
      tokens.push({ type: "operator", value: line.slice(i, j) });
      i = j;
      continue;
    }

    if (/[{}[\]();,.]/.test(line[i])) {
      tokens.push({ type: "punctuation", value: line[i] });
      i += 1;
      continue;
    }

    tokens.push({ type: "plain", value: line[i] });
    i += 1;
  }

  return tokens;
}

export function highlightCode(code) {
  return code.split("\n").map((line) =>
    tokenizeLine(line)
      .map((token) => {
        const value = escapeHtml(token.value);
        if (token.type === "plain") return value;
        return `<span class="token-${token.type}">${value}</span>`;
      })
      .join(""),
  );
}
