export const section = {
  slug: "react-fundamentals",
  title: "React",
  description:
    "Component model, state, and rendering concepts shared by React on the web and React Native.",
  pages: [
    {
      slug: "index",
      title: "What is React?",
      description: "Declarative UI, components, and how React Native fits the picture.",
      keywords: ["react", "declarative", "react native"],
      content: [
        {
          type: "heading",
          text: "Introduction",
        },
        {
          type: "paragraph",
          text: "React is a library for building user interfaces from reusable components. You describe what the UI should look like for a given state; React updates the view when state changes. On the web, React targets the DOM; React Native uses the same ideas but renders to native iOS and Android views.",
        },
        {
          type: "paragraph",
          text: "You do not imperatively tweak widgets. Instead you pass data into components as props, hold local data in state, and let React reconcile differences between renders.",
        },
        {
          type: "diagram",
          kind: "compare-labels",
          title: "React web vs React Native",
          items: [
            {
              label: "React (web)",
              text: "Components return JSX mapped to HTML elements (div, button). Styling uses CSS. Events are DOM events (onClick).",
            },
            {
              label: "React Native",
              text: "Components return JSX mapped to native primitives (View, Text, Pressable). Styling uses StyleSheet objects. Gestures use the native responder system.",
            },
          ],
          caption: "Hooks, context, and reconciliation rules are the same; primitives and layout differ.",
        },
        {
          type: "heading",
          text: "Mental model",
        },
        {
          type: "list",
          items: [
            "UI = f(state, props).",
            "One-way data flow: props down, events up.",
            "Re-renders are cheap to request but should stay purposeful.",
            "Composition beats inheritance for sharing UI.",
          ],
        },
        {
          type: "code",
          fileName: "HelloApp.js",
          language: "javascript",
          code: `import React from "react";
import { SafeAreaView, Text, StyleSheet } from "react-native";

export default function App() {
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Hello, React Native</Text>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center" },
  title: { fontSize: 20, fontWeight: "600" },
});`,
        },
        {
          type: "related",
          links: [
            { label: "JSX", href: "/docs/react-fundamentals/jsx" },
            { label: "React Native basics", href: "/docs/react-native/index" },
          ],
        },
      ],
    },
    {
      slug: "jsx",
      title: "JSX",
      description: "Syntax for describing UI trees in JavaScript.",
      keywords: ["jsx", "elements", "fragments"],
      content: [
        {
          type: "heading",
          text: "Introduction",
        },
        {
          type: "paragraph",
          text: "JSX is a syntax extension that looks like HTML inside JavaScript. Under the hood, JSX compiles to React.createElement(type, props, ...children). You must close all tags, use className on the web but style objects in React Native, and wrap adjacent elements in a fragment or parent.",
        },
        {
          type: "subheading",
          text: "Rules of thumb",
        },
        {
          type: "list",
          items: [
            "One parent per return (or use <>...</> fragments).",
            "Embed expressions with {curly braces}.",
            "camelCase prop names (onPress, not onclick in RN).",
            "JSX is not a string—do not quote it.",
          ],
        },
        {
          type: "heading",
          text: "Examples",
        },
        {
          type: "code",
          fileName: "jsx.js",
          language: "javascript",
          code: `import React from "react";
import { View, Text } from "react-native";

export function Greeting({ name, vip }) {
  return (
  <>
      <View>
        <Text>Hello, {name ?? "Guest"}</Text>
        {vip ? <Text>VIP</Text> : null}
      </View>
    </>
  );
}

// Compiled shape (simplified):
// React.createElement(
//   View,
//   null,
//   React.createElement(Text, null, "Hello, ", name)
// );`,
        },
        {
          type: "related",
          links: [
            { label: "Components", href: "/docs/react-fundamentals/components" },
          ],
        },
      ],
    },
    {
      slug: "components",
      title: "Components",
      description: "Function components, files, and composition.",
      keywords: ["component", "function component"],
      content: [
        {
          type: "heading",
          text: "Introduction",
        },
        {
          type: "paragraph",
          text: "Components are named, reusable UI units. Modern code uses function components exclusively. Split screens into presentational pieces (Card, Avatar, EmptyState) with clear prop interfaces. React Native screens typically live under app/ or src/screens/ and default-export one component.",
        },
        {
          type: "heading",
          text: "Examples",
        },
        {
          type: "code",
          fileName: "ProductCard.js",
          language: "javascript",
          code: `import React from "react";
import { View, Text, StyleSheet } from "react-native";

function Badge({ label }) {
  return (
    <View style={styles.badge}>
      <Text style={styles.badgeText}>{label}</Text>
    </View>
  );
}

export function ProductCard({ title, price, tag }) {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.price}>$\{price}</Text>
      {tag ? <Badge label={tag} /> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  card: { padding: 16, borderWidth: 1, borderColor: "#ccc", borderRadius: 8 },
  title: { fontSize: 16, fontWeight: "600" },
  price: { marginTop: 4 },
  badge: { marginTop: 8, alignSelf: "flex-start", paddingHorizontal: 8, paddingVertical: 2, backgroundColor: "#eee" },
  badgeText: { fontSize: 12 },
});`,
        },
        {
          type: "callout",
          tone: "info",
          text: "On the web you might use semantic HTML elements; in React Native you compose View and Text instead of div and span.",
        },
        {
          type: "related",
          links: [
            { label: "Composition", href: "/docs/react-fundamentals/composition" },
            { label: "Props", href: "/docs/react-fundamentals/props" },
          ],
        },
      ],
    },
    {
      slug: "props",
      title: "Props",
      description: "Inputs to components—read-only data from parents.",
      keywords: ["props", "read-only", "children"],
      content: [
        {
          type: "heading",
          text: "Introduction",
        },
        {
          type: "paragraph",
          text: "Props are arguments to your component function. They flow from parent to child and must be treated as immutable inside the child. Changing UI means the parent passes new props or updates its own state. children is a special prop: nested JSX between opening and closing tags.",
        },
        {
          type: "heading",
          text: "Examples",
        },
        {
          type: "code",
          fileName: "props.js",
          language: "javascript",
          code: `import React from "react";
import { Pressable, Text, View, StyleSheet } from "react-native";

export function PrimaryButton({ label, onPress, disabled }) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={[styles.btn, disabled && styles.disabled]}
    >
      <Text style={styles.label}>{label}</Text>
    </Pressable>
  );
}

export function Card({ title, children }) {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>{title}</Text>
      {children}
    </View>
  );
}

// <PrimaryButton label="Save" onPress={save} />
// <Card title="Details"><Text>Body</Text></Card>`,
        },
        {
          type: "callout",
          tone: "warning",
          text: "Do not mutate props or objects you receive from parents. Clone or lift state up when both sides need write access.",
        },
        {
          type: "related",
          links: [
            { label: "State", href: "/docs/react-fundamentals/state" },
            { label: "Lifting state", href: "/docs/react-fundamentals/lifting-state" },
          ],
        },
      ],
    },
    {
      slug: "state",
      title: "State",
      description: "Local mutable UI data and setState patterns.",
      keywords: ["state", "useState", "re-render"],
      content: [
        {
          type: "heading",
          text: "Introduction",
        },
        {
          type: "paragraph",
          text: "State is data a component owns and can change over time. When state updates, React schedules a re-render. In function components use the useState hook (see Hooks section for detail). Updates are asynchronous and may batch—use functional updates when the next state depends on the previous.",
        },
        {
          type: "heading",
          text: "Examples",
        },
        {
          type: "code",
          fileName: "state-counter.js",
          language: "javascript",
          code: `import React, { useState } from "react";
import { Pressable, Text, View, StyleSheet } from "react-native";

export function Counter() {
  const [count, setCount] = useState(0);

  return (
    <View style={styles.row}>
      <Pressable style={styles.btn} onPress={() => setCount((c) => c - 1)}>
        <Text>−</Text>
      </Pressable>
      <Text style={styles.value}>{count}</Text>
      <Pressable style={styles.btn} onPress={() => setCount((c) => c + 1)}>
        <Text>+</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: "row", alignItems: "center", gap: 12 },
  btn: { padding: 12, borderWidth: 1, borderColor: "#111" },
  value: { minWidth: 32, textAlign: "center", fontSize: 18 },
});`,
        },
        {
          type: "related",
          links: [
            { label: "useState", href: "/docs/hooks/usestate" },
            { label: "Rendering", href: "/docs/react-fundamentals/rendering" },
          ],
        },
      ],
    },
    {
      slug: "rendering",
      title: "Rendering",
      description: "When React paints UI and what triggers a render.",
      keywords: ["render", "re-render", "batch"],
      content: [
        {
          type: "heading",
          text: "Introduction",
        },
        {
          type: "paragraph",
          text: "Render is calling your component function to produce an element tree. React compares the new tree with the last one and applies minimal updates to the host (DOM or native). A component re-renders when its state changes, its parent re-renders and passes new props, or a subscribed context value changes.",
        },
        {
          type: "ordered-list",
          items: [
            "Event handler calls setState or parent updates props.",
            "React calls the component function again.",
            "Reconciliation diffing decides which host nodes move, update props, or unmount.",
            "React Native commits layout and paint on the native side.",
          ],
        },
        {
          type: "callout",
          tone: "info",
          text: "Rendering is not committing. Keep render pure—no network side effects or subscriptions inside the component body; use useEffect instead.",
        },
        {
          type: "related",
          links: [
            { label: "Virtual DOM", href: "/docs/react-fundamentals/virtual-dom" },
            { label: "Performance", href: "/docs/react-fundamentals/performance" },
          ],
        },
      ],
    },
    {
      slug: "virtual-dom",
      title: "Virtual DOM and reconciliation",
      description: "Element trees, diffing, and the Fiber model (conceptual).",
      keywords: ["reconciliation", "fiber", "virtual dom"],
      content: [
        {
          type: "heading",
          text: "Introduction",
        },
        {
          type: "paragraph",
          text: "React builds a lightweight description of UI—React elements—as a tree. On each render it compares the new tree with the previous snapshot (reconciliation) to find changes. The term Virtual DOM is shorthand; React 18’s Fiber architecture can pause, prioritize, and resume work for smoother UX.",
        },
        {
          type: "paragraph",
          text: "React Native uses the same reconciler; host components are View and Text instead of div and span. Keys help React match list items across renders.",
        },
        {
          type: "diagram",
          kind: "flow",
          title: "Reconciliation at a glance",
          steps: [
            "Render produces a new element tree.",
            "Diff against previous tree per component type and key.",
            "Mark prop/text changes on host nodes.",
            "Commit updates to native views or DOM.",
          ],
        },
        {
          type: "related",
          links: [
            { label: "Lists and keys", href: "/docs/react-fundamentals/lists-keys" },
          ],
        },
      ],
    },
    {
      slug: "conditional-rendering",
      title: "Conditional rendering",
      description: "Show UI branches based on state and props.",
      keywords: ["conditional", "&&", "ternary"],
      content: [
        {
          type: "heading",
          text: "Introduction",
        },
        {
          type: "paragraph",
          text: "Not every component tree is static. Return different elements based on loading flags, errors, permissions, or empty data. Use if/return for early exits, ternary for two branches, and && for optional single elements—mind falsy numbers (0) rendering accidentally.",
        },
        {
          type: "heading",
          text: "Examples",
        },
        {
          type: "code",
          fileName: "conditional.js",
          language: "javascript",
          code: `import React from "react";
import { ActivityIndicator, Text, View } from "react-native";

export function Feed({ status, error, items }) {
  if (status === "loading") {
    return <ActivityIndicator />;
  }

  if (error) {
    return <Text role="alert">{error}</Text>;
  }

  if (items.length === 0) {
    return <Text>No posts yet.</Text>;
  }

  return (
    <View>
      {items.map((item) => (
        <Text key={item.id}>{item.title}</Text>
      ))}
    </View>
  );
}`,
        },
        {
          type: "callout",
          tone: "tip",
          text: "Prefer early returns for loading and error screens—they keep the happy path unindented.",
        },
        {
          type: "related",
          links: [
            { label: "Loading states", href: "/docs/api-reference/loading-states" },
          ],
        },
      ],
    },
    {
      slug: "lists-keys",
      title: "Lists and keys",
      description: "Render collections and why stable keys matter.",
      keywords: ["list", "key", "flatlist"],
      content: [
        {
          type: "heading",
          text: "Introduction",
        },
        {
          type: "paragraph",
          text: "Lists map data rows to row components. Keys tell React which item is which across reorders, inserts, and deletes. Use stable ids from your data—never array index when the list can change order. On React Native, prefer FlatList or SectionList for performance; map is fine for tiny static lists.",
        },
        {
          type: "heading",
          text: "Examples",
        },
        {
          type: "code",
          fileName: "lists-keys.js",
          language: "javascript",
          code: `import React from "react";
import { FlatList, Text, View, StyleSheet } from "react-native";

export function MessageList({ messages }) {
  return (
    <FlatList
      data={messages}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <View style={styles.row}>
          <Text>{item.author}</Text>
          <Text>{item.body}</Text>
        </View>
      )}
      ItemSeparatorComponent={() => <View style={styles.sep} />}
    />
  );
}

const styles = StyleSheet.create({
  row: { padding: 12 },
  sep: { height: 1, backgroundColor: "#eee" },
});`,
        },
        {
          type: "callout",
          tone: "warning",
          text: "Web virtualized libraries (react-window) differ from RN lists, but the key rules are identical.",
        },
        {
          type: "related",
          links: [
            { label: "Arrays", href: "/docs/javascript/arrays" },
          ],
        },
      ],
    },
    {
      slug: "events",
      title: "Events",
      description: "Handlers, synthetic events on web, and Pressable in RN.",
      keywords: ["events", "onPress", "handler"],
      content: [
        {
          type: "heading",
          text: "Introduction",
        },
        {
          type: "paragraph",
          text: "Events connect user input to state updates. On the web, React normalizes DOM events (onClick). React Native uses direct props like onPress and onChangeText on built-in components. Handlers receive an event object or value; call setState or invoke a parent callback passed via props.",
        },
        {
          type: "heading",
          text: "Examples",
        },
        {
          type: "code",
          fileName: "events.js",
          language: "javascript",
          code: `import React, { useState } from "react";
import { Pressable, Text, TextInput, View, StyleSheet } from "react-native";

export function SearchField({ onSubmit }) {
  const [query, setQuery] = useState("");

  return (
    <View style={styles.row}>
      <TextInput
        value={query}
        onChangeText={setQuery}
        placeholder="Search"
        style={styles.input}
        returnKeyType="search"
        onSubmitEditing={() => onSubmit(query)}
      />
      <Pressable style={styles.btn} onPress={() => onSubmit(query)}>
        <Text>Go</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: "row", gap: 8, padding: 16 },
  input: { flex: 1, borderWidth: 1, borderColor: "#ccc", padding: 10 },
  btn: { padding: 10, borderWidth: 1, borderColor: "#111" },
});`,
        },
        {
          type: "related",
          links: [
            { label: "Forms", href: "/docs/react-fundamentals/forms" },
          ],
        },
      ],
    },
    {
      slug: "forms",
      title: "Forms",
      description: "Controlled inputs and submit flow in React Native.",
      keywords: ["forms", "controlled", "TextInput"],
      content: [
        {
          type: "heading",
          text: "Introduction",
        },
        {
          type: "paragraph",
          text: "A controlled input displays value from state and pipes changes through onChangeText. The React state is the source of truth—ideal for validation and submit buttons. On the web you also handle form onSubmit; in React Native you typically wire Pressable or onSubmitEditing instead of a native form element.",
        },
        {
          type: "heading",
          text: "Examples",
        },
        {
          type: "code",
          fileName: "forms.js",
          language: "javascript",
          code: `import React, { useState } from "react";
import { Pressable, Text, TextInput, View, StyleSheet } from "react-native";

export function SignInForm({ onSignIn }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const valid = email.includes("@") && password.length >= 8;

  return (
    <View style={styles.form}>
      <TextInput
        autoCapitalize="none"
        keyboardType="email-address"
        value={email}
        onChangeText={setEmail}
        placeholder="Email"
        style={styles.input}
      />
      <TextInput
        secureTextEntry
        value={password}
        onChangeText={setPassword}
        placeholder="Password"
        style={styles.input}
      />
      <Pressable
        disabled={!valid}
        style={[styles.submit, !valid && styles.disabled]}
        onPress={() => onSignIn({ email, password })}
      >
        <Text>Sign in</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  form: { padding: 16, gap: 12 },
  input: { borderWidth: 1, borderColor: "#ccc", padding: 12, borderRadius: 8 },
  submit: { padding: 14, alignItems: "center", borderWidth: 1, borderColor: "#111" },
  disabled: { opacity: 0.5 },
});`,
        },
        {
          type: "related",
          links: [
            { label: "State", href: "/docs/react-fundamentals/state" },
          ],
        },
      ],
    },
    {
      slug: "context",
      title: "Context",
      description: "Share values without prop drilling.",
      keywords: ["context", "provider", "useContext"],
      content: [
        {
          type: "heading",
          text: "Introduction",
        },
        {
          type: "paragraph",
          text: "Context passes data through the tree without manually threading props on every level. Create a context, wrap a subtree with Provider, read with useContext. Good for theme, auth session, or locale—avoid putting fast-changing values in context or everything below re-renders.",
        },
        {
          type: "heading",
          text: "Examples",
        },
        {
          type: "code",
          fileName: "context-theme.js",
          language: "javascript",
          code: `import React, { createContext, useContext, useMemo, useState } from "react";
import { Text, View } from "react-native";

const ThemeContext = createContext({ mode: "light" });

export function ThemeProvider({ children }) {
  const [mode, setMode] = useState("light");
  const value = useMemo(() => ({ mode, setMode }), [mode]);
  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
}

export function ThemedTitle({ children }) {
  const { mode } = useContext(ThemeContext);
  return (
    <View>
      <Text style={{ color: mode === "dark" ? "#fff" : "#111" }}>{children}</Text>
    </View>
  );
}`,
        },
        {
          type: "related",
          links: [
            { label: "Composition", href: "/docs/react-fundamentals/composition" },
          ],
        },
      ],
    },
    {
      slug: "composition",
      title: "Composition",
      description: "Build complex UI by nesting components and slots.",
      keywords: ["composition", "children", "slots"],
      content: [
        {
          type: "heading",
          text: "Introduction",
        },
        {
          type: "paragraph",
          text: "React favors composition over class inheritance. Share behavior with hooks and share layout by wrapping children. A Screen can render a Header, pass actions as props, or expose children for flexible content—same pattern on web and React Native.",
        },
        {
          type: "heading",
          text: "Examples",
        },
        {
          type: "code",
          fileName: "composition.js",
          language: "javascript",
          code: `import React from "react";
import { View, Text, StyleSheet } from "react-native";

export function Screen({ title, actions, children }) {
  return (
    <View style={styles.screen}>
      <View style={styles.header}>
        <Text style={styles.title}>{title}</Text>
        <View style={styles.actions}>{actions}</View>
      </View>
      <View style={styles.body}>{children}</View>
    </View>
  );
}

// <Screen title="Inbox" actions={<FilterButton />}>
//   <MessageList />
// </Screen>`,
        },
        {
          type: "related",
          links: [
            { label: "Components", href: "/docs/react-fundamentals/components" },
          ],
        },
      ],
    },
    {
      slug: "lifting-state",
      title: "Lifting state up",
      description: "Share sibling state from a common parent.",
      keywords: ["lifting state", "shared state"],
      content: [
        {
          type: "heading",
          text: "Introduction",
        },
        {
          type: "paragraph",
          text: "When two components must reflect the same data, move state to their closest common ancestor and pass values down via props. Callbacks let children request updates. This pattern powers filters with lists, wizards with steps, and controlled form fields.",
        },
        {
          type: "diagram",
          kind: "tree",
          title: "State lifted to parent",
          nodes: [
            { kind: "parent", label: "Parent holds selectedId state", level: 0 },
            { kind: "child", label: "List receives selectedId + onSelect", level: 1 },
            { kind: "child", label: "Detail receives selectedId", level: 1 },
          ],
        },
        {
          type: "heading",
          text: "Examples",
        },
        {
          type: "code",
          fileName: "lifting-state.js",
          language: "javascript",
          code: `import React, { useState } from "react";
import { Pressable, Text, View } from "react-native";

function ItemList({ items, selectedId, onSelect }) {
  return items.map((item) => (
    <Pressable key={item.id} onPress={() => onSelect(item.id)}>
      <Text style={{ fontWeight: item.id === selectedId ? "700" : "400" }}>
        {item.label}
      </Text>
    </Pressable>
  ));
}

function ItemDetail({ items, selectedId }) {
  const item = items.find((i) => i.id === selectedId);
  return <Text>{item ? item.description : "Select an item"}</Text>;
}

export function Browser() {
  const items = [
    { id: "a", label: "Alpha", description: "First item" },
    { id: "b", label: "Beta", description: "Second item" },
  ];
  const [selectedId, setSelectedId] = useState(items[0].id);

  return (
    <View>
      <ItemList items={items} selectedId={selectedId} onSelect={setSelectedId} />
      <ItemDetail items={items} selectedId={selectedId} />
    </View>
  );
}`,
        },
        {
          type: "related",
          links: [
            { label: "Props", href: "/docs/react-fundamentals/props" },
            { label: "Context", href: "/docs/react-fundamentals/context" },
          ],
        },
      ],
    },
    {
      slug: "performance",
      title: "Performance",
      description: "Memoization, lists, and avoiding wasted renders.",
      keywords: ["performance", "memo", "useCallback"],
      content: [
        {
          type: "heading",
          text: "Introduction",
        },
        {
          type: "paragraph",
          text: "React is fast by default, but mobile devices punish unnecessary work. Measure first with the React Native perf monitor or Flipper. Then apply targeted fixes: virtualized lists, stable keys, React.memo for pure rows, useCallback/useMemo where profiling shows benefit—not everywhere.",
        },
        {
          type: "list",
          items: [
            "Avoid huge maps inside ScrollView—use FlatList.",
            "Split context so infrequent values do not disturb lists.",
            "Keep state as local as possible.",
            "Defer heavy JS with InteractionManager.runAfterInteractions when appropriate.",
          ],
        },
        {
          type: "heading",
          text: "Examples",
        },
        {
          type: "code",
          fileName: "performance-memo.js",
          language: "javascript",
          code: `import React, { memo, useCallback } from "react";
import { FlatList, Pressable, Text, StyleSheet } from "react-native";

const Row = memo(function Row({ title, onPress }) {
  return (
    <Pressable style={styles.row} onPress={onPress}>
      <Text>{title}</Text>
    </Pressable>
  );
});

export function ItemList({ items, onOpen }) {
  const renderItem = useCallback(
    ({ item }) => <Row title={item.title} onPress={() => onOpen(item.id)} />,
    [onOpen]
  );

  return (
    <FlatList
      data={items}
      keyExtractor={(item) => item.id}
      renderItem={renderItem}
      initialNumToRender={12}
    />
  );
}

const styles = StyleSheet.create({ row: { padding: 16 } });`,
        },
        {
          type: "related",
          links: [
            { label: "useCallback", href: "/docs/hooks/usecallback" },
            { label: "Event loop", href: "/docs/javascript/event-loop" },
          ],
        },
      ],
    },
  ],
};