export const section = {
  slug: "developer-qa",
  title: "Developer Q&A",
  description:
    "Short Q&A for JavaScript, React, React Native, APIs, navigation, and debugging.",
  pages: [
    {
      slug: "index",
      title: "How to use this section",
      description: "Review common questions and compare your explanation with the reference answers.",
      keywords: ["qa", "reference", "learning"],
      content: [
        {
          type: "paragraph",
          text: "Each page groups common developer topics. Read the question, answer in your own words, then compare with the model answer. Mention real project examples when you can.",
        },
        {
          type: "list",
          items: [
            "JavaScript — language mechanics and async.",
            "React — rendering, keys, state lifting.",
            "React Native — lists, performance, platform.",
            "API integration — auth, errors, offline.",
            "Navigation — stacks, params, deep links.",
            "Debugging — Metro, Flipper, production crashes.",
          ],
        },
      ],
    },
    {
      slug: "javascript",
      title: "JavaScript",
      description: "Core language questions for React Native developers.",
      keywords: ["closure", "event loop", "equality"],
      content: [
        {
          type: "heading",
          text: "Q: What is the difference between == and ===?",
        },
        {
          type: "paragraph",
          text: "=== is strict equality (no type coercion). == coerces types and can produce surprising results. In production code, prefer === and explicit conversion.",
        },
        {
          type: "heading",
          text: "Q: Explain closures with a practical example.",
        },
        {
          type: "paragraph",
          text: "A closure is a function that remembers variables from its outer scope. Useful for private state in factories and event handlers.",
        },
        {
          type: "code",
          fileName: "closure-counter.js",
          language: "javascript",
          code: `function createCounter(start = 0) {
  let value = start;
  return {
    increment() {
      value += 1;
      return value;
    },
    read() {
      return value;
    },
  };
}

const counter = createCounter(10);
counter.increment(); // 11`,
        },
        {
          type: "heading",
          text: "Q: How does the event loop relate to async code in RN?",
        },
        {
          type: "paragraph",
          text: "JS runs on a single thread. Promises and timers schedule work on microtasks/macrotasks. Long synchronous work blocks UI updates; offload heavy work with chunks, workers, or native modules.",
        },
      ],
    },
    {
      slug: "react",
      title: "React",
      description: "Component lifecycle concepts without class APIs.",
      keywords: ["re-render", "keys", "memo"],
      content: [
        {
          type: "heading",
          text: "Q: What causes a component to re-render?",
        },
        {
          type: "paragraph",
          text: "State changes in the component, parent re-renders (new props), or context value changes. React.memo skips re-render if props are shallow-equal.",
        },
        {
          type: "heading",
          text: "Q: Why are keys important in lists?",
        },
        {
          type: "paragraph",
          text: "Keys help React match items across renders. Stable unique ids prevent wrong row reuse (state bleeding between rows) when lists reorder, filter, or insert items.",
        },
        {
          type: "heading",
          text: "Q: Controlled vs uncontrolled inputs?",
        },
        {
          type: "paragraph",
          text: "Controlled: value comes from React state (value + onChangeText). Uncontrolled: input keeps its own state; read via ref on submit. Mobile forms are usually controlled for validation.",
        },
      ],
    },
    {
      slug: "react-native",
      title: "React Native",
      description: "Platform-specific UI and performance questions.",
      keywords: ["FlatList", "bridge", "StyleSheet"],
      content: [
        {
          type: "heading",
          text: "Q: FlatList vs ScrollView + map?",
        },
        {
          type: "paragraph",
          text: "FlatList virtualizes rows (renders only visible items). ScrollView renders all children at once — fine for short content, poor for long lists.",
        },
        {
          type: "heading",
          text: "Q: How do you avoid unnecessary list re-renders?",
        },
        {
          type: "list",
          items: [
            "Stable keyExtractor (id, not index).",
            "memo on row component + useCallback for renderItem when needed.",
            "Pass extraData when row depends on external selection state.",
            "Avoid inline object/array props (style arrays are OK if static).",
          ],
        },
        {
          type: "heading",
          text: "Q: How is styling different from the web?",
        },
        {
          type: "paragraph",
          text: "Flexbox is default; no cascading CSS. Use StyleSheet.create for performance. Platform-specific files: Component.ios.js / Component.android.js or Platform.select.",
        },
      ],
    },
    {
      slug: "api-integration",
      title: "API integration",
      description: "Networking, auth, and resilience.",
      keywords: ["JWT", "refresh", "offline"],
      content: [
        {
          type: "heading",
          text: "Q: Where do you store tokens in React Native?",
        },
        {
          type: "paragraph",
          text: "Never in plain AsyncStorage for high-risk apps without encryption. Prefer secure storage (Keychain / Keystore) via libraries like react-native-keychain. At minimum, isolate token access in one module.",
        },
        {
          type: "heading",
          text: "Q: How do you handle token refresh?",
        },
        {
          type: "paragraph",
          text: "On 401 from an API call, pause requests, refresh using refresh token, update stored access token, retry original request once. Use an axios/fetch wrapper or interceptor to centralize this.",
        },
        {
          type: "heading",
          text: "Q: How do you show errors vs empty states?",
        },
        {
          type: "paragraph",
          text: "Empty: successful response with zero items. Error: request failed — show retry. Distinguish 4xx (user/action) vs 5xx/network (retry/backoff).",
        },
      ],
    },
    {
      slug: "navigation",
      title: "Navigation",
      description: "React Navigation concepts common in React Native apps.",
      keywords: ["stack", "params", "deep linking"],
      content: [
        {
          type: "heading",
          text: "Q: Stack vs tab navigator — when to use each?",
        },
        {
          type: "paragraph",
          text: "Tabs for top-level sections with parallel entry points. Stack for hierarchical drill-down (list → details → edit). Nest stacks inside tabs for each tab's own history.",
        },
        {
          type: "code",
          fileName: "navigation-params.js",
          language: "javascript",
          code: `// Navigate with params
navigation.navigate("Details", { itemId: post.id });

// Read params in screen
function DetailsScreen({ route, navigation }) {
  const { itemId } = route.params;
  // fetch itemId...
}`,
        },
        {
          type: "heading",
          text: "Q: How do you type-check or validate route params?",
        },
        {
          type: "paragraph",
          text: "Define a param list type (TypeScript) or runtime guards when params are missing. Handle undefined params from deep links with defaults or redirect to Home.",
        },
      ],
    },
    {
      slug: "debugging",
      title: "Debugging",
      description: "Tracing bugs from dev through production.",
      keywords: ["metro", "redbox", "flipper"],
      content: [
        {
          type: "heading",
          text: "Q: App shows redbox 'Network request failed' — what do you check?",
        },
        {
          type: "list",
          items: [
            "Device/emulator has network; HTTPS cert issues on Android.",
            "iOS App Transport Security / cleartext HTTP blocked.",
            "Wrong base URL for platform (localhost vs 10.0.2.2 on Android emulator).",
            "CORS is a browser issue; RN fetch is not subject to CORS but SSL/proxy still matters.",
          ],
        },
        {
          type: "heading",
          text: "Q: How do you debug a performance jank issue?",
        },
        {
          type: "paragraph",
          text: "Use React DevTools profiler, enable Perf Monitor, check for heavy work on JS thread during scroll, verify list virtualization, and look for state updates on every scroll event.",
        },
        {
          type: "heading",
          text: "Q: How do you investigate production crashes?",
        },
        {
          type: "paragraph",
          text: "Integrate Sentry/Crashlytics, upload source maps, reproduce on the same OS version, and trace breadcrumbs (navigation, API errors) before the crash.",
        },
      ],
    },
  ],
};