export const section = {
  slug: "hooks",
  title: "Hooks",
  description: "React hooks for state, side effects, and performance in React Native.",
  pages: [
    {
      slug: "index",
      title: "Hooks overview",
      description: "Rules of hooks and when to reach for each built-in hook.",
      keywords: ["hooks", "rules of hooks"],
      content: [
        {
          type: "list",
          items: [
            "Only call hooks at the top level of function components or custom hooks.",
            "Only call hooks from React functions (not class components, loops, or conditions).",
            "useState / useReducer — state; useEffect — sync with external systems.",
            "useRef — mutable values and DOM/native refs; useMemo / useCallback — memoization.",
          ],
        },
        {
          type: "code",
          fileName: "hooks-skeleton.js",
          language: "javascript",
          code: `import React, { useState, useEffect, useRef, useCallback, useMemo } from "react";

export function ExampleScreen({ userId }) {
  const [data, setData] = useState(null);
  const mounted = useRef(true);

  const load = useCallback(async () => {
    const res = await fetch(\`https://api.example.com/users/\${userId}\`);
    const json = await res.json();
    if (mounted.current) setData(json);
  }, [userId]);

  useEffect(() => {
    mounted.current = true;
    load();
    return () => {
      mounted.current = false;
    };
  }, [load]);

  const displayName = useMemo(() => data?.name ?? "Guest", [data]);

  return null; // render using displayName
}`,
        },
      ],
    },
    {
      slug: "usestate",
      title: "useState",
      description: "Declare local state in function components.",
      keywords: ["useState", "setState"],
      content: [
        {
          type: "code",
          fileName: "useStateForm.js",
          language: "javascript",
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
          type: "callout",
          tone: "info",
          text: "Initial state can be a function for expensive setup: useState(() => computeInitial()).",
        },
      ],
    },
    {
      slug: "useeffect",
      title: "useEffect",
      description: "Fetch data, subscriptions, and timers with cleanup.",
      keywords: ["useEffect", "cleanup", "dependencies"],
      content: [
        {
          type: "code",
          fileName: "useEffectFetch.js",
          language: "javascript",
          code: `import React, { useEffect, useState } from "react";
import { AppState, Text } from "react-native";

export function LiveClock() {
  const [now, setNow] = useState(() => new Date());
  const [appState, setAppState] = useState(AppState.currentState);

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const sub = AppState.addEventListener("change", setAppState);
    return () => sub.remove();
  }, []);

  return <Text>{appState}: {now.toLocaleTimeString()}</Text>;
}`,
        },
        {
          type: "callout",
          tone: "warning",
          text: "Include every value from the component scope that the effect reads in the dependency array (or justify exhaustive-deps exceptions).",
        },
      ],
    },
    {
      slug: "useref",
      title: "useRef",
      description: "Persist values across renders without triggering updates.",
      keywords: ["useRef", "focus", "mutable ref"],
      content: [
        {
          type: "code",
          fileName: "useRefFocus.js",
          language: "javascript",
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
  input: { flex: 1, borderWidth: 1, borderColor: "#ccc", borderRadius: 8, padding: 10 },
});`,
        },
      ],
    },
    {
      slug: "usecallback",
      title: "useCallback",
      description: "Stabilize function references for memoized children and effects.",
      keywords: ["useCallback", "memo"],
      content: [
        {
          type: "code",
          fileName: "useCallbackList.js",
          language: "javascript",
          code: `import React, { useCallback, useState, memo } from "react";
import { FlatList, Pressable, Text, StyleSheet } from "react-native";

const Row = memo(function Row({ title, onPress }) {
  return (
    <Pressable style={styles.row} onPress={onPress}>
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
        onPress={() => setSelectedId(item.id)}
      />
    ),
    []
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
});`,
        },
        {
          type: "callout",
          tone: "info",
          text: "useCallback is worth it when a child is memoized or the function is a dependency of useEffect.",
        },
      ],
    },
    {
      slug: "usememo",
      title: "useMemo",
      description: "Cache expensive derived values between renders.",
      keywords: ["useMemo", "derived state"],
      content: [
        {
          type: "code",
          fileName: "useMemoFilter.js",
          language: "javascript",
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
      ],
    },
    {
      slug: "custom-hooks",
      title: "Custom hooks",
      description: "Share stateful logic across screens.",
      keywords: ["custom hook", "useFetch"],
      content: [
        {
          type: "code",
          fileName: "useFetch.js",
          language: "javascript",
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
}

// Usage in a screen
// const { data, loading, error, reload } = useFetch("https://api.example.com/posts");`,
        },
        {
          type: "callout",
          tone: "info",
          text: "Name custom hooks with use prefix. They can compose other hooks but are plain functions otherwise.",
        },
      ],
    },
  ],
};