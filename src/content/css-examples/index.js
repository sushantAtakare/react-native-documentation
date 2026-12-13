/**
 * CSS visual examples registry — single source of truth for preview + copyable CSS.
 */

function example(def) {
  return def;
}

export const cssExamples = {
  "styled-box": example({
    id: "styled-box",
    title: "Neo-Brutalist box",
    className: "rn-css-demo-box",
    label: "Styled Neo-Brutalist box",
    fileName: "styled-box.css",
    htmlFileName: "styled-box.html",
    css: `.rn-css-demo-box {
  width: 240px;
  min-height: 140px;
  padding: 20px;
  margin: 16px 0;
  background-color: var(--accent-soft, #d8d0ff);
  color: var(--on-accent, #1a1625);
  border: 2px solid var(--border, #1a1625);
  border-radius: 6px;
  box-shadow: 5px 5px 0 var(--border, #1a1625);
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  font-weight: 800;
}`,
    html: `<div class="rn-css-demo-box">
  Styled Neo-Brutalist box
</div>`,
    properties: [
      ["width", "Controls the box width."],
      ["min-height", "Sets the minimum height."],
      ["padding", "Inner space between border and content."],
      ["margin", "Outer space around the box."],
      ["background-color", "Fill colour (theme token with fallback)."],
      ["border", "Outline thickness, style, and colour."],
      ["border-radius", "Corner rounding."],
      ["box-shadow", "Hard offset shadow."],
      ["display: flex", "Enables flex alignment."],
      ["justify-content / align-items", "Centers content on both axes."],
    ],
    explanation:
      "Sizing, spacing, border, colour, and flex centering combine into one Neo-Brutalist card that follows the active theme.",
  }),

  "basic-box": example({
    id: "basic-box",
    title: "Basic box",
    className: "rn-css-basic-box",
    label: "Basic box",
    fileName: "basic-box.css",
    htmlFileName: "basic-box.html",
    css: `.rn-css-basic-box {
  width: 200px;
  height: 100px;
  background-color: var(--surface, #ffffff);
  color: var(--foreground, #1a1625);
  border: 2px solid var(--border, #1a1625);
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
}`,
    html: `<div class="rn-css-basic-box">Basic box</div>`,
    properties: [
      ["width / height", "Fixed box size."],
      ["background-color", "Surface fill."],
      ["border", "Simple outline."],
      ["display: flex", "Centers the label."],
    ],
    explanation: "A minimal box with only size, fill, border, and centered text.",
  }),

  "padded-box": example({
    id: "padded-box",
    title: "Padding and margin",
    className: "rn-css-padded-box",
    label: "Padded content",
    fileName: "padded-box.css",
    htmlFileName: "padded-box.html",
    css: `.rn-css-padded-box {
  width: 220px;
  padding: 24px;
  margin: 24px;
  background-color: var(--accent-cyan, #b7ebe3);
  color: var(--on-accent, #1a1625);
  border: 2px solid var(--border, #1a1625);
  font-weight: 700;
  text-align: center;
}`,
    html: `<div class="rn-css-padded-box">Padded content</div>`,
    properties: [
      ["padding", "Space inside the border."],
      ["margin", "Space outside the border."],
    ],
    explanation:
      "Padding grows the clickable/readable inner area; margin pushes neighbouring elements away.",
  }),

  "bordered-box": example({
    id: "bordered-box",
    title: "Solid border",
    className: "rn-css-bordered-box",
    label: "Thick border",
    fileName: "bordered-box.css",
    htmlFileName: "bordered-box.html",
    css: `.rn-css-bordered-box {
  width: 220px;
  min-height: 100px;
  padding: 16px;
  background-color: var(--surface, #ffffff);
  color: var(--foreground, #1a1625);
  border: 4px solid var(--border, #1a1625);
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 800;
}`,
    html: `<div class="rn-css-bordered-box">Thick border</div>`,
    properties: [["border", "4px solid outline for strong emphasis."]],
    explanation: "Increasing border-width makes the outline dominate the silhouette.",
  }),

  "rounded-box": example({
    id: "rounded-box",
    title: "Rounded corners",
    className: "rn-css-rounded-box",
    label: "Rounded box",
    fileName: "rounded-box.css",
    htmlFileName: "rounded-box.html",
    css: `.rn-css-rounded-box {
  width: 220px;
  min-height: 100px;
  padding: 16px;
  background-color: var(--accent-soft, #d8d0ff);
  color: var(--on-accent, #1a1625);
  border: 2px solid var(--border, #1a1625);
  border-radius: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 800;
}`,
    html: `<div class="rn-css-rounded-box">Rounded box</div>`,
    properties: [["border-radius", "Rounds each corner by 16px."]],
    explanation: "border-radius softens corners without changing padding or colour.",
  }),

  "shadow-box": example({
    id: "shadow-box",
    title: "Box shadow",
    className: "rn-css-shadow-box",
    label: "Hard shadow",
    fileName: "shadow-box.css",
    htmlFileName: "shadow-box.html",
    css: `.rn-css-shadow-box {
  width: 220px;
  min-height: 100px;
  padding: 16px;
  background-color: var(--surface, #ffffff);
  color: var(--foreground, #1a1625);
  border: 2px solid var(--border, #1a1625);
  box-shadow: 8px 8px 0 var(--border, #1a1625);
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 800;
}`,
    html: `<div class="rn-css-shadow-box">Hard shadow</div>`,
    properties: [["box-shadow", "Offset shadow with zero blur for Neo-Brutalist depth."]],
    explanation: "A hard offset shadow creates lift without soft blur.",
  }),

  "flex-row": example({
    id: "flex-row",
    title: "Flexbox row",
    className: "rn-css-flex-row",
    label: "A",
    innerHtml: "<span>A</span><span>B</span><span>C</span>",
    fileName: "flex-row.css",
    htmlFileName: "flex-row.html",
    css: `.rn-css-flex-row {
  width: 280px;
  min-height: 72px;
  padding: 12px;
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  background-color: var(--muted-bg, #ebe7e1);
  border: 2px solid var(--border, #1a1625);
}

.rn-css-flex-row span {
  flex: 1;
  padding: 10px 0;
  text-align: center;
  font-weight: 800;
  background: var(--accent-soft, #d8d0ff);
  border: 2px solid var(--border, #1a1625);
  color: var(--on-accent, #1a1625);
}`,
    html: `<div class="rn-css-flex-row">
  <span>A</span>
  <span>B</span>
  <span>C</span>
</div>`,
    properties: [
      ["display: flex", "Creates a flex formatting context."],
      ["justify-content", "Distributes items along the main axis."],
      ["align-items", "Aligns items on the cross axis."],
      ["gap", "Consistent spacing between children."],
    ],
    explanation:
      "The container is a flex row; children share space evenly with a gap between them.",
  }),

  "before-box": example({
    id: "before-box",
    title: "Before styles",
    className: "rn-css-before-box",
    label: "Unstyled-looking block",
    fileName: "before-box.css",
    htmlFileName: "before-box.html",
    css: `.rn-css-before-box {
  width: 220px;
  background-color: transparent;
  color: var(--foreground, #1a1625);
  font-weight: 600;
}`,
    html: `<div class="rn-css-before-box">Unstyled-looking block</div>`,
    properties: [["(minimal)", "Almost no visual chrome — baseline for comparison."]],
    explanation: "Baseline element before padding, border, and shadow are applied.",
  }),

  "after-box": example({
    id: "after-box",
    title: "After styles",
    className: "rn-css-after-box",
    label: "Fully styled block",
    fileName: "after-box.css",
    htmlFileName: "after-box.html",
    css: `.rn-css-after-box {
  width: 220px;
  padding: 18px;
  background-color: var(--accent-orange, #f3c9a4);
  color: var(--on-accent, #1a1625);
  border: 2px solid var(--border, #1a1625);
  border-radius: 8px;
  box-shadow: 4px 4px 0 var(--border, #1a1625);
  font-weight: 800;
  text-align: center;
}`,
    html: `<div class="rn-css-after-box">Fully styled block</div>`,
    properties: [
      ["padding", "Adds inner breathing room."],
      ["border + radius", "Defines the frame."],
      ["box-shadow", "Adds depth."],
      ["background-color", "Makes the box visually solid."],
    ],
    explanation:
      "Compared with the before state, padding, border, radius, colour, and shadow create a finished card.",
  }),
};

export function getCssExample(id) {
  return cssExamples[id] ?? null;
}

export function listCssExamples() {
  return Object.values(cssExamples);
}
