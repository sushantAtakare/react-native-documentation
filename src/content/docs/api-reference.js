export const section = {
  slug: "api-reference",
  title: "API Reference",
  description: "HTTP patterns for React Native apps using fetch and axios.",
  pages: [
    {
      slug: "index",
      title: "API overview",
      description: "Base URLs, JSON, auth headers, and shared error handling.",
      keywords: ["api", "rest", "json"],
      content: [
        {
          type: "paragraph",
          text: "Most mobile apps talk to REST JSON APIs. Centralize fetch logic in a small client module so screens stay thin.",
        },
        {
          type: "code",
          fileName: "apiClient.js",
          language: "javascript",
          code: `const API_BASE = process.env.EXPO_PUBLIC_API_URL ?? "https://api.example.com";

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
      ],
    },
    {
      slug: "fetch",
      title: "fetch",
      description: "Built-in networking in React Native without extra dependencies.",
      keywords: ["fetch", "GET", "POST"],
      content: [
        {
          type: "code",
          fileName: "fetchPosts.js",
          language: "javascript",
          code: `import React from "react";

export async function getPosts({ signal } = {}) {
  const response = await fetch("https://jsonplaceholder.typicode.com/posts", {
    method: "GET",
    headers: { Accept: "application/json" },
    signal,
  });

  if (!response.ok) {
    throw new Error(\`Request failed: \${response.status}\`);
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
}`,
        },
      ],
    },
    {
      slug: "axios",
      title: "axios",
      description: "Instance-based HTTP client with interceptors.",
      keywords: ["axios", "interceptor", "instance"],
      content: [
        {
          type: "code",
          fileName: "axiosClient.js",
          language: "javascript",
          code: `import axios from "axios";
import AsyncStorage from "@react-native-async-storage/async-storage";

export const http = axios.create({
  baseURL: "https://api.example.com",
  timeout: 15000,
  headers: { Accept: "application/json" },
});

http.interceptors.request.use(async (config) => {
  const token = await AsyncStorage.getItem("accessToken");
  if (token) {
    config.headers.Authorization = \`Bearer \${token}\`;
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
}`,
        },
        {
          type: "callout",
          tone: "info",
          text: "Install: npm install axios @react-native-async-storage/async-storage (or your app's storage layer).",
        },
      ],
    },
    {
      slug: "get",
      title: "GET",
      description: "Read resources and pass query parameters.",
      keywords: ["GET", "query params"],
      content: [
        {
          type: "code",
          fileName: "getWithQuery.js",
          language: "javascript",
          code: `function buildQuery(params) {
  const search = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "") {
      search.append(key, String(value));
    }
  });
  const qs = search.toString();
  return qs ? \`?\${qs}\` : "";
}

export async function searchProducts({ q, page = 1, limit = 20 }) {
  const query = buildQuery({ q, page, limit });
  const response = await fetch(\`https://api.example.com/products\${query}\`);
  if (!response.ok) throw new Error(\`GET failed \${response.status}\`);
  return response.json();
}`,
        },
      ],
    },
    {
      slug: "post",
      title: "POST",
      description: "Create resources with JSON bodies.",
      keywords: ["POST", "create"],
      content: [
        {
          type: "code",
          fileName: "createPost.js",
          language: "javascript",
          code: `import React, { useState } from "react";

export async function createPost({ title, body, userId }) {
  const response = await fetch("https://jsonplaceholder.typicode.com/posts", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title, body, userId }),
  });

  if (!response.ok) {
    const err = await response.text();
    throw new Error(err || \`POST failed \${response.status}\`);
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
}`,
        },
      ],
    },
    {
      slug: "put",
      title: "PUT",
      description: "Replace an entire resource representation.",
      keywords: ["PUT", "replace"],
      content: [
        {
          type: "code",
          fileName: "putPost.js",
          language: "javascript",
          code: `export async function replacePost(id, payload) {
  const response = await fetch(
    \`https://jsonplaceholder.typicode.com/posts/\${id}\`,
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

  if (!response.ok) throw new Error(\`PUT failed \${response.status}\`);
  return response.json();
}`,
        },
      ],
    },
    {
      slug: "patch",
      title: "PATCH",
      description: "Partial updates without sending the full object.",
      keywords: ["PATCH", "partial update"],
      content: [
        {
          type: "code",
          fileName: "patchPost.js",
          language: "javascript",
          code: `export async function updatePostTitle(id, title) {
  const response = await fetch(
    \`https://jsonplaceholder.typicode.com/posts/\${id}\`,
    {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title }),
    }
  );

  if (!response.ok) throw new Error(\`PATCH failed \${response.status}\`);
  return response.json();
}`,
        },
      ],
    },
    {
      slug: "delete",
      title: "DELETE",
      description: "Remove resources and handle empty responses.",
      keywords: ["DELETE", "204"],
      content: [
        {
          type: "code",
          fileName: "deletePost.js",
          language: "javascript",
          code: `export async function deletePost(id) {
  const response = await fetch(
    \`https://jsonplaceholder.typicode.com/posts/\${id}\`,
    { method: "DELETE" }
  );

  if (!response.ok) throw new Error(\`DELETE failed \${response.status}\`);

  if (response.status === 204) {
    return true;
  }

  const text = await response.text();
  return text ? JSON.parse(text) : true;
}`,
        },
      ],
    },
    {
      slug: "error-handling",
      title: "Error handling",
      description: "Map HTTP errors to user-visible messages and retries.",
      keywords: ["errors", "retry", "401"],
      content: [
        {
          type: "code",
          fileName: "handleApiError.js",
          language: "javascript",
          code: `export function toUserMessage(error) {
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
}`,
        },
      ],
    },
    {
      slug: "loading-states",
      title: "Loading states",
      description: "Skeletons, pull-to-refresh, and submit buttons.",
      keywords: ["loading", "refresh", "disabled"],
      content: [
        {
          type: "code",
          fileName: "LoadingStates.js",
          language: "javascript",
          code: `import React, { useState } from "react";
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
});`,
        },
      ],
    },
  ],
};