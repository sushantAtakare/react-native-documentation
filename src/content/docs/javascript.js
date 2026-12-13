export const section = {
  slug: "javascript",
  title: "JavaScript",
  description:
    "Core JavaScript patterns used daily in React Native: collections, async flow, and modern syntax.",
  pages: [
    {
      slug: "arrays",
      title: "Arrays",
      description: "Create, read, update, and iterate arrays in React Native apps.",
      keywords: ["array", "push", "map", "spread", "immutable"],
      content: [
        {
          type: "paragraph",
          text: "Arrays hold ordered lists (screen data, API results, form fields). Prefer copying over mutating state arrays in React.",
        },
        {
          type: "heading",
          text: "Common operations",
        },
        {
          type: "code",
          fileName: "arrays-basics.js",
          language: "javascript",
          code: `const users = [{ id: 1, name: "Asha" }, { id: 2, name: "Ravi" }];

// Read
const first = users[0];
const names = users.map((u) => u.name);

// Add / remove (immutable for state)
const withNew = [...users, { id: 3, name: "Kiran" }];
const withoutFirst = users.filter((u) => u.id !== 1);

// Update one item
const updated = users.map((u) =>
  u.id === 2 ? { ...u, name: "Ravi Kumar" } : u
);

// Find
const ravi = users.find((u) => u.name === "Ravi");
const hasAsha = users.some((u) => u.id === 1);`,
        },
        {
          type: "callout",
          tone: "info",
          text: "In React Native list UIs, keep a stable key (usually id) when mapping to components.",
        },
      ],
    },
    {
      slug: "objects",
      title: "Objects",
      description: "Shape props, API JSON, and component state with plain objects.",
      keywords: ["object", "spread", "destructuring", "keys"],
      content: [
        {
          type: "paragraph",
          text: "Objects model records: a user profile, navigation params, or StyleSheet config. Use spread to update immutably.",
        },
        {
          type: "code",
          fileName: "objects-immutable.js",
          language: "javascript",
          code: `const profile = {
  id: 10,
  name: "Asha",
  settings: { theme: "dark", notifications: true },
};

// Shallow copy + override
const renamed = { ...profile, name: "Asha N." };

// Nested update (copy each level you change)
const toggled = {
  ...profile,
  settings: { ...profile.settings, notifications: false },
};

// Safe read
const theme = profile.settings?.theme ?? "light";

// Dynamic keys
const field = "name";
const value = profile[field];

// Entries for forms
Object.entries(profile.settings).forEach(([key, val]) => {
  console.log(key, val);
});`,
        },
      ],
    },
    {
      slug: "map",
      title: "Array.map",
      description: "Transform arrays into UI lists and derived data.",
      keywords: ["map", "transform", "render list"],
      content: [
        {
          type: "paragraph",
          text: "map returns a new array of the same length. In React Native you map data to JSX elements inside ScrollView or as FlatList data prep.",
        },
        {
          type: "code",
          fileName: "map-examples.js",
          language: "javascript",
          code: `const products = [
  { id: "p1", title: "Phone", price: 699 },
  { id: "p2", title: "Case", price: 19 },
];

const titles = products.map((p) => p.title);

// With index (avoid index as key in RN when list reorders)
const labels = products.map((p, index) => \`\${index + 1}. \${p.title}\`);

// Map to JSX (small lists)
import React from "react";
import { Text, View } from "react-native";

export function ProductList({ products }) {
  return (
    <View>
      {products.map((item) => (
        <Text key={item.id}>
          {item.title} — $\{item.price}
        </Text>
      ))}
    </View>
  );
}`,
        },
        {
          type: "callout",
          tone: "warning",
          text: "For long lists, use FlatList instead of mapping dozens of rows inside ScrollView.",
        },
      ],
    },
    {
      slug: "filter",
      title: "Array.filter",
      description: "Search, tab filters, and permission checks with filter.",
      keywords: ["filter", "search", "predicate"],
      content: [
        {
          type: "code",
          fileName: "filter-search.js",
          language: "javascript",
          code: `const tasks = [
  { id: 1, title: "Ship build", done: true },
  { id: 2, title: "Fix crash", done: false },
  { id: 3, title: "Write tests", done: false },
];

const open = tasks.filter((t) => !t.done);
const done = tasks.filter((t) => t.done);

function filterByQuery(items, query) {
  const q = query.trim().toLowerCase();
  if (!q) return items;
  return items.filter((item) =>
    item.title.toLowerCase().includes(q)
  );
}

// Chaining
const openSorted = tasks
  .filter((t) => !t.done)
  .sort((a, b) => a.title.localeCompare(b.title));`,
        },
      ],
    },
    {
      slug: "reduce",
      title: "Array.reduce",
      description: "Aggregate totals, group items, and build lookup maps.",
      keywords: ["reduce", "accumulator", "groupBy"],
      content: [
        {
          type: "code",
          fileName: "reduce-patterns.js",
          language: "javascript",
          code: `const cart = [
  { sku: "a", qty: 2, price: 10 },
  { sku: "b", qty: 1, price: 25 },
];

const total = cart.reduce((sum, line) => sum + line.qty * line.price, 0);

const qtyBySku = cart.reduce((acc, line) => {
  acc[line.sku] = (acc[line.sku] ?? 0) + line.qty;
  return acc;
}, {});

// Object from array (id lookup)
const users = [
  { id: "u1", name: "Asha" },
  { id: "u2", name: "Ravi" },
];
const byId = users.reduce((acc, user) => {
  acc[user.id] = user;
  return acc;
}, {});`,
        },
      ],
    },
    {
      slug: "promises",
      title: "Promises",
      description: "Chain async work for fetch, storage, and native modules.",
      keywords: ["promise", "then", "catch", "fetch"],
      content: [
        {
          type: "paragraph",
          text: "A Promise represents a value available later. fetch in React Native returns a Promise<Response>.",
        },
        {
          type: "code",
          fileName: "promises-fetch.js",
          language: "javascript",
          code: `function getJson(url) {
  return fetch(url)
    .then((response) => {
      if (!response.ok) {
        throw new Error(\`HTTP \${response.status}\`);
      }
      return response.json();
    })
    .then((data) => data)
    .catch((error) => {
      console.error("getJson failed", error);
      throw error;
    });
}

// Parallel requests
function loadDashboard() {
  return Promise.all([
    getJson("https://api.example.com/user"),
    getJson("https://api.example.com/feed"),
  ]).then(([user, feed]) => ({ user, feed }));
}

// Order matters: allSettled for partial success
Promise.allSettled([getJson("/a"), getJson("/b")]).then((results) => {
  const ok = results.filter((r) => r.status === "fulfilled").map((r) => r.value);
});`,
        },
      ],
    },
    {
      slug: "async-await",
      title: "Async / await",
      description: "Write asynchronous React Native code with readable control flow.",
      keywords: ["async", "await", "try catch"],
      content: [
        {
          type: "code",
          fileName: "async-screen.js",
          language: "javascript",
          code: `export async function fetchProfile(userId) {
  const response = await fetch(\`https://api.example.com/users/\${userId}\`);
  if (!response.ok) {
    throw new Error(\`Failed: \${response.status}\`);
  }
  return response.json();
}

// In a component (pattern)
import React, { useEffect, useState } from "react";
import { ActivityIndicator, Text, View } from "react-native";

export function ProfileScreen({ userId }) {
  const [profile, setProfile] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        setLoading(true);
        const data = await fetchProfile(userId);
        if (!cancelled) setProfile(data);
      } catch (e) {
        if (!cancelled) setError(e.message);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, [userId]);

  if (loading) return <ActivityIndicator />;
  if (error) return <Text>{error}</Text>;
  return <View><Text>{profile?.name}</Text></View>;
}`,
        },
      ],
    },
    {
      slug: "destructuring",
      title: "Destructuring",
      description: "Unpack props, hooks results, and API payloads cleanly.",
      keywords: ["destructuring", "rest", "defaults"],
      content: [
        {
          type: "code",
          fileName: "destructuring.js",
          language: "javascript",
          code: `// Object
const { name, age = 18 } = user;
const { settings: { theme } } = profile;

// Array
const [first, second, ...rest] = items;

// Function params (common in RN components)
function Avatar({ uri, size = 40, onPress }) {
  // use uri, size, onPress
}

// Swapping
let a = 1;
let b = 2;
[a, b] = [b, a];

// useState tuple
const [count, setCount] = useState(0);

// Navigation route params
function DetailsScreen({ route }) {
  const { itemId } = route.params;
}`,
        },
      ],
    },
    {
      slug: "spread",
      title: "Spread & rest",
      description: "Copy arrays/objects and collect remaining props.",
      keywords: ["spread", "rest", "immutable"],
      content: [
        {
          type: "code",
          fileName: "spread-rest.js",
          language: "javascript",
          code: `// Array concat / clone
const base = [1, 2];
const extended = [...base, 3, 4];
const copy = [...base];

// Object merge (styles in RN)
import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  box: { padding: 12, borderRadius: 8 },
  boxDanger: { backgroundColor: "#fee" },
});

// <View style={[styles.box, isError && styles.boxDanger]} />

const nextState = { ...state, count: state.count + 1 };

// Rest in destructuring — forward remaining props
function PrimaryButton({ title, ...touchableProps }) {
  return (
    <Pressable {...touchableProps}>
      <Text>{title}</Text>
    </Pressable>
  );
}

// Rest params
function log(tag, ...messages) {
  console.log(tag, ...messages);
}`,
        },
      ],
    },
  ],
};