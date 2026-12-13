const postService = `const BASE_URL = 'https://jsonplaceholder.typicode.com/posts';

async function handleResponse(response) {
  if (!response.ok) {
    const message = \`Request failed with status \${response.status}\`;
    throw new Error(message);
  }

  // DELETE often returns an empty body
  if (response.status === 204) {
    return null;
  }

  const text = await response.text();
  if (!text) {
    return null;
  }

  return JSON.parse(text);
}

export async function getPosts() {
  const response = await fetch(BASE_URL);
  return handleResponse(response);
}

export async function getPostById(id) {
  const response = await fetch(\`\${BASE_URL}/\${id}\`);
  return handleResponse(response);
}

export async function createPost(payload) {
  const response = await fetch(BASE_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  });
  return handleResponse(response);
}

export async function updatePost(id, payload) {
  const response = await fetch(\`\${BASE_URL}/\${id}\`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  });
  return handleResponse(response);
}

export async function patchPost(id, payload) {
  const response = await fetch(\`\${BASE_URL}/\${id}\`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  });
  return handleResponse(response);
}

export async function deletePost(id) {
  const response = await fetch(\`\${BASE_URL}/\${id}\`, {
    method: 'DELETE',
  });
  return handleResponse(response);
}
`;

const appNavigator = `import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from '../screens/HomeScreen';
import CreatePostScreen from '../screens/CreatePostScreen';
import EditPostScreen from '../screens/EditPostScreen';
import PatchPostScreen from '../screens/PatchPostScreen';

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home">
        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={{ title: 'Posts CRUD' }}
        />
        <Stack.Screen
          name="CreatePost"
          component={CreatePostScreen}
          options={{ title: 'Create Post' }}
        />
        <Stack.Screen
          name="EditPost"
          component={EditPostScreen}
          options={{ title: 'Edit Post (PUT)' }}
        />
        <Stack.Screen
          name="PatchPost"
          component={PatchPostScreen}
          options={{ title: 'Patch Post' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
`;

