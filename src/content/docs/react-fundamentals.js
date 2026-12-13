export const section = {
  slug: "react-fundamentals",
  title: "React Fundamentals",
  description:
    "Component model, props, state, and UI patterns that apply to React Native.",
  pages: [
    {
      slug: "index",
      title: "Overview",
      description: "How React thinks about UI: components, data flow, and renders.",
      keywords: ["react", "components", "declarative"],
      content: [
        {
          type: "paragraph",
          text: "React Native uses React's component model. You describe UI as a function of state and props; React reconciles changes to native views.",
        },
        {
          type: "list",
          items: [
            "Components are reusable building blocks (screens, buttons, rows).",
            "Props flow down; events flow up via callbacks.",
            "State is local data that triggers re-render when updated.",
            "JSX is syntax sugar for React.createElement.",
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
      ],
    },
    {
      slug: "components",
      title: "Components",
      description: "Function components, composition, and file structure.",
      keywords: ["function component", "composition"],
      content: [
        {
          type: "paragraph",
          text: "Use function components for all new code. Split UI into small components with clear names (ProductCard, EmptyState).",
        },
        {
          type: "code",
          fileName: "Composition.js",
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
  card: { padding: 16, borderRadius: 12, backgroundColor: "#fff" },
  title: { fontSize: 16, fontWeight: "600" },
  price: { marginTop: 4, color: "#444" },
  badge: {
    alignSelf: "flex-start",
    marginTop: 8,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    backgroundColor: "#eef",
  },
  badgeText: { fontSize: 12, color: "#225" },
});`,
        },
      ],
    },
    {
      slug: "props",
      title: "Props",
      description: "Pass data and callbacks into child components.",
      keywords: ["props", "readonly", "callback"],
      content: [
        {
          type: "code",
          fileName: "PropsFlow.js",
          language: "javascript",
          code: `import React from "react";
import { Pressable, Text, View, StyleSheet } from "react-native";

export function Counter({ value, onIncrement, step = 1 }) {
  return (
    <View style={styles.row}>
      <Text style={styles.value}>{value}</Text>
      <Pressable style={styles.button} onPress={() => onIncrement(step)}>
        <Text style={styles.buttonText}>+{step}</Text>
      </Pressable>
    </View>
  );
}

// Parent
export function SettingsScreen() {
  const [count, setCount] = React.useState(0);
  return (
    <Counter
      value={count}
      step={5}
      onIncrement={(amount) => setCount((c) => c + amount)}
    />
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: "row", alignItems: "center", gap: 12 },
  value: { fontSize: 24, minWidth: 40 },
  button: { paddingHorizontal: 16, paddingVertical: 10, backgroundColor: "#111" },
  buttonText: { color: "#fff", fontWeight: "600" },
});`,
        },
        {
          type: "callout",
          tone: "info",
          text: "Props are read-only. If a child needs to change data, lift state to the parent and pass a setter callback.",
        },
      ],
    },
    {
      slug: "state",
      title: "State",
      description: "Local UI state with useState and update patterns.",
      keywords: ["useState", "re-render", "functional update"],
      content: [
        {
          type: "code",
          fileName: "StateToggle.js",
          language: "javascript",
          code: `import React, { useState } from "react";
import { Pressable, Text, View, StyleSheet } from "react-native";

export function VisibilityPanel() {
  const [visible, setVisible] = useState(true);
  const [likes, setLikes] = useState(0);

  return (
    <View style={styles.container}>
      {visible ? <Text style={styles.body}>Content block</Text> : null}
      <Pressable onPress={() => setVisible((v) => !v)}>
        <Text>{visible ? "Hide" : "Show"}</Text>
      </Pressable>
      <Pressable onPress={() => setLikes((n) => n + 1)}>
        <Text>Likes: {likes}</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, gap: 12 },
  body: { fontSize: 16 },
});`,
        },
        {
          type: "callout",
          tone: "warning",
          text: "Never mutate state directly (e.g. items.push). Create new arrays/objects so React detects the change.",
        },
      ],
    },
    {
      slug: "jsx",
      title: "JSX",
      description: "Expressions, fragments, and React Native primitives.",
      keywords: ["jsx", "View", "Text"],
      content: [
        {
          type: "list",
          items: [
            "Wrap multiple siblings in a parent View or React.Fragment.",
            "All text must live inside <Text> in React Native.",
            "Use curly braces for JavaScript expressions.",
            "style accepts objects or arrays for conditional styles.",
          ],
        },
        {
          type: "code",
          fileName: "JsxPatterns.js",
          language: "javascript",
          code: `import React from "react";
import { View, Text, StyleSheet } from "react-native";

export function StatusRow({ status, count }) {
  const color =
    status === "error" ? "#b00020" : status === "ok" ? "#1b5e20" : "#666";

  return (
  <>
    <View style={styles.row}>
      <View style={[styles.dot, { backgroundColor: color }]} />
      <Text style={styles.label}>
        {status.toUpperCase()} ({count})
      </Text>
    </View>
  </>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: "row", alignItems: "center", gap: 8 },
  dot: { width: 10, height: 10, borderRadius: 5 },
  label: { fontSize: 14 },
});`,
        },
      ],
    },
    {
      slug: "event-handling",
      title: "Event handling",
      description: "Press, change, and submit handlers in React Native.",
      keywords: ["onPress", "onChangeText", "synthetic event"],
      content: [
        {
          type: "code",
          fileName: "Events.js",
          language: "javascript",
          code: `import React, { useState } from "react";
import {
  Pressable,
  Text,
  TextInput,
  View,
  StyleSheet,
  Keyboard,
} from "react-native";

export function LoginForm({ onSubmit }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  function handleSubmit() {
    Keyboard.dismiss();
    onSubmit({ email: email.trim(), password });
  }

  return (
    <View style={styles.form}>
      <TextInput
        placeholder="Email"
        autoCapitalize="none"
        keyboardType="email-address"
        value={email}
        onChangeText={setEmail}
        style={styles.input}
      />
      <TextInput
        placeholder="Password"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
        style={styles.input}
      />
      <Pressable style={styles.button} onPress={handleSubmit}>
        <Text style={styles.buttonText}>Sign in</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  form: { padding: 16, gap: 12 },
  input: { borderWidth: 1, borderColor: "#ccc", borderRadius: 8, padding: 12 },
  button: { backgroundColor: "#111", padding: 14, borderRadius: 8, alignItems: "center" },
  buttonText: { color: "#fff", fontWeight: "600" },
});`,
        },
      ],
    },
    {
      slug: "conditional-rendering",
      title: "Conditional rendering",
      description: "Show loading, empty, and error UI without nested spaghetti.",
      keywords: ["conditional", "ternary", "short-circuit"],
      content: [
        {
          type: "code",
          fileName: "ConditionalUI.js",
          language: "javascript",
          code: `import React from "react";
import { ActivityIndicator, Text, View, StyleSheet } from "react-native";

export function Feed({ loading, error, items }) {
  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.center}>
        <Text style={styles.error}>{error}</Text>
      </View>
    );
  }

  if (!items.length) {
    return (
      <View style={styles.center}>
        <Text>No posts yet.</Text>
      </View>
    );
  }

  return (
    <View style={styles.list}>
      {items.map((item) => (
        <Text key={item.id} style={styles.row}>{item.title}</Text>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, justifyContent: "center", alignItems: "center", padding: 24 },
  error: { color: "#b00020" },
  list: { padding: 16, gap: 8 },
  row: { fontSize: 16 },
});`,
        },
        {
          type: "callout",
          tone: "info",
          text: "Early returns for loading/error keep the happy path readable. Use && only when the left side is boolean.",
        },
      ],
    },
  ],
};