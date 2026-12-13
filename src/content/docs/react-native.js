export const section = {
  slug: "react-native",
  title: "React Native Docs",
  description:
    "Core React Native primitives for building production mobile UIs: lists, inputs, feedback, and overlays.",
  pages: [
    {
      slug: "index",
      title: "Overview",
      description: "What React Native provides and how core components fit together.",
      keywords: ["react native", "core components", "flexbox"],
      content: [
        {
          type: "paragraph",
          text: "React Native maps React components to native views on iOS and Android. You compose primitives like View, Text, Image, and Pressable; navigation and native APIs come from community libraries.",
        },
        {
          type: "list",
          items: [
            "View — layout container (flexbox).",
            "Text — all user-visible strings.",
            "ScrollView / FlatList — scrollable content; prefer FlatList for long data.",
            "TextInput — forms and search.",
            "Pressable — taps with pressed states.",
            "Modal — native-feeling overlays.",
            "ActivityIndicator / RefreshControl — loading affordances.",
          ],
        },
        {
          type: "code",
          fileName: "BasicScreen.js",
          language: "javascript",
          code: `import React from "react";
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
});`,
        },
      ],
    },
    {
      slug: "components",
      title: "Components",
      description: "Layout primitives and Text rules every RN developer should know.",
      keywords: ["View", "Text", "Image", "SafeAreaView"],
      content: [
        {
          type: "paragraph",
          text: "React Native has no HTML elements. Nesting matters: plain strings must be inside Text. Use SafeAreaView (or safe-area-context) to respect notches.",
        },
        {
          type: "code",
          fileName: "LayoutPrimitives.js",
          language: "javascript",
          code: `import React from "react";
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
});`,
        },
        {
          type: "callout",
          tone: "info",
          text: "flex defaults to column in RN. Use flexDirection: 'row' for horizontal toolbars and list rows.",
        },
      ],
    },
    {
      slug: "flatlist",
      title: "FlatList",
      description: "Efficient scrollable lists with virtualization.",
      keywords: ["FlatList", "keyExtractor", "renderItem"],
      content: [
        {
          type: "paragraph",
          text: "FlatList renders only visible rows. Provide data, keyExtractor, and renderItem. Use ListEmptyComponent and ListHeaderComponent for complete UX.",
        },
        {
          type: "code",
          fileName: "PostsFlatList.js",
          language: "javascript",
          code: `import React, { useCallback } from "react";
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
});`,
        },
      ],
    },
    {
      slug: "scrollview",
      title: "ScrollView",
      description: "Scroll static or moderately sized content vertically or horizontally.",
      keywords: ["ScrollView", "keyboard", "horizontal"],
      content: [
        {
          type: "paragraph",
          text: "Use ScrollView for forms, settings screens, and short content. For keyboard-heavy forms, pair with KeyboardAvoidingView and keyboardShouldPersistTaps.",
        },
        {
          type: "code",
          fileName: "SettingsScroll.js",
          language: "javascript",
          code: `import React from "react";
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
});`,
        },
        {
          type: "callout",
          tone: "warning",
          text: "Do not put hundreds of mapped rows inside ScrollView — memory and scroll performance suffer.",
        },
      ],
    },
    {
      slug: "textinput",
      title: "TextInput",
      description: "Controlled inputs, validation, and mobile keyboard options.",
      keywords: ["TextInput", "onChangeText", "secureTextEntry"],
      content: [
        {
          type: "code",
          fileName: "ControlledInput.js",
          language: "javascript",
          code: `import React, { useState } from "react";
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
});`,
        },
      ],
    },
    {
      slug: "pressable",
      title: "Pressable",
      description: "Accessible touch targets with pressed and disabled states.",
      keywords: ["Pressable", "onPress", "android_ripple"],
      content: [
        {
          type: "code",
          fileName: "PressableButton.js",
          language: "javascript",
          code: `import React from "react";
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
});`,
        },
        {
          type: "callout",
          tone: "info",
          text: "Hit slop expands the touch area without changing layout: hitSlop={8}.",
        },
      ],
    },
    {
      slug: "modal",
      title: "Modal",
      description: "Full-screen or sheet-style overlays for flows that need focus.",
      keywords: ["Modal", "animationType", "transparent"],
      content: [
        {
          type: "code",
          fileName: "ConfirmModal.js",
          language: "javascript",
          code: `import React from "react";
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
});`,
        },
      ],
    },
    {
      slug: "activityindicator",
      title: "ActivityIndicator",
      description: "Show indeterminate progress while waiting on async work.",
      keywords: ["ActivityIndicator", "loading"],
      content: [
        {
          type: "code",
          fileName: "LoadingGate.js",
          language: "javascript",
          code: `import React from "react";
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
});`,
        },
      ],
    },
    {
      slug: "refreshcontrol",
      title: "RefreshControl",
      description: "Pull-to-refresh for FlatList and ScrollView.",
      keywords: ["RefreshControl", "refreshing", "onRefresh"],
      content: [
        {
          type: "code",
          fileName: "PullToRefreshList.js",
          language: "javascript",
          code: `import React, { useCallback, useState } from "react";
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
});`,
        },
        {
          type: "callout",
          tone: "info",
          text: "On iOS, tintColor styles the spinner; on Android, use colors prop for Material refresh indicator.",
        },
      ],
    },
  ],
};