const homeScreen = `import React, { useCallback, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  TextInput,
  Pressable,
  ActivityIndicator,
  RefreshControl,
  Alert,
  StyleSheet,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { deletePost, getPostById, getPosts } from '../services/PostService';

export default function HomeScreen({ navigation }) {
  const [posts, setPosts] = useState([]);
  const [filteredPosts, setFilteredPosts] = useState([]);
  const [searchId, setSearchId] = useState('');
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState('');

  const loadPosts = useCallback(async () => {
    try {
      setError('');
      const data = await getPosts();
      setPosts(data);
      setFilteredPosts(data);
    } catch (err) {
      setError(err.message || 'Failed to load posts');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      setLoading(true);
      loadPosts();
    }, [loadPosts]),
  );

  const onRefresh = () => {
    setRefreshing(true);
    loadPosts();
  };

  const handleSearch = async () => {
    const trimmed = searchId.trim();

    if (!trimmed) {
      setFilteredPosts(posts);
      setError('');
      return;
    }

    if (!/^\\d+$/.test(trimmed)) {
      setError('Search ID must be a number');
      return;
    }

    try {
      setLoading(true);
      setError('');
      const post = await getPostById(trimmed);
      setFilteredPosts([post]);
    } catch (err) {
      setFilteredPosts([]);
      setError(err.message || 'Post not found');
    } finally {
      setLoading(false);
    }
  };

  const handleClearSearch = () => {
    setSearchId('');
    setFilteredPosts(posts);
    setError('');
  };

  const handleDelete = (id) => {
    Alert.alert('Delete Post', \`Delete post #\${id}?\`, [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: async () => {
          try {
            await deletePost(id);
            const next = posts.filter((item) => item.id !== id);
            setPosts(next);
            setFilteredPosts((current) => current.filter((item) => item.id !== id));
            Alert.alert(
              'Deleted (simulated)',
              'JSONPlaceholder returned success, but the server does not persist deletes.',
            );
          } catch (err) {
            Alert.alert('Error', err.message || 'Failed to delete post');
          }
        },
      },
    ]);
  };

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <Text style={styles.id}>#{item.id}</Text>
      <Text style={styles.title}>{item.title}</Text>
      <Text style={styles.body} numberOfLines={3}>
        {item.body}
      </Text>

      <View style={styles.actions}>
        <Pressable
          style={[styles.actionBtn, styles.editBtn]}
          onPress={() => navigation.navigate('EditPost', { post: item })}
        >
          <Text style={styles.actionText}>PUT</Text>
        </Pressable>
        <Pressable
          style={[styles.actionBtn, styles.patchBtn]}
          onPress={() => navigation.navigate('PatchPost', { post: item })}
        >
          <Text style={styles.actionText}>PATCH</Text>
        </Pressable>
        <Pressable
          style={[styles.actionBtn, styles.deleteBtn]}
          onPress={() => handleDelete(item.id)}
        >
          <Text style={styles.actionText}>DELETE</Text>
        </Pressable>
      </View>
    </View>
  );

  if (loading && !refreshing) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color="#0f766e" />
        <Text style={styles.loadingText}>Loading posts...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.searchRow}>
        <TextInput
          style={styles.input}
          placeholder="Search by post ID"
          value={searchId}
          onChangeText={setSearchId}
          keyboardType="number-pad"
        />
        <Pressable style={styles.searchBtn} onPress={handleSearch}>
          <Text style={styles.searchBtnText}>Search</Text>
        </Pressable>
        <Pressable style={styles.clearBtn} onPress={handleClearSearch}>
          <Text style={styles.clearBtnText}>Clear</Text>
        </Pressable>
      </View>

      {error ? <Text style={styles.error}>{error}</Text> : null}

      <Pressable
        style={styles.createBtn}
        onPress={() => navigation.navigate('CreatePost')}
      >
        <Text style={styles.createBtnText}>+ Create Post</Text>
      </Pressable>

      <FlatList
        data={filteredPosts}
        keyExtractor={(item) => String(item.id)}
        renderItem={renderItem}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        ListEmptyComponent={
          <Text style={styles.empty}>No posts found.</Text>
        }
        contentContainerStyle={styles.listContent}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
    padding: 12,
  },
  centered: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f8fafc',
  },
  loadingText: {
    marginTop: 8,
    color: '#64748b',
  },
  searchRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 10,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#cbd5e1',
    backgroundColor: '#fff',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  searchBtn: {
    backgroundColor: '#0f766e',
    borderRadius: 8,
    paddingHorizontal: 12,
    justifyContent: 'center',
  },
  searchBtnText: {
    color: '#fff',
    fontWeight: '600',
  },
  clearBtn: {
    backgroundColor: '#e2e8f0',
    borderRadius: 8,
    paddingHorizontal: 12,
    justifyContent: 'center',
  },
  clearBtnText: {
    color: '#0f172a',
    fontWeight: '600',
  },
  createBtn: {
    backgroundColor: '#0f766e',
    borderRadius: 8,
    paddingVertical: 12,
    alignItems: 'center',
    marginBottom: 12,
  },
  createBtnText: {
    color: '#fff',
    fontWeight: '700',
  },
  error: {
    color: '#b91c1c',
    marginBottom: 8,
  },
  listContent: {
    paddingBottom: 24,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    padding: 14,
    marginBottom: 10,
  },
  id: {
    color: '#0f766e',
    fontWeight: '700',
    marginBottom: 4,
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
    color: '#0f172a',
    marginBottom: 6,
    textTransform: 'capitalize',
  },
  body: {
    color: '#475569',
    lineHeight: 20,
  },
  actions: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 12,
  },
  actionBtn: {
    flex: 1,
    borderRadius: 8,
    paddingVertical: 8,
    alignItems: 'center',
  },
  editBtn: {
    backgroundColor: '#0369a1',
  },
  patchBtn: {
    backgroundColor: '#7c3aed',
  },
  deleteBtn: {
    backgroundColor: '#dc2626',
  },
  actionText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 12,
  },
  empty: {
    textAlign: 'center',
    color: '#64748b',
    marginTop: 40,
  },
});
`;

