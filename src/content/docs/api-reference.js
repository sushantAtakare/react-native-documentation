export const section = {
  slug: "api-reference",
  title: "API Reference",
  description:
    "HTTP, JSON, and client patterns for React Native apps using fetch and axios.",
  pages: [
    {
      slug: "index",
      title: "What is an API?",
      description: "Client-server communication, REST, and how mobile apps consume backends.",
      keywords: ["api", "rest", "client-server"],
      content: [
        {
          type: "heading",
          text: "Introduction",
        },
        {
          type: "paragraph",
          text: "An API (Application Programming Interface) is a contract for how software talks to other software. Mobile apps usually call HTTP APIs on a server: send a request, receive a response. REST is a popular style that uses URLs for resources and HTTP methods for actions.",
        },
        {
          type: "paragraph",
          text: "React Native has no special networking stack requirement beyond JavaScript: global fetch works out of the box. Many teams wrap fetch or axios in a small client module so screens stay thin and auth headers stay consistent.",
        },
        {
          type: "diagram",
          kind: "flow",
          title: "Client-server request flow",
          steps: [
            "Screen triggers load (mount or pull-to-refresh).",
            "Client builds URL, method, headers, and JSON body.",
            "Server authenticates, runs business logic, queries data stores.",
            "Server responds with status code and JSON body.",
            "Client parses JSON, updates UI state or surfaces an error.",
          ],
        },
        {
          type: "subheading",
          text: "REST conventions (typical)",
        },
        {
          type: "list",
          items: [
            "Resources are nouns in paths: /users, /orders/{id}.",
            "HTTP methods express intent: GET read, POST create, PUT/PATCH update, DELETE remove.",
            "JSON is the common wire format; Content-Type: application/json.",
            "Errors return non-2xx status with a machine-readable body when possible.",
          ],
        },
        {
          type: "heading",
          text: "Shared client sketch",
        },
        {
          type: "code",
          fileName: "apiClient.js",
          language: "javascript",
          code: `const API_BASE =
  process.env.EXPO_PUBLIC_API_URL ?? "https://api.example.com";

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

  const response = await fetch(\`\${API_BASE}\${path}\`, {
    method,
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
      ...(token ? { Authorization: \`Bearer \${token}\` } : {}),
      ...headers,
    },
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });

  const text = await response.text();
  const parsed = text ? JSON.parse(text) : null;

  if (!response.ok) {
    throw new ApiError(parsed?.message ?? \`HTTP \${response.status}\`, {
      status: response.status,
      body: parsed,
    });
  }

  return parsed;
}`,
        },
        {
          type: "related",
          links: [
            { label: "HTTP methods", href: "/docs/api-reference/http-methods" },
            { label: "fetch", href: "/docs/api-reference/fetch" },
            { label: "Service architecture", href: "/docs/api-reference/service-architecture" },
          ],
        },
      ],
    },
    {
      slug: "http-methods",
      title: "HTTP methods",
      description: "GET, POST, PUT, PATCH, DELETE semantics for REST clients.",
      keywords: ["GET", "POST", "PUT", "PATCH", "DELETE"],
      content: [
        {
          type: "heading",
          text: "Introduction",
        },
        {
          type: "paragraph",
          text: "HTTP methods tell the server what kind of operation you intend. Idempotent methods (GET, PUT, DELETE) can be retried safely in many cases; POST often creates side effects. Match the method your backend documents—do not tunnel everything through POST unless the API requires it.",
        },
        {
          type: "table",
          headers: ["Method", "Typical use", "Request body"],
          rows: [
            ["GET", "Read resource or collection", "None"],
            ["POST", "Create resource or RPC action", "Often JSON"],
            ["PUT", "Replace resource entirely", "JSON"],
            ["PATCH", "Partial update", "JSON patch fields"],
            ["DELETE", "Remove resource", "Rarely"],
          ],
        },
        {
          type: "heading",
          text: "Examples",
        },
        {
          type: "code",
          fileName: "http-methods.js",
          language: "javascript",
          code: `import { apiRequest } from "./apiClient";

export function listPosts(token) {
  return apiRequest("/posts", { token });
}

export function createPost(token, draft) {
  return apiRequest("/posts", {
    method: "POST",
    token,
    body: { title: draft.title, body: draft.body },
  });
}

export function updatePost(token, id, patch) {
  return apiRequest(\`/posts/\${id}\`, {
    method: "PATCH",
    token,
    body: patch,
  });
}

export function deletePost(token, id) {
  return apiRequest(\`/posts/\${id}\`, { method: "DELETE", token });
}`,
        },
        {
          type: "related",
          links: [
            { label: "Status codes", href: "/docs/api-reference/status-codes" },
          ],
        },
      ],
    },
    {
      slug: "status-codes",
      title: "Status codes",
      description: "Interpret HTTP responses in mobile clients.",
      keywords: ["status", "401", "404", "500"],
      content: [
        {
          type: "heading",
          text: "Introduction",
        },
        {
          type: "paragraph",
          text: "Every HTTP response includes a numeric status code. Groups: 2xx success, 3xx redirect, 4xx client error, 5xx server error. Your client should branch on status (or centralized apiRequest) before assuming JSON shape.",
        },
        {
          type: "table",
          headers: ["Code", "Meaning", "App handling"],
          rows: [
            ["200", "OK", "Parse body normally"],
            ["201", "Created", "Navigate to new resource"],
            ["204", "No content", "Skip JSON parse"],
            ["400", "Bad request", "Show validation message"],
            ["401", "Unauthorized", "Clear session, go to login"],
            ["403", "Forbidden", "Show permission error"],
            ["404", "Not found", "Empty state or toast"],
            ["429", "Rate limited", "Backoff / retry later"],
            ["500", "Server error", "Generic retry message"],
          ],
        },
        {
          type: "callout",
          tone: "info",
          text: "response.ok is true only for status 200–299. Always check ok or status before treating a body as success data.",
        },
        {
          type: "related",
          links: [
            { label: "Error handling", href: "/docs/api-reference/error-handling" },
          ],
        },
      ],
    },
    {
      slug: "json",
      title: "JSON",
      description: "Serialize and parse data on the wire.",
      keywords: ["json", "parse", "stringify"],
      content: [
        {
          type: "heading",
          text: "Introduction",
        },
        {
          type: "paragraph",
          text: "JSON (JavaScript Object Notation) encodes objects, arrays, strings, numbers, booleans, and null. fetch does not parse JSON automatically—you call response.json(). Outbound bodies use JSON.stringify. Invalid JSON throws; wrap parse in try/catch when responses may be empty or HTML error pages.",
        },
        {
          type: "heading",
          text: "Examples",
        },
        {
          type: "code",
          fileName: "json.js",
          language: "javascript",
          code: `const payload = {
  title: "Hello",
  tags: ["mobile", "react-native"],
  published: true,
  meta: null,
};

const wire = JSON.stringify(payload);
const copy = JSON.parse(wire);

async function readJson(response) {
  const text = await response.text();
  if (!text) return null;
  try {
    return JSON.parse(text);
  } catch {
    throw new Error("Response was not valid JSON");
  }
}`,
        },
        {
          type: "callout",
          tone: "warning",
          text: "JSON does not support Date, Map, or undefined. Convert dates to ISO strings before sending.",
        },
        {
          type: "related",
          links: [
            { label: "fetch", href: "/docs/api-reference/fetch" },
          ],
        },
      ],
    },
    {
      slug: "fetch",
      title: "fetch",
      description: "Built-in HTTP in React Native without extra dependencies.",
      keywords: ["fetch", "GET", "POST", "signal"],
      content: [
        {
          type: "heading",
          text: "Introduction",
        },
        {
          type: "paragraph",
          text: "fetch returns a Promise that resolves to a Response. Use it for JSON REST calls, downloads, and any standard HTTP workflow. Pass signal from AbortController to cancel in-flight requests when screens unmount or search queries change.",
        },
        {
          type: "heading",
          text: "React Native example",
        },
        {
          type: "code",
          fileName: "fetchPostsScreen.js",
          language: "javascript",
          code: `import React, { useEffect, useState } from "react";
import { ActivityIndicator, FlatList, Text, View, StyleSheet } from "react-native";

export function PostsScreen() {
  const [posts, setPosts] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const controller = new AbortController();

    async function load() {
      try {
        setLoading(true);
        setError(null);
        const response = await fetch(
          "https://jsonplaceholder.typicode.com/posts",
          {
            method: "GET",
            headers: { Accept: "application/json" },
            signal: controller.signal,
          }
        );

        if (!response.ok) {
          throw new Error(\`HTTP \${response.status}\`);
        }

        const data = await response.json();
        setPosts(data);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message ?? "Request failed");
        }
      } finally {
        setLoading(false);
      }
    }

    load();
    return () => controller.abort();
  }, []);

  if (loading) return <ActivityIndicator style={styles.centered} />;
  if (error) return <Text style={styles.error}>{error}</Text>;

  return (
    <FlatList
      data={posts}
      keyExtractor={(item) => String(item.id)}
      renderItem={({ item }) => (
        <View style={styles.row}>
          <Text style={styles.title}>{item.title}</Text>
        </View>
      )}
    />
  );
}

const styles = StyleSheet.create({
  centered: { marginTop: 40 },
  error: { color: "crimson", padding: 16 },
  row: { padding: 16, borderBottomWidth: 1, borderColor: "#eee" },
  title: { fontWeight: "600" },
});`,
        },
        {
          type: "related",
          links: [
            { label: "axios", href: "/docs/api-reference/axios" },
            { label: "Loading states", href: "/docs/api-reference/loading-states" },
          ],
        },
      ],
    },
    {
      slug: "axios",
      title: "axios",
      description: "HTTP client with interceptors and ergonomic JSON defaults.",
      keywords: ["axios", "interceptors", "instance"],
      content: [
        {
          type: "heading",
          text: "Introduction",
        },
        {
          type: "paragraph",
          text: "axios is a third-party client (install with your package manager). It transforms JSON bodies automatically, throws on non-2xx by default, supports request/response interceptors for auth refresh, and works in React Native when you add it as a dependency. Use axios.create for a base URL and shared headers.",
        },
        {
          type: "heading",
          text: "Examples",
        },
        {
          type: "code",
          fileName: "axios-client.js",
          language: "javascript",
          code: `import axios from "axios";
import { readToken } from "./auth-tokens";

export const http = axios.create({
  baseURL: process.env.EXPO_PUBLIC_API_URL ?? "https://api.example.com",
  timeout: 15000,
  headers: { Accept: "application/json" },
});

http.interceptors.request.use(async (config) => {
  const token = await readToken();
  if (token) {
    config.headers.Authorization = \`Bearer \${token}\`;
  }
  return config;
});

export async function getPosts() {
  const { data } = await http.get("/posts");
  return data;
}

export async function createPost(body) {
  const { data } = await http.post("/posts", body);
  return data;
}`,
        },
        {
          type: "subheading",
          text: "fetch vs axios",
        },
        {
          type: "table",
          headers: ["Topic", "fetch", "axios"],
          rows: [
            ["Dependency", "Built into React Native", "npm package"],
            ["JSON body", "Manual JSON.stringify / response.json()", "Auto-serializes objects"],
            ["Errors", "Only network failures reject; check response.ok", "Rejects on non-2xx (configurable)"],
            ["Interceptors", "Wrap in your own helper", "Built-in request/response chains"],
            ["Cancel", "AbortController + signal", "AbortController (v1+) or CancelToken (legacy)"],
            ["Timeouts", "Not built-in; use AbortController + setTimeout", "timeout option on requests"],
          ],
        },
        {
          type: "callout",
          tone: "tip",
          text: "Either client is fine if you centralize auth, parsing, and errors. Pick one per app unless you have a strong reason to mix.",
        },
        {
          type: "related",
          links: [
            { label: "fetch", href: "/docs/api-reference/fetch" },
            { label: "Auth tokens", href: "/docs/api-reference/auth-tokens" },
          ],
        },
      ],
    },
    {
      slug: "async-await",
      title: "async/await in API code",
      description: "Structure network calls with readable control flow.",
      keywords: ["async", "await", "try catch"],
      content: [
        {
          type: "heading",
          text: "Introduction",
        },
        {
          type: "paragraph",
          text: "async/await wraps Promises returned by fetch and axios. await sequentializes dependent calls; Promise.all parallelizes independent reads. Keep async logic in services or hooks, not in component bodies marked async.",
        },
        {
          type: "heading",
          text: "Examples",
        },
        {
          type: "code",
          fileName: "async-api.js",
          language: "javascript",
          code: `import { apiRequest } from "./apiClient";

export async function loadDashboard(token) {
  const [profile, notifications] = await Promise.all([
    apiRequest("/me", { token }),
    apiRequest("/notifications?limit=5", { token }),
  ]);

  return { profile, notifications };
}

export async function publishPost(token, draft) {
  const created = await apiRequest("/posts", {
    method: "POST",
    token,
    body: draft,
  });
  await apiRequest(\`/posts/\${created.id}/publish\`, {
    method: "POST",
    token,
  });
  return created;
}`,
        },
        {
          type: "related",
          links: [
            { label: "JavaScript async/await", href: "/docs/javascript/async-await" },
          ],
        },
      ],
    },
    {
      slug: "loading-states",
      title: "Loading states",
      description: "Represent in-flight requests in UI.",
      keywords: ["loading", "skeleton", "refresh"],
      content: [
        {
          type: "heading",
          text: "Introduction",
        },
        {
          type: "paragraph",
          text: "Users should see feedback while network work runs. Model status explicitly: idle, loading, success, error. Initial mount often sets loading true; pull-to-refresh sets a separate refreshing flag so lists keep showing stale data. Disable destructive buttons while submitting.",
        },
        {
          type: "heading",
          text: "Examples",
        },
        {
          type: "code",
          fileName: "loading-states.js",
          language: "javascript",
          code: `import React, { useCallback, useState } from "react";
import { ActivityIndicator, FlatList, RefreshControl, Text, View } from "react-native";
import { getPosts } from "./postsService";

export function PostsWithRefresh() {
  const [posts, setPosts] = useState([]);
  const [status, setStatus] = useState("loading"); // idle | loading | success | error
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState(null);

  const load = useCallback(async (mode) => {
    try {
      if (mode === "refresh") setRefreshing(true);
      else setStatus("loading");
      setError(null);
      const data = await getPosts();
      setPosts(data);
      setStatus("success");
    } catch (err) {
      setError(err.message ?? "Failed");
      setStatus("error");
    } finally {
      setRefreshing(false);
    }
  }, []);

  if (status === "loading" && posts.length === 0) {
    return <ActivityIndicator />;
  }

  return (
    <FlatList
      data={posts}
      keyExtractor={(item) => String(item.id)}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={() => load("refresh")} />
      }
      ListHeaderComponent={error ? <Text>{error}</Text> : null}
      renderItem={({ item }) => <Text>{item.title}</Text>}
    />
  );
}`,
        },
        {
          type: "related",
          links: [
            { label: "Error handling", href: "/docs/api-reference/error-handling" },
            { label: "Conditional rendering", href: "/docs/react-fundamentals/conditional-rendering" },
          ],
        },
      ],
    },
    {
      slug: "error-handling",
      title: "Error handling",
      description: "Normalize failures and show actionable UI.",
      keywords: ["error", "retry", "ApiError"],
      content: [
        {
          type: "heading",
          text: "Introduction",
        },
        {
          type: "paragraph",
          text: "Network code fails often: offline, timeouts, 401, validation errors. Centralize parsing in one module, throw typed errors with status and body, and map them to user-visible strings at the screen edge. Log technical details in development only.",
        },
        {
          type: "heading",
          text: "Examples",
        },
        {
          type: "code",
          fileName: "error-handling.js",
          language: "javascript",
          code: `import { ApiError } from "./apiClient";

export function messageForApiError(error) {
  if (error instanceof ApiError) {
    if (error.status === 401) return "Session expired. Sign in again.";
    if (error.status === 404) return "That item is no longer available.";
    if (error.status >= 500) return "Server error. Try again shortly.";
    return error.body?.message ?? error.message;
  }
  if (error?.message === "Network request failed") {
    return "You appear to be offline.";
  }
  return "Something went wrong.";
}

export async function withRetry(task, { attempts = 3, delayMs = 400 } = {}) {
  let lastError;
  for (let i = 0; i < attempts; i += 1) {
    try {
      return await task();
    } catch (error) {
      lastError = error;
      if (error instanceof ApiError && error.status < 500) throw error;
      await new Promise((r) => setTimeout(r, delayMs * (i + 1)));
    }
  }
  throw lastError;
}`,
        },
        {
          type: "related",
          links: [
            { label: "Status codes", href: "/docs/api-reference/status-codes" },
          ],
        },
      ],
    },
    {
      slug: "auth-tokens",
      title: "Auth tokens",
      description: "Bearer tokens, secure storage, and attaching credentials.",
      keywords: ["auth", "bearer", "jwt", "secure store"],
      content: [
        {
          type: "heading",
          text: "Introduction",
        },
        {
          type: "paragraph",
          text: "Many APIs authenticate with a bearer token (often a JWT) in the Authorization header. After login, persist the token with a secure store (expo-secure-store, react-native-keychain)—not AsyncStorage for high-sensitivity secrets unless product requirements allow it. Inject the token in one HTTP layer so individual screens stay unaware.",
        },
        {
          type: "heading",
          text: "Examples",
        },
        {
          type: "code",
          fileName: "auth-tokens.js",
          language: "javascript",
          code: `import * as SecureStore from "expo-secure-store";
import { apiRequest } from "./apiClient";

const TOKEN_KEY = "session_token";

export async function saveToken(token) {
  await SecureStore.setItemAsync(TOKEN_KEY, token);
}

export async function readToken() {
  return SecureStore.getItemAsync(TOKEN_KEY);
}

export async function clearToken() {
  await SecureStore.deleteItemAsync(TOKEN_KEY);
}

export async function fetchWithSession(path, options = {}) {
  const token = await readToken();
  if (!token) throw new Error("Not signed in");
  return apiRequest(path, { ...options, token });
}

// Login flow
export async function signIn(email, password) {
  const { token } = await apiRequest("/auth/login", {
    method: "POST",
    body: { email, password },
  });
  await saveToken(token);
  return token;
}`,
        },
        {
          type: "callout",
          tone: "warning",
          text: "Never log tokens or commit them to source control. Rotate credentials if a leak occurs.",
        },
        {
          type: "related",
          links: [
            { label: "axios interceptors", href: "/docs/api-reference/axios" },
          ],
        },
      ],
    },
    {
      slug: "pagination",
      title: "Pagination",
      description: "Cursor and offset patterns for infinite lists.",
      keywords: ["pagination", "cursor", "offset", "infinite scroll"],
      content: [
        {
          type: "heading",
          text: "Introduction",
        },
        {
          type: "paragraph",
          text: "Large collections should load in pages. Offset/limit is simple (page=2&limit=20); cursor pagination uses an opaque nextCursor token and behaves better when data changes under scroll. FlatList onEndReached is the common React Native hook for loading more.",
        },
        {
          type: "heading",
          text: "Examples",
        },
        {
          type: "code",
          fileName: "pagination.js",
          language: "javascript",
          code: `import React, { useCallback, useState } from "react";
import { ActivityIndicator, FlatList, Text } from "react-native";
import { apiRequest } from "./apiClient";

export function CursorFeed({ token }) {
  const [items, setItems] = useState([]);
  const [cursor, setCursor] = useState(null);
  const [loadingMore, setLoadingMore] = useState(false);
  const [hasMore, setHasMore] = useState(true);

  const loadMore = useCallback(async () => {
    if (loadingMore || !hasMore) return;
    setLoadingMore(true);
    try {
      const query = cursor ? \`?cursor=\${encodeURIComponent(cursor)}\` : "";
      const page = await apiRequest(\`/feed\${query}\`, { token });
      setItems((prev) => [...prev, ...page.items]);
      setCursor(page.nextCursor);
      setHasMore(Boolean(page.nextCursor));
    } finally {
      setLoadingMore(false);
    }
  }, [cursor, hasMore, loadingMore, token]);

  return (
    <FlatList
      data={items}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => <Text>{item.title}</Text>}
      onEndReached={loadMore}
      onEndReachedThreshold={0.4}
      ListFooterComponent={loadingMore ? <ActivityIndicator /> : null}
    />
  );
}`,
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
      slug: "service-architecture",
      title: "Service architecture",
      description: "Layer screens, services, and the HTTP client.",
      keywords: ["architecture", "services", "separation"],
      content: [
        {
          type: "heading",
          text: "Introduction",
        },
        {
          type: "paragraph",
          text: "Keep screens focused on UI state and user flows. Move URL paths, parsing, and retries into service modules (postsService.js, authService.js). One low-level client handles fetch configuration; services export domain functions the hooks and screens call.",
        },
        {
          type: "diagram",
          kind: "tree",
          title: "Suggested layers",
          nodes: [
            { kind: "ui", label: "Screens & hooks (loading UI, navigation)", level: 0 },
            { kind: "service", label: "Domain services (getPosts, signIn)", level: 1 },
            { kind: "client", label: "HTTP client (base URL, auth, JSON parse)", level: 2 },
            { kind: "host", label: "Remote REST API", level: 3 },
          ],
        },
        {
          type: "heading",
          text: "Examples",
        },
        {
          type: "code",
          fileName: "postsService.js",
          language: "javascript",
          code: `import { apiRequest } from "./apiClient";

export async function getPosts(token) {
  return apiRequest("/posts", { token });
}

export async function getPost(token, id) {
  return apiRequest(\`/posts/\${id}\`, { token });
}

// screens/PostDetailScreen.js — thin consumer
// useEffect(() => {
//   getPost(token, postId).then(setPost).catch(setError);
// }, [token, postId]);`,
        },
        {
          type: "list",
          items: [
            "One module per domain area (auth, catalog, checkout).",
            "Type or document return shapes if you use TypeScript.",
            "Mock services in tests; do not mock fetch in every screen.",
            "Share query keys if you adopt a data library later (TanStack Query, etc.).",
          ],
        },
        {
          type: "related",
          links: [
            { label: "fetch", href: "/docs/api-reference/fetch" },
            { label: "Modules", href: "/docs/javascript/modules" },
          ],
        },
      ],
    },
  ],
};