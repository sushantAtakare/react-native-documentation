export const section = {
  slug: "css",
  title: "CSS",
  description:
    "Practical CSS fundamentals for styling documentation UIs, layouts, and Neo-Brutalist components.",
  pages: [
    {
      slug: "introduction",
      title: "CSS Introduction",
      description: "What CSS is and how it styles HTML elements on the page.",
      keywords: ["css", "styles", "stylesheet", "introduction"],
      content: [
        {
          type: "paragraph",
          text: "CSS (Cascading Style Sheets) controls how HTML looks: colours, spacing, layout, and typography. HTML defines structure; CSS defines presentation.",
        },
        {
          type: "heading",
          text: "Where styles live",
        },
        {
          type: "list",
          items: [
            "External stylesheet: a .css file linked from HTML (preferred for sites).",
            "Internal <style> block in the page head.",
            "Inline style attribute on one element (use sparingly).",
          ],
        },
        {
          type: "code",
          fileName: "link-stylesheet.html",
          language: "html",
          code: `<link rel="stylesheet" href="/styles.css" />`,
        },
        {
          type: "callout",
          tone: "info",
          text: "This docs site uses CSS variables for light/dark themes. Change a token once, and every themed component updates.",
        },
      ],
    },
    {
      slug: "syntax",
      title: "CSS Syntax",
      description: "Selectors, declarations, properties, and values.",
      keywords: ["syntax", "rule", "declaration", "property"],
      content: [
        {
          type: "paragraph",
          text: "A CSS rule has a selector and a declaration block. Each declaration is property: value;",
        },
        {
          type: "code",
          fileName: "syntax.css",
          language: "css",
          code: `/* selector { property: value; } */
.card {
  background-color: #ffffff;
  border: 2px solid #1a1625;
  padding: 16px;
}`,
        },
        {
          type: "list",
          items: [
            "Selector: which elements the rule targets (.card, #id, button).",
            "Property: what to change (color, margin, display).",
            "Value: how to change it (#fff, 16px, flex).",
            "Multiple declarations are separated by semicolons.",
          ],
        },
      ],
    },
    {
      slug: "selectors",
      title: "Selectors",
      description: "Target elements by type, class, id, and relationship.",
      keywords: ["selector", "class", "id", "descendant"],
      content: [
        {
          type: "paragraph",
          text: "Selectors decide which elements receive styles. Prefer classes for reusable UI; reserve ids for unique landmarks.",
        },
        {
          type: "code",
          fileName: "selectors.css",
          language: "css",
          code: `/* Element */
p { line-height: 1.6; }

/* Class (reusable) */
.nb-btn { border: 2px solid var(--border); }

/* ID (unique) */
#site-header { position: sticky; top: 0; }

/* Descendant */
.docs-prose p { color: var(--muted); }

/* Combined */
button.nb-btn:hover { transform: translate(1px, 1px); }`,
        },
        {
          type: "callout",
          tone: "info",
          text: "Specificity: inline > id > class > element. Keep selectors short so overrides stay predictable.",
        },
      ],
    },
    {
      slug: "properties-values",
      title: "Properties and Values",
      description: "Common units and how values are written.",
      keywords: ["property", "value", "px", "rem", "var"],
      content: [
        {
          type: "paragraph",
          text: "Properties accept typed values: lengths, colours, keywords, or CSS variables.",
        },
        {
          type: "code",
          fileName: "values.css",
          language: "css",
          code: `.panel {
  width: 320px;                 /* absolute length */
  font-size: 1rem;              /* relative to root font */
  padding: 0.75rem 1rem;        /* vertical | horizontal */
  color: #1a1625;               /* hex colour */
  background: var(--surface);   /* theme token */
  opacity: 0.95;                /* number 0–1 */
}`,
        },
        {
          type: "list",
          items: [
            "px — fixed pixels; good for borders and hard Neo-Brutalist shadows.",
            "rem — scales with root font size; good for typography and spacing.",
            "% — relative to the parent; useful for flexible widths.",
            "var(--token) — reads a custom property from :root or a theme class.",
          ],
        },
      ],
    },
    {
      slug: "box-model",
      title: "Box Model",
      description: "Content, padding, border, and margin.",
      keywords: ["box model", "content", "padding", "border", "margin"],
      content: [
        {
          type: "paragraph",
          text: "Every element is a box. From the inside out: content → padding → border → margin.",
        },
        {
          type: "code",
          fileName: "box-model.css",
          language: "css",
          code: `.tile {
  box-sizing: border-box; /* width includes padding + border */
  width: 280px;
  padding: 16px;
  border: 2px solid var(--border);
  margin: 12px;
}`,
        },
        {
          type: "callout",
          tone: "info",
          text: "Use box-sizing: border-box globally so width/height behave predictably when you add padding and borders.",
        },
        {
          type: "list",
          items: [
            "Content — text or child elements.",
            "Padding — space inside the border.",
            "Border — outline around padding.",
            "Margin — space outside the border, pushing neighbours away.",
          ],
        },
      ],
    },
    {
      slug: "width-height",
      title: "Width and Height",
      description: "Control element size with width, height, and min/max constraints.",
      keywords: ["width", "height", "min-height", "max-width"],
      content: [
        {
          type: "code",
          fileName: "size.css",
          language: "css",
          code: `.hero {
  width: 100%;
  max-width: 720px;
  min-height: 180px;
  height: auto; /* grow with content */
}`,
        },
        {
          type: "list",
          items: [
            "width / height — preferred size.",
            "min-width / min-height — never smaller than this.",
            "max-width / max-height — never larger than this.",
            "height: auto — size follows content (default for most blocks).",
          ],
        },
      ],
    },
    {
      slug: "margin-padding",
      title: "Margin and Padding",
      description: "Outer and inner spacing with shorthand and longhand.",
      keywords: ["margin", "padding", "spacing"],
      content: [
        {
          type: "code",
          fileName: "spacing.css",
          language: "css",
          code: `.card {
  padding: 20px;          /* all sides */
  margin: 16px 0;         /* vertical | horizontal */
}

.card-title {
  margin-bottom: 8px;     /* one side */
  padding-inline: 12px;   /* left + right (logical) */
}`,
        },
        {
          type: "paragraph",
          text: "Padding adds space inside the box (pushes content inward). Margin adds space outside the box (separates from siblings).",
        },
      ],
    },
    {
      slug: "border",
      title: "Border",
      description: "Outline thickness, style, and colour.",
      keywords: ["border", "outline", "stroke"],
      content: [
        {
          type: "code",
          fileName: "border.css",
          language: "css",
          code: `.nb-card {
  border: 2px solid var(--border);
  border-top-width: 4px; /* emphasize one edge */
}`,
        },
        {
          type: "list",
          items: [
            "border-width — thickness (often 2px in this design system).",
            "border-style — solid, dashed, dotted, none.",
            "border-color — usually the theme --border token.",
            "Shorthand: border: width style color;",
          ],
        },
      ],
    },
    {
      slug: "background",
      title: "Background",
      description: "Fill boxes with colours and theme tokens.",
      keywords: ["background", "background-color"],
      content: [
        {
          type: "code",
          fileName: "background.css",
          language: "css",
          code: `.panel {
  background-color: var(--surface);
}

.panel-accent {
  background: var(--accent-soft);
  color: var(--on-accent);
}`,
        },
        {
          type: "callout",
          tone: "info",
          text: "Prefer theme variables over hard-coded hex when the UI must support light and dark modes.",
        },
      ],
    },
    {
      slug: "display",
      title: "Display",
      description: "block, inline, inline-block, none, and flex.",
      keywords: ["display", "block", "inline", "flex", "none"],
      content: [
        {
          type: "code",
          fileName: "display.css",
          language: "css",
          code: `.stack { display: block; }      /* full-width stack */
.chip { display: inline-block; } /* sits in a line, accepts width */
.row { display: flex; }          /* flexible row/column layout */
.hidden { display: none; }       /* removed from layout */`,
        },
        {
          type: "paragraph",
          text: "display changes how an element participates in layout. flex unlocks alignment helpers like justify-content and align-items.",
        },
      ],
    },
    {
      slug: "flexbox",
      title: "Flexbox",
      description: "Align and distribute items in a row or column.",
      keywords: ["flexbox", "justify-content", "align-items", "gap"],
      content: [
        {
          type: "code",
          fileName: "flexbox.css",
          language: "css",
          code: `.toolbar {
  display: flex;
  align-items: center;      /* vertical axis in a row */
  justify-content: space-between;
  gap: 12px;
}

.center-box {
  display: flex;
  align-items: center;
  justify-content: center;
}`,
        },
        {
          type: "list",
          items: [
            "flex-direction: row | column — main axis direction.",
            "justify-content — packing along the main axis.",
            "align-items — packing along the cross axis.",
            "gap — consistent space between flex children.",
          ],
        },
      ],
    },
    {
      slug: "positioning",
      title: "Positioning",
      description: "static, relative, absolute, fixed, and sticky.",
      keywords: ["position", "sticky", "absolute", "fixed"],
      content: [
        {
          type: "code",
          fileName: "position.css",
          language: "css",
          code: `.navbar {
  position: sticky;
  top: 0;
  z-index: 40;
}

.drawer {
  position: fixed;
  inset: 0 auto 0 0; /* full-height left drawer */
  width: 280px;
}`,
        },
        {
          type: "list",
          items: [
            "static — default document flow.",
            "relative — offset without leaving flow; anchors absolute children.",
            "absolute — positioned against the nearest positioned ancestor.",
            "fixed — positioned against the viewport.",
            "sticky — acts like relative until a scroll threshold, then sticks.",
          ],
        },
      ],
    },
    {
      slug: "typography",
      title: "Typography",
      description: "Font family, size, weight, and line height.",
      keywords: ["font", "typography", "line-height"],
      content: [
        {
          type: "code",
          fileName: "typography.css",
          language: "css",
          code: `.title {
  font-family: var(--font-display), sans-serif;
  font-size: 2rem;
  font-weight: 800;
  letter-spacing: -0.03em;
  line-height: 1.15;
  color: var(--foreground);
}

.body {
  font-family: var(--font-body), sans-serif;
  font-size: 0.975rem;
  line-height: 1.75;
  color: var(--muted);
}`,
        },
      ],
    },
    {
      slug: "shadows",
      title: "Shadows",
      description: "Hard Neo-Brutalist shadows with box-shadow.",
      keywords: ["box-shadow", "shadow", "neo-brutalist"],
      content: [
        {
          type: "paragraph",
          text: "This design system uses hard offset shadows (no blur) so edges stay crisp in both themes.",
        },
        {
          type: "code",
          fileName: "shadows.css",
          language: "css",
          code: `.raised {
  box-shadow: 4px 4px 0 var(--border);
}

.raised-lg {
  box-shadow: 8px 8px 0 var(--border);
}`,
        },
      ],
    },
    {
      slug: "border-radius",
      title: "Border Radius",
      description: "Round corners without losing the Neo-Brutalist look.",
      keywords: ["border-radius", "corners"],
      content: [
        {
          type: "code",
          fileName: "radius.css",
          language: "css",
          code: `.soft-card {
  border-radius: 6px; /* slight rounding */
}

.pill {
  border-radius: 999px; /* fully rounded ends */
}`,
        },
        {
          type: "callout",
          tone: "info",
          text: "Keep radii modest (4–8px) so cards still feel bold and geometric.",
        },
      ],
    },
    {
      slug: "responsive",
      title: "Responsive Styling",
      description: "Media queries and layout that adapts to width.",
      keywords: ["responsive", "media query", "mobile", "desktop"],
      content: [
        {
          type: "paragraph",
          text: "Media queries apply styles only when the viewport matches a condition. This site hides the hamburger and shows the sidebar from 1024px upward.",
        },
        {
          type: "code",
          fileName: "responsive.css",
          language: "css",
          code: `.nb-mobile-only { display: inline-flex; }
.nb-docs-sidebar { display: none; }

@media (min-width: 1024px) {
  .nb-mobile-only { display: none !important; }
  .nb-docs-sidebar { display: block; }
}`,
        },
        {
          type: "list",
          items: [
            "Mobile-first: write base styles for small screens, then enhance.",
            "min-width queries add desktop behaviour as space grows.",
            "Avoid locking layouts to specific device names — use layout needs.",
          ],
        },
      ],
    },
    {
      slug: "styled-box",
      title: "Box Styling",
      description:
        "See a live styled box, copy the exact CSS that produces it, and read a clear property breakdown.",
      keywords: [
        "demo",
        "box",
        "box styling",
        "padding",
        "margin",
        "border",
        "shadow",
        "flexbox",
      ],
      content: [
        {
          type: "paragraph",
          text: "Use this page to preview a Neo-Brutalist box, copy the complete CSS that creates it, and understand each property. The live result and the code block share one source of truth — they cannot drift apart.",
        },
        {
          type: "css-example",
          id: "styled-box",
        },
      ],
    },
  ],
};