const createPostScreen = `import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Pressable,
  ActivityIndicator,
  Alert,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { createPost } from '../services/PostService';

export default function CreatePostScreen({ navigation }) {
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [userId, setUserId] = useState('1');
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const nextErrors = {};

    if (!title.trim()) {
      nextErrors.title = 'Title is required';
    }
    if (!body.trim()) {
      nextErrors.body = 'Body is required';
    }
    if (!userId.trim() || !/^\\d+$/.test(userId.trim())) {
      nextErrors.userId = 'User ID must be a number';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validate()) {
      return;
    }

    try {
      setLoading(true);
      const created = await createPost({
        title: title.trim(),
        body: body.trim(),
        userId: Number(userId.trim()),
      });

      Alert.alert(
        'Created (simulated)',
        \`JSONPlaceholder returned id \${created?.id}. The create is not persisted on the server.\`,
        [{ text: 'OK', onPress: () => navigation.goBack() }],
      );
    } catch (err) {
      Alert.alert('Error', err.message || 'Failed to create post');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.label}>Title</Text>
      <TextInput
        style={[styles.input, errors.title && styles.inputError]}
        value={title}
        onChangeText={setTitle}
        placeholder="Enter title"
      />
      {errors.title ? <Text style={styles.error}>{errors.title}</Text> : null}

      <Text style={styles.label}>Body</Text>
      <TextInput
        style={[styles.input, styles.textArea, errors.body && styles.inputError]}
        value={body}
        onChangeText={setBody}
        placeholder="Enter body"
        multiline
      />
      {errors.body ? <Text style={styles.error}>{errors.body}</Text> : null}

      <Text style={styles.label}>User ID</Text>
      <TextInput
        style={[styles.input, errors.userId && styles.inputError]}
        value={userId}
        onChangeText={setUserId}
        keyboardType="number-pad"
        placeholder="1"
      />
      {errors.userId ? <Text style={styles.error}>{errors.userId}</Text> : null}

      <Pressable
        style={[styles.button, loading && styles.buttonDisabled]}
        onPress={handleSubmit}
        disabled={loading}
      >
        {loading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.buttonText}>Create Post (POST)</Text>
        )}
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    backgroundColor: '#f8fafc',
    flexGrow: 1,
  },
  label: {
    fontWeight: '700',
    color: '#0f172a',
    marginBottom: 6,
    marginTop: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: '#cbd5e1',
    backgroundColor: '#fff',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  textArea: {
    minHeight: 120,
    textAlignVertical: 'top',
  },
  inputError: {
    borderColor: '#dc2626',
  },
  error: {
    color: '#b91c1c',
    marginTop: 4,
  },
  button: {
    marginTop: 20,
    backgroundColor: '#0f766e',
    borderRadius: 8,
    paddingVertical: 14,
    alignItems: 'center',
  },
  buttonDisabled: {
    opacity: 0.7,
  },
  buttonText: {
    color: '#fff',
    fontWeight: '700',
  },
});
`;

