(()=>{"use strict";(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,39692,a=>{var b=a.i(43476),c=a.i(71645),d=a.i(22016),e=a.i(18566),f=a.i(93583),g=a.i(66595),h=a.i(63676),i=a.i(56420);let j={name:"moon",size:24,node:[["path",{d:"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401",key:"kfwtm"}]]};j.node;let k=(0,i.f)(j),l={name:"sun",size:24,node:[["circle",{cx:"12",cy:"12",r:"4",key:"4exip2"}],["path",{d:"M12 2v2",key:"tus03m"}],["path",{d:"M12 20v2",key:"1lh1kg"}],["path",{d:"m4.93 4.93 1.41 1.41",key:"149t6j"}],["path",{d:"m17.66 17.66 1.41 1.41",key:"ptbguv"}],["path",{d:"M2 12h2",key:"1t8f8n"}],["path",{d:"M20 12h2",key:"1q8mjw"}],["path",{d:"m6.34 17.66-1.41 1.41",key:"1m8zz5"}],["path",{d:"m19.07 4.93-1.41 1.41",key:"1shlcs"}]]};l.node;let m=(0,i.f)(l);var n=a.i(10494);function o(){let{theme:a,toggleTheme:c,ready:d}=(0,n.useTheme)(),e=!!d&&"dark"===a;return(0,b.jsx)("button",{type:"button",onClick:c,className:"nb-btn nb-btn-cyan h-10 w-10","aria-label":e?"Switch to light theme":"Switch to dark theme",children:e?(0,b.jsx)(m,{className:"h-4 w-4"}):(0,b.jsx)(k,{className:"h-4 w-4"})})}let p=[{label:"Home",href:"/",section:"home"},{label:"React Native",href:"/docs/react-native",section:"react-native"},{label:"React",href:"/docs/react-fundamentals",section:"react-fundamentals"},{label:"JavaScript",href:"/docs/javascript",section:"javascript"},{label:"CSS",href:"/docs/css",section:"css"},{label:"Hooks",href:"/docs/hooks",section:"hooks"},{label:"API Reference",href:"/docs/api-reference",section:"api-reference"},{label:"Developer Q&A",href:"/docs/developer-qa",section:"developer-qa"},{label:"Practical Examples",href:"/examples",section:"examples"}],q="sushantAtakare/react-native-documentation",r={name:"RN Docs",shortName:"RN Docs",title:"RN Docs — React Native Developer Documentation",description:"React Native developer documentation: components, hooks, APIs, React, JavaScript, CSS, and practical references.",githubRepo:q,githubUrl:`https://github.com/${q}`,githubPagesRepoName:q.split("/")[1],siteUrl:`https://${q.split("/")[0]}.github.io/${q.split("/")[1]}`};function s({className:a="h-4 w-4"}){return(0,b.jsx)("svg",{viewBox:"0 0 24 24","aria-hidden":"true",className:a,fill:"currentColor",children:(0,b.jsx)("path",{d:"M12 .5a12 12 0 0 0-3.79 23.4c.6.11.82-.26.82-.58v-2.02c-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.33-1.76-1.33-1.76-1.09-.74.08-.73.08-.73 1.2.08 1.84 1.24 1.84 1.24 1.07 1.83 2.8 1.3 3.49.99.11-.78.42-1.3.76-1.6-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.12-.3-.54-1.52.12-3.17 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.65.24 2.87.12 3.17.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.62-5.49 5.92.43.37.81 1.1.81 2.22v3.29c0 .32.22.7.83.58A12 12 0 0 0 12 .5Z"})})}function t({onOpenSearch:a}){var i;let j=(i=(0,e.usePathname)())&&"/"!==i?i.startsWith("/examples")?"examples":i.startsWith("/docs/react-native")?"react-native":i.startsWith("/docs/javascript")?"javascript":i.startsWith("/docs/react-fundamentals")?"react-fundamentals":i.startsWith("/docs/hooks")?"hooks":i.startsWith("/docs/css")?"css":i.startsWith("/docs/api-reference")?"api-reference":i.startsWith("/docs/developer-qa")?"developer-qa":null:"home",[k,l]=(0,c.useState)(!1);return(0,b.jsxs)("header",{className:"sticky top-0 z-40 border-b-2 border-border bg-nav-bg",children:[(0,b.jsxs)("div",{className:"nb-shell nb-pad flex h-16 items-center gap-2 sm:gap-3",children:[(0,b.jsx)("button",{type:"button",className:"nb-btn nb-mobile-only h-10 w-10 shrink-0",onClick:()=>l(a=>!a),"aria-label":k?"Close navigation":"Open navigation","aria-expanded":k,children:k?(0,b.jsx)(h.X,{className:"h-4 w-4"}):(0,b.jsx)(f.f,{className:"h-4 w-4"})}),(0,b.jsx)(d.default,{href:"/",className:"nb-display nb-fill-solid shrink-0 border-2 border-border px-3 py-1.5 text-sm font-bold tracking-tight shadow-[3px_3px_0_var(--border)]",children:"RN Docs"}),(0,b.jsx)("nav",{className:"nb-desktop-nav nb-nav-scroll min-w-0 flex-1 items-center gap-1","aria-label":"Primary",children:p.map(a=>{let c=j===a.section;return(0,b.jsx)(d.default,{href:a.href,className:`nb-nav-link shrink-0 whitespace-nowrap ${c?"nb-nav-link-active":""}`,children:a.label},a.href)})}),(0,b.jsxs)("div",{className:"ml-auto flex shrink-0 items-center gap-2",children:[(0,b.jsxs)("button",{type:"button",onClick:a,className:"nb-btn px-3 py-2 text-sm",children:[(0,b.jsx)(g.f,{className:"h-4 w-4"}),(0,b.jsx)("span",{className:"hidden sm:inline",children:"Search"}),(0,b.jsx)("span",{className:"nb-kbd hidden xl:inline",children:"Ctrl K"})]}),(0,b.jsx)("a",{href:r.githubUrl,target:"_blank",rel:"noopener noreferrer",className:"nb-btn h-10 w-10","aria-label":"Open project source repository on GitHub",title:"Source repository",children:(0,b.jsx)(s,{className:"h-4 w-4"})}),(0,b.jsx)(o,{})]})]}),k?(0,b.jsx)("div",{className:"nb-mobile-only border-t-2 border-border bg-surface px-4 py-3",children:(0,b.jsxs)("div",{className:"flex w-full flex-col gap-2",children:[p.map(a=>{let c=j===a.section;return(0,b.jsx)(d.default,{href:a.href,onClick:()=>l(!1),className:`nb-sidebar-link ${c?"nb-sidebar-link-active":""}`,children:a.label},a.href)}),(0,b.jsxs)("a",{href:r.githubUrl,target:"_blank",rel:"noopener noreferrer",className:"nb-sidebar-link inline-flex items-center gap-2",onClick:()=>l(!1),children:[(0,b.jsx)(s,{className:"h-4 w-4"}),"Source repository"]})]})}):null]})}let u={name:"file-code-corner",size:24,node:[["path",{d:"M4 12.15V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.706.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2h-3.35",key:"1wthlu"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5",key:"wfsgrz"}],["path",{d:"m5 16-3 3 3 3",key:"331omg"}],["path",{d:"m9 22 3-3-3-3",key:"lsp7cz"}]],aliases:["file-code-2"]};u.node;let v=(0,i.f)(u),w={name:"book-open",size:24,node:[["path",{d:"M12 5v16",key:"1f6ucr"}],["path",{d:"M20.001 19A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2z",key:"1hjely"}]]};w.node;let x=(0,i.f)(w),y={name:"code-xml",size:24,node:[["path",{d:"m18 16 4-4-4-4",key:"1inbqp"}],["path",{d:"m6 8-4 4 4 4",key:"15zrgr"}],["path",{d:"m14.5 4-5 16",key:"e7oirm"}]],aliases:["code-2"]};y.node;let z=(0,i.f)(y);var A=a.i(80983);let B=[{slug:"react-native",title:"React Native Docs",description:"Core React Native primitives for building production mobile UIs: lists, inputs, feedback, and overlays.",pages:[{slug:"index",title:"Overview",description:"What React Native provides and how core components fit together.",keywords:["react native","core components","flexbox"],content:[{type:"paragraph",text:"React Native maps React components to native views on iOS and Android. You compose primitives like View, Text, Image, and Pressable; navigation and native APIs come from community libraries."},{type:"list",items:["View — layout container (flexbox).","Text — all user-visible strings.","ScrollView / FlatList — scrollable content; prefer FlatList for long data.","TextInput — forms and search.","Pressable — taps with pressed states.","Modal — native-feeling overlays.","ActivityIndicator / RefreshControl — loading affordances."]},{type:"code",fileName:"BasicScreen.js",language:"javascript",code:`import React from "react";
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  StatusBar,
} from "react-native";

export default function BasicScreen() {
  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.card}>
        <Text style={styles.title}>Orders</Text>
        <Text style={styles.subtitle}>3 shipments in transit</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#f6f6f6", padding: 16 },
  card: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 16,
    gap: 4,
  },
  title: { fontSize: 22, fontWeight: "700" },
  subtitle: { fontSize: 14, color: "#555" },
});`}]},{slug:"components",title:"Components",description:"Layout primitives and Text rules every RN developer should know.",keywords:["View","Text","Image","SafeAreaView"],content:[{type:"paragraph",text:"React Native has no HTML elements. Nesting matters: plain strings must be inside Text. Use SafeAreaView (or safe-area-context) to respect notches."},{type:"code",fileName:"LayoutPrimitives.js",language:"javascript",code:`import React from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
} from "react-native";

export function ProfileHeader({ name, bio, avatarUrl }) {
  return (
    <View style={styles.row}>
      <Image source={{ uri: avatarUrl }} style={styles.avatar} />
      <View style={styles.meta}>
        <Text style={styles.name}>{name}</Text>
        <Text style={styles.bio} numberOfLines={2}>
          {bio}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: "row", alignItems: "center", gap: 12, padding: 16 },
  avatar: { width: 56, height: 56, borderRadius: 28, backgroundColor: "#ddd" },
  meta: { flex: 1 },
  name: { fontSize: 18, fontWeight: "600" },
  bio: { marginTop: 4, color: "#555" },
});`},{type:"callout",tone:"info",text:"flex defaults to column in RN. Use flexDirection: 'row' for horizontal toolbars and list rows."}]},{slug:"flatlist",title:"FlatList",description:"Efficient scrollable lists with virtualization.",keywords:["FlatList","keyExtractor","renderItem"],content:[{type:"paragraph",text:"FlatList renders only visible rows. Provide data, keyExtractor, and renderItem. Use ListEmptyComponent and ListHeaderComponent for complete UX."},{type:"code",fileName:"PostsFlatList.js",language:"javascript",code:`import React, { useCallback } from "react";
import { FlatList, Text, View, StyleSheet } from "react-native";

export function PostsList({ posts, onSelect }) {
  const renderItem = useCallback(
    ({ item }) => (
      <View style={styles.row}>
        <Text style={styles.title} onPress={() => onSelect(item.id)}>
          {item.title}
        </Text>
        <Text style={styles.body} numberOfLines={2}>
          {item.body}
        </Text>
      </View>
    ),
    [onSelect]
  );

  return (
    <FlatList
      data={posts}
      keyExtractor={(item) => String(item.id)}
      renderItem={renderItem}
      contentContainerStyle={styles.list}
      ItemSeparatorComponent={() => <View style={styles.separator} />}
      ListEmptyComponent={
        <Text style={styles.empty}>No posts yet.</Text>
      }
    />
  );
}

const styles = StyleSheet.create({
  list: { padding: 16 },
  row: { paddingVertical: 12 },
  title: { fontSize: 16, fontWeight: "600", marginBottom: 4 },
  body: { color: "#444" },
  separator: { height: StyleSheet.hairlineWidth, backgroundColor: "#ddd" },
  empty: { textAlign: "center", marginTop: 48, color: "#666" },
});`}]},{slug:"scrollview",title:"ScrollView",description:"Scroll static or moderately sized content vertically or horizontally.",keywords:["ScrollView","keyboard","horizontal"],content:[{type:"paragraph",text:"Use ScrollView for forms, settings screens, and short content. For keyboard-heavy forms, pair with KeyboardAvoidingView and keyboardShouldPersistTaps."},{type:"code",fileName:"SettingsScroll.js",language:"javascript",code:`import React from "react";
import {
  ScrollView,
  Text,
  View,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
} from "react-native";

export function SettingsScreen({ sections }) {
  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        {sections.map((section) => (
          <View key={section.id} style={styles.section}>
            <Text style={styles.heading}>{section.title}</Text>
            {section.items.map((item) => (
              <Text key={item.id} style={styles.item}>
                {item.label}
              </Text>
            ))}
          </View>
        ))}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  content: { padding: 16, gap: 24 },
  section: { gap: 8 },
  heading: { fontSize: 13, fontWeight: "700", color: "#666", textTransform: "uppercase" },
  item: { fontSize: 16, paddingVertical: 10 },
});`},{type:"callout",tone:"warning",text:"Do not put hundreds of mapped rows inside ScrollView — memory and scroll performance suffer."}]},{slug:"textinput",title:"TextInput",description:"Controlled inputs, validation, and mobile keyboard options.",keywords:["TextInput","onChangeText","secureTextEntry"],content:[{type:"code",fileName:"ControlledInput.js",language:"javascript",code:`import React, { useState } from "react";
import { View, Text, TextInput, StyleSheet } from "react-native";

export function EmailField({ value, onChangeText, error }) {
  const [focused, setFocused] = useState(false);

  return (
    <View style={styles.wrap}>
      <Text style={styles.label}>Email</Text>
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder="you@company.com"
        autoCapitalize="none"
        keyboardType="email-address"
        textContentType="emailAddress"
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        style={[
          styles.input,
          focused && styles.inputFocused,
          error && styles.inputError,
        ]}
      />
      {error ? <Text style={styles.error}>{error}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: 6 },
  label: { fontSize: 14, fontWeight: "600" },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 12,
    fontSize: 16,
  },
  inputFocused: { borderColor: "#111" },
  inputError: { borderColor: "#b00020" },
  error: { color: "#b00020", fontSize: 13 },
});`}]},{slug:"pressable",title:"Pressable",description:"Accessible touch targets with pressed and disabled states.",keywords:["Pressable","onPress","android_ripple"],content:[{type:"code",fileName:"PressableButton.js",language:"javascript",code:`import React from "react";
import { Pressable, Text, StyleSheet, Platform } from "react-native";

