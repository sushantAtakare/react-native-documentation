export const section = {
  slug: "hooks",
  title: "Hooks",
  description:
    "Theory-first guide to React Hooks in React Native: state, effects, context, refs, memoization, reducers, and custom hooks.",
  pages: [
    {
      slug: "index",
      title: "Hooks overview",
      description:
        "What Hooks are, why they exist, the Rules of Hooks, and how they fit functional components in React Native.",
      keywords: ["hooks", "rules of hooks", "functional components", "react native"],
      content: [
        {
          type: "heading",
          text: "Introduction",
        },
        {
          type: "paragraph",
          text: "Hooks are functions that let you use React features—state, lifecycle side effects, context, and more—from function components. Before Hooks, those capabilities lived mainly in class components or higher-order patterns. Today, function components plus Hooks are the standard way to build React Native screens.",
        },
        {
          type: "paragraph",
          text: "A Hook call always starts with use (useState, useEffect, useRef). Each call is tied to one place in your component tree. React stores Hook state on the fiber for that component instance, so the same component type rendered in two places has two independent sets of Hook data.",
        },
        {
          type: "heading",
          text: "Why Hooks were introduced",
        },
        {
          type: "list",
          items: [
            "Reuse stateful logic without wrapper components (render props, HOCs) or deep trees.",
            "Colocate related logic instead of splitting it across lifecycle methods (componentDidMount, componentDidUpdate, componentWillUnmount).",
            "Simpler mental model: one function component, explicit dependencies, predictable data flow.",
            "Same React model for web and React Native—Hooks work identically in both.",
          ],
        },
        {
          type: "callout",
          tone: "info",
          text: "React Native does not ship alternate Hook APIs. You import Hooks from react, and use React Native primitives (View, Text, FlatList) inside the component body like any React app.",
        },
        {
          type: "heading",
          text: "How it works",
        },
        {
          type: "paragraph",
          text: "On each render, React walks your function from top to bottom. Hook calls must happen in the same order every time. React associates the first useState with slot 0, the first useEffect with slot 1, and so on. If you skip a Hook on one render and call it on the next, the slots shift and state corrupts—that is why the Rules of Hooks exist.",
        },
        {
          type: "diagram",
          kind: "lifecycle",
          title: "One render cycle (simplified)",
          items: [
            "Component function runs",
            "Hooks read/update stored state",
            "Return JSX (native views)",
          ],
          caption:
            "After JSX is committed, layout runs and passive effects (useEffect) are scheduled.",
        },
        {
          type: "subheading",
          text: "Hooks and functional components",
        },
        {
          type: "paragraph",
          text: "Function components are plain JavaScript functions that accept props and return React elements. Hooks are only valid inside those functions (or inside custom Hooks). They do not run inside class components, regular event handlers, or arbitrary utility functions.",
        },
        {
          type: "diagram",
          kind: "tree",
          title: "Where Hook state lives",
          nodes: [
            { kind: "screen", label: "ProfileScreen (instance A)", level: 0 },
            { kind: "hook", label: "useState → name, avatarUrl", level: 1 },
            { kind: "hook", label: "useEffect → subscription cleanup", level: 1 },
            { kind: "screen", label: "ProfileScreen (instance B)", level: 0 },
            { kind: "hook", label: "Separate useState / useEffect slots", level: 1 },
          ],
          caption: "Two mounts of the same component type do not share Hook state.",
        },
        {
          type: "heading",
          text: "Rules of Hooks",
        },
        {
          type: "ordered-list",
          items: [
            "Only call Hooks at the top level—never inside loops, conditions, or nested functions (except custom Hooks).",
            "Only call Hooks from React function components or from custom Hooks (functions whose names start with use).",
          ],
        },
        {
          type: "diagram",
          kind: "flow",
          title: "Valid vs invalid Hook placement",
          steps: [
            "Top level of ProfileScreen → valid",
            "Inside if (loggedIn) { useState(...) } → invalid",
            "Inside items.map(() => useEffect(...)) → invalid",
            "Inside function useProfile() { useState(...) } → valid (custom Hook)",
          ],
          caption: "Lint rules eslint-plugin-react-hooks enforce these patterns.",
        },
        {
          type: "callout",
          tone: "warning",
          text: "Breaking the Rules of Hooks causes subtle bugs: wrong state values, effects that never run, or crashes. Fix structure first; do not rely on runtime warnings alone.",
        },
        {
          type: "heading",
          text: "Built-in Hooks at a glance",
        },
        {
          type: "table",
          headers: ["Hook", "Primary purpose"],
          rows: [
            ["useState", "Local component state"],
            ["useReducer", "State with explicit transitions / complex updates"],
            ["useEffect", "Side effects after paint (fetch, subscriptions, timers)"],
            ["useLayoutEffect", "Synchronous effects after layout, before paint"],
            ["useContext", "Read context without prop drilling"],
            ["useRef", "Mutable value that persists; host instance refs"],
            ["useMemo", "Cache expensive calculations"],
            ["useCallback", "Cache function identity"],
          ],
        },
        {
          type: "heading",
          text: "Syntax and structure",
        },
        {
          type: "paragraph",
          text: "Import Hooks from react. Call them unconditionally at the top of your component, then use the returned values in JSX or other Hooks.",
        },
        {
          type: "code",
          fileName: "hooks-import-pattern.js",
          language: "javascript",
          explain:
            "Shows the typical import list for a screen that combines state, effects, and memoization.",
          code: `import React, {
  useState,
  useEffect,
  useRef,
  useCallback,
  useMemo,
} from "react";
import { View, Text, ActivityIndicator } from "react-native";

export function DataScreen({ userId }) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const cancelled = useRef(false);

  const refetch = useCallback(async () => {
    setLoading(true);
    try {
      const response = await fetch(\`https://api.example.com/users/\${userId}\`);
      const json = await response.json();
      if (!cancelled.current) setData(json);
    } finally {
      if (!cancelled.current) setLoading(false);
    }
  }, [userId]);

  useEffect(() => {
    cancelled.current = false;
    refetch();
    return () => {
      cancelled.current = true;
    };
  }, [refetch]);

  const title = useMemo(() => data?.name ?? "User", [data]);

  if (loading) return <ActivityIndicator />;
  return (
    <View>
      <Text>{title}</Text>
    </View>
  );
}`,
        },
        {
          type: "heading",
          text: "Common mistakes",
        },
        {
          type: "list",
          items: [
            "Calling Hooks after an early return when that return is conditional across renders.",
            "Treating Hook return values as global—each component instance has its own.",
            "Using useEffect for everything that should be event handlers or derived render logic.",
            "Memoizing prematurely with useMemo/useCallback before measuring real re-render cost.",
          ],
        },
        {
          type: "heading",
          text: "Best practices",
        },
        {
          type: "list",
          items: [
            "Enable eslint-plugin-react-hooks and fix dependency warnings deliberately.",
            "Extract repeated stateful logic into custom Hooks named useSomething.",
            "Keep components focused; compose Hooks rather than creating god-screens.",
            "Learn one Hook deeply (useState, useEffect) before optimizing with memo Hooks.",
          ],
        },
        {
          type: "related",
          links: [
            { label: "useState", href: "/docs/hooks/usestate" },
            { label: "useEffect", href: "/docs/hooks/useeffect" },
            { label: "Custom hooks", href: "/docs/hooks/custom-hooks" },
          ],
        },
      ],
    },
    {
      slug: "usestate",
      title: "useState",
      description:
        "Declare and update local state in function components, including functional updates and lazy initialization.",
      keywords: ["useState", "setState", "re-render", "functional update"],
      content: [
        {
          type: "heading",
          text: "Introduction",
        },
        {
          type: "paragraph",
          text: "useState adds local, component-scoped state to a function component. When you call the setter, React schedules a re-render with the new value. In React Native, that means your screen re-renders and native views update to match the latest state.",
        },
        {
          type: "paragraph",
          text: "State updates are asynchronous and may be batched when several setters run in the same event turn. React compares the next state to the previous with Object.is and skips re-render if nothing changed.",
        },
        {
          type: "heading",
          text: "How it works",
        },
        {
          type: "paragraph",
          text: "On the first render, useState(initial) stores initial in Hook memory and returns [state, setState]. On later renders, React returns the latest stored value. setState(next) or setState(prev => next) enqueues an update; after render, subscribers (your component) run again.",
        },
        {
          type: "diagram",
          kind: "flow",
          title: "State update flow",
          steps: [
            "User taps Switch → onValueChange fires",
            "setEnabled(next) enqueues update",
            "React re-renders NotificationSettings",
            "Switch receives new value prop",
          ],
        },
        {
          type: "heading",
          text: "Syntax and structure",
        },
        {
          type: "table",
          headers: ["Form", "Meaning"],
          rows: [
            ["useState(initial)", "Initial state for first render only"],
            ["useState(() => initial)", "Lazy initial state; initializer runs once"],
            ["setState(value)", "Replace state with value"],
            ["setState(prev => next)", "Compute next state from previous"],
          ],
        },
        {
          type: "callout",
          tone: "tip",
          text: "Use the functional form setCount(c => c + 1) when the new state depends on the previous state, especially inside callbacks that may close over stale values.",
        },
        {
          type: "heading",
          text: "Practical example",
        },
        {
          type: "code",
          fileName: "useStateForm.js",
          language: "javascript",
          explain:
            "Toggle and counter on one screen: direct value update plus functional increment.",
          code: `import React, { useState } from "react";
import { Switch, Text, View, StyleSheet } from "react-native";

export function NotificationSettings() {
  const [enabled, setEnabled] = useState(false);
  const [times, setTimes] = useState(0);

  return (
    <View style={styles.row}>
      <Text>Push notifications</Text>
      <Switch
        value={enabled}
        onValueChange={(next) => {
          setEnabled(next);
          setTimes((t) => t + 1);
        }}
      />
      <Text>Toggled {times} times</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { padding: 16, gap: 8 },
});`,
        },
        {
          type: "code",
          fileName: "useStateLazyInit.js",
          language: "javascript",
          explain: "Lazy initializer avoids recomputing expensive default state on every render.",
          code: `import React, { useState } from "react";
import { Text } from "react-native";

function readCachedTheme() {
  // Called only on first mount when using the function form.
  return "light";
}

export function ThemeBadge() {
  const [theme] = useState(() => readCachedTheme());
  return <Text>Theme: {theme}</Text>;
}`,
        },
        {
          type: "callout",
          tone: "info",
          text: "Objects and arrays in state must be updated immutably: spread or copy, then setState. Mutating state in place does not trigger a re-render.",
        },
        {
          type: "heading",
          text: "Common mistakes",
        },
        {
          type: "list",
          items: [
            "Mutating state directly (items.push, user.name = 'x') instead of creating new references.",
            "Assuming setState merges top-level keys like class setState—useState replaces the whole value unless you store an object and spread it yourself.",
            "Reading state immediately after setState expecting it to be updated in the same function.",
            "Storing derived values in state that you can compute from props or other state during render.",
          ],
        },
        {
          type: "heading",
          text: "Best practices",
        },
        {
          type: "list",
          items: [
            "Split unrelated state into separate useState calls for clarity.",
            "Lift state up when multiple children need the same data.",
            "Use useReducer when transitions have many fields or explicit action types.",
            "Colocate state as close as possible to the UI that uses it.",
          ],
        },
        {
          type: "related",
          links: [
            { label: "useReducer", href: "/docs/hooks/usereducer" },
            { label: "Hooks overview", href: "/docs/hooks" },
          ],
        },
      ],
    },
    {
      slug: "useeffect",
      title: "useEffect",
      description:
        "Synchronize components with external systems: network, timers, AppState, subscriptions, and cleanup.",
      keywords: ["useEffect", "dependencies", "cleanup", "subscription", "fetch"],
      content: [
        {
          type: "heading",
          text: "Introduction",
        },
        {
          type: "paragraph",
          text: "useEffect runs imperative code after React commits UI updates to the screen. Use it to synchronize with systems outside React: APIs, timers, keyboard listeners, AppState, and native event subscriptions. The component body should stay pure; effects hold the side effects.",
        },
        {
          type: "paragraph",
          text: "In React Native, effects are the usual place to subscribe to AppState, Dimensions changes, or to start intervals—but always pair subscriptions and timers with cleanup so leaks do not survive navigation unmounts.",
        },
        {
          type: "heading",
          text: "How it works",
        },
        {
          type: "paragraph",
          text: "After paint, React runs your effect function. If you return a function from the effect, React calls it before the next effect run and before unmount. That cleanup is how you clear intervals, remove listeners, and cancel in-flight requests.",
        },
        {
          type: "diagram",
          kind: "lifecycle",
          title: "useEffect lifecycle on one dependency change",
          items: [
            "Render with new props/state",
            "Commit native updates",
            "Cleanup previous effect (if any)",
            "Run new effect",
          ],
          caption: "Passive effects do not block painting; useLayoutEffect runs earlier when you must measure layout first.",
        },
        {
          type: "diagram",
          kind: "flow",
          title: "Effect decision flow",
          steps: [
            "Need to sync with external system after UI updates?",
            "Put setup in useEffect callback",
            "List every reactive value the effect reads in deps",
            "Return cleanup to undo setup",
          ],
        },
        {
          type: "subheading",
          text: "Dependency array",
        },
        {
          type: "paragraph",
          text: "The second argument is the dependency array. React compares deps with Object.is from the previous render. If any dep changed, the effect runs again. Omitting the array runs the effect after every render; an empty array [] runs once after mount (plus cleanup on unmount).",
        },
        {
          type: "table",
          headers: ["Dependency array", "When effect runs"],
          rows: [
            ["(omitted)", "After every committed render"],
            ["[]", "After mount; cleanup on unmount"],
            ["[a, b]", "When a or b changes since last run"],
          ],
        },
        {
          type: "callout",
          tone: "warning",
          text: "Include every value from the component scope that the effect reads (props, state, functions) unless you intentionally stabilize them with useCallback/useRef. The react-hooks/exhaustive-deps rule helps catch omissions.",
        },
        {
          type: "heading",
          text: "Syntax and structure",
        },
        {
          type: "code",
          fileName: "useEffect-signature.js",
          language: "javascript",
          code: `useEffect(() => {
  // Setup: subscribe, fetch, start timer
  return () => {
    // Cleanup: unsubscribe, clear timer, abort fetch
  };
}, [dep1, dep2]);`,
        },
        {
          type: "heading",
          text: "Practical example",
        },
        {
          type: "code",
          fileName: "useEffectTimersAndAppState.js",
          language: "javascript",
          explain: "Empty deps for mount-once timers and AppState listener with remove() cleanup.",
          code: `import React, { useEffect, useState } from "react";
import { AppState, Text, View, StyleSheet } from "react-native";

export function LiveClock() {
  const [now, setNow] = useState(() => new Date());
  const [appState, setAppState] = useState(AppState.currentState);

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const subscription = AppState.addEventListener("change", setAppState);
    return () => subscription.remove();
  }, []);

  return (
    <View style={styles.box}>
      <Text>App: {appState}</Text>
      <Text>{now.toLocaleTimeString()}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  box: { padding: 16, gap: 4 },
});`,
        },
        {
          type: "code",
          fileName: "useEffectFetchWithDeps.js",
          language: "javascript",
          explain: "Fetch when userId changes; ignore stale responses with a cancelled flag in cleanup.",
          code: `import React, { useEffect, useState } from "react";
import { ActivityIndicator, Text } from "react-native";

export function UserHeadline({ userId }) {
  const [name, setName] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;
    setName(null);
    setError(null);

    (async () => {
      try {
        const res = await fetch(\`https://api.example.com/users/\${userId}\`);
        if (!res.ok) throw new Error("Request failed");
        const json = await res.json();
        if (!cancelled) setName(json.name);
      } catch (e) {
        if (!cancelled) setError(e.message);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [userId]);

  if (error) return <Text>Error: {error}</Text>;
  if (!name) return <ActivityIndicator />;
  return <Text>{name}</Text>;
}`,
        },
        {
          type: "subheading",
          text: "Subscriptions and event listeners",
        },
        {
          type: "paragraph",
          text: "Native modules and React Native APIs often return a subscription object with .remove(). Always call remove in cleanup. If you use Linking, NetInfo, or Keyboard, follow each API’s documented unsubscribe pattern inside useEffect.",
        },
        {
          type: "heading",
          text: "Common mistakes",
        },
        {
          type: "list",
          items: [
            "Missing dependencies and reading stale props or state inside effects.",
            "Using useEffect to transform data for render—compute during render or with useMemo instead.",
            "Forgetting cleanup for setInterval, requestAnimationFrame, or listeners → memory leaks after leaving a screen.",
            "Setting state unconditionally on every effect run without guards, causing fetch loops when deps include unstable objects.",
            "Treating empty deps [] while closing over props that should refetch when they change.",
          ],
        },
        {
          type: "heading",
          text: "Best practices",
        },
        {
          type: "list",
          items: [
            "Separate unrelated effects (timers vs fetch vs AppState) into multiple useEffect calls.",
            "Extract data-loading into custom hooks (useFetch) for consistent cancellation and loading flags.",
            "Use AbortController with fetch when your runtime supports it, in addition to ignore-on-unmount flags.",
            "Prefer event handlers for user-driven work; reserve effects for synchronization with external systems.",
          ],
        },
        {
          type: "related",
          links: [
            { label: "useLayoutEffect", href: "/docs/hooks/uselayouteffect" },
            { label: "Custom hooks", href: "/docs/hooks/custom-hooks" },
            { label: "useCallback", href: "/docs/hooks/usecallback" },
          ],
        },
      ],
    },
    {
      slug: "usecontext",
      title: "useContext",
      description:
        "Read shared values from React context without passing props through every layer.",
      keywords: ["useContext", "Context.Provider", "prop drilling"],
      content: [
        {
          type: "heading",
          text: "Introduction",
        },
        {
          type: "paragraph",
          text: "useContext lets a component subscribe to the nearest matching Context.Provider above it in the tree. When the provider’s value changes, consuming components re-render. In React Native apps, context commonly carries theme, authentication session, localization, or feature flags.",
        },
        {
          type: "paragraph",
          text: "Context solves prop drilling; it does not replace a global store for high-frequency updates across huge trees. Keep provider values stable or memoized when possible to avoid unnecessary re-renders.",
        },
        {
          type: "heading",
          text: "How it works",
        },
        {
          type: "paragraph",
          text: "React.createContext(defaultValue) returns a Context object. A parent renders <MyContext.Provider value={...}>; descendants call useContext(MyContext) to read value. If no provider is found, React uses the default from createContext.",
        },
        {
          type: "diagram",
          kind: "tree",
          title: "Provider and consumers",
          nodes: [
            { kind: "provider", label: "ThemeProvider value={theme}", level: 0 },
            { kind: "screen", label: "HomeScreen (useContext Theme)", level: 1 },
            { kind: "screen", label: "SettingsStack (no direct theme prop)", level: 1 },
            { kind: "leaf", label: "Row label reads theme via useContext", level: 2 },
          ],
        },
        {
          type: "heading",
          text: "Syntax and structure",
        },
        {
          type: "table",
          headers: ["API", "Role"],
          rows: [
            ["createContext(default)", "Create context object"],
            ["<Context.Provider value={v}>", "Supply value to subtree"],
            ["useContext(Context)", "Read current value in component"],
          ],
        },
        {
          type: "heading",
          text: "Practical example",
        },
        {
          type: "code",
          fileName: "ThemeContext.js",
          language: "javascript",
          explain: "Minimal theme context with a provider at the app root and a consumer screen.",
          code: `import React, { createContext, useContext, useMemo, useState } from "react";
import { Pressable, Text, View, StyleSheet } from "react-native";

const ThemeContext = createContext({ mode: "light", toggle: () => {} });

export function ThemeProvider({ children }) {
  const [mode, setMode] = useState("light");
  const value = useMemo(
    () => ({
      mode,
      toggle: () => setMode((m) => (m === "light" ? "dark" : "light")),
    }),
    [mode]
  );
  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
}

export function ThemePreview() {
  const { mode, toggle } = useContext(ThemeContext);
  const backgroundColor = mode === "light" ? "#fff" : "#111";
  const color = mode === "light" ? "#111" : "#fff";

  return (
    <View style={[styles.box, { backgroundColor }]}>
      <Text style={{ color }}>Mode: {mode}</Text>
      <Pressable onPress={toggle}>
        <Text style={{ color }}>Toggle</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  box: { padding: 16, gap: 8, borderRadius: 8 },
});`,
        },
        {
          type: "callout",
          tone: "info",
          text: "A new object or inline function as provider value every render re-renders all consumers. Memoize the value object when it contains multiple fields or callbacks.",
        },
        {
          type: "heading",
          text: "Common mistakes",
        },
        {
          type: "list",
          items: [
            "Putting fast-changing data in one giant context that forces the whole app to re-render.",
            "Creating context inside a component file without exporting a custom hook—call sites import the wrong object.",
            "Using default context value for required auth data instead of failing fast when provider is missing.",
            "Replacing all state management with context instead of local useState where sufficient.",
          ],
        },
        {
          type: "heading",
          text: "Best practices",
        },
        {
          type: "list",
          items: [
            "Export useTheme() that wraps useContext(ThemeContext) for a single import path.",
            "Split contexts by concern (AuthContext, ThemeContext) rather than one AppContext.",
            "Pass children to providers as in the example; avoid mounting providers only for side effects.",
            "Combine with useMemo for value when the provider re-renders often.",
          ],
        },
        {
          type: "related",
          links: [
            { label: "useMemo", href: "/docs/hooks/usememo" },
            { label: "Hooks overview", href: "/docs/hooks" },
          ],
        },
      ],
    },
    {
      slug: "useref",
      title: "useRef",
      description:
        "Persist mutable values across renders without re-renders, and hold references to host components.",
      keywords: ["useRef", "TextInput", "focus", "mutable ref"],
      content: [
        {
          type: "heading",
          text: "Introduction",
        },
        {
          type: "paragraph",
          text: "useRef returns a mutable object { current } that stays the same for the lifetime of the component instance. Updating ref.current does not trigger a re-render. Two main uses in React Native: holding a reference to a native component (TextInput, ScrollView) and storing instance values like timers IDs or mounted flags.",
        },
        {
          type: "heading",
          text: "How it works",
        },
        {
          type: "paragraph",
          text: "On first render, React creates the ref object. You pass ref={inputRef} to a host component that supports refs. After commit, React sets ref.current to the instance. Changing ref.current yourself is allowed anytime and is invisible to React’s render phase.",
        },
        {
          type: "diagram",
          kind: "compare-labels",
          title: "useRef vs useState",
          items: [
            {
              label: "useRef",
              text: "Update .current anytime; no re-render; ideal for DOM/native handles and imperative flags.",
            },
            {
              label: "useState",
              text: "Updates schedule re-render; ideal for data shown in UI.",
            },
          ],
        },
        {
          type: "heading",
          text: "Syntax and structure",
        },
        {
          type: "table",
          headers: ["Pattern", "Usage"],
          rows: [
            ["useRef(null)", "Host component ref; current set after mount"],
            ["useRef(initialValue)", "Mutable instance variable"],
            ["ref.current = x", "Write without setState"],
          ],
        },
        {
          type: "heading",
          text: "Practical example",
        },
        {
          type: "code",
          fileName: "useRefFocus.js",
          language: "javascript",
          explain: "Focus and clear a TextInput; track render count without causing extra renders.",
          code: `import React, { useRef, useEffect } from "react";
import { TextInput, Pressable, Text, View, StyleSheet } from "react-native";

export function SearchBar({ autoFocus }) {
  const inputRef = useRef(null);
  const renderCount = useRef(0);
  renderCount.current += 1;

  useEffect(() => {
    if (autoFocus) {
      inputRef.current?.focus();
    }
  }, [autoFocus]);

  return (
    <View style={styles.row}>
      <TextInput ref={inputRef} placeholder="Search" style={styles.input} />
      <Pressable onPress={() => inputRef.current?.clear()}>
        <Text>Clear</Text>
      </Pressable>
      <Text>Renders: {renderCount.current}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: "row", alignItems: "center", gap: 8, padding: 16 },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 10,
  },
});`,
        },
        {
          type: "code",
          fileName: "useRefMountedFlag.js",
          language: "javascript",
          explain: "Common pattern: guard setState after async work when screen may unmount.",
          code: `import { useEffect, useRef } from "react";

export function useIsMounted() {
  const mounted = useRef(false);
  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
    };
  }, []);
  return mounted;
}`,
        },
        {
          type: "heading",
          text: "Common mistakes",
        },
        {
          type: "list",
          items: [
            "Reading or writing ref.current during render for logic that should be state (UI will not update).",
            "Assuming ref is set on first render—use useEffect for focus/measure after mount.",
            "Passing ref to function components that do not forward refs with React.forwardRef.",
            "Storing values in ref to avoid dependency arrays when the UI should react to changes.",
          ],
        },
        {
          type: "heading",
          text: "Best practices",
        },
        {
          type: "list",
          items: [
            "Use refs for imperative native APIs (focus, scrollTo) documented on the component.",
            "Prefer useEffect cleanup over mounted refs when cancellation is enough.",
            "Forward refs in reusable input wrappers so parents can focus them.",
            "Do not put ref-held counters in JSX if they must update visually—use state instead.",
          ],
        },
        {
          type: "related",
          links: [
            { label: "useEffect", href: "/docs/hooks/useeffect" },
            { label: "useLayoutEffect", href: "/docs/hooks/uselayouteffect" },
          ],
        },
      ],
    },
    {
      slug: "usememo",
      title: "useMemo",
      description: "Memoize expensive calculations and stable object identities between renders.",
      keywords: ["useMemo", "derived data", "performance"],
      content: [
        {
          type: "heading",
          text: "Introduction",
        },
        {
          type: "paragraph",
          text: "useMemo caches the result of a calculation until its dependencies change. On each render, if deps are unchanged, React returns the cached value instead of running the function again. In React Native list screens, this helps with filtering large arrays or building derived labels—when the work is actually expensive.",
        },
        {
          type: "callout",
          tone: "tip",
          text: "useMemo is a performance optimization, not a semantic guarantee. React may discard the cache. Correctness must not depend on memoization always running.",
        },
        {
          type: "heading",
          text: "How it works",
        },
        {
          type: "paragraph",
          text: "useMemo(() => compute(), [deps]) runs compute on mount and when any dep changes. The returned value is stored on the fiber. Child components wrapped in React.memo benefit when you pass memoized objects or arrays as props with stable identity.",
        },
        {
          type: "heading",
          text: "Syntax and structure",
        },
        {
          type: "code",
          fileName: "useMemo-signature.js",
          language: "javascript",
          code: `const value = useMemo(() => {
  return expensiveFilter(items, query);
}, [items, query]);`,
        },
        {
          type: "heading",
          text: "Practical example",
        },
        {
          type: "code",
          fileName: "useMemoFilter.js",
          language: "javascript",
          explain: "Filter users as query changes; derive a summary label from lengths.",
          code: `import React, { useMemo, useState } from "react";
import { FlatList, TextInput, Text, StyleSheet } from "react-native";

export function UserPicker({ users }) {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return users;
    return users.filter((u) => u.name.toLowerCase().includes(q));
  }, [users, query]);

  const totalLabel = useMemo(
    () => \`\${filtered.length} of \${users.length}\`,
    [filtered.length, users.length]
  );

  return (
    <>
      <TextInput
        value={query}
        onChangeText={setQuery}
        placeholder="Filter users"
        style={styles.input}
      />
      <Text style={styles.meta}>{totalLabel}</Text>
      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <Text style={styles.row}>{item.name}</Text>}
      />
    </>
  );
}

const styles = StyleSheet.create({
  input: { margin: 16, borderWidth: 1, borderColor: "#ccc", borderRadius: 8, padding: 10 },
  meta: { marginHorizontal: 16, color: "#666" },
  row: { padding: 16 },
});`,
        },
        {
          type: "heading",
          text: "Common mistakes",
        },
        {
          type: "list",
          items: [
            "Wrapping every expression in useMemo without profiling—added complexity with no gain.",
            "Wrong or missing deps, returning stale filtered data when inputs change.",
            "Using useMemo to fix bugs from mutating props instead of fixing data flow.",
            "Expecting useMemo to prevent child re-renders when other props still change every render.",
          ],
        },
        {
          type: "heading",
          text: "Best practices",
        },
        {
          type: "list",
          items: [
            "Profile first (React DevTools Profiler, why-did-you-render in development) before memoizing.",
            "Keep compute functions pure; side effects belong in useEffect.",
            "Pair with React.memo on heavy list rows when row props can stay stable.",
            "Memoize context provider values when passing objects to Context.Provider.",
          ],
        },
        {
          type: "related",
          links: [
            { label: "useCallback", href: "/docs/hooks/usecallback" },
            { label: "useContext", href: "/docs/hooks/usecontext" },
          ],
        },
      ],
    },
    {
      slug: "usecallback",
      title: "useCallback",
      description:
        "Return a stable function reference when dependencies are unchanged.",
      keywords: ["useCallback", "React.memo", "FlatList"],
      content: [
        {
          type: "heading",
          text: "Introduction",
        },
        {
          type: "paragraph",
          text: "useCallback memoizes a function definition. It returns the same function reference between renders until a dependency changes. That matters when you pass callbacks to children wrapped in React.memo or when a function is listed in a useEffect dependency array.",
        },
        {
          type: "paragraph",
          text: "In React Native, list performance often involves memoized row components and stable renderItem or keyExtractor callbacks. useCallback is one tool—not a substitute for good list keys and reasonable item complexity.",
        },
        {
          type: "heading",
          text: "How it works",
        },
        {
          type: "paragraph",
          text: "useCallback(fn, deps) is equivalent to useMemo(() => fn, deps) for functions. React stores fn and returns it again if deps are unchanged. If deps change, a new function is created.",
        },
        {
          type: "diagram",
          kind: "compare-labels",
          title: "When useCallback helps",
          items: [
            {
              label: "Helps",
              text: "Memoized child compares props; effect lists the function in deps; referential equality in custom comparators.",
            },
            {
              label: "Often unnecessary",
              text: "Callback only passed to native components (Pressable, TextInput) that do not rely on reference equality.",
            },
          ],
        },
        {
          type: "heading",
          text: "Syntax and structure",
        },
        {
          type: "code",
          fileName: "useCallback-signature.js",
          language: "javascript",
          code: `const onSelect = useCallback((id) => {
  setSelectedId(id);
}, []);`,
        },
        {
          type: "callout",
          tone: "info",
          text: "setState from useState is stable; you can omit it from dependency arrays. Values from props and state are not stable unless you include them.",
        },
        {
          type: "heading",
          text: "Practical example",
        },
        {
          type: "code",
          fileName: "useCallbackList.js",
          language: "javascript",
          explain: "Stable handleSelect for memoized rows; renderItem still depends on selectedId via extraData.",
          code: `import React, { useCallback, useState, memo } from "react";
import { FlatList, Pressable, Text, StyleSheet } from "react-native";

const Row = memo(function Row({ title, selected, onPress }) {
  return (
    <Pressable
      style={[styles.row, selected && styles.selected]}
      onPress={onPress}
    >
      <Text>{title}</Text>
    </Pressable>
  );
});

export function ItemList({ items }) {
  const [selectedId, setSelectedId] = useState(null);

  const renderItem = useCallback(
    ({ item }) => (
      <Row
        title={item.title}
        selected={item.id === selectedId}
        onPress={() => setSelectedId(item.id)}
      />
    ),
    [selectedId]
  );

  return (
    <FlatList
      data={items}
      keyExtractor={(item) => item.id}
      renderItem={renderItem}
      extraData={selectedId}
    />
  );
}

const styles = StyleSheet.create({
  row: { padding: 16, borderBottomWidth: StyleSheet.hairlineWidth, borderColor: "#ddd" },
  selected: { backgroundColor: "#eef" },
});`,
        },
        {
          type: "heading",
          text: "Common mistakes",
        },
        {
          type: "list",
          items: [
            "Empty deps while closing over props that should refresh the callback.",
            "useCallback wrapping inline arrows that still create new functions inside renderItem.",
            "Memoizing every handler before proving list rows are a bottleneck.",
            "Forgetting extraData on FlatList when row content depends on external state.",
          ],
        },
        {
          type: "heading",
          text: "Best practices",
        },
        {
          type: "list",
          items: [
            "Stabilize callbacks that are effect dependencies or passed to memoized children.",
            "Use functional setState to reduce deps when the callback only updates state from prior value.",
            "Measure scroll performance before adding memo layers to entire screens.",
            "Consider passing item id to a stable handler instead of one callback per row when patterns allow.",
          ],
        },
        {
          type: "related",
          links: [
            { label: "useMemo", href: "/docs/hooks/usememo" },
            { label: "useEffect", href: "/docs/hooks/useeffect" },
          ],
        },
      ],
    },
    {
      slug: "usereducer",
      title: "useReducer",
      description:
        "Model state updates with a reducer function and explicit actions.",
      keywords: ["useReducer", "dispatch", "reducer", "form state"],
      content: [
        {
          type: "heading",
          text: "Introduction",
        },
        {
          type: "paragraph",
          text: "useReducer is an alternative to useState for state that updates through well-defined actions. You pass a reducer (state, action) => newState and receive [state, dispatch]. Dispatching an action asks React to run the reducer and re-render with the result—similar in spirit to Redux, but local to one component or custom hook.",
        },
        {
          type: "paragraph",
          text: "Reach for useReducer when multiple fields change together, when the next state depends on logic you do not want scattered across handlers, or when you want readable action types for debugging.",
        },
        {
          type: "heading",
          text: "How it works",
        },
        {
          type: "paragraph",
          text: "React stores the current state on the Hook fiber. dispatch(action) schedules an update; React calls your reducer with the previous state and action, then stores the returned state. The reducer must be pure: no mutations, no side effects.",
        },
        {
          type: "diagram",
          kind: "flow",
          title: "Dispatch flow",
          steps: [
            "Event handler calls dispatch({ type: 'increment' })",
            "React runs reducer(prevState, action)",
            "New state stored; component re-renders",
          ],
        },
        {
          type: "heading",
          text: "Syntax and structure",
        },
        {
          type: "table",
          headers: ["Form", "Meaning"],
          rows: [
            ["useReducer(reducer, initialState)", "State with initial value"],
            ["useReducer(reducer, initArg, init)", "Lazy init function third argument"],
            ["dispatch(action)", "Trigger a state transition"],
          ],
        },
        {
          type: "heading",
          text: "Practical example",
        },
        {
          type: "code",
          fileName: "useReducerCounter.js",
          language: "javascript",
          explain: "Simple counter with explicit action types.",
          code: `import React, { useReducer } from "react";
import { Pressable, Text, View, StyleSheet } from "react-native";

const initial = { count: 0 };

function reducer(state, action) {
  switch (action.type) {
    case "increment":
      return { count: state.count + 1 };
    case "decrement":
      return { count: state.count - 1 };
    case "reset":
      return initial;
    default:
      return state;
  }
}

export function Stepper() {
  const [state, dispatch] = useReducer(reducer, initial);

  return (
    <View style={styles.row}>
      <Pressable onPress={() => dispatch({ type: "decrement" })}>
        <Text>−</Text>
      </Pressable>
      <Text style={styles.value}>{state.count}</Text>
      <Pressable onPress={() => dispatch({ type: "increment" })}>
        <Text>+</Text>
      </Pressable>
      <Pressable onPress={() => dispatch({ type: "reset" })}>
        <Text>Reset</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: "row", alignItems: "center", gap: 16, padding: 16 },
  value: { fontSize: 20, minWidth: 32, textAlign: "center" },
});`,
        },
        {
          type: "code",
          fileName: "useReducerForm.js",
          language: "javascript",
          explain: "Form fields as one state object updated by field name in the action.",
          code: `import React, { useReducer } from "react";
import { TextInput, Text, StyleSheet } from "react-native";

function formReducer(state, action) {
  switch (action.type) {
    case "field":
      return { ...state, [action.name]: action.value };
    case "reset":
      return { email: "", note: "" };
    default:
      return state;
  }
}

export function ContactFields() {
  const [state, dispatch] = useReducer(formReducer, { email: "", note: "" });

  return (
    <>
      <TextInput
        value={state.email}
        onChangeText={(value) =>
          dispatch({ type: "field", name: "email", value })
        }
        placeholder="Email"
        style={styles.input}
      />
      <TextInput
        value={state.note}
        onChangeText={(value) =>
          dispatch({ type: "field", name: "note", value })
        }
        placeholder="Note"
        style={styles.input}
      />
      <Text onPress={() => dispatch({ type: "reset" })}>Clear</Text>
    </>
  );
}

const styles = StyleSheet.create({
  input: { margin: 8, borderWidth: 1, borderColor: "#ccc", padding: 10 },
});`,
        },
        {
          type: "heading",
          text: "Common mistakes",
        },
        {
          type: "list",
          items: [
            "Mutating state inside the reducer instead of returning new objects.",
            "Putting async logic inside the reducer—side effects belong in useEffect or event handlers after dispatch.",
            "Default case missing, silently returning undefined and breaking state.",
            "Using useReducer for a single boolean toggle without benefit over useState.",
          ],
        },
        {
          type: "heading",
          text: "Best practices",
        },
        {
          type: "list",
          items: [
            "Keep action types as plain strings or constants shared with tests.",
            "Colocate reducer with the screen or extract to useLoginForm-style custom hooks.",
            "Use lazy init when initial state is expensive or read from storage once.",
            "Compose useReducer with useContext to pass [state, dispatch] through a provider when needed.",
          ],
        },
        {
          type: "related",
          links: [
            { label: "useState", href: "/docs/hooks/usestate" },
            { label: "Custom hooks", href: "/docs/hooks/custom-hooks" },
          ],
        },
      ],
    },
    {
      slug: "uselayouteffect",
      title: "useLayoutEffect",
      description:
        "Run effects synchronously after layout and before the screen is painted.",
      keywords: ["useLayoutEffect", "layout", "measure"],
      content: [
        {
          type: "heading",
          text: "Introduction",
        },
        {
          type: "paragraph",
          text: "useLayoutEffect has the same API as useEffect, but React runs it synchronously after all DOM or native mutations and before the browser or native frame paints. Use it when you must read layout or size and synchronously adjust state before the user sees a frame—avoiding a flash of wrong content.",
        },
        {
          type: "paragraph",
          text: "On React Native, useLayoutEffect runs after layout is calculated for the native views in that commit. Prefer useEffect by default; reach for useLayoutEffect only when you observe visual flicker or incorrect first paint that measurement fixes.",
        },
        {
          type: "heading",
          text: "How it works",
        },
        {
          type: "paragraph",
          text: "Render → commit native tree → useLayoutEffect fires → paint. Because it blocks painting, heavy work in useLayoutEffect hurts perceived performance. Cleanup runs with the same timing rules as useEffect, but on the layout pass.",
        },
        {
          type: "diagram",
          kind: "compare-labels",
          title: "useLayoutEffect vs useEffect",
          items: [
            {
              label: "useLayoutEffect",
              text: "Synchronous after layout, before paint. Use for measure-then-update UI.",
            },
            {
              label: "useEffect",
              text: "Runs after paint (passive). Default for fetch, subscriptions, logging.",
            },
          ],
        },
        {
          type: "callout",
          tone: "warning",
          text: "On the server, useLayoutEffect triggers a warning because layout does not exist. React Native apps are client-only; still avoid blocking the JS thread with long layout effects.",
        },
        {
          type: "heading",
          text: "Syntax and structure",
        },
        {
          type: "code",
          fileName: "useLayoutEffect-signature.js",
          language: "javascript",
          code: `useLayoutEffect(() => {
  // Read layout, then setState synchronously
  return () => {
    // Cleanup
  };
}, [deps]);`,
        },
        {
          type: "heading",
          text: "Practical example",
        },
        {
          type: "code",
          fileName: "useLayoutEffectMeasure.js",
          language: "javascript",
          explain: "Measure a View height on layout and store it before paint to position a tooltip.",
          code: `import React, { useLayoutEffect, useRef, useState } from "react";
import { View, Text, StyleSheet } from "react-native";

export function LabelWithTooltip({ label, hint }) {
  const anchorRef = useRef(null);
  const [anchorHeight, setAnchorHeight] = useState(0);

  useLayoutEffect(() => {
    anchorRef.current?.measure((_x, _y, _w, h) => {
      setAnchorHeight(h);
    });
  }, [label]);

  return (
    <View>
      <View ref={anchorRef} collapsable={false}>
        <Text style={styles.label}>{label}</Text>
      </View>
      {hint ? (
        <Text style={[styles.hint, { marginTop: anchorHeight > 0 ? 4 : 0 }]}>
          {hint}
        </Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  label: { fontSize: 16, fontWeight: "600" },
  hint: { fontSize: 12, color: "#555" },
});`,
        },
        {
          type: "heading",
          text: "Common mistakes",
        },
        {
          type: "list",
          items: [
            "Using useLayoutEffect for data fetching or subscriptions—blocks paint unnecessarily.",
            "Calling measure without collapsable={false} on Android when the view may be optimized away.",
            "Setting large state updates in layout effect on every render, janking scroll.",
            "Duplicating the same logic in useEffect and useLayoutEffect without a clear reason.",
          ],
        },
        {
          type: "heading",
          text: "Best practices",
        },
        {
          type: "list",
          items: [
            "Default to useEffect; upgrade to useLayoutEffect only when flicker is reproducible.",
            "Keep layout effect work small: measure, compute, single setState.",
            "Consider onLayout prop for many RN layout needs—it fires when layout changes.",
            "Document why layout timing is required when future readers see useLayoutEffect.",
          ],
        },
        {
          type: "related",
          links: [
            { label: "useEffect", href: "/docs/hooks/useeffect" },
            { label: "useRef", href: "/docs/hooks/useref" },
          ],
        },
      ],
    },
    {
      slug: "custom-hooks",
      title: "Custom hooks",
      description:
        "Extract and reuse stateful logic with functions named useSomething.",
      keywords: ["custom hook", "useFetch", "composition"],
      content: [
        {
          type: "heading",
          text: "Introduction",
        },
        {
          type: "paragraph",
          text: "A custom Hook is a JavaScript function whose name starts with use and that may call other Hooks. It is not a React API—it is a pattern for sharing stateful logic between components. Each call site gets its own isolated Hook state, just like useState.",
        },
        {
          type: "paragraph",
          text: "React Native teams use custom hooks for data fetching, keyboard height, debounced search, permissions, and auth session reads—keeping screens thin and testable.",
        },
        {
          type: "heading",
          text: "How it works",
        },
        {
          type: "paragraph",
          text: "Custom hooks follow the same Rules of Hooks: call them only at the top level of components or other custom hooks. They compose built-in hooks and return whatever API you design: values, setters, or imperative handles.",
        },
        {
          type: "diagram",
          kind: "flow",
          title: "Composing hooks",
          steps: [
            "useFetch calls useState + useEffect + useCallback",
            "ProfileScreen calls useFetch(url)",
            "SettingsScreen calls useFetch(otherUrl)",
            "Separate state per screen instance",
          ],
        },
        {
          type: "heading",
          text: "Syntax and structure",
        },
        {
          type: "list",
          items: [
            "Name must start with use so linters enforce Hook rules.",
            "May accept parameters and return any structure (object, tuple, functions).",
            "Side effects inside custom hooks use useEffect, not the custom hook body directly.",
          ],
        },
        {
          type: "heading",
          text: "Practical example",
        },
        {
          type: "code",
          fileName: "useFetch.js",
          language: "javascript",
          explain: "Reusable fetch hook with loading, error, data, and reload.",
          code: `import { useCallback, useEffect, useState } from "react";

export function useFetch(url) {
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(Boolean(url));

  const reload = useCallback(async () => {
    if (!url) return;
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(url);
      if (!response.ok) throw new Error(\`HTTP \${response.status}\`);
      const json = await response.json();
      setData(json);
    } catch (e) {
      setError(e.message);
      setData(null);
    } finally {
      setLoading(false);
    }
  }, [url]);

  useEffect(() => {
    let active = true;
    (async () => {
      await reload();
      if (!active) return;
    })();
    return () => {
      active = false;
    };
  }, [reload]);

  return { data, error, loading, reload };
}`,
        },
        {
          type: "code",
          fileName: "useFetchScreen.js",
          language: "javascript",
          explain: "Screen consumes the hook; UI stays declarative.",
          code: `import React from "react";
import { ActivityIndicator, Pressable, Text, View } from "react-native";
import { useFetch } from "./useFetch";

export function PostsScreen() {
  const { data, loading, error, reload } = useFetch(
    "https://api.example.com/posts"
  );

  if (loading) return <ActivityIndicator />;
  if (error) {
    return (
      <View>
        <Text>{error}</Text>
        <Pressable onPress={reload}>
          <Text>Retry</Text>
        </Pressable>
      </View>
    );
  }

  return <Text>{data?.length ?? 0} posts</Text>;
}`,
        },
        {
          type: "code",
          fileName: "useKeyboardHeight.js",
          language: "javascript",
          explain: "Wrap Keyboard API listeners; typical RN-specific custom hook.",
          code: `import { useEffect, useState } from "react";
import { Keyboard, Platform } from "react-native";

export function useKeyboardHeight() {
  const [height, setHeight] = useState(0);

  useEffect(() => {
    const showEvent = Platform.OS === "ios" ? "keyboardWillShow" : "keyboardDidShow";
    const hideEvent = Platform.OS === "ios" ? "keyboardWillHide" : "keyboardDidHide";

    const show = Keyboard.addListener(showEvent, (e) => {
      setHeight(e.endCoordinates.height);
    });
    const hide = Keyboard.addListener(hideEvent, () => setHeight(0));

    return () => {
      show.remove();
      hide.remove();
    };
  }, []);

  return height;
}`,
        },
        {
          type: "heading",
          text: "Common mistakes",
        },
        {
          type: "list",
          items: [
            "Naming a function useFoo without calling Hooks inside—confuses tooling and readers.",
            "Calling custom hooks conditionally or from class components.",
            "Returning new object literals every render from the hook without useMemo when consumers depend on referential equality.",
            "Hiding required cleanup—every subscription in a custom hook should unwind in useEffect return.",
          ],
        },
        {
          type: "heading",
          text: "Best practices",
        },
        {
          type: "list",
          items: [
            "One concern per hook (useFetch, useDebounce, useAuth) rather than useEverything.",
            "Return stable callbacks with useCallback when exposing reload or imperative actions.",
            "Document parameters and return shape; TypeScript interfaces help consumers.",
            "Unit-test reducers and pure helpers; test hooks with @testing-library/react-native where needed.",
          ],
        },
        {
          type: "related",
          links: [
            { label: "useEffect", href: "/docs/hooks/useeffect" },
            { label: "Hooks overview", href: "/docs/hooks" },
            { label: "useReducer", href: "/docs/hooks/usereducer" },
          ],
        },
      ],
    },
  ],
};