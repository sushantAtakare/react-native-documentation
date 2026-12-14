/**
 * Next.js static export writes RSC segment files in nested folders, e.g.
 *   docs/react-native/__next.docs/$c$slug/__PAGE__.txt
 * but the client soft-navigation fetch uses dotted filenames, e.g.
 *   docs/react-native/__next.docs.$c$slug.__PAGE__.txt
 *
 * Static hosts (GitHub Pages) return HTML 404 for the dotted path. The Flight
 * client then throws `enqueueModel is not a function` and shows
 * "This page couldn't load". Copy nested segment files to the dotted names.
 */
const fs = require("fs");
const path = require("path");

const OUT_DIR = path.join(__dirname, "..", "out");

function walk(dir, files = []) {
  if (!fs.existsSync(dir)) return files;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, files);
    else files.push(full);
  }
  return files;
}

function flatten() {
  const files = walk(OUT_DIR).filter((file) => {
    const normalized = file.split(path.sep).join("/");
    return (
      normalized.includes("/__next.") &&
      normalized.endsWith(".txt") &&
      (normalized.includes("/__next.docs/") ||
        normalized.includes("/__next.examples/") ||
        normalized.includes("/__next._not-found/"))
    );
  });

  let copied = 0;

  for (const file of files) {
    const relative = path.relative(OUT_DIR, file);
    const parts = relative.split(path.sep);
    const markerIndex = parts.findIndex(
      (part) =>
        part === "__next.docs" ||
        part === "__next.examples" ||
        part === "__next._not-found",
    );

    if (markerIndex < 0) continue;

    const pageDir = path.join(OUT_DIR, ...parts.slice(0, markerIndex));
    const segmentParts = parts.slice(markerIndex);
    const flatName = segmentParts.join(".");
    const target = path.join(pageDir, flatName);

    fs.mkdirSync(pageDir, { recursive: true });
    fs.copyFileSync(file, target);
    copied += 1;
  }

  console.log(`flatten-rsc-segments: copied ${copied} segment file(s)`);
}

flatten();