export function PrimaryButton({ title, onPress, disabled }) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      android_ripple={{ color: "rgba(255,255,255,0.25)" }}
      style={({ pressed }) => [
        styles.button,
        disabled && styles.buttonDisabled,
        pressed && !disabled && styles.buttonPressed,
      ]}
    >
      <Text style={styles.label}>{title}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: "#111",
    paddingVertical: Platform.select({ ios: 14, android: 12 }),
    paddingHorizontal: 20,
    borderRadius: 10,
    alignItems: "center",
  },
  buttonPressed: { opacity: 0.85 },
  buttonDisabled: { opacity: 0.5 },
  label: { color: "#fff", fontWeight: "700", fontSize: 16 },
});`},{type:"callout",tone:"info",text:"Hit slop expands the touch area without changing layout: hitSlop={8}."}]},{slug:"modal",title:"Modal",description:"Full-screen or sheet-style overlays for flows that need focus.",keywords:["Modal","animationType","transparent"],content:[{type:"code",fileName:"ConfirmModal.js",language:"javascript",code:`import React from "react";
import {
  Modal,
  View,
  Text,
  Pressable,
  StyleSheet,
} from "react-native";

export function ConfirmModal({ visible, title, message, onCancel, onConfirm }) {
  return (
    <Modal
      visible={visible}
      animationType="fade"
      transparent
      onRequestClose={onCancel}
    >
      <View style={styles.backdrop}>
        <View style={styles.card}>
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.message}>{message}</Text>
          <View style={styles.actions}>
            <Pressable onPress={onCancel} style={styles.secondary}>
              <Text>Cancel</Text>
            </Pressable>
            <Pressable onPress={onConfirm} style={styles.primary}>
              <Text style={styles.primaryText}>Delete</Text>
            </Pressable>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.45)",
    justifyContent: "center",
    padding: 24,
  },
  card: { backgroundColor: "#fff", borderRadius: 16, padding: 20, gap: 12 },
  title: { fontSize: 18, fontWeight: "700" },
  message: { color: "#444", lineHeight: 20 },
  actions: { flexDirection: "row", justifyContent: "flex-end", gap: 12, marginTop: 8 },
  secondary: { padding: 10 },
  primary: { backgroundColor: "#b00020", paddingHorizontal: 16, paddingVertical: 10, borderRadius: 8 },
  primaryText: { color: "#fff", fontWeight: "600" },
});`}]},{slug:"activityindicator",title:"ActivityIndicator",description:"Show indeterminate progress while waiting on async work.",keywords:["ActivityIndicator","loading"],content:[{type:"code",fileName:"LoadingGate.js",language:"javascript",code:`import React from "react";
import { ActivityIndicator, View, Text, StyleSheet } from "react-native";