const editPostScreen = `import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Pressable,
  ActivityIndicator,
  Alert,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { updatePost } from '../services/PostService';

export default function EditPostScreen({ route, navigation }) {
  const { post } = route.params;

  const [title, setTitle] = useState(post?.title || '');
  const [body, setBody] = useState(post?.body || '');
  const [userId, setUserId] = useState(String(post?.userId || 1));
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const nextErrors = {};

    if (!title.trim()) {
      nextErrors.title = 'Title is required';
    }
    if (!body.trim()) {
      nextErrors.body = 'Body is required';
    }
    if (!userId.trim() || !/^\\d+$/.test(userId.trim())) {
      nextErrors.userId = 'User ID must be a number';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validate()) {
      return;
    }

    try {
      setLoading(true);
      const updated = await updatePost(post.id, {
        id: post.id,
        title: title.trim(),
        body: body.trim(),
        userId: Number(userId.trim()),
      });

      Alert.alert(
        'Updated with PUT (simulated)',
        \`Server echoed id \${updated?.id}. Changes are not persisted by JSONPlaceholder.\`,
        [{ text: 'OK', onPress: () => navigation.goBack() }],
      );
    } catch (err) {
      Alert.alert('Error', err.message || 'Failed to update post');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.note}>
        PUT replaces the full resource. Send every field you want to keep.
      </Text>

      <Text style={styles.label}>Title</Text>
      <TextInput
        style={[styles.input, errors.title && styles.inputError]}
        value={title}
        onChangeText={setTitle}
      />
      {errors.title ? <Text style={styles.error}>{errors.title}</Text> : null}

      <Text style={styles.label}>Body</Text>
      <TextInput
        style={[styles.input, styles.textArea, errors.body && styles.inputError]}
        value={body}
        onChangeText={setBody}
        multiline
      />
      {errors.body ? <Text style={styles.error}>{errors.body}</Text> : null}

      <Text style={styles.label}>User ID</Text>
      <TextInput
        style={[styles.input, errors.userId && styles.inputError]}
        value={userId}
        onChangeText={setUserId}
        keyboardType="number-pad"
      />
      {errors.userId ? <Text style={styles.error}>{errors.userId}</Text> : null}

      <Pressable
        style={[styles.button, loading && styles.buttonDisabled]}
        onPress={handleSubmit}
        disabled={loading}
      >
        {loading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.buttonText}>Replace Post (PUT)</Text>
        )}
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    backgroundColor: '#f8fafc',
    flexGrow: 1,
  },
  note: {
    backgroundColor: '#ecfeff',
    borderColor: '#a5f3fc',
    borderWidth: 1,
    borderRadius: 8,
    padding: 10,
    color: '#155e75',
    marginBottom: 8,
  },
  label: {
    fontWeight: '700',
    color: '#0f172a',
    marginBottom: 6,
    marginTop: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: '#cbd5e1',
    backgroundColor: '#fff',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  textArea: {
    minHeight: 120,
    textAlignVertical: 'top',
  },
  inputError: {
    borderColor: '#dc2626',
  },
  error: {
    color: '#b91c1c',
    marginTop: 4,
  },
  button: {
    marginTop: 20,
    backgroundColor: '#0369a1',
    borderRadius: 8,
    paddingVertical: 14,
    alignItems: 'center',
  },
  buttonDisabled: {
    opacity: 0.7,
  },
  buttonText: {
    color: '#fff',
    fontWeight: '700',
  },
});
`;

const patchPostScreen = `import React, { useState } from 'react';
import {
  Text,
  TextInput,
  Pressable,
  ActivityIndicator,
  Alert,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { patchPost } from '../services/PostService';

export default function PatchPostScreen({ route, navigation }) {
  const { post } = route.params;

  const [title, setTitle] = useState(post?.title || '');
  const [body, setBody] = useState(post?.body || '');
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const nextErrors = {};

    if (!title.trim() && !body.trim()) {
      nextErrors.form = 'Provide at least one field to patch';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validate()) {
      return;
    }

    const payload = {};
    if (title.trim() && title.trim() !== post.title) {
      payload.title = title.trim();
    }
    if (body.trim() && body.trim() !== post.body) {
      payload.body = body.trim();
    }

    if (Object.keys(payload).length === 0) {
      Alert.alert('No changes', 'Update at least one field before patching.');
      return;
    }

    try {
      setLoading(true);
      const patched = await patchPost(post.id, payload);

      Alert.alert(
        'Patched (simulated)',
        \`Updated fields for id \${patched?.id}. JSONPlaceholder does not persist patch changes.\`,
        [{ text: 'OK', onPress: () => navigation.goBack() }],
      );
    } catch (err) {
      Alert.alert('Error', err.message || 'Failed to patch post');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.note}>
        PATCH updates only selected fields. Leave a field unchanged if you do not want to send it.
      </Text>

      <Text style={styles.label}>Title</Text>
      <TextInput style={styles.input} value={title} onChangeText={setTitle} />

      <Text style={styles.label}>Body</Text>
      <TextInput
        style={[styles.input, styles.textArea]}
        value={body}
        onChangeText={setBody}
        multiline
      />

      {errors.form ? <Text style={styles.error}>{errors.form}</Text> : null}

      <Pressable
        style={[styles.button, loading && styles.buttonDisabled]}
        onPress={handleSubmit}
        disabled={loading}
      >
        {loading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.buttonText}>Update Fields (PATCH)</Text>
        )}
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    backgroundColor: '#f8fafc',
    flexGrow: 1,
  },
  note: {
    backgroundColor: '#f5f3ff',
    borderColor: '#ddd6fe',
    borderWidth: 1,
    borderRadius: 8,
    padding: 10,
    color: '#5b21b6',
    marginBottom: 8,
  },
  label: {
    fontWeight: '700',
    color: '#0f172a',
    marginBottom: 6,
    marginTop: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: '#cbd5e1',
    backgroundColor: '#fff',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  textArea: {
    minHeight: 120,
    textAlignVertical: 'top',
  },
  error: {
    color: '#b91c1c',
    marginTop: 8,
  },
  button: {
    marginTop: 20,
    backgroundColor: '#7c3aed',
    borderRadius: 8,
    paddingVertical: 14,
    alignItems: 'center',
  },
  buttonDisabled: {
    opacity: 0.7,
  },
  buttonText: {
    color: '#fff',
    fontWeight: '700',
  },
});
`;

