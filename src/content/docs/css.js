export const section = {
  slug: "css",
  title: "CSS",
  description:
    "Theory-first CSS for web UIs and frontend literacy—visual examples, Neo-Brutalist patterns, and notes on how React Native StyleSheet differs from browser CSS.",
  pages: [
    {
      slug: "introduction",
      title: "CSS Introduction",
      description:
        "What CSS is, why it exists alongside HTML, and how it shapes the look of this docs site.",
      keywords: ["css", "cascade", "stylesheet", "introduction", "web"],
      content: [
        {
          type: "heading",
          text: "Introduction",
        },
        {
          type: "paragraph",
          text: "CSS (Cascading Style Sheets) is the language browsers use to style documents. HTML describes structure—headings, paragraphs, links, forms—while CSS answers presentation questions: what colour is this text, how wide is this column, where does the sidebar sit, how do elements respond when the window shrinks?",
        },
        {
          type: "paragraph",
          text: "CSS exists because separating structure from presentation keeps sites maintainable. You can restyle every page by editing one stylesheet, ship light and dark themes with variables, and reuse component classes across hundreds of routes. Without CSS, every visual decision would be trapped in inline attributes or duplicated markup.",
        },
        {
          type: "heading",
          text: "Why it matters for developers",
        },
        {
          type: "list",
          items: [
            "Documentation sites, marketing pages, and admin dashboards are still web UIs—CSS is how they look and feel.",
            "Design systems (spacing scales, typography, shadows) are expressed as CSS rules and custom properties.",
            "Understanding the cascade, box model, and layout modes makes debugging layout bugs faster everywhere.",
            "React Native uses a CSS-like style object model, but not full browser CSS—this section teaches browser concepts that transfer as mental models.",
          ],
        },
        {
          type: "diagram",
          kind: "flow",
          title: "How HTML and CSS work together",
          steps: [
            "The browser parses HTML into a tree of elements (the DOM).",
            "Linked stylesheets and <style> blocks provide CSS rules.",
            "For each element, the engine resolves which rules apply (cascade + specificity).",
            "Computed styles drive layout (box sizes, flex/grid tracks) and painting (colours, borders).",
            "The user sees a styled page; interaction updates classes or inline styles and the cycle repeats.",
          ],
        },
        {
          type: "subheading",
          text: "Where styles live on the web",
        },
        {
          type: "ordered-list",
          items: [
            "External stylesheet: a .css file linked from HTML—best for sites and design tokens.",
            "Internal <style> block in the document head—fine for small pages or critical CSS.",
            "Inline style attributes on elements—use sparingly; hard to theme and override.",
          ],
        },
        {
          type: "heading",
          text: "In practice",
        },
        {
          type: "code",
          fileName: "link-stylesheet.html",
          language: "html",
          code: `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <title>Docs</title>
    <link rel="stylesheet" href="/styles.css" />
  </head>
  <body>
    <main class="docs-prose">Hello, styled world.</main>
  </body>
</html>`,
        },
        {
          type: "callout",
          tone: "info",
          text: "This Neo-Brutalist docs site reads colours and fonts from CSS variables on :root and theme classes. Change --surface once and every card, sidebar, and code block that references it updates.",
        },
        {
          type: "callout",
          tone: "info",
          text: "React Native note: styles live in JavaScript objects (StyleSheet.create) passed to components. There is no global stylesheet cascade, no element selectors, and only a subset of properties (camelCase names like backgroundColor, borderRadius). The ideas—spacing, flex layout, typography—still apply; the syntax and delivery differ.",
        },
        {
          type: "related",
          links: [
            { label: "CSS syntax", href: "/docs/css/syntax" },
            { label: "Box model", href: "/docs/css/box-model" },
            { label: "Box styling comparison", href: "/docs/css/box-comparisons" },
            { label: "React Native StyleSheet", href: "/docs/react-native/stylesheet" },
          ],
        },
      ],
    },
    {
      slug: "syntax",
      title: "CSS Syntax",
      description:
        "Rules, selectors, declaration blocks, properties, values, and comments—the grammar of every stylesheet.",
      keywords: ["syntax", "rule", "declaration", "property", "value"],
      content: [
        {
          type: "heading",
          text: "Introduction",
        },
        {
          type: "paragraph",
          text: "A stylesheet is a list of rules. Each rule says which elements to target (the selector) and which visual traits to set (declarations inside curly braces). The browser parses this text, throws away invalid lines when it can, and builds a computed style for every element in the DOM.",
        },
        {
          type: "paragraph",
          text: "Syntax is intentionally readable: one property per line, semicolons between declarations, and /* comments */ for notes. Consistent formatting matters more in CSS than in many languages because diffs and design reviews are often visual.",
        },
        {
          type: "heading",
          text: "Anatomy of a rule",
        },
        {
          type: "table",
          headers: ["Part", "Role", "Example"],
          rows: [
            ["Selector", "Which nodes receive the declarations", ".card, button.primary"],
            ["Declaration block", "Braced list of property–value pairs", "{ ... }"],
            ["Property", "What aspect to change", "padding, color, display"],
            ["Value", "How to change it", "16px, #1a1625, flex"],
            ["At-rules", "Special directives", "@media, @import, @keyframes"],
          ],
        },
        {
          type: "heading",
          text: "In practice",
        },
        {
          type: "code",
          fileName: "syntax.css",
          language: "css",
          code: `/* selector { property: value; } */

.card {
  background-color: var(--surface, #ffffff);
  border: 2px solid var(--border, #1a1625);
  padding: 16px;
  box-shadow: 4px 4px 0 var(--border, #1a1625);
}

/* Multiple selectors share one block */
.card:focus-visible,
.card:hover {
  outline: 2px solid var(--accent, #7c6bff);
  outline-offset: 2px;
}`,
        },
        {
          type: "list",
          items: [
            "Every declaration needs a colon between property and value, and usually ends with a semicolon.",
            "Comments do not nest; a single */ closes the comment.",
            "Custom properties (variables) are declared with --name and read with var(--name).",
            "Invalid values for a property cause that declaration to be ignored, not the whole rule.",
          ],
        },
        {
          type: "callout",
          tone: "warning",
          text: "React Native StyleSheet values are JavaScript literals (numbers for dp, strings for colours). There are no units like rem on all properties, and no var() in core RN—use theme objects in JS instead.",
        },
        {
          type: "related",
          links: [
            { label: "Selectors", href: "/docs/css/selectors" },
            { label: "Specificity", href: "/docs/css/specificity" },
          ],
        },
      ],
    },
    {
      slug: "selectors",
      title: "Selectors",
      description:
        "Target elements by type, class, id, attribute, and DOM relationship—without rewriting HTML.",
      keywords: ["selector", "class", "id", "descendant", "pseudo-class"],
      content: [
        {
          type: "heading",
          text: "Introduction",
        },
        {
          type: "paragraph",
          text: "Selectors are patterns that match elements in the DOM tree. CSS applies a rule only when the selector matches. Good selector hygiene keeps styles predictable: short patterns, reusable classes, and ids reserved for unique landmarks—not for every button in a design system.",
        },
        {
          type: "paragraph",
          text: "The left-to-right reading model helps debugging: .docs-prose a means “an <a> that lives somewhere inside an element with class docs-prose.” The more specific your pattern, the fewer elements match—and the harder overrides become later.",
        },
        {
          type: "heading",
          text: "Common selector families",
        },
        {
          type: "table",
          headers: ["Pattern", "Matches", "Typical use"],
          rows: [
            ["p", "All <p> elements", "Base typography for prose"],
            [".nb-btn", "Elements with class nb-btn", "Reusable buttons"],
            ["#site-header", "One element with id site-header", "Unique layout region"],
            ["article h2", "h2 descendants of article", "Scoped headings"],
            ["button:disabled", "Buttons in disabled state", "State without extra classes"],
            [".card > .title", "Direct child .title inside .card", "Tighter scope than descendant"],
          ],
        },
        {
          type: "diagram",
          kind: "tree",
          title: "DOM snippet selectors might match",
          nodes: [
            { kind: "article", label: "article.docs-page", level: 0 },
            { kind: "div", label: "div.card", level: 1 },
            { kind: "h2", label: "h2.title", level: 2 },
            { kind: "p", label: "p (prose)", level: 2 },
            { kind: "a", label: "a[href]", level: 3 },
          ],
          caption: "article h2 matches the heading; .card > .title matches only the direct h2 under .card.",
        },
        {
          type: "heading",
          text: "In practice",
        },
        {
          type: "code",
          fileName: "selectors.css",
          language: "css",
          code: `/* Element */
p {
  line-height: 1.7;
  margin-block: 0.75rem;
}

/* Class — prefer for components */
.nb-btn {
  border: 2px solid var(--border);
  padding: 0.5rem 1rem;
  font-weight: 800;
}

/* ID — one per page region */
#docs-sidebar {
  position: sticky;
  top: 0;
}

/* Descendant vs child */
.docs-prose a {
  text-decoration: underline;
  text-underline-offset: 3px;
}

.card > .title {
  margin-top: 0;
}

/* Interaction */
.nb-btn:hover {
  transform: translate(1px, 1px);
  box-shadow: 2px 2px 0 var(--border);
}`,
        },
        {
          type: "callout",
          tone: "info",
          text: "React Native does not use CSS selectors. You apply styles by passing a style prop (or style arrays) directly to <View>, <Text>, etc. Think of each component as carrying its own class block inline.",
        },
        {
          type: "related",
          links: [
            { label: "Specificity", href: "/docs/css/specificity" },
            { label: "Display", href: "/docs/css/display" },
          ],
        },
      ],
    },
    {
      slug: "specificity",
      title: "Specificity, Cascade, and Inheritance",
      description:
        "Why multiple rules can target the same element—and which declaration wins.",
      keywords: ["specificity", "cascade", "inheritance", "important"],
      content: [
        {
          type: "heading",
          text: "Introduction",
        },
        {
          type: "paragraph",
          text: "The cascade is the algorithm browsers use to merge competing styles. When two rules set the same property on the same element, the engine compares origin, importance, specificity, and source order to pick a winner. Inheritance passes some properties from parent to child (color, font-family) while layout properties usually do not.",
        },
        {
          type: "paragraph",
          text: "Understanding specificity prevents “mystery overrides.” If a margin refuses to change, a more specific selector or an !important flag may be beating your new rule. The goal is not memorizing scores—it is writing simple selectors so you rarely need heavy overrides.",
        },
        {
          type: "heading",
          text: "Specificity (simplified)",
        },
        {
          type: "ordered-list",
          items: [
            "Inline style attributes beat stylesheet rules (unless !important fights back).",
            "More specific selectors beat less specific ones (ids beat classes beat elements).",
            "If specificity ties, the rule that appears later in the cascade wins.",
            "!important flips priority within the same origin—use as a last resort.",
          ],
        },
        {
          type: "table",
          headers: ["Selector example", "Rough weight", "Notes"],
          rows: [
            ["p", "Low (element)", "Easy to override"],
            [".card .title", "Medium (classes)", "Common component styling"],
            ["#hero h1", "Higher (id + element)", "Prefer class on h1 instead"],
            ["style=\"…\"", "Inline", "Avoid for maintainability"],
          ],
        },
        {
          type: "subheading",
          text: "Inheritance",
        },
        {
          type: "list",
          items: [
            "Inherited: color, font-family, line-height, visibility, cursor, and more.",
            "Not inherited: margin, padding, border, width, height, background, display.",
            "inherit keyword forces a property to take the parent computed value.",
            "initial resets to the CSS spec default (not always what you expect—test).",
          ],
        },
        {
          type: "heading",
          text: "In practice",
        },
        {
          type: "code",
          fileName: "cascade.css",
          language: "css",
          code: `.docs-prose p {
  color: var(--muted);
}

.docs-prose .lead {
  color: var(--foreground);
  font-size: 1.125rem;
}

/* Same specificity — later rule wins for color */
.docs-prose .lead {
  font-weight: 700;
}

/* Prefer raising clarity over !important */
.docs-prose p.callout-line {
  color: var(--accent);
}`,
        },
        {
          type: "callout",
          tone: "warning",
          text: "React Native has no document-wide cascade or inheritance chain like the DOM. Text styles on a parent do not flow to nested <Text> children unless you compose styles manually. Each native view owns its style object.",
        },
        {
          type: "related",
          links: [
            { label: "Selectors", href: "/docs/css/selectors" },
            { label: "Box model", href: "/docs/css/box-model" },
          ],
        },
      ],
    },
    {
      slug: "box-model",
      title: "Box Model",
      description:
        "Every element is a rectangular box: content, padding, border, and margin—from the inside out.",
      keywords: ["box model", "content", "padding", "border", "margin", "box-sizing"],
      content: [
        {
          type: "heading",
          text: "Introduction",
        },
        {
          type: "paragraph",
          text: "The CSS box model is how browsers size and space elements. At the core is the content box (text and replaced media). Padding wraps the content inside the border. The border draws the edge users perceive. Margin sits outside the border, creating breathing room between siblings without changing the element’s own background.",
        },
        {
          type: "paragraph",
          text: "Layout bugs often come from mixing width semantics: in the default content-box model, width: 300px sets only the content width—padding and border add on top. Most modern apps set box-sizing: border-box globally so width includes padding and border, matching designer mockups.",
        },
        {
          type: "heading",
          text: "Visual map",
        },
        {
          type: "diagram",
          kind: "box-model",
          title: "The CSS box model",
          caption:
            "From inside out: content (width × height) → padding → border → margin. Margin is transparent and collapses vertically between block siblings in normal flow.",
        },
        {
          type: "list",
          items: [
            "Content box — where text and inline children sit; sized by width/height when set.",
            "Padding — inside the border; inherits the element’s background.",
            "Border — visible stroke; included in border-box width when box-sizing: border-box.",
            "Margin — outside the border; used for gaps between components, not inner spacing.",
          ],
        },
        {
          type: "heading",
          text: "In practice",
        },
        {
          type: "code",
          fileName: "box-model.css",
          language: "css",
          code: `/* Global border-box is a common reset */
*,
*::before,
*::after {
  box-sizing: border-box;
}

.nb-card {
  width: 280px;
  padding: 16px;
  border: 2px solid var(--border);
  margin: 12px;
  background-color: var(--surface);
}`,
        },
        {
          type: "callout",
          tone: "info",
          text: "React Native layout uses Yoga (flexbox-first). width, height, padding, margin, and borderWidth exist, but there is no margin collapse between siblings like on the web. Always think in terms of flex children and explicit spacing.",
        },
        {
          type: "related",
          links: [
            { label: "Margin and padding", href: "/docs/css/margin-padding" },
            { label: "Width and height", href: "/docs/css/width-height" },
          ],
        },
      ],
    },
    {
      slug: "width-height",
      title: "Width and Height",
      description:
        "Control how large boxes grow, shrink, and respect min/max constraints.",
      keywords: ["width", "height", "min-width", "max-width", "sizing"],
      content: [
        {
          type: "heading",
          text: "Introduction",
        },
        {
          type: "paragraph",
          text: "Width and height define the preferred size of an element’s box (subject to box-sizing). In block layout, width often stretches to the parent; height defaults to auto so content defines the block’s vertical size. min-* and max-* properties clamp those preferences so layouts stay readable on small phones and ultra-wide monitors.",
        },
        {
          type: "paragraph",
          text: "Percentage widths resolve against the containing block’s width. That is powerful for fluid layouts but breaks when parents lack an explicit width—always trace the chain up to a sized ancestor.",
        },
        {
          type: "heading",
          text: "Sizing vocabulary",
        },
        {
          type: "table",
          headers: ["Property", "Effect"],
          rows: [
            ["width / height", "Preferred size along each axis"],
            ["min-width / min-height", "Floor—element will not shrink below this"],
            ["max-width / max-height", "Ceiling—element will not grow beyond this"],
            ["width: auto", "Block elements fill available width; height follows content"],
            ["aspect-ratio", "Locks width:height relationship for media and cards"],
          ],
        },
        {
          type: "heading",
          text: "In practice",
        },
        {
          type: "code",
          fileName: "size.css",
          language: "css",
          code: `.article-body {
  width: 100%;
  max-width: 42rem;
  margin-inline: auto;
  min-height: 50vh;
}

.hero-banner {
  width: min(100%, 960px);
  aspect-ratio: 16 / 9;
  object-fit: cover;
}

.sidebar-panel {
  width: 280px;
  max-height: calc(100vh - 4rem);
  overflow-y: auto;
}`,
        },
        {
          type: "callout",
          tone: "info",
          text: "In React Native, numeric width/height are density-independent pixels. Flex properties often replace explicit widths; use flex: 1 for stretching and percentage widths when the parent has a defined size.",
        },
        {
          type: "related",
          links: [
            { label: "Box model", href: "/docs/css/box-model" },
            { label: "Overflow", href: "/docs/css/overflow" },
          ],
        },
      ],
    },
    {
      slug: "margin-padding",
      title: "Margin and Padding",
      description:
        "Inner space (padding) vs outer space (margin)—shorthand, longhand, and logical properties.",
      keywords: ["margin", "padding", "spacing", "gap"],
      content: [
        {
          type: "heading",
          text: "Introduction",
        },
        {
          type: "paragraph",
          text: "Padding pushes content away from the element’s border from the inside; the element’s background colour fills the padded area. Margin pushes other elements away from the outside of the border; margins are transparent and do not pick up background fills.",
        },
        {
          type: "paragraph",
          text: "Shorthand properties follow a consistent clock order: top, right, bottom, left. Two-value shorthands mean vertical | horizontal. Modern logical properties (padding-inline, margin-block) describe start/end relative to writing direction—handy for RTL and future-proof layout.",
        },
        {
          type: "heading",
          text: "See spacing on a real box",
        },
        {
          type: "css-example",
          id: "padded-box",
        },
        {
          type: "heading",
          text: "In practice",
        },
        {
          type: "code",
          fileName: "spacing.css",
          language: "css",
          code: `.card {
  padding: 20px; /* all sides */
  margin: 16px 0; /* vertical | horizontal */
}

.card__header {
  padding-inline: 20px;
  padding-block: 12px;
  margin-bottom: 8px;
}

.stack-lg > * + * {
  margin-top: 1.5rem; /* owl selector for vertical rhythm */
}`,
        },
        {
          type: "list",
          items: [
            "Use padding for hit targets and readable text inset inside a card.",
            "Use margin to separate siblings; prefer gap on flex/grid parents when you can.",
            "Vertical margin collapse only happens in block flow—flex and grid items do not collapse.",
          ],
        },
        {
          type: "related",
          links: [
            { label: "Border", href: "/docs/css/border" },
            { label: "Flexbox", href: "/docs/css/flexbox" },
          ],
        },
      ],
    },
    {
      slug: "border",
      title: "Border",
      description:
        "Draw edges with width, style, and colour—the Neo-Brutalist outline language.",
      keywords: ["border", "outline", "stroke", "border-width"],
      content: [
        {
          type: "heading",
          text: "Introduction",
        },
        {
          type: "paragraph",
          text: "Borders trace the boundary between an element and its surroundings. They participate in the box model (unlike outlines, which sit on top for focus rings). On this docs site, crisp 2px solid borders paired with hard shadows define the Neo-Brutalist look.",
        },
        {
          type: "paragraph",
          text: "You can style each side independently with border-top, border-inline-end, and friends, or set all sides at once with the border shorthand: width style color.",
        },
        {
          type: "heading",
          text: "Live border emphasis",
        },
        {
          type: "css-example",
          id: "bordered-box",
        },
        {
          type: "heading",
          text: "In practice",
        },
        {
          type: "code",
          fileName: "border.css",
          language: "css",
          code: `.nb-card {
  border: 2px solid var(--border);
}

.nb-card--accent {
  border-width: 2px 2px 4px 2px; /* heavier bottom edge */
  border-style: solid;
  border-color: var(--border);
}

.nb-input:focus-visible {
  outline: none;
  border-color: var(--accent);
  box-shadow: 0 0 0 3px var(--accent-soft);
}`,
        },
        {
          type: "table",
          headers: ["border-style", "Appearance"],
          rows: [
            ["solid", "Continuous line (default for UI chrome)"],
            ["dashed", "Broken line—drop zones, placeholders"],
            ["dotted", "Dotted—subtle separators"],
            ["none", "Removes border—pair with background for flat panels"],
          ],
        },
        {
          type: "callout",
          tone: "info",
          text: "React Native uses borderWidth, borderColor, and borderStyle on views. Per-side borders need borderTopWidth and matching sides; borderRadius is a separate property.",
        },
        {
          type: "related",
          links: [
            { label: "Border radius", href: "/docs/css/border-radius" },
            { label: "Shadows", href: "/docs/css/shadows" },
          ],
        },
      ],
    },
    {
      slug: "background",
      title: "Background",
      description:
        "Fill boxes with solid colours, gradients, images, and theme tokens.",
      keywords: ["background", "background-color", "gradient", "theme"],
      content: [
        {
          type: "heading",
          text: "Introduction",
        },
        {
          type: "paragraph",
          text: "Background properties paint the area behind an element’s content and padding. background-color is the workhorse for cards and panels; background-image layers photos or gradients. Multiple backgrounds stack with the first listed on top when they overlap.",
        },
        {
          type: "paragraph",
          text: "On themed sites, custom properties keep backgrounds consistent: var(--surface) for cards, var(--muted-bg) for inset regions, var(--accent-soft) for highlights. Hard-coded hex is fine for examples, but production UI should respect light/dark toggles.",
        },
        {
          type: "heading",
          text: "In practice",
        },
        {
          type: "code",
          fileName: "background.css",
          language: "css",
          code: `.panel {
  background-color: var(--surface);
}

.panel--inset {
  background: var(--muted-bg);
}

.hero-strip {
  background: linear-gradient(
    135deg,
    var(--accent-soft) 0%,
    var(--accent-cyan) 100%
  );
}

.code-block {
  background-color: #1a1625;
  color: #f5f0e8;
}`,
        },
        {
          type: "list",
          items: [
            "background is a shorthand for colour, image, position, size, and repeat.",
            "background-size: cover fills the box; contain preserves the whole image.",
            "Semi-transparent colours use rgba() or hex with alpha (#1a162580).",
          ],
        },
        {
          type: "callout",
          tone: "info",
          text: "React Native backgroundColor accepts solid colours and some platforms support background images on ImageBackground. There is no linear-gradient in core StyleSheet—use libraries or SVG for gradients in RN.",
        },
        {
          type: "related",
          links: [
            { label: "Colour tokens on this site", href: "/docs/css/introduction" },
            { label: "Box styling", href: "/docs/css/styled-box" },
          ],
        },
      ],
    },
    {
      slug: "display",
      title: "Display",
      description:
        "How elements participate in layout: block, inline, flex, grid, and none.",
      keywords: ["display", "block", "inline", "flex", "grid", "none"],
      content: [
        {
          type: "heading",
          text: "Introduction",
        },
        {
          type: "paragraph",
          text: "The display property defines an element’s outer display type (how it behaves among siblings) and inner formatting context (how children layout). display: block stacks vertically and stretches width; inline flows with text; inline-block mixes width control with inline flow.",
        },
        {
          type: "paragraph",
          text: "display: none removes an element from layout and accessibility trees (unless overridden). display: flex and display: grid enable modern alignment—this site’s docs chrome and component rows rely heavily on flex.",
        },
        {
          type: "diagram",
          kind: "compare-labels",
          title: "Display modes at a glance",
          items: [
            {
              label: "block",
              text: "Full-width stacking; respects width/height; starts on a new line.",
            },
            {
              label: "inline / inline-block",
              text: "Sits in text flow; inline-block accepts width and vertical padding.",
            },
            {
              label: "flex / grid",
              text: "Children follow flex or grid algorithms—primary tools for UI layout.",
            },
          ],
        },
        {
          type: "heading",
          text: "In practice",
        },
        {
          type: "code",
          fileName: "display.css",
          language: "css",
          code: `.stack {
  display: block;
}

.chip {
  display: inline-block;
  padding: 0.25rem 0.5rem;
  border: 2px solid var(--border);
}

.toolbar {
  display: flex;
  align-items: center;
  gap: 12px;
}

.sr-only-focusable:not(:focus) {
  display: none;
}`,
        },
        {
          type: "callout",
          tone: "info",
          text: "Every React Native <View> defaults to flex display with flexDirection: column. There is no inline or grid in core RN—only flex and absolute positioning patterns.",
        },
        {
          type: "related",
          links: [
            { label: "Flexbox", href: "/docs/css/flexbox" },
            { label: "Grid", href: "/docs/css/grid" },
          ],
        },
      ],
    },
    {
      slug: "flexbox",
      title: "Flexbox",
      description:
        "One-dimensional layout: align and distribute children along a row or column.",
      keywords: ["flexbox", "flex", "justify-content", "align-items", "gap"],
      content: [
        {
          type: "heading",
          text: "Introduction",
        },
        {
          type: "paragraph",
          text: "Flexbox arranges children in a single main axis (row or column). The container controls distribution with justify-content (main axis) and align-items (cross axis). Flex items can grow (flex-grow), shrink (flex-shrink), and declare a basis size—ideal for toolbars, centered modals, and equal-width columns.",
        },
        {
          type: "paragraph",
          text: "gap adds consistent spacing between items without margin hacks on first/last child. For documentation layouts, flex is how sidebars, header bars, and mobile nav rows stay aligned when fonts or labels change.",
        },
        {
          type: "heading",
          text: "Flex row preview",
        },
        {
          type: "css-example",
          id: "flex-row",
        },
        {
          type: "heading",
          text: "In practice",
        },
        {
          type: "code",
          fileName: "flexbox.css",
          language: "css",
          code: `.docs-header {
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}

.center-stage {
  display: flex;
  min-height: 240px;
  align-items: center;
  justify-content: center;
}

.flex-1 {
  flex: 1 1 0;
  min-width: 0; /* allow shrinking in rows */
}`,
        },
        {
          type: "list",
          items: [
            "flex-direction: row | column — choose the main axis.",
            "flex-wrap: wrap — allow items to break to new lines.",
            "align-self — per-item cross-axis override.",
            "order — visual reorder without DOM changes (use carefully for a11y).",
          ],
        },
        {
          type: "callout",
          tone: "info",
          text: "React Native layout is flex-first. justifyContent, alignItems, flexDirection, and flex mirror CSS flexbox with camelCase names. Yoga is the underlying engine on both web RN and native.",
        },
        {
          type: "related",
          links: [
            { label: "Display", href: "/docs/css/display" },
            { label: "Grid", href: "/docs/css/grid" },
          ],
        },
      ],
    },
    {
      slug: "grid",
      title: "CSS Grid",
      description:
        "Two-dimensional layouts: rows, columns, and named areas for page shells.",
      keywords: ["grid", "grid-template", "fr", "gap", "layout"],
      content: [
        {
          type: "heading",
          text: "Introduction",
        },
        {
          type: "paragraph",
          text: "CSS Grid divides a container into rows and columns simultaneously. Unlike flexbox’s single axis, grid lets you pin items to tracks, span multiple cells, and name regions for entire page templates—ideal for docs shells with sidebar + content + optional toc.",
        },
        {
          type: "paragraph",
          text: "fr units distribute free space proportionally. minmax() keeps tracks readable. gap mirrors flex gap for gutters between cells. Grid does not replace flex for small components; it shines at macro layout.",
        },
        {
          type: "heading",
          text: "In practice",
        },
        {
          type: "code",
          fileName: "grid.css",
          language: "css",
          code: `.docs-shell {
  display: grid;
  min-height: 100vh;
  grid-template-columns: 260px 1fr;
  grid-template-rows: auto 1fr;
  gap: 0;
}

.docs-shell__header {
  grid-column: 1 / -1;
}

.docs-shell__sidebar {
  grid-row: 2;
  border-right: 2px solid var(--border);
}

.docs-shell__main {
  grid-row: 2;
  padding: 2rem;
  max-width: 48rem;
}

@media (max-width: 1023px) {
  .docs-shell {
    grid-template-columns: 1fr;
  }
  .docs-shell__sidebar {
    display: none;
  }
}`,
        },
        {
          type: "list",
          items: [
            "grid-template-areas for readable ASCII blueprints in CSS.",
            "place-items centers content inside each cell quickly.",
            "auto-fit / minmax() for responsive card grids without media queries.",
          ],
        },
        {
          type: "callout",
          tone: "info",
          text: "React Native has no CSS Grid equivalent in core layout. Build multi-column screens with nested flex rows or community grid helpers; flexbox covers most mobile patterns.",
        },
        {
          type: "related",
          links: [
            { label: "Flexbox", href: "/docs/css/flexbox" },
            { label: "Responsive", href: "/docs/css/responsive" },
          ],
        },
      ],
    },
    {
      slug: "positioning",
      title: "Positioning",
      description:
        "static, relative, absolute, fixed, and sticky—controlling where boxes sit in space.",
      keywords: ["position", "absolute", "fixed", "sticky", "z-index"],
      content: [
        {
          type: "heading",
          text: "Introduction",
        },
        {
          type: "paragraph",
          text: "Positioned layout takes elements out of—or adjusts them within—normal document flow. static is the default: elements stack in source order. relative offsets a box without changing layout space for neighbours; it also establishes a containing block for absolute descendants.",
        },
        {
          type: "paragraph",
          text: "absolute positions against the nearest positioned ancestor. fixed anchors to the viewport—handy for modals and mobile nav drawers. sticky hybridizes:relative until a scroll threshold, then sticks like fixed along one axis.",
        },
        {
          type: "diagram",
          kind: "flow",
          title: "Choosing a position mode",
          steps: [
            "Need normal flow? Stay static.",
            "Need subtle nudge or anchor for children? relative.",
            "Need overlay inside a card? absolute on child, relative on parent.",
            "Need viewport-locked chrome? fixed (watch safe areas on mobile web).",
            "Need section heading that sticks while reading? sticky with top offset.",
          ],
        },
        {
          type: "heading",
          text: "In practice",
        },
        {
          type: "code",
          fileName: "position.css",
          language: "css",
          code: `.docs-navbar {
  position: sticky;
  top: 0;
  z-index: 50;
  background: var(--surface);
  border-bottom: 2px solid var(--border);
}

.drawer {
  position: fixed;
  inset: 0 auto 0 0;
  width: min(100%, 320px);
  background: var(--surface);
  box-shadow: 8px 0 0 var(--border);
}

.badge {
  position: absolute;
  top: -8px;
  right: -8px;
}

.card {
  position: relative;
}`,
        },
        {
          type: "callout",
          tone: "warning",
          text: "z-index only competes among siblings in the same stacking context. Randomly high values escalate wars—group overlays with a small scale (10, 20, 30).",
        },
        {
          type: "callout",
          tone: "info",
          text: "React Native uses position: relative | absolute with top/left/right/bottom. There is no position: fixed—use libraries or portal patterns for overlays; sticky is not available in core RN.",
        },
        {
          type: "related",
          links: [
            { label: "Display", href: "/docs/css/display" },
            { label: "Overflow", href: "/docs/css/overflow" },
          ],
        },
      ],
    },
    {
      slug: "typography",
      title: "Typography",
      description:
        "Fonts, sizes, weights, line height, and readable prose on screen.",
      keywords: ["font", "typography", "line-height", "letter-spacing"],
      content: [
        {
          type: "heading",
          text: "Introduction",
        },
        {
          type: "paragraph",
          text: "Typography CSS controls how text reads: typeface stacks, scale, weight, tracking, and line box height. Good defaults make long documentation scannable—clear hierarchy between titles and body copy, comfortable line length, and sufficient contrast against backgrounds.",
        },
        {
          type: "paragraph",
          text: "Use relative units (rem) for font-size so user zoom and root settings propagate. Pair font-size with line-height (1.5–1.75 for body). Limit line length with max-width on prose containers—around 65–75 characters is a common target.",
        },
        {
          type: "heading",
          text: "In practice",
        },
        {
          type: "code",
          fileName: "typography.css",
          language: "css",
          code: `:root {
  font-family: var(--font-body), system-ui, sans-serif;
  font-size: 16px;
  line-height: 1.6;
}

.nb-display {
  font-family: var(--font-display), sans-serif;
  font-weight: 800;
  letter-spacing: -0.03em;
  line-height: 1.15;
}

.docs-prose {
  font-size: 1rem;
  line-height: 1.75;
  color: var(--foreground);
}

.docs-prose h2 {
  font-size: 1.5rem;
  margin-block: 2rem 0.75rem;
}

.docs-prose a {
  font-weight: 700;
  text-underline-offset: 3px;
}`,
        },
        {
          type: "table",
          headers: ["Property", "Purpose"],
          rows: [
            ["font-family", "Ordered list of typefaces to try"],
            ["font-size", "Scale of text (prefer rem for body)"],
            ["font-weight", "Thickness (400 regular, 700 bold, 800 display)"],
            ["line-height", "Vertical rhythm inside lines"],
            ["letter-spacing", "Tracking—tighten large headings slightly"],
            ["font-variant-numeric", "Tabular numbers in tables and metrics"],
          ],
        },
        {
          type: "callout",
          tone: "info",
          text: "React Native Text uses fontFamily, fontSize, fontWeight, lineHeight, and letterSpacing in style objects. Custom fonts require linking assets per platform.",
        },
        {
          type: "related",
          links: [
            { label: "Width and height", href: "/docs/css/width-height" },
            { label: "Colour and background", href: "/docs/css/background" },
          ],
        },
      ],
    },
    {
      slug: "shadows",
      title: "Shadows",
      description:
        "Depth with box-shadow—hard Neo-Brutalist offsets vs soft diffuse shadows.",
      keywords: ["box-shadow", "shadow", "depth", "neo-brutalist"],
      content: [
        {
          type: "heading",
          text: "Introduction",
        },
        {
          type: "paragraph",
          text: "box-shadow paints one or more shadows behind an element’s box. Syntax is offset-x, offset-y, blur, spread, then colour. This design system favours zero blur and solid offsets so cards look stamped and tactile in both light and dark themes.",
        },
        {
          type: "paragraph",
          text: "Shadows do not affect layout—they do not push siblings. Combine border + shadow so the shadow colour matches the outline for cohesive Neo-Brutalist blocks.",
        },
        {
          type: "heading",
          text: "Hard shadow preview",
        },
        {
          type: "css-example",
          id: "shadow-box",
        },
        {
          type: "heading",
          text: "In practice",
        },
        {
          type: "code",
          fileName: "shadows.css",
          language: "css",
          code: `.raised {
  border: 2px solid var(--border);
  box-shadow: 4px 4px 0 var(--border);
}

.raised-lg {
  box-shadow: 8px 8px 0 var(--border);
}

.soft-ui {
  /* diffuse shadow for non-brutalist contexts */
  box-shadow: 0 12px 32px rgba(26, 22, 37, 0.12);
}

.button-press:active {
  transform: translate(2px, 2px);
  box-shadow: 2px 2px 0 var(--border);
}`,
        },
        {
          type: "callout",
          tone: "info",
          text: "React Native shadows split by platform: iOS uses shadowColor, shadowOffset, shadowOpacity, shadowRadius on views; Android often uses elevation. There is no single box-shadow string in StyleSheet.",
        },
        {
          type: "related",
          links: [
            { label: "Border", href: "/docs/css/border" },
            { label: "Border radius", href: "/docs/css/border-radius" },
          ],
        },
      ],
    },
    {
      slug: "border-radius",
      title: "Border Radius",
      description:
        "Round corners with border-radius—from subtle chips to full pills.",
      keywords: ["border-radius", "corners", "rounding"],
      content: [
        {
          type: "heading",
          text: "Introduction",
        },
        {
          type: "paragraph",
          text: "border-radius curves the border box corners. A single length applies to all corners; four values follow top-left, top-right, bottom-right, bottom-left. Percentages relate to the element’s own width and height—50% on a square makes a circle.",
        },
        {
          type: "paragraph",
          text: "Neo-Brutalist UI often keeps radii modest (4–8px) so shapes stay bold. Larger radii (16px+) soften cards; 999px or 9999px creates pill buttons and tags.",
        },
        {
          type: "heading",
          text: "Rounded box preview",
        },
        {
          type: "css-example",
          id: "rounded-box",
        },
        {
          type: "heading",
          text: "In practice",
        },
        {
          type: "code",
          fileName: "radius.css",
          language: "css",
          code: `.card {
  border-radius: 6px;
}

.chip {
  border-radius: 999px;
  padding: 0.25rem 0.75rem;
}

.asymmetric {
  border-radius: 12px 12px 0 0; /* tabs attached to a panel */
}

.avatar {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  object-fit: cover;
}`,
        },
        {
          type: "callout",
          tone: "info",
          text: "React Native uses borderRadius on views. For per-corner control, borderTopLeftRadius and siblings exist on both web and native style objects.",
        },
        {
          type: "related",
          links: [
            { label: "Border", href: "/docs/css/border" },
            { label: "Box comparisons", href: "/docs/css/box-comparisons" },
          ],
        },
      ],
    },
    {
      slug: "overflow",
      title: "Overflow",
      description:
        "What happens when content is larger than the box—clip, scroll, or spill.",
      keywords: ["overflow", "scroll", "clip", "hidden"],
      content: [
        {
          type: "heading",
          text: "Introduction",
        },
        {
          type: "paragraph",
          text: "overflow controls whether child content may render outside the padding edge. visible (default) lets content paint past the box—useful for dropdowns but risky for layout. hidden clips anything outside—common for image crops and rounded masks. scroll and auto add scrollbars when content exceeds the box.",
        },
        {
          type: "paragraph",
          text: "overflow-x and overflow-y split axes. Pair overflow: auto with max-height on sidebars and code panels so long docs stay usable without stretching the page infinitely.",
        },
        {
          type: "heading",
          text: "In practice",
        },
        {
          type: "code",
          fileName: "overflow.css",
          language: "css",
          code: `.sidebar-nav {
  max-height: calc(100vh - 5rem);
  overflow-y: auto;
  overscroll-behavior: contain;
}

.thumbnail {
  width: 120px;
  height: 120px;
  overflow: hidden;
  border-radius: 8px;
}

.thumbnail img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.code-panel {
  overflow-x: auto;
}`,
        },
        {
          type: "list",
          items: [
            "text-overflow: ellipsis needs overflow: hidden and often white-space: nowrap.",
            "scroll-padding helps anchor links land below sticky headers.",
            "Avoid scroll chaining surprises with overscroll-behavior on modals.",
          ],
        },
        {
          type: "callout",
          tone: "info",
          text: "React Native ScrollView and FlatList own scrolling. overflow: hidden works on views; there is no separate overflow-x—use horizontal ScrollView instead.",
        },
        {
          type: "related",
          links: [
            { label: "Width and height", href: "/docs/css/width-height" },
            { label: "Positioning", href: "/docs/css/positioning" },
          ],
        },
      ],
    },
    {
      slug: "transitions",
      title: "Transitions",
      description:
        "Animate property changes smoothly with transition and prefers-reduced-motion.",
      keywords: ["transition", "animation", "motion", "easing"],
      content: [
        {
          type: "heading",
          text: "Introduction",
        },
        {
          type: "paragraph",
          text: "CSS transitions interpolate between old and new values when a property changes—often on :hover, :focus, or class toggles from JavaScript. transition-property lists what animates; duration and timing-function control speed and easing.",
        },
        {
          type: "paragraph",
          text: "Respect accessibility: @media (prefers-reduced-motion: reduce) should disable or shorten motion for users who opt out. Neo-Brutalist buttons on this site may snap transform instantly when motion is reduced.",
        },
        {
          type: "heading",
          text: "In practice",
        },
        {
          type: "code",
          fileName: "transitions.css",
          language: "css",
          code: `.nb-btn {
  border: 2px solid var(--border);
  box-shadow: 4px 4px 0 var(--border);
  transition: transform 120ms ease, box-shadow 120ms ease;
}

.nb-btn:hover {
  transform: translate(-1px, -1px);
  box-shadow: 5px 5px 0 var(--border);
}

@media (prefers-reduced-motion: reduce) {
  .nb-btn {
    transition: none;
  }
}`,
        },
        {
          type: "list",
          items: [
            "Only animatable properties transition (not display: none → block—use opacity/visibility patterns).",
            "transition: all is convenient but can animate expensive properties accidentally.",
            "Keyframes (@keyframes) handle multi-step loops; transitions handle A-to-B tweaks.",
          ],
        },
        {
          type: "callout",
          tone: "info",
          text: "React Native does not use CSS transitions. Use Animated, Reanimated, or LayoutAnimation for motion on native views.",
        },
        {
          type: "related",
          links: [
            { label: "Shadows", href: "/docs/css/shadows" },
            { label: "Responsive", href: "/docs/css/responsive" },
          ],
        },
      ],
    },
    {
      slug: "responsive",
      title: "Responsive Styling",
      description:
        "Media queries, fluid layout, and mobile-first breakpoints for docs and apps.",
      keywords: ["responsive", "media query", "breakpoint", "mobile-first"],
      content: [
        {
          type: "heading",
          text: "Introduction",
        },
        {
          type: "paragraph",
          text: "Responsive CSS adapts layout and typography to viewport width, height, resolution, and user preferences. Media queries wrap rules in conditions—most often min-width breakpoints that layer desktop enhancements onto a mobile-first base.",
        },
        {
          type: "paragraph",
          text: "This docs site collapses the sidebar behind a mobile nav below 1024px and expands prose to full width. The technique is declarative: default styles target narrow screens; wider screens opt into multi-column chrome.",
        },
        {
          type: "diagram",
          kind: "compare-labels",
          title: "Mobile-first vs desktop-first",
          items: [
            {
              label: "Mobile-first",
              text: "Base CSS for small viewports; min-width queries add columns and reveal sidebars as space grows.",
            },
            {
              label: "Desktop-first",
              text: "Base CSS for large layouts; max-width queries tighten styles for phones—works but overrides can sprawl.",
            },
          ],
        },
        {
          type: "heading",
          text: "In practice",
        },
        {
          type: "code",
          fileName: "responsive.css",
          language: "css",
          code: `.nb-mobile-only {
  display: inline-flex;
}

.nb-docs-sidebar {
  display: none;
}

.docs-prose {
  padding: 1.25rem;
}

@media (min-width: 768px) {
  .docs-prose {
    padding: 2rem 3rem;
  }
}

@media (min-width: 1024px) {
  .nb-mobile-only {
    display: none !important;
  }
  .nb-docs-sidebar {
    display: block;
  }
}

@media (prefers-reduced-motion: reduce) {
  * {
    scroll-behavior: auto !important;
  }
}`,
        },
        {
          type: "list",
          items: [
            "Prefer layout needs over device names—break when the design breaks, not at iPhone widths.",
            "Use clamp() for fluid type: font-size: clamp(1rem, 0.9rem + 1vw, 1.25rem).",
            "Container queries (@container) style components based on parent width—useful for cards in grids.",
          ],
        },
        {
          type: "callout",
          tone: "info",
          text: "React Native has no CSS media queries. Use useWindowDimensions, Dimensions, or platform checks to branch layouts; appearance APIs handle light/dark separately from width.",
        },
        {
          type: "related",
          links: [
            { label: "Grid", href: "/docs/css/grid" },
            { label: "Flexbox", href: "/docs/css/flexbox" },
          ],
        },
      ],
    },
    {
      slug: "box-comparisons",
      title: "Box Styling Comparison",
      description:
        "Side-by-side live examples—from basic boxes to flex rows and fully styled cards.",
      keywords: ["comparison", "gallery", "box", "visual"],
      content: [
        {
          type: "heading",
          text: "Introduction",
        },
        {
          type: "paragraph",
          text: "Small property changes stack into very different silhouettes. This gallery places registered examples next to one another so you can compare padding, borders, radius, shadows, and flex distribution without retyping CSS.",
        },
        {
          type: "paragraph",
          text: "Each block below is wired to the same source as its copyable CSS panel—preview and code cannot drift. Use the gallery when teaching or when choosing which pattern matches a Neo-Brutalist component on this site.",
        },
        {
          type: "heading",
          text: "Visual gallery",
        },
        {
          type: "css-gallery",
          ids: [
            "basic-box",
            "padded-box",
            "bordered-box",
            "rounded-box",
            "shadow-box",
            "styled-box",
            "flex-row",
          ],
        },
        {
          type: "table",
          headers: ["Example id", "What it highlights"],
          rows: [
            ["basic-box", "Minimal size, fill, and border"],
            ["padded-box", "Padding and margin breathing room"],
            ["bordered-box", "Heavy border emphasis"],
            ["rounded-box", "corner radius only"],
            ["shadow-box", "hard offset shadow"],
            ["styled-box", "combined Neo-Brutalist treatment"],
            ["flex-row", "flex alignment along a row"],
          ],
        },
        {
          type: "related",
          links: [
            { label: "Before and after", href: "/docs/css/before-after" },
            { label: "Box styling deep dive", href: "/docs/css/styled-box" },
          ],
        },
      ],
    },
    {
      slug: "before-after",
      title: "Before and After",
      description:
        "See how padding, colour, border, radius, and shadow transform a plain block into a card.",
      keywords: ["before", "after", "comparison", "styling"],
      content: [
        {
          type: "heading",
          text: "Introduction",
        },
        {
          type: "paragraph",
          text: "Most polished UI is a stack of simple decisions: give content room to breathe, define a frame, add a fill so the shape reads as an object, soften or sharpen corners, then add depth. The before state strips those layers away so you can see each addition deliberately.",
        },
        {
          type: "paragraph",
          text: "Compare the two live boxes below, then read which properties changed. The after box is not magic—it is the same markup with a fuller declaration block.",
        },
        {
          type: "heading",
          text: "What changed",
        },
        {
          type: "table",
          headers: ["Property", "Before", "After"],
          rows: [
            ["padding", "none", "18px inner inset"],
            ["background-color", "transparent", "accent fill token"],
            ["border", "none", "2px solid outline"],
            ["border-radius", "0", "8px rounded corners"],
            ["box-shadow", "none", "4px hard offset shadow"],
            ["font-weight / align", "600, default", "800, centered label"],
          ],
        },
        {
          type: "subheading",
          text: "Before",
        },
        {
          type: "paragraph",
          text: "Baseline block with width and text colour only—almost no chrome.",
        },
        {
          type: "css-example",
          id: "before-box",
        },
        {
          type: "subheading",
          text: "After",
        },
        {
          type: "paragraph",
          text: "Fully styled card: padding, border, radius, background, and shadow create a tactile Neo-Brutalist panel.",
        },
        {
          type: "css-example",
          id: "after-box",
        },
        {
          type: "callout",
          tone: "info",
          text: "In React Native you would compose the after look by merging style objects—[{ base }, { padding: 18, borderWidth: 2, ... }] on a <View>—not by toggling classes in a stylesheet.",
        },
        {
          type: "related",
          links: [
            { label: "Box comparisons gallery", href: "/docs/css/box-comparisons" },
            { label: "Margin and padding", href: "/docs/css/margin-padding" },
          ],
        },
      ],
    },
    {
      slug: "styled-box",
      title: "Box Styling",
      description:
        "Deep dive: one Neo-Brutalist box with live preview, copyable CSS, and property breakdown.",
      keywords: [
        "styled-box",
        "demo",
        "neo-brutalist",
        "padding",
        "shadow",
        "flex",
      ],
      content: [
        {
          type: "heading",
          text: "Introduction",
        },
        {
          type: "paragraph",
          text: "This page decomposes a single styled box—the same pattern used across callouts, cards, and example stages on the site. You get a live preview, the exact CSS string used to paint it, optional HTML markup, and a property table explaining each line.",
        },
        {
          type: "paragraph",
          text: "Treat it as a checklist when building new components: size the box, add inner padding, set a border and background token, round corners slightly, apply a hard shadow, then use flex to center content. Tweak one variable at a time and watch the preview update from the shared registry.",
        },
        {
          type: "list",
          items: [
            "Sizing: width and min-height establish the frame.",
            "Spacing: padding and margin separate content from neighbours.",
            "Surface: background-color and border use theme tokens.",
            "Personality: border-radius and box-shadow deliver Neo-Brutalist depth.",
            "Alignment: display: flex with justify and align centers the label.",
          ],
        },
        {
          type: "heading",
          text: "Full interactive example",
        },
        {
          type: "css-example",
          id: "styled-box",
        },
        {
          type: "related",
          links: [
            { label: "Box comparisons", href: "/docs/css/box-comparisons" },
            { label: "Shadows", href: "/docs/css/shadows" },
            { label: "Flexbox", href: "/docs/css/flexbox" },
          ],
        },
      ],
    },
  ],
};