export function LoadingGate({ loading, error, children }) {
  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#111" />
        <Text style={styles.hint}>Loading…</Text>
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

  return children;
}

const styles = StyleSheet.create({
  center: { flex: 1, justifyContent: "center", alignItems: "center", gap: 12 },
  hint: { color: "#666" },
  error: { color: "#b00020", paddingHorizontal: 24, textAlign: "center" },
});`}]},{slug:"refreshcontrol",title:"RefreshControl",description:"Pull-to-refresh for FlatList and ScrollView.",keywords:["RefreshControl","refreshing","onRefresh"],content:[{type:"code",fileName:"PullToRefreshList.js",language:"javascript",code:`import React, { useCallback, useState } from "react";
import { FlatList, RefreshControl, Text, StyleSheet } from "react-native";

export function RefreshablePosts({ loadPosts }) {
  const [posts, setPosts] = useState([]);
  const [refreshing, setRefreshing] = useState(false);

  const refresh = useCallback(async () => {
    setRefreshing(true);
    try {
      const next = await loadPosts();
      setPosts(next);
    } finally {
      setRefreshing(false);
    }
  }, [loadPosts]);

  return (
    <FlatList
      data={posts}
      keyExtractor={(item) => String(item.id)}
      renderItem={({ item }) => (
        <Text style={styles.row}>{item.title}</Text>
      )}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={refresh} />
      }
    />
  );
}

const styles = StyleSheet.create({
  row: { padding: 16, borderBottomWidth: StyleSheet.hairlineWidth, borderColor: "#ddd" },
});`},{type:"callout",tone:"info",text:"On iOS, tintColor styles the spinner; on Android, use colors prop for Material refresh indicator."}]}]},{slug:"javascript",title:"JavaScript",description:"Core JavaScript patterns used daily in React Native: collections, async flow, and modern syntax.",pages:[{slug:"arrays",title:"Arrays",description:"Create, read, update, and iterate arrays in React Native apps.",keywords:["array","push","map","spread","immutable"],content:[{type:"paragraph",text:"Arrays hold ordered lists (screen data, API results, form fields). Prefer copying over mutating state arrays in React."},{type:"heading",text:"Common operations"},{type:"code",fileName:"arrays-basics.js",language:"javascript",code:`const users = [{ id: 1, name: "Asha" }, { id: 2, name: "Ravi" }];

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
const hasAsha = users.some((u) => u.id === 1);`},{type:"callout",tone:"info",text:"In React Native list UIs, keep a stable key (usually id) when mapping to components."}]},{slug:"objects",title:"Objects",description:"Shape props, API JSON, and component state with plain objects.",keywords:["object","spread","destructuring","keys"],content:[{type:"paragraph",text:"Objects model records: a user profile, navigation params, or StyleSheet config. Use spread to update immutably."},{type:"code",fileName:"objects-immutable.js",language:"javascript",code:`const profile = {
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
});`}]},{slug:"map",title:"Array.map",description:"Transform arrays into UI lists and derived data.",keywords:["map","transform","render list"],content:[{type:"paragraph",text:"map returns a new array of the same length. In React Native you map data to JSX elements inside ScrollView or as FlatList data prep."},{type:"code",fileName:"map-examples.js",language:"javascript",code:`const products = [
  { id: "p1", title: "Phone", price: 699 },
  { id: "p2", title: "Case", price: 19 },
];

const titles = products.map((p) => p.title);