const appEntry = `import React from 'react';
import { StatusBar } from 'react-native';
import AppNavigator from './src/navigations/AppNavigator';

export default function App() {
  return (
    <>
      <StatusBar barStyle="dark-content" />
      <AppNavigator />
    </>
  );
}
`;

export const crudAssignment = {
  slug: "crud-application",
  title: "Complete CRUD Application",
  shortTitle: "CRUD App",
  difficulty: "Intermediate",
  estimatedTime: "45–60 min",
  category: "API Integration",
  tags: [
    "CRUD",
    "Fetch",
    "JSONPlaceholder",
    "React Navigation",
    "FlatList",
    "Form validation",
  ],
  description:
    "Build a full React Native CRUD app against JSONPlaceholder posts using Fetch API, navigation, search, pull-to-refresh, and form validation.",
  overview:
    "This example implements GET, POST, PUT, PATCH, and DELETE against https://jsonplaceholder.typicode.com/posts. Screens are split by responsibility and the API layer lives in a dedicated service file.",
  api: "https://jsonplaceholder.typicode.com/posts",
  prerequisites: [
    "Node.js and npm installed",
    "Android Studio or Xcode set up for React Native CLI",
    "Basic React hooks knowledge",
  ],
  packages: [
    "@react-navigation/native",
    "@react-navigation/native-stack",
    "react-native-screens",
    "react-native-safe-area-context",
  ],
  setupCommands: [
    "npx @react-native-community/cli@latest init CrudApp",
    "cd CrudApp",
    "npm install @react-navigation/native @react-navigation/native-stack react-native-screens react-native-safe-area-context",
  ],
  folderStructure: `CrudApp/
├── App.js
└── src/
    ├── navigations/
    │   └── AppNavigator.js
    ├── screens/
    │   ├── HomeScreen.js
    │   ├── CreatePostScreen.js
    │   ├── EditPostScreen.js
    │   └── PatchPostScreen.js
    └── services/
        └── PostService.js`,
  requirements: [
    "GET all posts",
    "GET post by ID (search)",
    "POST create post",
    "PUT replace post",
    "PATCH update selected fields",
    "DELETE post",
    "Pull-to-refresh",
    "Loading indicator",
    "Error handling",
    "Form validation",
    "React Navigation stack",
    "Separate API service file",
  ],
  expectedBehavior: [
    "Home loads a list of posts from JSONPlaceholder",
    "Search by ID filters to a single post or shows an error",
    "Create validates title/body/userId then calls POST",
    "Edit uses PUT with the full payload",
    "Patch sends only changed fields",
    "Delete shows a confirmation dialog",
    "Pull-to-refresh reloads the list",
  ],
  commonErrors: [
    {
      problem: "NavigationContainer not found / gesture or screens errors",
      solution:
        "Install react-native-screens and react-native-safe-area-context, then rebuild the native app.",
    },
    {
      problem: "Network request failed on Android emulator",
      solution:
        "Confirm internet access on the emulator. JSONPlaceholder requires network; cleartext is fine for https.",
    },
    {
      problem: "Created/edited/deleted item disappears after refresh",
      solution:
        "Expected with JSONPlaceholder. Mutations are simulated and not persisted server-side.",
    },
    {
      problem: "Cannot read property 'title' of undefined on Edit/Patch",
      solution:
        "Navigate with route params: navigation.navigate('EditPost', { post: item }).",
    },
  ],
  notes: [
    "JSONPlaceholder simulates POST, PUT, PATCH, and DELETE responses. Changes are not permanently saved on its server. After refresh, original data returns.",
    "Use Fetch API for this example. Axios is covered separately under API Reference.",
  ],
  files: [
    {
      path: "src/services/PostService.js",
      language: "javascript",
      code: postService,
    },
    {
      path: "src/navigations/AppNavigator.js",
      language: "javascript",
      code: appNavigator,
    },
    {
      path: "src/screens/HomeScreen.js",
      language: "javascript",
      code: homeScreen,
    },
    {
      path: "src/screens/CreatePostScreen.js",
      language: "javascript",
      code: createPostScreen,
    },
    {
      path: "src/screens/EditPostScreen.js",
      language: "javascript",
      code: editPostScreen,
    },
    {
      path: "src/screens/PatchPostScreen.js",
      language: "javascript",
      code: patchPostScreen,
    },
    {
      path: "App.js",
      language: "javascript",
      code: appEntry,
    },
  ],
  steps: [
    {
      id: "create-project",
      title: "Create project",
      type: "commands",
      description: "Initialize a React Native CLI project.",
      commands: [
        "npx @react-native-community/cli@latest init CrudApp",
        "cd CrudApp",
      ],
    },
    {
      id: "install-dependencies",
      title: "Install dependencies",
      type: "commands",
      description: "Install React Navigation and its peer dependencies.",
      commands: [
        "npm install @react-navigation/native @react-navigation/native-stack react-native-screens react-native-safe-area-context",
      ],
    },
    {
      id: "folder-structure",
      title: "Create folder structure",
      type: "structure",
      description: "Create these folders and empty files before pasting code.",
      structure: `src/
  navigations/
    AppNavigator.js
  screens/
    HomeScreen.js
    CreatePostScreen.js
    EditPostScreen.js
    PatchPostScreen.js
  services/
    PostService.js
App.js`,
    },
    {
      id: "api-service",
      title: "API service",
      type: "code",
      description:
        "Centralize all Fetch calls. Every screen imports from this file.",
      filePath: "src/services/PostService.js",
    },
    {
      id: "navigation",
      title: "Navigation",
      type: "code",
      description: "Register Home, Create, Edit, and Patch screens.",
      filePath: "src/navigations/AppNavigator.js",
    },
    {
      id: "home-screen",
      title: "Home Screen",
      type: "code",
      description:
        "List posts, search by ID, pull-to-refresh, delete, and navigate to mutate screens.",
      filePath: "src/screens/HomeScreen.js",
    },
    {
      id: "create-screen",
      title: "Create Screen",
      type: "code",
      description: "Validated POST form for a new post.",
      filePath: "src/screens/CreatePostScreen.js",
    },
    {
      id: "edit-screen",
      title: "Edit Screen",
      type: "code",
      description: "Full-resource PUT update.",
      filePath: "src/screens/EditPostScreen.js",
    },
    {
      id: "patch-screen",
      title: "Patch Screen",
      type: "code",
      description: "Partial PATCH update for selected fields.",
      filePath: "src/screens/PatchPostScreen.js",
    },
    {
      id: "app-entry",
      title: "App entry",
      type: "code",
      description: "Mount the navigator from App.js.",
      filePath: "App.js",
    },
    {
      id: "run-app",
      title: "Run application",
      type: "commands",
      description: "Start Metro and launch on a device or emulator.",
      commands: [
        "npm start",
        "npm run android",
        "# or",
        "npm run ios",
      ],
    },
    {
      id: "verify",
      title: "Verify functionality",
      type: "checklist",
      description: "Confirm every requirement before submitting.",
      checklist: [
        "Home lists posts with pull-to-refresh",
        "Search by ID works and Clear restores the list",
        "Create validates empty fields and calls POST",
        "PUT edit sends full payload",
        "PATCH sends only changed fields",
        "DELETE shows confirmation and simulated success",
        "Loading and error states appear correctly",
        "All navigator routes open without crashes",
      ],
    },
  ],
};
