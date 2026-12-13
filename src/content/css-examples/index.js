/**
 * CSS visual examples registry.
 * Each entry is a single source of truth: the `css` string is injected into the
 * live preview and shown in the copyable code block — they cannot drift apart.
 *
 * Add future examples (cards, buttons, flex layouts, etc.) here and reference
 * them from docs with `{ type: "css-example", id: "..." }`.
 */

export const cssExamples = {
  "styled-box": {
    id: "styled-box",
    title: "Box Styling",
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
      ["min-height", "Sets the minimum height so short text still looks balanced."],
      ["padding", "Adds space inside the box between border and content."],
      ["margin", "Adds space outside the box, separating it from neighbours."],
      [
        "background-color",
        "Sets the fill colour. Uses --accent-soft (with a light-theme fallback).",
      ],
      [
        "color",
        "Sets the text colour. Uses --on-accent (with a light-theme fallback).",
      ],
      ["border", "Defines the outline thickness, style, and colour."],
      ["border-radius", "Controls how rounded the corners are."],
      ["box-shadow", "Creates the hard Neo-Brutalist offset shadow."],
      ["display: flex", "Enables flexible alignment of the inner content."],
      ["justify-content", "Aligns content horizontally (here: center)."],
      ["align-items", "Aligns content vertically (here: center)."],
      ["text-align", "Centers multi-line text inside the flex item."],
      ["font-weight", "Makes the label bold and readable."],
    ],
    explanation:
      "Width and min-height define the canvas. Padding keeps the label off the edges. Border and border-radius draw the frame. Background and color provide contrast from theme tokens (with hex fallbacks for other projects). The hard box-shadow gives depth without blur. Flexbox centering places the label in the middle on both axes.",
    tips: [
      "Increase box-shadow offsets (for example 8px 8px) for a stronger lift.",
      "Swap background-color to var(--accent-cyan, #b7ebe3) for a different accent.",
      "Change width to 100% and max-width to 320px for a fluid card.",
    ],
  },
};

export function getCssExample(id) {
  return cssExamples[id] ?? null;
}

export function listCssExamples() {
  return Object.values(cssExamples);
}
