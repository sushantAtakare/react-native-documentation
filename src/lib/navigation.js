export const MAIN_NAV = [
  {
    label: "Home",
    href: "/",
    section: "home",
  },
  {
    label: "React Native",
    href: "/docs/react-native",
    section: "react-native",
  },
  {
    label: "React",
    href: "/docs/react-fundamentals",
    section: "react-fundamentals",
  },
  { label: "JavaScript", href: "/docs/javascript", section: "javascript" },
  { label: "CSS", href: "/docs/css", section: "css" },
  { label: "Hooks", href: "/docs/hooks", section: "hooks" },
  {
    label: "API Reference",
    href: "/docs/api-reference",
    section: "api-reference",
  },
  {
    label: "Developer Q&A",
    href: "/docs/developer-qa",
    section: "developer-qa",
  },
  {
    label: "Practical Examples",
    href: "/examples",
    section: "examples",
  },
];

export function getSectionFromPath(pathname) {
  if (!pathname) return "home";
  if (pathname === "/") return "home";
  if (pathname.startsWith("/examples")) return "examples";
  if (pathname.startsWith("/docs/react-native")) return "react-native";
  if (pathname.startsWith("/docs/javascript")) return "javascript";
  if (pathname.startsWith("/docs/react-fundamentals")) {
    return "react-fundamentals";
  }
  if (pathname.startsWith("/docs/hooks")) return "hooks";
  if (pathname.startsWith("/docs/css")) return "css";
  if (pathname.startsWith("/docs/api-reference")) return "api-reference";
  if (pathname.startsWith("/docs/developer-qa")) return "developer-qa";
  return null;
}

/** Documentation categories for the homepage (docs-first, examples secondary). */
export const DOC_CATEGORIES = [
  {
    title: "React Native",
    description: "Core components, lists, inputs, feedback, and overlays.",
    href: "/docs/react-native",
    tone: "nb-fill-primary",
  },
  {
    title: "Components",
    description: "FlatList, TextInput, Modal, Pressable, RefreshControl, and more.",
    href: "/docs/react-native/components",
    tone: "nb-fill-secondary",
  },
  {
    title: "Hooks",
    description: "useState, useEffect, useRef, and performance hooks.",
    href: "/docs/hooks",
    tone: "nb-fill-tertiary",
  },
  {
    title: "Navigation",
    description: "Stack patterns and common navigation Q&A for RN apps.",
    href: "/docs/developer-qa/navigation",
    tone: "nb-fill-primary",
  },
  {
    title: "API Integration",
    description: "Fetch, Axios, verbs, errors, and loading patterns.",
    href: "/docs/api-reference",
    tone: "nb-fill-secondary",
  },
  {
    title: "React",
    description: "Components, props, state, and composition fundamentals.",
    href: "/docs/react-fundamentals",
    tone: "nb-fill-tertiary",
  },
  {
    title: "JavaScript",
    description: "Arrays, objects, async patterns, and everyday syntax.",
    href: "/docs/javascript",
    tone: "nb-fill-primary",
  },
  {
    title: "CSS",
    description: "Selectors, box model, flexbox, and visual styling examples.",
    href: "/docs/css",
    tone: "nb-fill-secondary",
  },
  {
    title: "Developer Q&A",
    description: "Concise answers for common React Native development questions.",
    href: "/docs/developer-qa",
    tone: "nb-fill-tertiary",
  },
];