// With index (avoid index as key in RN when list reorders)
const labels = products.map((p, index) => \`$\{index + 1}. $\{p.title}\`);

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
}`},{type:"callout",tone:"warning",text:"For long lists, use FlatList instead of mapping dozens of rows inside ScrollView."}]},{slug:"filter",title:"Array.filter",description:"Search, tab filters, and permission checks with filter.",keywords:["filter","search","predicate"],content:[{type:"code",fileName:"filter-search.js",language:"javascript",code:`const tasks = [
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
  .sort((a, b) => a.title.localeCompare(b.title));`}]},{slug:"reduce",title:"Array.reduce",description:"Aggregate totals, group items, and build lookup maps.",keywords:["reduce","accumulator","groupBy"],content:[{type:"code",fileName:"reduce-patterns.js",language:"javascript",code:`const cart = [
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
}, {});`}]},{slug:"promises",title:"Promises",description:"Chain async work for fetch, storage, and native modules.",keywords:["promise","then","catch","fetch"],content:[{type:"paragraph",text:"A Promise represents a value available later. fetch in React Native returns a Promise<Response>."},{type:"code",fileName:"promises-fetch.js",language:"javascript",code:`function getJson(url) {
  return fetch(url)
    .then((response) => {
      if (!response.ok) {
        throw new Error(\`HTTP $\{response.status}\`);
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
});`}]},{slug:"async-await",title:"Async / await",description:"Write asynchronous React Native code with readable control flow.",keywords:["async","await","try catch"],content:[{type:"code",fileName:"async-screen.js",language:"javascript",code:`export async function fetchProfile(userId) {
  const response = await fetch(\`https://api.example.com/users/$\{userId}\`);
  if (!response.ok) {
    throw new Error(\`Failed: $\{response.status}\`);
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
}`}]},{slug:"destructuring",title:"Destructuring",description:"Unpack props, hooks results, and API payloads cleanly.",keywords:["destructuring","rest","defaults"],content:[{type:"code",fileName:"destructuring.js",language:"javascript",code:`// Object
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
}`}]},{slug:"spread",title:"Spread & rest",description:"Copy arrays/objects and collect remaining props.",keywords:["spread","rest","immutable"],content:[{type:"code",fileName:"spread-rest.js",language:"javascript",code:`// Array concat / clone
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
}`}]}]},{slug:"react-fundamentals",title:"React Fundamentals",description:"Component model, props, state, and UI patterns that apply to React Native.",pages:[{slug:"index",title:"Overview",description:"How React thinks about UI: components, data flow, and renders.",keywords:["react","components","declarative"],content:[{type:"paragraph",text:"React Native uses React's component model. You describe UI as a function of state and props; React reconciles changes to native views."},{type:"list",items:["Components are reusable building blocks (screens, buttons, rows).","Props flow down; events flow up via callbacks.","State is local data that triggers re-render when updated.","JSX is syntax sugar for React.createElement."]},{type:"code",fileName:"HelloApp.js",language:"javascript",code:`import React from "react";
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
});`}]},{slug:"components",title:"Components",description:"Function components, composition, and file structure.",keywords:["function component","composition"],content:[{type:"paragraph",text:"Use function components for all new code. Split UI into small components with clear names (ProductCard, EmptyState)."},{type:"code",fileName:"Composition.js",language:"javascript",code:`import React from "react";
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
});`}]},{slug:"props",title:"Props",description:"Pass data and callbacks into child components.",keywords:["props","readonly","callback"],content:[{type:"code",fileName:"PropsFlow.js",language:"javascript",code:`import React from "react";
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
});`},{type:"callout",tone:"info",text:"Props are read-only. If a child needs to change data, lift state to the parent and pass a setter callback."}]},{slug:"state",title:"State",description:"Local UI state with useState and update patterns.",keywords:["useState","re-render","functional update"],content:[{type:"code",fileName:"StateToggle.js",language:"javascript",code:`import React, { useState } from "react";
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
});`},{type:"callout",tone:"warning",text:"Never mutate state directly (e.g. items.push). Create new arrays/objects so React detects the change."}]},{slug:"jsx",title:"JSX",description:"Expressions, fragments, and React Native primitives.",keywords:["jsx","View","Text"],content:[{type:"list",items:["Wrap multiple siblings in a parent View or React.Fragment.","All text must live inside <Text> in React Native.","Use curly braces for JavaScript expressions.","style accepts objects or arrays for conditional styles."]},{type:"code",fileName:"JsxPatterns.js",language:"javascript",code:`import React from "react";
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
});`}]},{slug:"event-handling",title:"Event handling",description:"Press, change, and submit handlers in React Native.",keywords:["onPress","onChangeText","synthetic event"],content:[{type:"code",fileName:"Events.js",language:"javascript",code:`import React, { useState } from "react";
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
});`}]},{slug:"conditional-rendering",title:"Conditional rendering",description:"Show loading, empty, and error UI without nested spaghetti.",keywords:["conditional","ternary","short-circuit"],content:[{type:"code",fileName:"ConditionalUI.js",language:"javascript",code:`import React from "react";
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
});`},{type:"callout",tone:"info",text:"Early returns for loading/error keep the happy path readable. Use && only when the left side is boolean."}]}]},{slug:"hooks",title:"Hooks",description:"React hooks for state, side effects, and performance in React Native.",pages:[{slug:"index",title:"Hooks overview",description:"Rules of hooks and when to reach for each built-in hook.",keywords:["hooks","rules of hooks"],content:[{type:"list",items:["Only call hooks at the top level of function components or custom hooks.","Only call hooks from React functions (not class components, loops, or conditions).","useState / useReducer — state; useEffect — sync with external systems.","useRef — mutable values and DOM/native refs; useMemo / useCallback — memoization."]},{type:"code",fileName:"hooks-skeleton.js",language:"javascript",code:`import React, { useState, useEffect, useRef, useCallback, useMemo } from "react";

export function ExampleScreen({ userId }) {
  const [data, setData] = useState(null);
  const mounted = useRef(true);

  const load = useCallback(async () => {
    const res = await fetch(\`https://api.example.com/users/$\{userId}\`);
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
}`}]},{slug:"usestate",title:"useState",description:"Declare local state in function components.",keywords:["useState","setState"],content:[{type:"code",fileName:"useStateForm.js",language:"javascript",code:`import React, { useState } from "react";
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
});`},{type:"callout",tone:"info",text:"Initial state can be a function for expensive setup: useState(() => computeInitial())."}]},{slug:"useeffect",title:"useEffect",description:"Fetch data, subscriptions, and timers with cleanup.",keywords:["useEffect","cleanup","dependencies"],content:[{type:"code",fileName:"useEffectFetch.js",language:"javascript",code:`import React, { useEffect, useState } from "react";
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
}`},{type:"callout",tone:"warning",text:"Include every value from the component scope that the effect reads in the dependency array (or justify exhaustive-deps exceptions)."}]},{slug:"useref",title:"useRef",description:"Persist values across renders without triggering updates.",keywords:["useRef","focus","mutable ref"],content:[{type:"code",fileName:"useRefFocus.js",language:"javascript",code:`import React, { useRef, useEffect } from "react";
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
});`}]},{slug:"usecallback",title:"useCallback",description:"Stabilize function references for memoized children and effects.",keywords:["useCallback","memo"],content:[{type:"code",fileName:"useCallbackList.js",language:"javascript",code:`import React, { useCallback, useState, memo } from "react";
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
});`},{type:"callout",tone:"info",text:"useCallback is worth it when a child is memoized or the function is a dependency of useEffect."}]},{slug:"usememo",title:"useMemo",description:"Cache expensive derived values between renders.",keywords:["useMemo","derived state"],content:[{type:"code",fileName:"useMemoFilter.js",language:"javascript",code:`import React, { useMemo, useState } from "react";
import { FlatList, TextInput, Text, StyleSheet } from "react-native";

export function UserPicker({ users }) {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return users;
    return users.filter((u) => u.name.toLowerCase().includes(q));
  }, [users, query]);

  const totalLabel = useMemo(
    () => \`$\{filtered.length} of $\{users.length}\`,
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
});`}]},{slug:"custom-hooks",title:"Custom hooks",description:"Share stateful logic across screens.",keywords:["custom hook","useFetch"],content:[{type:"code",fileName:"useFetch.js",language:"javascript",code:`import { useCallback, useEffect, useState } from "react";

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
      if (!response.ok) throw new Error(\`HTTP $\{response.status}\`);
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
// const { data, loading, error, reload } = useFetch("https://api.example.com/posts");`},{type:"callout",tone:"info",text:"Name custom hooks with use prefix. They can compose other hooks but are plain functions otherwise."}]}]},{slug:"css",title:"CSS",description:"Practical CSS fundamentals for styling documentation UIs, layouts, and Neo-Brutalist components.",pages:[{slug:"introduction",title:"CSS Introduction",description:"What CSS is and how it styles HTML elements on the page.",keywords:["css","styles","stylesheet","introduction"],content:[{type:"paragraph",text:"CSS (Cascading Style Sheets) controls how HTML looks: colours, spacing, layout, and typography. HTML defines structure; CSS defines presentation."},{type:"heading",text:"Where styles live"},{type:"list",items:["External stylesheet: a .css file linked from HTML (preferred for sites).","Internal <style> block in the page head.","Inline style attribute on one element (use sparingly)."]},{type:"code",fileName:"link-stylesheet.html",language:"html",code:'<link rel="stylesheet" href="/styles.css" />'},{type:"callout",tone:"info",text:"This docs site uses CSS variables for light/dark themes. Change a token once, and every themed component updates."}]},{slug:"syntax",title:"CSS Syntax",description:"Selectors, declarations, properties, and values.",keywords:["syntax","rule","declaration","property"],content:[{type:"paragraph",text:"A CSS rule has a selector and a declaration block. Each declaration is property: value;"},{type:"code",fileName:"syntax.css",language:"css",code:`/* selector { property: value; } */
.card {
  background-color: #ffffff;
  border: 2px solid #1a1625;
  padding: 16px;
}`},{type:"list",items:["Selector: which elements the rule targets (.card, #id, button).","Property: what to change (color, margin, display).","Value: how to change it (#fff, 16px, flex).","Multiple declarations are separated by semicolons."]}]},{slug:"selectors",title:"Selectors",description:"Target elements by type, class, id, and relationship.",keywords:["selector","class","id","descendant"],content:[{type:"paragraph",text:"Selectors decide which elements receive styles. Prefer classes for reusable UI; reserve ids for unique landmarks."},{type:"code",fileName:"selectors.css",language:"css",code:`/* Element */
p { line-height: 1.6; }

/* Class (reusable) */
.nb-btn { border: 2px solid var(--border); }

/* ID (unique) */
#site-header { position: sticky; top: 0; }

/* Descendant */
.docs-prose p { color: var(--muted); }

/* Combined */
button.nb-btn:hover { transform: translate(1px, 1px); }`},{type:"callout",tone:"info",text:"Specificity: inline > id > class > element. Keep selectors short so overrides stay predictable."}]},{slug:"properties-values",title:"Properties and Values",description:"Common units and how values are written.",keywords:["property","value","px","rem","var"],content:[{type:"paragraph",text:"Properties accept typed values: lengths, colours, keywords, or CSS variables."},{type:"code",fileName:"values.css",language:"css",code:`.panel {
  width: 320px;                 /* absolute length */
  font-size: 1rem;              /* relative to root font */
  padding: 0.75rem 1rem;        /* vertical | horizontal */
  color: #1a1625;               /* hex colour */
  background: var(--surface);   /* theme token */
  opacity: 0.95;                /* number 0–1 */
}`},{type:"list",items:["px — fixed pixels; good for borders and hard Neo-Brutalist shadows.","rem — scales with root font size; good for typography and spacing.","% — relative to the parent; useful for flexible widths.","var(--token) — reads a custom property from :root or a theme class."]}]},{slug:"box-model",title:"Box Model",description:"Content, padding, border, and margin.",keywords:["box model","content","padding","border","margin"],content:[{type:"paragraph",text:"Every element is a box. From the inside out: content → padding → border → margin."},{type:"code",fileName:"box-model.css",language:"css",code:`.tile {
  box-sizing: border-box; /* width includes padding + border */
  width: 280px;
  padding: 16px;
  border: 2px solid var(--border);
  margin: 12px;
}`},{type:"callout",tone:"info",text:"Use box-sizing: border-box globally so width/height behave predictably when you add padding and borders."},{type:"list",items:["Content — text or child elements.","Padding — space inside the border.","Border — outline around padding.","Margin — space outside the border, pushing neighbours away."]}]},{slug:"width-height",title:"Width and Height",description:"Control element size with width, height, and min/max constraints.",keywords:["width","height","min-height","max-width"],content:[{type:"code",fileName:"size.css",language:"css",code:`.hero {
  width: 100%;
  max-width: 720px;
  min-height: 180px;
  height: auto; /* grow with content */
}`},{type:"list",items:["width / height — preferred size.","min-width / min-height — never smaller than this.","max-width / max-height — never larger than this.","height: auto — size follows content (default for most blocks)."]}]},{slug:"margin-padding",title:"Margin and Padding",description:"Outer and inner spacing with shorthand and longhand.",keywords:["margin","padding","spacing"],content:[{type:"code",fileName:"spacing.css",language:"css",code:`.card {
  padding: 20px;          /* all sides */
  margin: 16px 0;         /* vertical | horizontal */
}

.card-title {
  margin-bottom: 8px;     /* one side */
  padding-inline: 12px;   /* left + right (logical) */
}`},{type:"paragraph",text:"Padding adds space inside the box (pushes content inward). Margin adds space outside the box (separates from siblings)."}]},{slug:"border",title:"Border",description:"Outline thickness, style, and colour.",keywords:["border","outline","stroke"],content:[{type:"code",fileName:"border.css",language:"css",code:`.nb-card {
  border: 2px solid var(--border);
  border-top-width: 4px; /* emphasize one edge */
}`},{type:"list",items:["border-width — thickness (often 2px in this design system).","border-style — solid, dashed, dotted, none.","border-color — usually the theme --border token.","Shorthand: border: width style color;"]}]},{slug:"background",title:"Background",description:"Fill boxes with colours and theme tokens.",keywords:["background","background-color"],content:[{type:"code",fileName:"background.css",language:"css",code:`.panel {
  background-color: var(--surface);
}

.panel-accent {
  background: var(--accent-soft);
  color: var(--on-accent);
}`},{type:"callout",tone:"info",text:"Prefer theme variables over hard-coded hex when the UI must support light and dark modes."}]},{slug:"display",title:"Display",description:"block, inline, inline-block, none, and flex.",keywords:["display","block","inline","flex","none"],content:[{type:"code",fileName:"display.css",language:"css",code:`.stack { display: block; }      /* full-width stack */
.chip { display: inline-block; } /* sits in a line, accepts width */
.row { display: flex; }          /* flexible row/column layout */
.hidden { display: none; }       /* removed from layout */`},{type:"paragraph",text:"display changes how an element participates in layout. flex unlocks alignment helpers like justify-content and align-items."}]},{slug:"flexbox",title:"Flexbox",description:"Align and distribute items in a row or column.",keywords:["flexbox","justify-content","align-items","gap"],content:[{type:"code",fileName:"flexbox.css",language:"css",code:`.toolbar {
  display: flex;
  align-items: center;      /* vertical axis in a row */
  justify-content: space-between;
  gap: 12px;
}

.center-box {
  display: flex;
  align-items: center;
  justify-content: center;
}`},{type:"list",items:["flex-direction: row | column — main axis direction.","justify-content — packing along the main axis.","align-items — packing along the cross axis.","gap — consistent space between flex children."]}]},{slug:"positioning",title:"Positioning",description:"static, relative, absolute, fixed, and sticky.",keywords:["position","sticky","absolute","fixed"],content:[{type:"code",fileName:"position.css",language:"css",code:`.navbar {
  position: sticky;
  top: 0;
  z-index: 40;
}

.drawer {
  position: fixed;
  inset: 0 auto 0 0; /* full-height left drawer */
  width: 280px;
}`},{type:"list",items:["static — default document flow.","relative — offset without leaving flow; anchors absolute children.","absolute — positioned against the nearest positioned ancestor.","fixed — positioned against the viewport.","sticky — acts like relative until a scroll threshold, then sticks."]}]},{slug:"typography",title:"Typography",description:"Font family, size, weight, and line height.",keywords:["font","typography","line-height"],content:[{type:"code",fileName:"typography.css",language:"css",code:`.title {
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
}`}]},{slug:"shadows",title:"Shadows",description:"Hard Neo-Brutalist shadows with box-shadow.",keywords:["box-shadow","shadow","neo-brutalist"],content:[{type:"paragraph",text:"This design system uses hard offset shadows (no blur) so edges stay crisp in both themes."},{type:"code",fileName:"shadows.css",language:"css",code:`.raised {
  box-shadow: 4px 4px 0 var(--border);
}

.raised-lg {
  box-shadow: 8px 8px 0 var(--border);
}`}]},{slug:"border-radius",title:"Border Radius",description:"Round corners without losing the Neo-Brutalist look.",keywords:["border-radius","corners"],content:[{type:"code",fileName:"radius.css",language:"css",code:`.soft-card {
  border-radius: 6px; /* slight rounding */
}

.pill {
  border-radius: 999px; /* fully rounded ends */
}`},{type:"callout",tone:"info",text:"Keep radii modest (4–8px) so cards still feel bold and geometric."}]},{slug:"responsive",title:"Responsive Styling",description:"Media queries and layout that adapts to width.",keywords:["responsive","media query","mobile","desktop"],content:[{type:"paragraph",text:"Media queries apply styles only when the viewport matches a condition. This site hides the hamburger and shows the sidebar from 1024px upward."},{type:"code",fileName:"responsive.css",language:"css",code:`.nb-mobile-only { display: inline-flex; }
.nb-docs-sidebar { display: none; }

@media (min-width: 1024px) {
  .nb-mobile-only { display: none !important; }
  .nb-docs-sidebar { display: block; }
}`},{type:"list",items:["Mobile-first: write base styles for small screens, then enhance.","min-width queries add desktop behaviour as space grows.","Avoid locking layouts to specific device names — use layout needs."]}]},{slug:"styled-box",title:"Box Styling",description:"See a live styled box, copy the exact CSS that produces it, and read a clear property breakdown.",keywords:["demo","box","box styling","padding","margin","border","shadow","flexbox"],content:[{type:"paragraph",text:"Use this page to preview a Neo-Brutalist box, copy the complete CSS that creates it, and understand each property. The live result and the code block share one source of truth — they cannot drift apart."},{type:"css-example",id:"styled-box"}]}]},{slug:"api-reference",title:"API Reference",description:"HTTP patterns for React Native apps using fetch and axios.",pages:[{slug:"index",title:"API overview",description:"Base URLs, JSON, auth headers, and shared error handling.",keywords:["api","rest","json"],content:[{type:"paragraph",text:"Most mobile apps talk to REST JSON APIs. Centralize fetch logic in a small client module so screens stay thin."},{type:"code",fileName:"apiClient.js",language:"javascript",code:`const API_BASE = process.env.EXPO_PUBLIC_API_URL ?? "https://api.example.com";

export class ApiError extends Error {
  constructor(message, { status, body } = {}) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.body = body;
  }
}

export async function apiRequest(path, options = {}) {
  const { method = "GET", token, body, headers } = options;

  const response = await fetch(\`$\{API_BASE}$\{path}\`, {
    method,
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
      ...(token ? { Authorization: \`Bearer $\{token}\` } : {}),
      ...headers,
    },
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });

  const text = await response.text();
  const parsed = text ? JSON.parse(text) : null;

  if (!response.ok) {
    throw new ApiError(parsed?.message ?? \`HTTP $\{response.status}\`, {
      status: response.status,
      body: parsed,
    });
  }

  return parsed;
}`}]},{slug:"fetch",title:"fetch",description:"Built-in networking in React Native without extra dependencies.",keywords:["fetch","GET","POST"],content:[{type:"code",fileName:"fetchPosts.js",language:"javascript",code:`import React from "react";

export async function getPosts({ signal } = {}) {
  const response = await fetch("https://jsonplaceholder.typicode.com/posts", {
    method: "GET",
    headers: { Accept: "application/json" },
    signal,
  });

  if (!response.ok) {
    throw new Error(\`Request failed: $\{response.status}\`);
  }

  return response.json();
}

// Abort when screen unmounts (useEffect cleanup)
export function usePosts() {
  const [state, setState] = React.useState({ data: [], loading: true, error: null });

  React.useEffect(() => {
    const controller = new AbortController();
    getPosts({ signal: controller.signal })
      .then((data) => setState({ data, loading: false, error: null }))
      .catch((error) => {
        if (error.name === "AbortError") return;
        setState({ data: [], loading: false, error: error.message });
      });
    return () => controller.abort();
  }, []);

  return state;
}`}]},{slug:"axios",title:"axios",description:"Instance-based HTTP client with interceptors.",keywords:["axios","interceptor","instance"],content:[{type:"code",fileName:"axiosClient.js",language:"javascript",code:`import axios from "axios";
import AsyncStorage from "@react-native-async-storage/async-storage";

export const http = axios.create({
  baseURL: "https://api.example.com",
  timeout: 15000,
  headers: { Accept: "application/json" },
});

http.interceptors.request.use(async (config) => {
  const token = await AsyncStorage.getItem("accessToken");
  if (token) {
    config.headers.Authorization = \`Bearer $\{token}\`;
  }
  return config;
});

http.interceptors.response.use(
  (response) => response,
  (error) => {
    const message =
      error.response?.data?.message ??
      error.message ??
      "Network request failed";
  const wrapped = new Error(message);
    wrapped.status = error.response?.status;
    return Promise.reject(wrapped);
  }
);

export function getProfile() {
  return http.get("/v1/me").then((res) => res.data);
}`},{type:"callout",tone:"info",text:"Install: npm install axios @react-native-async-storage/async-storage (or your app's storage layer)."}]},{slug:"get",title:"GET",description:"Read resources and pass query parameters.",keywords:["GET","query params"],content:[{type:"code",fileName:"getWithQuery.js",language:"javascript",code:`function buildQuery(params) {
  const search = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "") {
      search.append(key, String(value));
    }
  });
  const qs = search.toString();
  return qs ? \`?$\{qs}\` : "";
}

export async function searchProducts({ q, page = 1, limit = 20 }) {
  const query = buildQuery({ q, page, limit });
  const response = await fetch(\`https://api.example.com/products$\{query}\`);
  if (!response.ok) throw new Error(\`GET failed $\{response.status}\`);
  return response.json();
}`}]},{slug:"post",title:"POST",description:"Create resources with JSON bodies.",keywords:["POST","create"],content:[{type:"code",fileName:"createPost.js",language:"javascript",code:`import React, { useState } from "react";

export async function createPost({ title, body, userId }) {
  const response = await fetch("https://jsonplaceholder.typicode.com/posts", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title, body, userId }),
  });

  if (!response.ok) {
    const err = await response.text();
    throw new Error(err || \`POST failed $\{response.status}\`);
  }

  return response.json();
}

// Optimistic UI pattern (simplified)
export function useCreatePost() {
  const [submitting, setSubmitting] = useState(false);
  const submit = async (payload) => {
    setSubmitting(true);
    try {
      return await createPost(payload);
    } finally {
      setSubmitting(false);
    }
  };
  return { submit, submitting };
}`}]},{slug:"put",title:"PUT",description:"Replace an entire resource representation.",keywords:["PUT","replace"],content:[{type:"code",fileName:"putPost.js",language:"javascript",code:`export async function replacePost(id, payload) {
  const response = await fetch(
    \`https://jsonplaceholder.typicode.com/posts/$\{id}\`,
    {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        id,
        title: payload.title,
        body: payload.body,
        userId: payload.userId,
      }),
    }
  );

  if (!response.ok) throw new Error(\`PUT failed $\{response.status}\`);
  return response.json();
}`}]},{slug:"patch",title:"PATCH",description:"Partial updates without sending the full object.",keywords:["PATCH","partial update"],content:[{type:"code",fileName:"patchPost.js",language:"javascript",code:`export async function updatePostTitle(id, title) {
  const response = await fetch(
    \`https://jsonplaceholder.typicode.com/posts/$\{id}\`,
    {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title }),
    }
  );

  if (!response.ok) throw new Error(\`PATCH failed $\{response.status}\`);
  return response.json();
}`}]},{slug:"delete",title:"DELETE",description:"Remove resources and handle empty responses.",keywords:["DELETE","204"],content:[{type:"code",fileName:"deletePost.js",language:"javascript",code:`export async function deletePost(id) {
  const response = await fetch(
    \`https://jsonplaceholder.typicode.com/posts/$\{id}\`,
    { method: "DELETE" }
  );

  if (!response.ok) throw new Error(\`DELETE failed $\{response.status}\`);

  if (response.status === 204) {
    return true;
  }

  const text = await response.text();
  return text ? JSON.parse(text) : true;
}`}]},{slug:"error-handling",title:"Error handling",description:"Map HTTP errors to user-visible messages and retries.",keywords:["errors","retry","401"],content:[{type:"code",fileName:"handleApiError.js",language:"javascript",code:`export function toUserMessage(error) {
  if (error?.status === 401) return "Session expired. Please sign in again.";
  if (error?.status === 403) return "You do not have permission for this action.";
  if (error?.status === 404) return "That item could not be found.";
  if (error?.status >= 500) return "Server error. Try again in a moment.";
  if (error?.message === "Network request failed") {
    return "No internet connection. Check your network and retry.";
  }
  return error?.message ?? "Something went wrong.";
}

export async function withRetry(task, { attempts = 3, delayMs = 400 } = {}) {
  let lastError;
  for (let i = 0; i < attempts; i += 1) {
    try {
      return await task();
    } catch (error) {
      lastError = error;
      if (error?.status && error.status < 500) throw error;
      await new Promise((r) => setTimeout(r, delayMs * (i + 1)));
    }
  }
  throw lastError;
}`}]},{slug:"loading-states",title:"Loading states",description:"Skeletons, pull-to-refresh, and submit buttons.",keywords:["loading","refresh","disabled"],content:[{type:"code",fileName:"LoadingStates.js",language:"javascript",code:`import React, { useState } from "react";
import {
  ActivityIndicator,
  Pressable,
  Text,
  View,
  StyleSheet,
} from "react-native";

export function SaveButton({ onSave }) {
  const [status, setStatus] = useState("idle"); // idle | loading | error | success

  async function handlePress() {
    setStatus("loading");
    try {
      await onSave();
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  const busy = status === "loading";

  return (
    <View style={styles.wrap}>
      <Pressable
        style={[styles.button, busy && styles.buttonDisabled]}
        onPress={handlePress}
        disabled={busy}
      >
        {busy ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.label}>Save</Text>
        )}
      </Pressable>
      {status === "error" ? (
        <Text style={styles.error}>Save failed. Tap to retry.</Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { padding: 16, gap: 8 },
  button: { backgroundColor: "#111", padding: 14, borderRadius: 8, alignItems: "center" },
  buttonDisabled: { opacity: 0.7 },
  label: { color: "#fff", fontWeight: "600" },
  error: { color: "#b00020" },
});`}]}]},{slug:"developer-qa",title:"Developer Q&A",description:"Short Q&A for JavaScript, React, React Native, APIs, navigation, and debugging.",pages:[{slug:"index",title:"How to use this section",description:"Review common questions and compare your explanation with the reference answers.",keywords:["qa","reference","learning"],content:[{type:"paragraph",text:"Each page groups common developer topics. Read the question, answer in your own words, then compare with the model answer. Mention real project examples when you can."},{type:"list",items:["JavaScript — language mechanics and async.","React — rendering, keys, state lifting.","React Native — lists, performance, platform.","API integration — auth, errors, offline.","Navigation — stacks, params, deep links.","Debugging — Metro, Flipper, production crashes."]}]},{slug:"javascript",title:"JavaScript",description:"Core language questions for React Native developers.",keywords:["closure","event loop","equality"],content:[{type:"heading",text:"Q: What is the difference between == and ===?"},{type:"paragraph",text:"=== is strict equality (no type coercion). == coerces types and can produce surprising results. In production code, prefer === and explicit conversion."},{type:"heading",text:"Q: Explain closures with a practical example."},{type:"paragraph",text:"A closure is a function that remembers variables from its outer scope. Useful for private state in factories and event handlers."},{type:"code",fileName:"closure-counter.js",language:"javascript",code:`function createCounter(start = 0) {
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
counter.increment(); // 11`},{type:"heading",text:"Q: How does the event loop relate to async code in RN?"},{type:"paragraph",text:"JS runs on a single thread. Promises and timers schedule work on microtasks/macrotasks. Long synchronous work blocks UI updates; offload heavy work with chunks, workers, or native modules."}]},{slug:"react",title:"React",description:"Component lifecycle concepts without class APIs.",keywords:["re-render","keys","memo"],content:[{type:"heading",text:"Q: What causes a component to re-render?"},{type:"paragraph",text:"State changes in the component, parent re-renders (new props), or context value changes. React.memo skips re-render if props are shallow-equal."},{type:"heading",text:"Q: Why are keys important in lists?"},{type:"paragraph",text:"Keys help React match items across renders. Stable unique ids prevent wrong row reuse (state bleeding between rows) when lists reorder, filter, or insert items."},{type:"heading",text:"Q: Controlled vs uncontrolled inputs?"},{type:"paragraph",text:"Controlled: value comes from React state (value + onChangeText). Uncontrolled: input keeps its own state; read via ref on submit. Mobile forms are usually controlled for validation."}]},{slug:"react-native",title:"React Native",description:"Platform-specific UI and performance questions.",keywords:["FlatList","bridge","StyleSheet"],content:[{type:"heading",text:"Q: FlatList vs ScrollView + map?"},{type:"paragraph",text:"FlatList virtualizes rows (renders only visible items). ScrollView renders all children at once — fine for short content, poor for long lists."},{type:"heading",text:"Q: How do you avoid unnecessary list re-renders?"},{type:"list",items:["Stable keyExtractor (id, not index).","memo on row component + useCallback for renderItem when needed.","Pass extraData when row depends on external selection state.","Avoid inline object/array props (style arrays are OK if static)."]},{type:"heading",text:"Q: How is styling different from the web?"},{type:"paragraph",text:"Flexbox is default; no cascading CSS. Use StyleSheet.create for performance. Platform-specific files: Component.ios.js / Component.android.js or Platform.select."}]},{slug:"api-integration",title:"API integration",description:"Networking, auth, and resilience.",keywords:["JWT","refresh","offline"],content:[{type:"heading",text:"Q: Where do you store tokens in React Native?"},{type:"paragraph",text:"Never in plain AsyncStorage for high-risk apps without encryption. Prefer secure storage (Keychain / Keystore) via libraries like react-native-keychain. At minimum, isolate token access in one module."},{type:"heading",text:"Q: How do you handle token refresh?"},{type:"paragraph",text:"On 401 from an API call, pause requests, refresh using refresh token, update stored access token, retry original request once. Use an axios/fetch wrapper or interceptor to centralize this."},{type:"heading",text:"Q: How do you show errors vs empty states?"},{type:"paragraph",text:"Empty: successful response with zero items. Error: request failed — show retry. Distinguish 4xx (user/action) vs 5xx/network (retry/backoff)."}]},{slug:"navigation",title:"Navigation",description:"React Navigation concepts common in React Native apps.",keywords:["stack","params","deep linking"],content:[{type:"heading",text:"Q: Stack vs tab navigator — when to use each?"},{type:"paragraph",text:"Tabs for top-level sections with parallel entry points. Stack for hierarchical drill-down (list → details → edit). Nest stacks inside tabs for each tab's own history."},{type:"code",fileName:"navigation-params.js",language:"javascript",code:`// Navigate with params
navigation.navigate("Details", { itemId: post.id });

// Read params in screen
function DetailsScreen({ route, navigation }) {
  const { itemId } = route.params;
  // fetch itemId...
}`},{type:"heading",text:"Q: How do you type-check or validate route params?"},{type:"paragraph",text:"Define a param list type (TypeScript) or runtime guards when params are missing. Handle undefined params from deep links with defaults or redirect to Home."}]},{slug:"debugging",title:"Debugging",description:"Tracing bugs from dev through production.",keywords:["metro","redbox","flipper"],content:[{type:"heading",text:"Q: App shows redbox 'Network request failed' — what do you check?"},{type:"list",items:["Device/emulator has network; HTTPS cert issues on Android.","iOS App Transport Security / cleartext HTTP blocked.","Wrong base URL for platform (localhost vs 10.0.2.2 on Android emulator).","CORS is a browser issue; RN fetch is not subject to CORS but SSL/proxy still matters."]},{type:"heading",text:"Q: How do you debug a performance jank issue?"},{type:"paragraph",text:"Use React DevTools profiler, enable Perf Monitor, check for heavy work on JS thread during scroll, verify list virtualization, and look for state updates on every scroll event."},{type:"heading",text:"Q: How do you investigate production crashes?"},{type:"paragraph",text:"Integrate Sentry/Crashlytics, upload source maps, reproduce on the same OS version, and trace breadcrumbs (navigation, API errors) before the crash."}]}]}];function C(a){return String(a||"").toLowerCase().replace(/\s+/g," ").trim()}function D(a,b,c=1){let d=C(a);if(!d)return 0;let e=0;for(let a of b){let b=C(a);b&&(b===d?e+=100*c:b.startsWith(d)?e+=60*c:b.includes(d)?e+=30*c:d.split(" ").filter(Boolean).every(a=>b.includes(a))&&(e+=18*c))}return e}let E={example:z,assignment:z,file:v,doc:x},F={example:"bg-accent-soft",assignment:"bg-accent-soft",file:"bg-accent-cyan",doc:"bg-accent-pink"};function G({onClose:a}){let d=(0,e.useRouter)(),f=(0,c.useRef)(null),[i,j]=(0,c.useState)(""),[k,l]=(0,c.useState)(0),m=(0,c.useMemo)(()=>(function(a,b=20){let c=function(){let a=[];for(let b of A.U)for(let c of(a.push({id:`example:${b.slug}`,type:"example",title:b.title,description:b.description,href:`/examples/${b.slug}`,keywords:[b.category,...b.tags||[],b.difficulty],priority:3}),b.files||[]))a.push({id:`file:${b.slug}:${c.path}`,type:"file",title:c.path,description:`${b.title} \xb7 ${c.path}`,href:`/examples/${b.slug}?file=${encodeURIComponent(c.path)}`,keywords:[b.title,b.slug,c.language],priority:2});for(let b of function(){let a=[];for(let b of B){let c=b.pages[0];if(c)for(let d of(a.push({sectionSlug:b.slug,pageSlug:c.slug,sectionTitle:b.title,title:c.title,description:c.description,href:`/docs/${b.slug}`,isSectionRoot:!0}),b.pages))a.push({sectionSlug:b.slug,pageSlug:d.slug,sectionTitle:b.title,title:d.title,description:d.description,href:`/docs/${b.slug}/${d.slug}`,isSectionRoot:d.slug===c.slug})}return a}())b.isSectionRoot&&b.href.split("/").length,a.push({id:`doc:${b.href}`,type:"doc",title:b.title,description:`${b.sectionTitle} — ${b.description||""}`,href:b.href,keywords:[b.sectionTitle,b.pageSlug,b.sectionSlug],priority:1});return a}(),d=C(a);return d?c.map(a=>{let b=D(d,[a.title],3*a.priority)+D(d,[a.description],1.5*a.priority)+D(d,a.keywords||[],a.priority);return{...a,score:b}}).filter(a=>a.score>0).sort((a,b)=>b.score-a.score||b.priority-a.priority).slice(0,b):c.filter(a=>"example"===a.type).slice(0,b)})(i,24),[i]);function n(b){a(),d.push(b)}return(0,c.useEffect)(()=>{let a=window.setTimeout(()=>f.current?.focus(),20);return()=>window.clearTimeout(a)},[]),(0,b.jsxs)("div",{role:"dialog","aria-modal":"true","aria-label":"Search documentation",className:"relative z-10 w-full max-w-2xl overflow-hidden rounded-md border-2 border-border bg-surface text-foreground shadow-[8px_8px_0_var(--border)]",children:[(0,b.jsxs)("div",{className:"nb-fill-primary flex items-center gap-2 border-b-2 border-border px-3",children:[(0,b.jsx)(g.f,{className:"h-4 w-4"}),(0,b.jsx)("input",{ref:f,value:i,onChange:a=>{j(a.target.value),l(0)},onKeyDown:function(b){if("Escape"===b.key){b.preventDefault(),a();return}if("ArrowDown"===b.key){b.preventDefault(),l(a=>Math.min(a+1,Math.max(m.length-1,0)));return}if("ArrowUp"===b.key){b.preventDefault(),l(a=>Math.max(a-1,0));return}"Enter"===b.key&&m[k]&&(b.preventDefault(),n(m[k].href))},placeholder:"Search examples, files, topics...",className:"h-14 w-full bg-transparent text-sm font-semibold text-[inherit] outline-none placeholder:opacity-60"}),(0,b.jsx)("button",{type:"button",onClick:a,className:"nb-btn h-9 w-9","aria-label":"Close",children:(0,b.jsx)(h.X,{className:"h-4 w-4"})})]}),(0,b.jsx)("div",{className:"max-h-[50vh] overflow-y-auto p-3 scrollbar-thin",children:0===m.length?(0,b.jsx)("div",{className:"nb-card nb-fill-tertiary mx-auto my-6 max-w-sm p-4 text-center",children:(0,b.jsxs)("p",{className:"text-sm font-bold",children:["No results for “",i,"”."]})}):(0,b.jsx)("ul",{className:"flex flex-col gap-2",children:m.map((a,c)=>{let d=E[a.type]||x,e=c===k;return(0,b.jsx)("li",{children:(0,b.jsxs)("button",{type:"button",onMouseEnter:()=>l(c),onClick:()=>n(a.href),className:`flex w-full items-start gap-3 rounded-md border-2 px-3 py-3 text-left transition ${e?"border-border bg-accent-lime text-on-accent shadow-[3px_3px_0_var(--border)]":"border-transparent text-foreground hover:border-border hover:bg-muted-bg"}`,children:[(0,b.jsx)("span",{className:`inline-flex h-8 w-8 shrink-0 items-center justify-center border-2 border-border text-on-accent ${F[a.type]||"bg-surface"}`,children:(0,b.jsx)(d,{className:"h-4 w-4"})}),(0,b.jsxs)("span",{className:"min-w-0",children:[(0,b.jsx)("span",{className:"block truncate text-sm font-bold",children:a.title}),(0,b.jsxs)("span",{className:"mt-0.5 block truncate text-xs font-medium opacity-75",children:[a.type," · ",a.description]})]})]})},a.id)})})}),(0,b.jsxs)("div",{className:"flex items-center gap-3 border-t-2 border-border bg-muted-bg px-3 py-2 text-[11px] font-bold uppercase tracking-wide text-foreground",children:[(0,b.jsx)("span",{children:"↑↓ navigate"}),(0,b.jsx)("span",{children:"↵ open"}),(0,b.jsx)("span",{children:"esc close"})]})]})}function H({open:a,onClose:d}){return((0,c.useEffect)(()=>{function b(b){(b.ctrlKey||b.metaKey)&&"k"===b.key.toLowerCase()&&(b.preventDefault(),a?d():window.dispatchEvent(new CustomEvent("rn-docs:open-search")))}return window.addEventListener("keydown",b),()=>window.removeEventListener("keydown",b)},[a,d]),a)?(0,b.jsxs)("div",{className:"fixed inset-0 z-50 flex items-start justify-center bg-black/50 px-4 pt-[10vh]",children:[(0,b.jsx)("button",{type:"button",className:"absolute inset-0 cursor-default","aria-label":"Close search",onClick:d}),(0,b.jsx)(G,{onClose:d},"search-panel")]}):null}let I={name:"arrow-up",size:24,node:[["path",{d:"m5 12 7-7 7 7",key:"hav0vg"}],["path",{d:"M12 19V5",key:"x0mq9r"}]]};I.node;let J=(0,i.f)(I);function K(){let[a,d]=(0,c.useState)(!1);return((0,c.useEffect)(()=>{function a(){d(window.scrollY>400)}return a(),window.addEventListener("scroll",a,{passive:!0}),()=>window.removeEventListener("scroll",a)},[]),a)?(0,b.jsx)("button",{type:"button",onClick:()=>window.scrollTo({top:0,behavior:"smooth"}),className:"nb-btn nb-btn-primary fixed bottom-5 right-5 z-30 h-11 w-11","aria-label":"Scroll to top",children:(0,b.jsx)(J,{className:"h-4 w-4"})}):null}a.s(["default",0,function({children:a}){let[d,e]=(0,c.useState)(!1);return(0,c.useEffect)(()=>{function a(){e(!0)}return window.addEventListener("rn-docs:open-search",a),()=>window.removeEventListener("rn-docs:open-search",a)},[]),(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)(t,{onOpenSearch:()=>e(!0)}),(0,b.jsx)("main",{className:"flex-1",children:a}),(0,b.jsx)(H,{open:d,onClose:()=>e(!1)}),(0,b.jsx)(K,{})]})}],39692)},10494,a=>{var b=a.i(43476),c=a.i(71645);let d=(0,c.createContext)({theme:"light",toggleTheme:()=>{},setTheme:()=>{},ready:!1}),e="rn-docs-theme";function f(a){let b=document.documentElement;b.classList.toggle("dark","dark"===a),b.dataset.theme=a,b.style.colorScheme=a;try{window.localStorage.setItem(e,a)}catch{}}a.s(["ThemeProvider",0,function({children:a}){let[g,h]=(0,c.useState)("light"),[i,j]=(0,c.useState)(!1);(0,c.useEffect)(()=>{let a=function(){try{let a=window.localStorage.getItem(e);if("light"===a||"dark"===a)return a;if(document.documentElement.classList.contains("dark"))return"dark";return window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}catch{return"light"}}();h(a),f(a),j(!0)},[]);let k=(0,c.useCallback)(a=>{h(a),f(a)},[]),l=(0,c.useCallback)(()=>{h(a=>{let b="dark"===a?"light":"dark";return f(b),b})},[]),m=(0,c.useMemo)(()=>({theme:g,toggleTheme:l,setTheme:k,ready:i}),[g,l,k,i]);return(0,b.jsx)(d.Provider,{value:m,children:a})},"useTheme",0,function(){return(0,c.useContext)(d)}])}]);})()