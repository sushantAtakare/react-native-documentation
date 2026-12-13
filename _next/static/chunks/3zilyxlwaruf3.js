(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,80983,a=>{"use strict";let b={slug:"crud-application",title:"Complete CRUD Application",shortTitle:"CRUD App",difficulty:"Intermediate",estimatedTime:"45–60 min",category:"API Integration",tags:["CRUD","Fetch","JSONPlaceholder","React Navigation","FlatList","Form validation"],description:"Build a full React Native CRUD app against JSONPlaceholder posts using Fetch API, navigation, search, pull-to-refresh, and form validation.",overview:"This example implements GET, POST, PUT, PATCH, and DELETE against https://jsonplaceholder.typicode.com/posts. Screens are split by responsibility and the API layer lives in a dedicated service file.",api:"https://jsonplaceholder.typicode.com/posts",prerequisites:["Node.js and npm installed","Android Studio or Xcode set up for React Native CLI","Basic React hooks knowledge"],packages:["@react-navigation/native","@react-navigation/native-stack","react-native-screens","react-native-safe-area-context"],setupCommands:["npx @react-native-community/cli@latest init CrudApp","cd CrudApp","npm install @react-navigation/native @react-navigation/native-stack react-native-screens react-native-safe-area-context"],folderStructure:`CrudApp/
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
        └── PostService.js`,requirements:["GET all posts","GET post by ID (search)","POST create post","PUT replace post","PATCH update selected fields","DELETE post","Pull-to-refresh","Loading indicator","Error handling","Form validation","React Navigation stack","Separate API service file"],expectedBehavior:["Home loads a list of posts from JSONPlaceholder","Search by ID filters to a single post or shows an error","Create validates title/body/userId then calls POST","Edit uses PUT with the full payload","Patch sends only changed fields","Delete shows a confirmation dialog","Pull-to-refresh reloads the list"],commonErrors:[{problem:"NavigationContainer not found / gesture or screens errors",solution:"Install react-native-screens and react-native-safe-area-context, then rebuild the native app."},{problem:"Network request failed on Android emulator",solution:"Confirm internet access on the emulator. JSONPlaceholder requires network; cleartext is fine for https."},{problem:"Created/edited/deleted item disappears after refresh",solution:"Expected with JSONPlaceholder. Mutations are simulated and not persisted server-side."},{problem:"Cannot read property 'title' of undefined on Edit/Patch",solution:"Navigate with route params: navigation.navigate('EditPost', { post: item })."}],notes:["JSONPlaceholder simulates POST, PUT, PATCH, and DELETE responses. Changes are not permanently saved on its server. After refresh, original data returns.","Use Fetch API for this example. Axios is covered separately under API Reference."],files:[{path:"src/services/PostService.js",language:"javascript",code:`const BASE_URL = 'https://jsonplaceholder.typicode.com/posts';

async function handleResponse(response) {
  if (!response.ok) {
    const message = \`Request failed with status $\{response.status}\`;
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
  const response = await fetch(\`$\{BASE_URL}/$\{id}\`);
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
  const response = await fetch(\`$\{BASE_URL}/$\{id}\`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  });
  return handleResponse(response);
}

export async function patchPost(id, payload) {
  const response = await fetch(\`$\{BASE_URL}/$\{id}\`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  });
  return handleResponse(response);
}

export async function deletePost(id) {
  const response = await fetch(\`$\{BASE_URL}/$\{id}\`, {
    method: 'DELETE',
  });
  return handleResponse(response);
}
`},{path:"src/navigations/AppNavigator.js",language:"javascript",code:`import React from 'react';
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
`},{path:"src/screens/HomeScreen.js",language:"javascript",code:`import React, { useCallback, useState } from 'react';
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
    Alert.alert('Delete Post', \`Delete post #$\{id}?\`, [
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
`},{path:"src/screens/CreatePostScreen.js",language:"javascript",code:`import React, { useState } from 'react';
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
        \`JSONPlaceholder returned id $\{created?.id}. The create is not persisted on the server.\`,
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
`},{path:"src/screens/EditPostScreen.js",language:"javascript",code:`import React, { useState } from 'react';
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
        \`Server echoed id $\{updated?.id}. Changes are not persisted by JSONPlaceholder.\`,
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
`},{path:"src/screens/PatchPostScreen.js",language:"javascript",code:`import React, { useState } from 'react';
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
        \`Updated fields for id $\{patched?.id}. JSONPlaceholder does not persist patch changes.\`,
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
`},{path:"App.js",language:"javascript",code:`import React from 'react';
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
`}],steps:[{id:"create-project",title:"Create project",type:"commands",description:"Initialize a React Native CLI project.",commands:["npx @react-native-community/cli@latest init CrudApp","cd CrudApp"]},{id:"install-dependencies",title:"Install dependencies",type:"commands",description:"Install React Navigation and its peer dependencies.",commands:["npm install @react-navigation/native @react-navigation/native-stack react-native-screens react-native-safe-area-context"]},{id:"folder-structure",title:"Create folder structure",type:"structure",description:"Create these folders and empty files before pasting code.",structure:`src/
  navigations/
    AppNavigator.js
  screens/
    HomeScreen.js
    CreatePostScreen.js
    EditPostScreen.js
    PatchPostScreen.js
  services/
    PostService.js
App.js`},{id:"api-service",title:"API service",type:"code",description:"Centralize all Fetch calls. Every screen imports from this file.",filePath:"src/services/PostService.js"},{id:"navigation",title:"Navigation",type:"code",description:"Register Home, Create, Edit, and Patch screens.",filePath:"src/navigations/AppNavigator.js"},{id:"home-screen",title:"Home Screen",type:"code",description:"List posts, search by ID, pull-to-refresh, delete, and navigate to mutate screens.",filePath:"src/screens/HomeScreen.js"},{id:"create-screen",title:"Create Screen",type:"code",description:"Validated POST form for a new post.",filePath:"src/screens/CreatePostScreen.js"},{id:"edit-screen",title:"Edit Screen",type:"code",description:"Full-resource PUT update.",filePath:"src/screens/EditPostScreen.js"},{id:"patch-screen",title:"Patch Screen",type:"code",description:"Partial PATCH update for selected fields.",filePath:"src/screens/PatchPostScreen.js"},{id:"app-entry",title:"App entry",type:"code",description:"Mount the navigator from App.js.",filePath:"App.js"},{id:"run-app",title:"Run application",type:"commands",description:"Start Metro and launch on a device or emulator.",commands:["npm start","npm run android","# or","npm run ios"]},{id:"verify",title:"Verify functionality",type:"checklist",description:"Confirm every requirement before submitting.",checklist:["Home lists posts with pull-to-refresh","Search by ID works and Clear restores the list","Create validates empty fields and calls POST","PUT edit sends full payload","PATCH sends only changed fields","DELETE shows confirmation and simulated success","Loading and error states appear correctly","All navigator routes open without crashes"]}]},c={slug:"todo-application",title:"Todo Application",shortTitle:"Todo App",difficulty:"Beginner",estimatedTime:"30–40 min",category:"Local State & Storage",tags:["Todo","FlatList","AsyncStorage","Filter","CRUD"],description:"Build a todo app with add, toggle, delete, and filter (all/active/completed) using FlatList and AsyncStorage persistence.",overview:"Tasks are stored in AsyncStorage and mirrored in React state. Filters apply client-side before rendering the FlatList.",prerequisites:["Node.js and npm installed","React Native CLI environment configured","Basic familiarity with useState and useEffect"],packages:["@react-native-async-storage/async-storage"],setupCommands:["npx @react-native-community/cli@latest init TodoApp","cd TodoApp","npm install @react-native-async-storage/async-storage"],folderStructure:`TodoApp/
├── App.js
└── src/
    ├── screens/
    │   └── TodoScreen.js
    └── storage/
        └── TodoStorage.js`,requirements:["Add todos from text input","Toggle completed state on tap","Delete todos","Filter: all, active, completed","Persist todos with AsyncStorage","FlatList for rendering","Loading state on first load","StyleSheet styling"],expectedBehavior:["New tasks appear at the top of the list","Tapping a task toggles strikethrough completed style","Delete removes the item immediately","Filters show only matching tasks","Relaunching the app restores saved todos"],commonErrors:[{problem:"AsyncStorage is null on native",solution:"Run npm install, then rebuild: npm run android or npm run ios. Do not rely on hot reload alone after installing native modules."},{problem:"Duplicate key warning in FlatList",solution:"Ensure each todo has a unique id when created."}],notes:["You may implement with local state only for learning, but this solution uses AsyncStorage for persistence."],files:[{path:"src/storage/TodoStorage.js",language:"javascript",code:`import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = '@todo_app_items_v1';

export async function loadTodos() {
  const raw = await AsyncStorage.getItem(STORAGE_KEY);
  if (!raw) {
    return [];
  }
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export async function saveTodos(todos) {
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
}
`},{path:"src/screens/TodoScreen.js",language:"javascript",code:`import React, { useCallback, useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  FlatList,
  Pressable,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';
import { loadTodos, saveTodos } from '../storage/TodoStorage';

const FILTERS = ['all', 'active', 'completed'];

function createId() {
  return \`$\{Date.now()}-$\{Math.random().toString(36).slice(2, 9)}\`;
}

export default function TodoScreen() {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState('');
  const [filter, setFilter] = useState('all');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    (async () => {
      const stored = await loadTodos();
      if (mounted) {
        setTodos(stored);
        setLoading(false);
      }
    })();
    return () => {
      mounted = false;
    };
  }, []);

  const persist = useCallback(async (next) => {
    setTodos(next);
    await saveTodos(next);
  }, []);

  const handleAdd = () => {
    const title = input.trim();
    if (!title) {
      return;
    }
    const next = [
      { id: createId(), title, completed: false },
      ...todos,
    ];
    setInput('');
    persist(next);
  };

  const handleToggle = (id) => {
    const next = todos.map((item) =>
      item.id === id ? { ...item, completed: !item.completed } : item,
    );
    persist(next);
  };

  const handleDelete = (id) => {
    const next = todos.filter((item) => item.id !== id);
    persist(next);
  };

  const filtered = todos.filter((item) => {
    if (filter === 'active') {
      return !item.completed;
    }
    if (filter === 'completed') {
      return item.completed;
    }
    return true;
  });

  if (loading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>My Todos</Text>
      <View style={styles.row}>
        <TextInput
          style={styles.input}
          placeholder="Add a task..."
          value={input}
          onChangeText={setInput}
          onSubmitEditing={handleAdd}
          returnKeyType="done"
        />
        <Pressable style={styles.addButton} onPress={handleAdd}>
          <Text style={styles.addButtonText}>Add</Text>
        </Pressable>
      </View>
      <View style={styles.filterRow}>
        {FILTERS.map((key) => (
          <Pressable
            key={key}
            style={[styles.filterChip, filter === key && styles.filterChipActive]}
            onPress={() => setFilter(key)}
          >
            <Text
              style={[
                styles.filterText,
                filter === key && styles.filterTextActive,
              ]}
            >
              {key.charAt(0).toUpperCase() + key.slice(1)}
            </Text>
          </Pressable>
        ))}
      </View>
      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        contentContainerStyle={filtered.length === 0 ? styles.listEmpty : undefined}
        ListEmptyComponent={
          <Text style={styles.emptyText}>No tasks in this filter.</Text>
        }
        renderItem={({ item }) => (
          <View style={styles.item}>
            <Pressable
              style={styles.itemMain}
              onPress={() => handleToggle(item.id)}
            >
              <View
                style={[
                  styles.checkbox,
                  item.completed && styles.checkboxDone,
                ]}
              />
              <Text
                style={[
                  styles.itemTitle,
                  item.completed && styles.itemTitleDone,
                ]}
              >
                {item.title}
              </Text>
            </Pressable>
            <Pressable onPress={() => handleDelete(item.id)}>
              <Text style={styles.deleteText}>Delete</Text>
            </Pressable>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#f8fafc',
  },
  centered: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 16,
    color: '#0f172a',
  },
  row: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 12,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#cbd5e1',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    backgroundColor: '#fff',
  },
  addButton: {
    backgroundColor: '#2563eb',
    borderRadius: 8,
    paddingHorizontal: 16,
    justifyContent: 'center',
  },
  addButtonText: {
    color: '#fff',
    fontWeight: '600',
  },
  filterRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 12,
  },
  filterChip: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    backgroundColor: '#e2e8f0',
  },
  filterChipActive: {
    backgroundColor: '#2563eb',
  },
  filterText: {
    color: '#334155',
    fontWeight: '500',
  },
  filterTextActive: {
    color: '#fff',
  },
  listEmpty: {
    flexGrow: 1,
    justifyContent: 'center',
  },
  emptyText: {
    textAlign: 'center',
    color: '#64748b',
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 8,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  itemMain: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 4,
    borderWidth: 2,
    borderColor: '#2563eb',
  },
  checkboxDone: {
    backgroundColor: '#2563eb',
  },
  itemTitle: {
    fontSize: 16,
    color: '#0f172a',
  },
  itemTitleDone: {
    textDecorationLine: 'line-through',
    color: '#94a3b8',
  },
  deleteText: {
    color: '#dc2626',
    fontWeight: '600',
  },
});
`},{path:"App.js",language:"javascript",code:`import React from 'react';
import { StatusBar, SafeAreaView, StyleSheet } from 'react-native';
import TodoScreen from './src/screens/TodoScreen';

export default function App() {
  return (
    <>
      <StatusBar barStyle="dark-content" />
      <SafeAreaView style={styles.safe}>
        <TodoScreen />
      </SafeAreaView>
    </>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
});
`}],steps:[{id:"create-project",title:"Create project",type:"commands",description:"Initialize the React Native CLI project.",commands:["npx @react-native-community/cli@latest init TodoApp","cd TodoApp"]},{id:"install-deps",title:"Install AsyncStorage",type:"commands",description:"Add AsyncStorage for todo persistence.",commands:["npm install @react-native-async-storage/async-storage"]},{id:"folder-structure",title:"Create folder structure",type:"structure",description:"Create folders and placeholder files.",structure:`src/
  screens/
    TodoScreen.js
  storage/
    TodoStorage.js
App.js`},{id:"storage",title:"Storage helper",type:"code",description:"Load and save todos as JSON in AsyncStorage.",filePath:"src/storage/TodoStorage.js"},{id:"screen",title:"Todo screen",type:"code",description:"Implement UI, filters, and list interactions.",filePath:"src/screens/TodoScreen.js"},{id:"app-entry",title:"App entry",type:"code",description:"Mount TodoScreen from App.js.",filePath:"App.js"},{id:"run",title:"Run application",type:"commands",description:"Start Metro and launch the app.",commands:["npm start","npm run android","# or npm run ios"]},{id:"verify",title:"Verify functionality",type:"checklist",description:"Confirm all requirements.",checklist:["Add task works with empty input ignored","Toggle updates visual completed state","Delete removes item","All three filters work","Data survives app restart"]}]},d={slug:"login-registration",title:"Login and Registration",shortTitle:"Auth",difficulty:"Beginner",estimatedTime:"35–45 min",category:"Authentication",tags:["Auth","Validation","AsyncStorage","React Navigation","Forms"],description:"Implement login and registration screens with local validation, fake authentication, and token persistence in AsyncStorage.",overview:"No real backend: fakeLogin and fakeRegister simulate latency and store a token plus user profile. AppNavigator restores session on launch and switches between auth stack and home.",prerequisites:["Node.js and npm installed","React Native CLI environment","Basic React Navigation concepts"],packages:["@react-navigation/native","@react-navigation/native-stack","react-native-screens","react-native-safe-area-context","@react-native-async-storage/async-storage"],setupCommands:["npx @react-native-community/cli@latest init AuthApp","cd AuthApp","npm install @react-navigation/native @react-navigation/native-stack react-native-screens react-native-safe-area-context @react-native-async-storage/async-storage"],folderStructure:`AuthApp/
├── App.js
└── src/
    ├── navigations/
    │   └── AppNavigator.js
    ├── screens/
    │   ├── LoginScreen.js
    │   ├── RegisterScreen.js
    │   └── HomeScreen.js
    └── services/
        └── AuthStorage.js`,requirements:["Login screen with email and password validation","Registration screen with name, email, password","Fake async login/register with simulated delay","Persist token and user in AsyncStorage","Restore session on app start","Logout clears storage and returns to login","React Navigation stack for Login, Register, Home","Inline field errors and loading indicators"],expectedBehavior:["Invalid email or short password shows errors before submit","Successful login navigates to Home with user details","Register creates session and lands on Home","Killing and reopening the app keeps the user logged in","Logout returns to Login screen"],commonErrors:[{problem:"Register screen not reachable from Login",solution:"Ensure both Login and Register are registered in the Stack when session is null."},{problem:"Session not restored after restart",solution:"Call getSession in AppNavigator useEffect and set initial session state."}],notes:["This is intentionally fake auth for local practice. Replace fakeLogin with a real API in production."],files:[{path:"src/services/AuthStorage.js",language:"javascript",code:`import AsyncStorage from '@react-native-async-storage/async-storage';

const TOKEN_KEY = '@auth_fake_token';
const USER_KEY = '@auth_fake_user';

export async function saveSession(token, user) {
  await AsyncStorage.multiSet([
    [TOKEN_KEY, token],
    [USER_KEY, JSON.stringify(user)],
  ]);
}

export async function clearSession() {
  await AsyncStorage.multiRemove([TOKEN_KEY, USER_KEY]);
}

export async function getSession() {
  const pairs = await AsyncStorage.multiGet([TOKEN_KEY, USER_KEY]);
  const token = pairs[0][1];
  const userRaw = pairs[1][1];
  if (!token || !userRaw) {
    return null;
  }
  try {
    return { token, user: JSON.parse(userRaw) };
  } catch {
    return null;
  }
}

export function validateEmail(email) {
  const trimmed = email.trim();
  return /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(trimmed);
}

export function validatePassword(password) {
  return password.length >= 6;
}

export async function fakeLogin(email, password) {
  await new Promise((resolve) => setTimeout(resolve, 400));
  if (!validateEmail(email) || !validatePassword(password)) {
    throw new Error('Invalid credentials format');
  }
  const user = { email: email.trim().toLowerCase(), name: 'Demo User' };
  const token = \`fake-token-$\{Date.now()}\`;
  await saveSession(token, user);
  return { token, user };
}

export async function fakeRegister(name, email, password) {
  await new Promise((resolve) => setTimeout(resolve, 400));
  const trimmedName = name.trim();
  if (trimmedName.length < 2) {
    throw new Error('Name must be at least 2 characters');
  }
  if (!validateEmail(email) || !validatePassword(password)) {
    throw new Error('Invalid email or password (min 6 chars)');
  }
  const user = { email: email.trim().toLowerCase(), name: trimmedName };
  const token = \`fake-token-$\{Date.now()}\`;
  await saveSession(token, user);
  return { token, user };
}
`},{path:"src/navigations/AppNavigator.js",language:"javascript",code:`import React, { useEffect, useState } from 'react';
import { ActivityIndicator, View, StyleSheet } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import LoginScreen from '../screens/LoginScreen';
import RegisterScreen from '../screens/RegisterScreen';
import HomeScreen from '../screens/HomeScreen';
import { getSession } from '../services/AuthStorage';

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  const [booting, setBooting] = useState(true);
  const [session, setSession] = useState(null);

  useEffect(() => {
    let mounted = true;
    (async () => {
      const existing = await getSession();
      if (mounted) {
        setSession(existing);
        setBooting(false);
      }
    })();
    return () => {
      mounted = false;
    };
  }, []);

  if (booting) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <NavigationContainer>
      <Stack.Navigator>
        {session ? (
          <Stack.Screen name="Home" options={{ title: 'Welcome' }}>
            {(props) => (
              <HomeScreen
                {...props}
                user={session.user}
                onLogout={() => setSession(null)}
              />
            )}
          </Stack.Screen>
        ) : (
          <>
            <Stack.Screen
              name="Login"
              options={{ title: 'Login' }}
            >
              {(props) => (
                <LoginScreen
                  {...props}
                  onAuthenticated={setSession}
                />
              )}
            </Stack.Screen>
            <Stack.Screen
              name="Register"
              options={{ title: 'Register' }}
            >
              {(props) => (
                <RegisterScreen
                  {...props}
                  onAuthenticated={setSession}
                />
              )}
            </Stack.Screen>
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  centered: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
`},{path:"src/screens/LoginScreen.js",language:"javascript",code:`import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Pressable,
  ActivityIndicator,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { fakeLogin, validateEmail, validatePassword } from '../services/AuthStorage';

export default function LoginScreen({ navigation, onAuthenticated }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [formError, setFormError] = useState('');

  const handleLogin = async () => {
    const nextErrors = {};
    if (!validateEmail(email)) {
      nextErrors.email = 'Enter a valid email';
    }
    if (!validatePassword(password)) {
      nextErrors.password = 'Password must be at least 6 characters';
    }
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    try {
      setLoading(true);
      setFormError('');
      const session = await fakeLogin(email, password);
      onAuthenticated(session);
    } catch (err) {
      setFormError(err.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <View style={styles.container}>
        <Text style={styles.title}>Sign in</Text>
        <TextInput
          style={styles.input}
          placeholder="Email"
          autoCapitalize="none"
          keyboardType="email-address"
          value={email}
          onChangeText={setEmail}
        />
        {errors.email ? <Text style={styles.error}>{errors.email}</Text> : null}
        <TextInput
          style={styles.input}
          placeholder="Password"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
        />
        {errors.password ? (
          <Text style={styles.error}>{errors.password}</Text>
        ) : null}
        {formError ? <Text style={styles.error}>{formError}</Text> : null}
        <Pressable style={styles.button} onPress={handleLogin} disabled={loading}>
          {loading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.buttonText}>Login</Text>
          )}
        </Pressable>
        <Pressable onPress={() => navigation.navigate('Register')}>
          <Text style={styles.link}>Create an account</Text>
        </Pressable>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  container: { flex: 1, padding: 20, justifyContent: 'center' },
  title: { fontSize: 24, fontWeight: '700', marginBottom: 20 },
  input: {
    borderWidth: 1,
    borderColor: '#cbd5e1',
    borderRadius: 8,
    padding: 12,
    marginBottom: 8,
    backgroundColor: '#fff',
  },
  error: { color: '#dc2626', marginBottom: 8 },
  button: {
    backgroundColor: '#2563eb',
    padding: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 8,
  },
  buttonText: { color: '#fff', fontWeight: '600' },
  link: { color: '#2563eb', textAlign: 'center', marginTop: 16 },
});
`},{path:"src/screens/RegisterScreen.js",language:"javascript",code:`import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Pressable,
  ActivityIndicator,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import {
  fakeRegister,
  validateEmail,
  validatePassword,
} from '../services/AuthStorage';

export default function RegisterScreen({ navigation, onAuthenticated }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [formError, setFormError] = useState('');

  const handleRegister = async () => {
    const nextErrors = {};
    if (name.trim().length < 2) {
      nextErrors.name = 'Name must be at least 2 characters';
    }
    if (!validateEmail(email)) {
      nextErrors.email = 'Enter a valid email';
    }
    if (!validatePassword(password)) {
      nextErrors.password = 'Password must be at least 6 characters';
    }
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    try {
      setLoading(true);
      setFormError('');
      const session = await fakeRegister(name, email, password);
      onAuthenticated(session);
    } catch (err) {
      setFormError(err.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <View style={styles.container}>
        <Text style={styles.title}>Register</Text>
        <TextInput
          style={styles.input}
          placeholder="Full name"
          value={name}
          onChangeText={setName}
        />
        {errors.name ? <Text style={styles.error}>{errors.name}</Text> : null}
        <TextInput
          style={styles.input}
          placeholder="Email"
          autoCapitalize="none"
          keyboardType="email-address"
          value={email}
          onChangeText={setEmail}
        />
        {errors.email ? <Text style={styles.error}>{errors.email}</Text> : null}
        <TextInput
          style={styles.input}
          placeholder="Password"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
        />
        {errors.password ? (
          <Text style={styles.error}>{errors.password}</Text>
        ) : null}
        {formError ? <Text style={styles.error}>{formError}</Text> : null}
        <Pressable
          style={styles.button}
          onPress={handleRegister}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.buttonText}>Create account</Text>
          )}
        </Pressable>
        <Pressable onPress={() => navigation.navigate('Login')}>
          <Text style={styles.link}>Already have an account? Login</Text>
        </Pressable>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  container: { flex: 1, padding: 20, justifyContent: 'center' },
  title: { fontSize: 24, fontWeight: '700', marginBottom: 20 },
  input: {
    borderWidth: 1,
    borderColor: '#cbd5e1',
    borderRadius: 8,
    padding: 12,
    marginBottom: 8,
    backgroundColor: '#fff',
  },
  error: { color: '#dc2626', marginBottom: 8 },
  button: {
    backgroundColor: '#16a34a',
    padding: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 8,
  },
  buttonText: { color: '#fff', fontWeight: '600' },
  link: { color: '#2563eb', textAlign: 'center', marginTop: 16 },
});
`},{path:"src/screens/HomeScreen.js",language:"javascript",code:`import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { clearSession } from '../services/AuthStorage';

export default function HomeScreen({ user, onLogout }) {
  const handleLogout = async () => {
    await clearSession();
    onLogout();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Authenticated</Text>
      <Text style={styles.label}>Name</Text>
      <Text style={styles.value}>{user.name}</Text>
      <Text style={styles.label}>Email</Text>
      <Text style={styles.value}>{user.email}</Text>
      <Pressable style={styles.button} onPress={handleLogout}>
        <Text style={styles.buttonText}>Logout</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, justifyContent: 'center' },
  title: { fontSize: 22, fontWeight: '700', marginBottom: 24 },
  label: { color: '#64748b', marginTop: 8 },
  value: { fontSize: 16, fontWeight: '600' },
  button: {
    marginTop: 32,
    backgroundColor: '#dc2626',
    padding: 14,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonText: { color: '#fff', fontWeight: '600' },
});
`},{path:"App.js",language:"javascript",code:`import React from 'react';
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
`}],steps:[{id:"create-project",title:"Create project",type:"commands",description:"Initialize React Native CLI project.",commands:["npx @react-native-community/cli@latest init AuthApp","cd AuthApp"]},{id:"install-deps",title:"Install dependencies",type:"commands",description:"Navigation and AsyncStorage.",commands:["npm install @react-navigation/native @react-navigation/native-stack react-native-screens react-native-safe-area-context @react-native-async-storage/async-storage"]},{id:"structure",title:"Folder structure",type:"structure",description:"Create files before pasting.",structure:`src/
  navigations/
    AppNavigator.js
  screens/
    LoginScreen.js
    RegisterScreen.js
    HomeScreen.js
  services/
    AuthStorage.js
App.js`},{id:"auth-service",title:"Auth storage",type:"code",description:"Validation helpers and fake login/register.",filePath:"src/services/AuthStorage.js"},{id:"navigator",title:"App navigator",type:"code",description:"Session bootstrap and conditional stacks.",filePath:"src/navigations/AppNavigator.js"},{id:"login",title:"Login screen",type:"code",description:"Validated login form.",filePath:"src/screens/LoginScreen.js"},{id:"register",title:"Register screen",type:"code",description:"Validated registration form.",filePath:"src/screens/RegisterScreen.js"},{id:"home",title:"Home screen",type:"code",description:"Protected home with logout.",filePath:"src/screens/HomeScreen.js"},{id:"app",title:"App entry",type:"code",description:"Mount navigator.",filePath:"App.js"},{id:"run",title:"Run application",type:"commands",description:"Launch on device or emulator.",commands:["npm start","npm run android","# or npm run ios"]},{id:"verify",title:"Verify functionality",type:"checklist",description:"End-to-end auth flows.",checklist:["Validation blocks invalid submits","Login and register show loading","Home displays user after auth","Restart keeps session","Logout clears session"]}]},e={slug:"searchable-list",title:"Searchable FlatList",shortTitle:"Search List",difficulty:"Beginner",estimatedTime:"25–35 min",category:"Lists & UI",tags:["FlatList","Search","Debounce","useMemo","Filter"],description:"Filter a FlatList as the user types using a debounced search query and client-side matching.",overview:"A TextInput updates immediate query state; useEffect debounces updates to debouncedQuery. useMemo derives the filtered array without hitting an API.",prerequisites:["React Native CLI setup","Hooks: useState, useEffect, useMemo"],packages:[],setupCommands:["npx @react-native-community/cli@latest init SearchListApp","cd SearchListApp"],folderStructure:`SearchListApp/
├── App.js
└── src/
    ├── data/
    │   └── contacts.js
    └── screens/
        └── SearchableListScreen.js`,requirements:["Static list dataset","TextInput search field","Debounce search (~300ms)","Filter by multiple fields (name, role, city)","Show result count","Empty state when no matches","FlatList with StyleSheet"],expectedBehavior:["Typing pauses then updates the list after debounce","Clearing search restores full list","Case-insensitive partial matches work","Empty state message shows current query"],commonErrors:[{problem:"List flickers on every keystroke",solution:"Filter on debouncedQuery, not raw query state."},{problem:"Keyboard dismisses when tapping list items",solution:'Set keyboardShouldPersistTaps="handled" on FlatList.'}],notes:["Debounce is implemented with setTimeout/clearTimeout — no extra libraries required."],files:[{path:"src/data/contacts.js",language:"javascript",code:`export const CONTACTS = [
  { id: '1', name: 'Aarav Sharma', role: 'Engineer', city: 'Delhi' },
  { id: '2', name: 'Bhavna Patel', role: 'Designer', city: 'Mumbai' },
  { id: '3', name: 'Carlos Diaz', role: 'PM', city: 'Bengaluru' },
  { id: '4', name: 'Diya Nair', role: 'QA', city: 'Chennai' },
  { id: '5', name: 'Ethan Brooks', role: 'Engineer', city: 'Pune' },
  { id: '6', name: 'Fatima Khan', role: 'Support', city: 'Hyderabad' },
  { id: '7', name: 'Gaurav Singh', role: 'Engineer', city: 'Jaipur' },
  { id: '8', name: 'Hannah Lee', role: 'Designer', city: 'Kolkata' },
  { id: '9', name: 'Isha Verma', role: 'Engineer', city: 'Ahmedabad' },
  { id: '10', name: 'Jake Miller', role: 'Sales', city: 'Delhi' },
];
`},{path:"src/screens/SearchableListScreen.js",language:"javascript",code:`import React, { useEffect, useMemo, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  FlatList,
  StyleSheet,
} from 'react-native';
import { CONTACTS } from '../data/contacts';

const DEBOUNCE_MS = 300;

export default function SearchableListScreen() {
  const [query, setQuery] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(query);
    }, DEBOUNCE_MS);
    return () => clearTimeout(timer);
  }, [query]);

  const results = useMemo(() => {
    const needle = debouncedQuery.trim().toLowerCase();
    if (!needle) {
      return CONTACTS;
    }
    return CONTACTS.filter((item) => {
      const haystack = \`$\{item.name} $\{item.role} $\{item.city}\`.toLowerCase();
      return haystack.includes(needle);
    });
  }, [debouncedQuery]);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Search contacts</Text>
      <TextInput
        style={styles.input}
        placeholder="Search by name, role, or city..."
        value={query}
        onChangeText={setQuery}
        autoCorrect={false}
        clearButtonMode="while-editing"
      />
      <Text style={styles.meta}>
        Showing {results.length} of {CONTACTS.length}
      </Text>
      <FlatList
        data={results}
        keyExtractor={(item) => item.id}
        keyboardShouldPersistTaps="handled"
        ListEmptyComponent={
          <Text style={styles.empty}>No matches for "{debouncedQuery}"</Text>
        }
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.name}>{item.name}</Text>
            <Text style={styles.sub}>
              {item.role} \xb7 {item.city}
            </Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#f1f5f9' },
  title: { fontSize: 22, fontWeight: '700', marginBottom: 12 },
  input: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#cbd5e1',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginBottom: 8,
  },
  meta: { color: '#64748b', marginBottom: 8 },
  card: {
    backgroundColor: '#fff',
    padding: 14,
    borderRadius: 8,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  name: { fontSize: 16, fontWeight: '600', color: '#0f172a' },
  sub: { color: '#64748b', marginTop: 4 },
  empty: { textAlign: 'center', color: '#64748b', marginTop: 24 },
});
`},{path:"App.js",language:"javascript",code:`import React from 'react';
import { StatusBar, SafeAreaView, StyleSheet } from 'react-native';
import SearchableListScreen from './src/screens/SearchableListScreen';

export default function App() {
  return (
    <>
      <StatusBar barStyle="dark-content" />
      <SafeAreaView style={styles.safe}>
        <SearchableListScreen />
      </SafeAreaView>
    </>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#f1f5f9' },
});
`}],steps:[{id:"create-project",title:"Create project",type:"commands",description:"Initialize the app.",commands:["npx @react-native-community/cli@latest init SearchListApp","cd SearchListApp"]},{id:"structure",title:"Folder structure",type:"structure",description:"Create data and screen files.",structure:`src/
  data/
    contacts.js
  screens/
    SearchableListScreen.js
App.js`},{id:"data",title:"Sample data",type:"code",description:"Export CONTACTS array.",filePath:"src/data/contacts.js"},{id:"screen",title:"Searchable list screen",type:"code",description:"Debounce + filter + FlatList.",filePath:"src/screens/SearchableListScreen.js"},{id:"app",title:"App entry",type:"code",description:"Mount the screen.",filePath:"App.js"},{id:"run",title:"Run application",type:"commands",description:"Launch the app.",commands:["npm start","npm run android","# or npm run ios"]},{id:"verify",title:"Verify functionality",type:"checklist",description:"Search behavior checklist.",checklist:["Debounce delays filtering","Multi-field search works","Count label updates","Empty state appears","Full list returns when cleared"]}]},f={slug:"pagination",title:"Page-Number Pagination",shortTitle:"Pagination",difficulty:"Intermediate",estimatedTime:"30–40 min",category:"API Integration",tags:["Pagination","Fetch","JSONPlaceholder","FlatList"],description:"Load JSONPlaceholder posts page by page using ?_page= and &_limit= with prev/next and numbered page controls.",overview:"Each page fetch replaces the FlatList data. Total count comes from the x-total-count response header when available.",api:"https://jsonplaceholder.typicode.com/posts?_page=1&_limit=10",prerequisites:["Fetch API basics","React Native CLI","FlatList usage"],packages:[],setupCommands:["npx @react-native-community/cli@latest init PaginationApp","cd PaginationApp"],folderStructure:`PaginationApp/
├── App.js
└── src/
    ├── services/
    │   └── PostService.js
    └── screens/
        └── PaginationScreen.js`,requirements:["Fetch posts with _page and _limit query params","Display current page of results in FlatList","Prev and Next buttons with disabled states","Tappable page number chips","Loading indicator while fetching","Error message on failure","Show page x of y and total count","Dedicated service file for Fetch"],expectedBehavior:["App opens on page 1 with 10 posts","Next loads page 2 and updates highlight","Prev goes back and disables on page 1","Tapping a page number loads that page","Loading spinner shows during fetch"],commonErrors:[{problem:"x-total-count is null",solution:"JSONPlaceholder usually sends the header; fallback total of 100 is used in the service."},{problem:"Same posts on every page",solution:"Verify _page and _limit are interpolated correctly in the URL."}],notes:["Page size is fixed at 10. Adjust PAGE_SIZE constant to experiment."],files:[{path:"src/services/PostService.js",language:"javascript",code:`const BASE_URL = 'https://jsonplaceholder.typicode.com/posts';

export async function fetchPostsPage(page, limit) {
  const response = await fetch(
    \`$\{BASE_URL}?_page=$\{page}&_limit=$\{limit}\`,
  );
  if (!response.ok) {
    throw new Error(\`Failed to load page $\{page}\`);
  }
  const data = await response.json();
  const totalHeader = response.headers.get('x-total-count');
  const total = totalHeader ? Number(totalHeader) : 100;
  return { data, total, page, limit };
}
`},{path:"src/screens/PaginationScreen.js",language:"javascript",code:`import React, { useCallback, useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  Pressable,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';
import { fetchPostsPage } from '../services/PostService';

const PAGE_SIZE = 10;

export default function PaginationScreen() {
  const [posts, setPosts] = useState([]);
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));

  const loadPage = useCallback(async (targetPage) => {
    try {
      setLoading(true);
      setError('');
      const result = await fetchPostsPage(targetPage, PAGE_SIZE);
      setPosts(result.data);
      setTotal(result.total);
      setPage(result.page);
    } catch (err) {
      setError(err.message || 'Failed to load posts');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadPage(1);
  }, [loadPage]);

  const goPrev = () => {
    if (page > 1) {
      loadPage(page - 1);
    }
  };

  const goNext = () => {
    if (page < totalPages) {
      loadPage(page + 1);
    }
  };

  const goToPage = (num) => {
    if (num !== page) {
      loadPage(num);
    }
  };

  const pageNumbers = Array.from({ length: totalPages }, (_, i) => i + 1).slice(
    0,
    8,
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Posts (paginated)</Text>
      {error ? <Text style={styles.error}>{error}</Text> : null}
      {loading ? (
        <View style={styles.centered}>
          <ActivityIndicator size="large" />
        </View>
      ) : (
        <FlatList
          data={posts}
          keyExtractor={(item) => String(item.id)}
          contentContainerStyle={styles.list}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <Text style={styles.cardTitle}>{item.title}</Text>
              <Text style={styles.body} numberOfLines={2}>
                {item.body}
              </Text>
            </View>
          )}
        />
      )}
      <View style={styles.pager}>
        <Pressable
          style={[styles.navBtn, page === 1 && styles.navBtnDisabled]}
          onPress={goPrev}
          disabled={page === 1 || loading}
        >
          <Text style={styles.navBtnText}>Prev</Text>
        </Pressable>
        <View style={styles.pageRow}>
          {pageNumbers.map((num) => (
            <Pressable
              key={num}
              style={[styles.pageChip, page === num && styles.pageChipActive]}
              onPress={() => goToPage(num)}
              disabled={loading}
            >
              <Text
                style={[
                  styles.pageChipText,
                  page === num && styles.pageChipTextActive,
                ]}
              >
                {num}
              </Text>
            </Pressable>
          ))}
        </View>
        <Pressable
          style={[
            styles.navBtn,
            page >= totalPages && styles.navBtnDisabled,
          ]}
          onPress={goNext}
          disabled={page >= totalPages || loading}
        >
          <Text style={styles.navBtnText}>Next</Text>
        </Pressable>
      </View>
      <Text style={styles.footer}>
        Page {page} of {totalPages} \xb7 {total} posts total
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#f8fafc' },
  title: { fontSize: 22, fontWeight: '700', marginBottom: 8 },
  error: { color: '#dc2626', marginBottom: 8 },
  centered: { flex: 1, justifyContent: 'center' },
  list: { paddingBottom: 8 },
  card: {
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 8,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  cardTitle: { fontWeight: '600', color: '#0f172a' },
  body: { color: '#64748b', marginTop: 4 },
  pager: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 8,
  },
  navBtn: {
    backgroundColor: '#2563eb',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 6,
  },
  navBtnDisabled: { backgroundColor: '#94a3b8' },
  navBtnText: { color: '#fff', fontWeight: '600' },
  pageRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 6, flex: 1, justifyContent: 'center' },
  pageChip: {
    minWidth: 32,
    paddingVertical: 6,
    alignItems: 'center',
    borderRadius: 6,
    backgroundColor: '#e2e8f0',
  },
  pageChipActive: { backgroundColor: '#2563eb' },
  pageChipText: { fontWeight: '600', color: '#334155' },
  pageChipTextActive: { color: '#fff' },
  footer: { textAlign: 'center', color: '#64748b', marginTop: 8 },
});
`},{path:"App.js",language:"javascript",code:`import React from 'react';
import { StatusBar, SafeAreaView, StyleSheet } from 'react-native';
import PaginationScreen from './src/screens/PaginationScreen';

export default function App() {
  return (
    <>
      <StatusBar barStyle="dark-content" />
      <SafeAreaView style={styles.safe}>
        <PaginationScreen />
      </SafeAreaView>
    </>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
});
`}],steps:[{id:"create-project",title:"Create project",type:"commands",description:"Initialize React Native app.",commands:["npx @react-native-community/cli@latest init PaginationApp","cd PaginationApp"]},{id:"structure",title:"Folder structure",type:"structure",description:"Create service and screen.",structure:`src/
  services/
    PostService.js
  screens/
    PaginationScreen.js
App.js`},{id:"service",title:"Post service",type:"code",description:"fetchPostsPage with Fetch API.",filePath:"src/services/PostService.js"},{id:"screen",title:"Pagination screen",type:"code",description:"UI controls and list.",filePath:"src/screens/PaginationScreen.js"},{id:"app",title:"App entry",type:"code",description:"Mount PaginationScreen.",filePath:"App.js"},{id:"run",title:"Run application",type:"commands",description:"Launch app with network access.",commands:["npm start","npm run android","# or npm run ios"]},{id:"verify",title:"Verify functionality",type:"checklist",description:"Pagination checklist.",checklist:["Page 1 loads on start","Next/Prev respect bounds","Page chips load correct data","Loading and error states work","Footer shows correct page info"]}]},g={slug:"infinite-scroll",title:"Infinite Scrolling FlatList",shortTitle:"Infinite Scroll",difficulty:"Intermediate",estimatedTime:"30–40 min",category:"API Integration",tags:["Infinite scroll","FlatList","onEndReached","JSONPlaceholder","Fetch"],description:"Append JSONPlaceholder posts as the user scrolls using FlatList onEndReached and paginated Fetch requests.",overview:"The first page loads on mount. When the user nears the end, the next page appends to state. A footer spinner indicates loading more.",api:"https://jsonplaceholder.typicode.com/posts?_page=1&_limit=10",prerequisites:["FlatList props","Fetch","React hooks"],packages:[],setupCommands:["npx @react-native-community/cli@latest init InfiniteScrollApp","cd InfiniteScrollApp"],folderStructure:`InfiniteScrollApp/
├── App.js
└── src/
    ├── services/
    │   └── PostService.js
    └── screens/
        └── InfiniteScrollScreen.js`,requirements:["Initial page load on mount","onEndReached loads next page","Append items without duplicates","Guard against concurrent loads","Footer loading indicator","Stop when no more data (MAX_PAGES or short page)","Separate Fetch service","StyleSheet styling"],expectedBehavior:["First 10 posts appear with loading spinner initially","Scrolling to bottom fetches and appends page 2","Footer spinner shows while loading more","Further scrolling continues until cap or empty page","End message shows when hasMore is false"],commonErrors:[{problem:"onEndReached fires repeatedly",solution:"Use loadingMore and hasMore guards; avoid setting onEndReachedThreshold too high during debug."},{problem:"Duplicate keys in FlatList",solution:"JSONPlaceholder ids are unique per item; ensure you append, not replace, on load more."}],notes:["MAX_PAGES limits total fetches for demo purposes (10 pages × 10 items)."],files:[{path:"src/services/PostService.js",language:"javascript",code:`const BASE_URL = 'https://jsonplaceholder.typicode.com/posts';

export async function fetchPostsPage(page, limit) {
  const response = await fetch(
    \`$\{BASE_URL}?_page=$\{page}&_limit=$\{limit}\`,
  );
  if (!response.ok) {
    throw new Error(\`Failed to load page $\{page}\`);
  }
  return response.json();
}
`},{path:"src/screens/InfiniteScrollScreen.js",language:"javascript",code:`import React, { useCallback, useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';
import { fetchPostsPage } from '../services/PostService';

const PAGE_SIZE = 10;
const MAX_PAGES = 10;

export default function InfiniteScrollScreen() {
  const [posts, setPosts] = useState([]);
  const [page, setPage] = useState(1);
  const [initialLoading, setInitialLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [error, setError] = useState('');

  const loadPage = useCallback(async (pageToLoad, append) => {
    if (pageToLoad > MAX_PAGES) {
      setHasMore(false);
      return;
    }
    try {
      if (append) {
        setLoadingMore(true);
      } else {
        setInitialLoading(true);
      }
      setError('');
      const batch = await fetchPostsPage(pageToLoad, PAGE_SIZE);
      setPosts((prev) => (append ? [...prev, ...batch] : batch));
      setPage(pageToLoad);
      if (batch.length < PAGE_SIZE) {
        setHasMore(false);
      }
    } catch (err) {
      setError(err.message || 'Failed to load');
    } finally {
      setInitialLoading(false);
      setLoadingMore(false);
    }
  }, []);

  useEffect(() => {
    loadPage(1, false);
  }, [loadPage]);

  const handleEndReached = () => {
    if (initialLoading || loadingMore || !hasMore) {
      return;
    }
    loadPage(page + 1, true);
  };

  const renderFooter = () => {
    if (!loadingMore) {
      if (!hasMore) {
        return <Text style={styles.footer}>No more posts</Text>;
      }
      return null;
    }
    return (
      <View style={styles.footer}>
        <ActivityIndicator />
      </View>
    );
  };

  if (initialLoading && posts.length === 0) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Infinite scroll</Text>
      {error ? <Text style={styles.error}>{error}</Text> : null}
      <FlatList
        data={posts}
        keyExtractor={(item) => String(item.id)}
        onEndReached={handleEndReached}
        onEndReachedThreshold={0.4}
        ListFooterComponent={renderFooter}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.cardTitle}>#{item.id} {item.title}</Text>
            <Text style={styles.body} numberOfLines={3}>
              {item.body}
            </Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#f8fafc' },
  centered: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  title: { fontSize: 22, fontWeight: '700', marginBottom: 8 },
  error: { color: '#dc2626', marginBottom: 8 },
  card: {
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 8,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  cardTitle: { fontWeight: '600', color: '#0f172a' },
  body: { color: '#64748b', marginTop: 4 },
  footer: { padding: 16, alignItems: 'center' },
});
`},{path:"App.js",language:"javascript",code:`import React from 'react';
import { StatusBar, SafeAreaView, StyleSheet } from 'react-native';
import InfiniteScrollScreen from './src/screens/InfiniteScrollScreen';

export default function App() {
  return (
    <>
      <StatusBar barStyle="dark-content" />
      <SafeAreaView style={styles.safe}>
        <InfiniteScrollScreen />
      </SafeAreaView>
    </>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
});
`}],steps:[{id:"create-project",title:"Create project",type:"commands",description:"Initialize app.",commands:["npx @react-native-community/cli@latest init InfiniteScrollApp","cd InfiniteScrollApp"]},{id:"structure",title:"Folder structure",type:"structure",description:"Service + screen.",structure:`src/
  services/
    PostService.js
  screens/
    InfiniteScrollScreen.js
App.js`},{id:"service",title:"Post service",type:"code",description:"Paginated fetch helper.",filePath:"src/services/PostService.js"},{id:"screen",title:"Infinite scroll screen",type:"code",description:"FlatList with onEndReached.",filePath:"src/screens/InfiniteScrollScreen.js"},{id:"app",title:"App entry",type:"code",description:"Mount screen.",filePath:"App.js"},{id:"run",title:"Run application",type:"commands",description:"Run with network.",commands:["npm start","npm run android","# or npm run ios"]},{id:"verify",title:"Verify functionality",type:"checklist",description:"Scroll behavior.",checklist:["Initial load shows posts","Scroll triggers more loads","No duplicate fetch storms","Footer spinner while loading","Stops at end with message"]}]},h={slug:"product-listing",title:"Product Grid / List",shortTitle:"Products",difficulty:"Intermediate",estimatedTime:"35–45 min",category:"API Integration",tags:["Fake Store API","FlatList","Grid","Image","Fetch"],description:"Fetch products from Fake Store API and display them in a toggleable two-column grid or single-column list.",overview:"ProductService loads all products once. FlatList switches layout via key and numColumns when toggling grid vs list.",api:"https://fakestoreapi.com/products",prerequisites:["FlatList numColumns","Image component","Network permissions"],packages:[],setupCommands:["npx @react-native-community/cli@latest init ProductListingApp","cd ProductListingApp"],folderStructure:`ProductListingApp/
├── App.js
└── src/
    ├── services/
    │   └── ProductService.js
    └── screens/
        └── ProductListingScreen.js`,requirements:["Fetch products from Fake Store API","Show title, price, image","Grid view with 2 columns","List view with horizontal row layout","Toggle between grid and list","Loading and error states","StyleSheet styling"],expectedBehavior:["Products load with spinner then render","Grid shows two cards per row with images","List shows thumbnail plus details","Toggle re-lays out without crash","Prices formatted to two decimals"],commonErrors:[{problem:"Changing numColumns throws invariant error",solution:"Set key={viewMode} on FlatList to remount when columns change."},{problem:"Images not loading on Android",solution:"Fake Store uses https; ensure emulator has internet access."}],notes:["Fake Store API is public and does not require an API key."],files:[{path:"src/services/ProductService.js",language:"javascript",code:`const BASE_URL = 'https://fakestoreapi.com/products';

export async function fetchProducts() {
  const response = await fetch(BASE_URL);
  if (!response.ok) {
    throw new Error('Failed to load products');
  }
  return response.json();
}
`},{path:"src/screens/ProductListingScreen.js",language:"javascript",code:`import React, { useCallback, useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  Image,
  Pressable,
  ActivityIndicator,
  StyleSheet,
  useWindowDimensions,
} from 'react-native';
import { fetchProducts } from '../services/ProductService';

export default function ProductListingScreen() {
  const { width } = useWindowDimensions();
  const [products, setProducts] = useState([]);
  const [viewMode, setViewMode] = useState('grid');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const numColumns = viewMode === 'grid' ? 2 : 1;

  const load = useCallback(async () => {
    try {
      setError('');
      setLoading(true);
      const data = await fetchProducts();
      setProducts(data);
    } catch (err) {
      setError(err.message || 'Error loading products');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const renderItem = ({ item }) => {
    if (viewMode === 'list') {
      return (
        <View style={styles.listCard}>
          <Image source={{ uri: item.image }} style={styles.listImage} />
          <View style={styles.listBody}>
            <Text style={styles.title} numberOfLines={2}>
              {item.title}
            </Text>
            <Text style={styles.price}>$\{item.price.toFixed(2)}</Text>
            <Text style={styles.category}>{item.category}</Text>
          </View>
        </View>
      );
    }

    const cardWidth = (width - 16 * 2 - 12) / 2;
    return (
      <View style={[styles.gridCard, { width: cardWidth }]}>
        <Image source={{ uri: item.image }} style={styles.gridImage} />
        <Text style={styles.title} numberOfLines={2}>
          {item.title}
        </Text>
        <Text style={styles.price}>$\{item.price.toFixed(2)}</Text>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.heading}>Products</Text>
        <View style={styles.toggleRow}>
          <Pressable
            style={[styles.toggle, viewMode === 'grid' && styles.toggleActive]}
            onPress={() => setViewMode('grid')}
          >
            <Text
              style={[
                styles.toggleText,
                viewMode === 'grid' && styles.toggleTextActive,
              ]}
            >
              Grid
            </Text>
          </Pressable>
          <Pressable
            style={[styles.toggle, viewMode === 'list' && styles.toggleActive]}
            onPress={() => setViewMode('list')}
          >
            <Text
              style={[
                styles.toggleText,
                viewMode === 'list' && styles.toggleTextActive,
              ]}
            >
              List
            </Text>
          </Pressable>
        </View>
      </View>
      {error ? <Text style={styles.error}>{error}</Text> : null}
      {loading ? (
        <View style={styles.centered}>
          <ActivityIndicator size="large" />
        </View>
      ) : (
        <FlatList
          key={viewMode}
          data={products}
          numColumns={numColumns}
          keyExtractor={(item) => String(item.id)}
          columnWrapperStyle={viewMode === 'grid' ? styles.gridRow : undefined}
          contentContainerStyle={styles.listContent}
          renderItem={renderItem}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f1f5f9' },
  header: {
    padding: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  heading: { fontSize: 22, fontWeight: '700' },
  toggleRow: { flexDirection: 'row', gap: 8 },
  toggle: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    backgroundColor: '#e2e8f0',
  },
  toggleActive: { backgroundColor: '#2563eb' },
  toggleText: { fontWeight: '600', color: '#334155' },
  toggleTextActive: { color: '#fff' },
  error: { color: '#dc2626', paddingHorizontal: 16 },
  centered: { flex: 1, justifyContent: 'center' },
  listContent: { padding: 16, paddingTop: 0 },
  gridRow: { justifyContent: 'space-between', marginBottom: 12 },
  gridCard: {
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 10,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  gridImage: { width: '100%', height: 120, resizeMode: 'contain', marginBottom: 8 },
  listCard: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  listImage: { width: 72, height: 72, resizeMode: 'contain', marginRight: 12 },
  listBody: { flex: 1 },
  title: { fontWeight: '600', color: '#0f172a' },
  price: { color: '#16a34a', fontWeight: '700', marginTop: 4 },
  category: { color: '#64748b', marginTop: 4, fontSize: 12 },
});
`},{path:"App.js",language:"javascript",code:`import React from 'react';
import { StatusBar, SafeAreaView, StyleSheet } from 'react-native';
import ProductListingScreen from './src/screens/ProductListingScreen';

export default function App() {
  return (
    <>
      <StatusBar barStyle="dark-content" />
      <SafeAreaView style={styles.safe}>
        <ProductListingScreen />
      </SafeAreaView>
    </>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
});
`}],steps:[{id:"create-project",title:"Create project",type:"commands",description:"Initialize app.",commands:["npx @react-native-community/cli@latest init ProductListingApp","cd ProductListingApp"]},{id:"structure",title:"Folder structure",type:"structure",description:"Service and screen files.",structure:`src/
  services/
    ProductService.js
  screens/
    ProductListingScreen.js
App.js`},{id:"service",title:"Product service",type:"code",description:"Fetch all products.",filePath:"src/services/ProductService.js"},{id:"screen",title:"Product listing screen",type:"code",description:"Grid/list toggle UI.",filePath:"src/screens/ProductListingScreen.js"},{id:"app",title:"App entry",type:"code",description:"Mount listing screen.",filePath:"App.js"},{id:"run",title:"Run application",type:"commands",description:"Launch with network.",commands:["npm start","npm run android","# or npm run ios"]},{id:"verify",title:"Verify functionality",type:"checklist",description:"Product UI checklist.",checklist:["Products fetch successfully","Grid layout is two columns","List layout shows rows","Toggle works both ways","Loading and error handled"]}]},i={slug:"weather-app",title:"Weather App (Open-Meteo)",shortTitle:"Weather",difficulty:"Intermediate",estimatedTime:"35–45 min",category:"API Integration",tags:["Weather","Open-Meteo","Fetch","Search","No API key"],description:"Show current weather from Open-Meteo for hardcoded cities with searchable city chips and coord-based Fetch.",overview:"Cities map provides latitude/longitude. Selecting or searching a city triggers fetchCurrentWeather without any API key.",api:"https://api.open-meteo.com/v1/forecast?latitude=28.61&longitude=77.21&current_weather=true",prerequisites:["Fetch API","useEffect for data loading","FlatList horizontal"],packages:[],setupCommands:["npx @react-native-community/cli@latest init WeatherApp","cd WeatherApp"],folderStructure:`WeatherApp/
├── App.js
└── src/
    ├── data/
    │   └── cities.js
    ├── services/
    │   └── WeatherService.js
    └── screens/
        └── WeatherScreen.js`,requirements:["Hardcoded city map with lat/lon","Search/filter cities by name","Fetch current_weather from Open-Meteo","Display temperature, wind, weather code, time","Loading and error UI","Horizontal city selector","No API key required"],expectedBehavior:["Default city loads weather on launch","Tapping another city refetches weather","Search narrows visible city chips","Spinner shows while fetching","Errors show friendly message"],commonErrors:[{problem:"Network request failed",solution:"Open-Meteo uses HTTPS; verify device or emulator internet."},{problem:"Weather does not update when picking city",solution:"Include selected in useEffect dependency array."}],notes:["weathercode is WMO code — optional stretch: map codes to human labels.","Open-Meteo is free for non-commercial use; review their terms for production apps."],files:[{path:"src/data/cities.js",language:"javascript",code:`export const CITIES = [
  { id: 'delhi', label: 'Delhi', latitude: 28.61, longitude: 77.21 },
  { id: 'mumbai', label: 'Mumbai', latitude: 19.076, longitude: 72.8777 },
  { id: 'bengaluru', label: 'Bengaluru', latitude: 12.9716, longitude: 77.5946 },
  { id: 'chennai', label: 'Chennai', latitude: 13.0827, longitude: 80.2707 },
  { id: 'kolkata', label: 'Kolkata', latitude: 22.5726, longitude: 88.3639 },
];
`},{path:"src/services/WeatherService.js",language:"javascript",code:`export async function fetchCurrentWeather(latitude, longitude) {
  const url = \`https://api.open-meteo.com/v1/forecast?latitude=$\{latitude}&longitude=$\{longitude}&current_weather=true\`;
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error('Weather request failed');
  }
  const json = await response.json();
  if (!json.current_weather) {
    throw new Error('No current weather in response');
  }
  return json.current_weather;
}
`},{path:"src/screens/WeatherScreen.js",language:"javascript",code:`import React, { useEffect, useMemo, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  FlatList,
  Pressable,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';
import { CITIES } from '../data/cities';
import { fetchCurrentWeather } from '../services/WeatherService';

const DEBOUNCE_MS = 250;

export default function WeatherScreen() {
  const [selected, setSelected] = useState(CITIES[0]);
  const [query, setQuery] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedQuery(query), DEBOUNCE_MS);
    return () => clearTimeout(timer);
  }, [query]);

  const filteredCities = useMemo(() => {
    const needle = debouncedQuery.trim().toLowerCase();
    if (!needle) {
      return CITIES;
    }
    return CITIES.filter((c) => c.label.toLowerCase().includes(needle));
  }, [debouncedQuery]);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        setLoading(true);
        setError('');
        const data = await fetchCurrentWeather(
          selected.latitude,
          selected.longitude,
        );
        if (!cancelled) {
          setWeather(data);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err.message || 'Failed to load weather');
          setWeather(null);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [selected]);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Weather</Text>
      <TextInput
        style={styles.input}
        placeholder="Search city..."
        value={query}
        onChangeText={setQuery}
      />
      <FlatList
        horizontal
        data={filteredCities}
        keyExtractor={(item) => item.id}
        showsHorizontalScrollIndicator={false}
        style={styles.cityList}
        renderItem={({ item }) => (
          <Pressable
            style={[
              styles.cityChip,
              selected.id === item.id && styles.cityChipActive,
            ]}
            onPress={() => setSelected(item)}
          >
            <Text
              style={[
                styles.cityText,
                selected.id === item.id && styles.cityTextActive,
              ]}
            >
              {item.label}
            </Text>
          </Pressable>
        )}
      />
      <View style={styles.card}>
        {loading ? (
          <ActivityIndicator size="large" />
        ) : error ? (
          <Text style={styles.error}>{error}</Text>
        ) : weather ? (
          <>
            <Text style={styles.cityName}>{selected.label}</Text>
            <Text style={styles.temp}>{weather.temperature}\xb0C</Text>
            <Text style={styles.meta}>
              Wind {weather.windspeed} km/h \xb7 Code {weather.weathercode}
            </Text>
            <Text style={styles.meta}>
              Observed {weather.time}
            </Text>
          </>
        ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#e0f2fe' },
  title: { fontSize: 24, fontWeight: '700', marginBottom: 12 },
  input: {
    backgroundColor: '#fff',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#bae6fd',
  },
  cityList: { maxHeight: 48, marginBottom: 16 },
  cityChip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#fff',
    marginRight: 8,
    borderWidth: 1,
    borderColor: '#7dd3fc',
  },
  cityChipActive: { backgroundColor: '#0284c7', borderColor: '#0284c7' },
  cityText: { fontWeight: '600', color: '#0369a1' },
  cityTextActive: { color: '#fff' },
  card: {
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 24,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#bae6fd',
  },
  cityName: { fontSize: 20, fontWeight: '600', marginBottom: 8 },
  temp: { fontSize: 48, fontWeight: '700', color: '#0c4a6e' },
  meta: { color: '#64748b', marginTop: 8, textAlign: 'center' },
  error: { color: '#dc2626', textAlign: 'center' },
});
`},{path:"App.js",language:"javascript",code:`import React from 'react';
import { StatusBar, SafeAreaView, StyleSheet } from 'react-native';
import WeatherScreen from './src/screens/WeatherScreen';

export default function App() {
  return (
    <>
      <StatusBar barStyle="dark-content" />
      <SafeAreaView style={styles.safe}>
        <WeatherScreen />
      </SafeAreaView>
    </>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#e0f2fe' },
});
`}],steps:[{id:"create-project",title:"Create project",type:"commands",description:"Initialize WeatherApp.",commands:["npx @react-native-community/cli@latest init WeatherApp","cd WeatherApp"]},{id:"structure",title:"Folder structure",type:"structure",description:"Data, service, screen.",structure:`src/
  data/
    cities.js
  services/
    WeatherService.js
  screens/
    WeatherScreen.js
App.js`},{id:"cities",title:"Cities data",type:"code",description:"Hardcoded coordinates.",filePath:"src/data/cities.js"},{id:"service",title:"Weather service",type:"code",description:"Open-Meteo Fetch wrapper.",filePath:"src/services/WeatherService.js"},{id:"screen",title:"Weather screen",type:"code",description:"Search, chips, weather card.",filePath:"src/screens/WeatherScreen.js"},{id:"app",title:"App entry",type:"code",description:"Mount WeatherScreen.",filePath:"App.js"},{id:"run",title:"Run application",type:"commands",description:"Network required.",commands:["npm start","npm run android","# or npm run ios"]},{id:"verify",title:"Verify functionality",type:"checklist",description:"Weather flows.",checklist:["Initial weather loads","City change refetches","Search filters chips","Loading spinner visible","Error path handled"]}]},j={slug:"image-picker",title:"Image Picker",shortTitle:"Image Picker",difficulty:"Beginner",estimatedTime:"25–35 min",category:"Device Features",tags:["Image picker","Camera","Gallery","Permissions"],description:"Use react-native-image-picker to select an image from the gallery or camera and preview it in the app.",overview:"launchImageLibrary and launchCamera return asset metadata including uri, dimensions, and fileName. The preview uses Image with uri source.",prerequisites:["React Native CLI native rebuild after installing picker","Platform permission strings for iOS Info.plist","Android camera permission for physical devices"],packages:["react-native-image-picker"],setupCommands:["npx @react-native-community/cli@latest init ImagePickerApp","cd ImagePickerApp","npm install react-native-image-picker"],folderStructure:`ImagePickerApp/
├── App.js
└── src/
    └── screens/
        └── ImagePickerScreen.js`,requirements:["Pick image from photo library","Capture image from camera","Display selected image preview","Handle cancel and error from picker","Clear selected image","Show basic file metadata","StyleSheet layout"],expectedBehavior:["Gallery button opens system picker and shows image on success","Camera button opens camera (device/emulator permitting)","Cancel leaves previous selection unchanged","Clear removes preview"],commonErrors:[{problem:"Camera permission denied on iOS",solution:"Add NSCameraUsageDescription and NSPhotoLibraryUsageDescription to Info.plist, then rebuild."},{problem:"Module not found after install",solution:"Rebuild native app: cd ios && pod install && cd .. then npm run ios or npm run android."}],notes:["Android 13+ may need READ_MEDIA_IMAGES; follow react-native-image-picker docs for your RN version.","Emulator camera may use a virtual scene; gallery still works with drag-drop images."],files:[{path:"src/screens/ImagePickerScreen.js",language:"javascript",code:`import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  Pressable,
  Alert,
  StyleSheet,
  ScrollView,
} from 'react-native';
import {
  launchCamera,
  launchImageLibrary,
} from 'react-native-image-picker';

const pickerOptions = {
  mediaType: 'photo',
  quality: 0.8,
  maxWidth: 1200,
  maxHeight: 1200,
};

export default function ImagePickerScreen() {
  const [asset, setAsset] = useState(null);

  const handleResult = (result) => {
    if (result.didCancel) {
      return;
    }
    if (result.errorCode) {
      Alert.alert('Picker error', result.errorMessage || result.errorCode);
      return;
    }
    const picked = result.assets && result.assets[0];
    if (picked) {
      setAsset(picked);
    }
  };

  const pickFromLibrary = async () => {
    const result = await launchImageLibrary(pickerOptions);
    handleResult(result);
  };

  const pickFromCamera = async () => {
    const result = await launchCamera(pickerOptions);
    handleResult(result);
  };

  const clearImage = () => setAsset(null);

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Image Picker</Text>
      <View style={styles.previewBox}>
        {asset?.uri ? (
          <Image source={{ uri: asset.uri }} style={styles.preview} />
        ) : (
          <Text style={styles.placeholder}>No image selected</Text>
        )}
      </View>
      {asset ? (
        <Text style={styles.meta}>
          {asset.fileName || 'image'} \xb7 {asset.width}\xd7{asset.height}
        </Text>
      ) : null}
      <Pressable style={styles.button} onPress={pickFromLibrary}>
        <Text style={styles.buttonText}>Choose from gallery</Text>
      </Pressable>
      <Pressable style={[styles.button, styles.buttonSecondary]} onPress={pickFromCamera}>
        <Text style={styles.buttonText}>Take photo</Text>
      </Pressable>
      {asset ? (
        <Pressable style={[styles.button, styles.buttonDanger]} onPress={clearImage}>
          <Text style={styles.buttonText}>Clear</Text>
        </Pressable>
      ) : null}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    flexGrow: 1,
    backgroundColor: '#f8fafc',
  },
  title: { fontSize: 22, fontWeight: '700', marginBottom: 16 },
  previewBox: {
    height: 280,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#cbd5e1',
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    marginBottom: 8,
  },
  preview: { width: '100%', height: '100%', resizeMode: 'cover' },
  placeholder: { color: '#94a3b8' },
  meta: { color: '#64748b', marginBottom: 16 },
  button: {
    backgroundColor: '#2563eb',
    padding: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 10,
  },
  buttonSecondary: { backgroundColor: '#0f766e' },
  buttonDanger: { backgroundColor: '#dc2626' },
  buttonText: { color: '#fff', fontWeight: '600' },
});
`},{path:"App.js",language:"javascript",code:`import React from 'react';
import { StatusBar, SafeAreaView, StyleSheet } from 'react-native';
import ImagePickerScreen from './src/screens/ImagePickerScreen';

export default function App() {
  return (
    <>
      <StatusBar barStyle="dark-content" />
      <SafeAreaView style={styles.safe}>
        <ImagePickerScreen />
      </SafeAreaView>
    </>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
});
`}],steps:[{id:"create-project",title:"Create project",type:"commands",description:"Initialize app.",commands:["npx @react-native-community/cli@latest init ImagePickerApp","cd ImagePickerApp"]},{id:"install",title:"Install image picker",type:"commands",description:"Add react-native-image-picker.",commands:["npm install react-native-image-picker"]},{id:"structure",title:"Folder structure",type:"structure",description:"Screen file + App.js.",structure:`src/
  screens/
    ImagePickerScreen.js
App.js`},{id:"screen",title:"Image picker screen",type:"code",description:"Gallery, camera, preview.",filePath:"src/screens/ImagePickerScreen.js"},{id:"app",title:"App entry",type:"code",description:"Mount screen.",filePath:"App.js"},{id:"permissions",title:"Configure permissions",type:"commands",description:"iOS: edit ios/ImagePickerApp/Info.plist. Android: manifest per library docs. Then rebuild.",commands:["cd ios && pod install && cd ..","npm run ios","# or","npm run android"]},{id:"verify",title:"Verify functionality",type:"checklist",description:"Picker checklist.",checklist:["Gallery selection shows preview","Camera capture works or fails gracefully","Cancel does not crash","Clear resets UI","Errors surface in alert"]}]},k={slug:"modal-implementation",title:"Modal Implementation",shortTitle:"Modal",difficulty:"Beginner",estimatedTime:"25–30 min",category:"UI Patterns",tags:["Modal","Form","Validation","Overlay"],description:"Present a bottom-sheet style Modal with a form, validation, open/close actions, and display saved data on the main screen.",overview:"React Native Modal with transparent backdrop and slide animation. Form state resets on open; Save validates then closes and passes data to parent state.",prerequisites:["Modal component API","Controlled inputs"],packages:[],setupCommands:["npx @react-native-community/cli@latest init ModalApp","cd ModalApp"],folderStructure:`ModalApp/
├── App.js
└── src/
    └── screens/
        └── ModalScreen.js`,requirements:["Button to open modal","Modal with transparent overlay","Form fields inside modal","Cancel closes without saving","Save validates and closes","Android onRequestClose support","Show saved content on main screen","StyleSheet styling"],expectedBehavior:["Open shows modal sheet from bottom","Cancel dismisses modal","Invalid save shows inline errors","Valid save closes and renders card on main screen","Android back button closes modal"],commonErrors:[{problem:"Modal not covering full screen on Android",solution:"Use transparent + flex overlay with justifyContent flex-end."},{problem:"Keyboard hides inputs",solution:"Wrap overlay content in KeyboardAvoidingView."}],notes:["For production apps consider @gorhom/bottom-sheet; this example uses core Modal only."],files:[{path:"src/screens/ModalScreen.js",language:"javascript",code:`import React, { useState } from 'react';
import {
  View,
  Text,
  Modal,
  TextInput,
  Pressable,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';

export default function ModalScreen() {
  const [visible, setVisible] = useState(false);
  const [title, setTitle] = useState('');
  const [notes, setNotes] = useState('');
  const [saved, setSaved] = useState(null);
  const [errors, setErrors] = useState({});

  const openModal = () => {
    setTitle('');
    setNotes('');
    setErrors({});
    setVisible(true);
  };

  const closeModal = () => {
    setVisible(false);
  };

  const handleSave = () => {
    const nextErrors = {};
    if (!title.trim()) {
      nextErrors.title = 'Title is required';
    }
    if (notes.trim().length < 5) {
      nextErrors.notes = 'Notes must be at least 5 characters';
    }
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      return;
    }
    setSaved({ title: title.trim(), notes: notes.trim() });
    closeModal();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Modal demo</Text>
      <Pressable style={styles.openButton} onPress={openModal}>
        <Text style={styles.openButtonText}>Open form modal</Text>
      </Pressable>
      {saved ? (
        <View style={styles.resultCard}>
          <Text style={styles.resultTitle}>{saved.title}</Text>
          <Text style={styles.resultBody}>{saved.notes}</Text>
        </View>
      ) : (
        <Text style={styles.hint}>Submit the modal form to see results here.</Text>
      )}

      <Modal
        visible={visible}
        animationType="slide"
        transparent
        onRequestClose={closeModal}
      >
        <KeyboardAvoidingView
          style={styles.overlay}
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
          <View style={styles.sheet}>
            <Text style={styles.sheetTitle}>New note</Text>
            <TextInput
              style={styles.input}
              placeholder="Title"
              value={title}
              onChangeText={setTitle}
            />
            {errors.title ? (
              <Text style={styles.error}>{errors.title}</Text>
            ) : null}
            <TextInput
              style={[styles.input, styles.textArea]}
              placeholder="Notes"
              value={notes}
              onChangeText={setNotes}
              multiline
              numberOfLines={4}
            />
            {errors.notes ? (
              <Text style={styles.error}>{errors.notes}</Text>
            ) : null}
            <View style={styles.actions}>
              <Pressable style={[styles.actionBtn, styles.cancelBtn]} onPress={closeModal}>
                <Text style={styles.cancelText}>Cancel</Text>
              </Pressable>
              <Pressable style={[styles.actionBtn, styles.saveBtn]} onPress={handleSave}>
                <Text style={styles.saveText}>Save</Text>
              </Pressable>
            </View>
          </View>
        </KeyboardAvoidingView>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#f8fafc' },
  heading: { fontSize: 22, fontWeight: '700', marginBottom: 16 },
  openButton: {
    backgroundColor: '#2563eb',
    padding: 14,
    borderRadius: 8,
    alignItems: 'center',
  },
  openButtonText: { color: '#fff', fontWeight: '600' },
  hint: { color: '#64748b', marginTop: 20 },
  resultCard: {
    marginTop: 20,
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  resultTitle: { fontWeight: '700', fontSize: 18 },
  resultBody: { marginTop: 8, color: '#334155' },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(15, 23, 42, 0.45)',
    justifyContent: 'flex-end',
  },
  sheet: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    padding: 20,
  },
  sheetTitle: { fontSize: 18, fontWeight: '700', marginBottom: 12 },
  input: {
    borderWidth: 1,
    borderColor: '#cbd5e1',
    borderRadius: 8,
    padding: 12,
    marginBottom: 4,
    backgroundColor: '#f8fafc',
  },
  textArea: { minHeight: 100, textAlignVertical: 'top' },
  error: { color: '#dc2626', marginBottom: 8 },
  actions: { flexDirection: 'row', gap: 12, marginTop: 12 },
  actionBtn: {
    flex: 1,
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  cancelBtn: { backgroundColor: '#e2e8f0' },
  saveBtn: { backgroundColor: '#16a34a' },
  cancelText: { fontWeight: '600', color: '#334155' },
  saveText: { fontWeight: '600', color: '#fff' },
});
`},{path:"App.js",language:"javascript",code:`import React from 'react';
import { StatusBar, SafeAreaView, StyleSheet } from 'react-native';
import ModalScreen from './src/screens/ModalScreen';

export default function App() {
  return (
    <>
      <StatusBar barStyle="dark-content" />
      <SafeAreaView style={styles.safe}>
        <ModalScreen />
      </SafeAreaView>
    </>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
});
`}],steps:[{id:"create-project",title:"Create project",type:"commands",description:"Initialize ModalApp.",commands:["npx @react-native-community/cli@latest init ModalApp","cd ModalApp"]},{id:"structure",title:"Folder structure",type:"structure",description:"Create screen.",structure:`src/
  screens/
    ModalScreen.js
App.js`},{id:"screen",title:"Modal screen",type:"code",description:"Modal + form implementation.",filePath:"src/screens/ModalScreen.js"},{id:"app",title:"App entry",type:"code",description:"Mount ModalScreen.",filePath:"App.js"},{id:"run",title:"Run application",type:"commands",description:"Launch app.",commands:["npm start","npm run android","# or npm run ios"]},{id:"verify",title:"Verify functionality",type:"checklist",description:"Modal checklist.",checklist:["Open/close works","Validation blocks bad save","Good save shows card","Back button closes modal","Overlay dims background"]}]},l={slug:"form-validation",title:"Multi-Field Form Validation",shortTitle:"Form Validation",difficulty:"Beginner",estimatedTime:"30–40 min",category:"Forms",tags:["Validation","Forms","Email","Password","Phone"],description:"Build a signup-style form with email, password, and phone validation, inline errors, blur validation, and submit gating — no API.",overview:"Pure functions in validation.js return error strings. The screen tracks values, touched fields, and shows success only when all validators pass.",prerequisites:["Controlled TextInput","Basic regex"],packages:[],setupCommands:["npx @react-native-community/cli@latest init FormValidationApp","cd FormValidationApp"],folderStructure:`FormValidationApp/
├── App.js
└── src/
    ├── screens/
    │   └── FormValidationScreen.js
    └── utils/
        └── validation.js`,requirements:["Email format validation","Password strength rules (length, upper, number)","Phone digit length validation","Show errors on blur after touched","Revalidate on change when field already touched","Block submit when invalid","Success summary without showing password","Reset clears form and errors","Separate validation utility module"],expectedBehavior:["Empty submit marks all fields and shows errors","Blur on invalid field shows message","Fixing input clears error for that field","Valid submit shows green success card","Reset returns to initial state"],commonErrors:[{problem:"Errors never clear while typing",solution:"On change, if touched[field], re-run validateForm for that field."},{problem:"Phone rejects formatted numbers",solution:"Strip non-digits before length check in validatePhone."}],notes:["No network layer — focus is client-side validation patterns."],files:[{path:"src/utils/validation.js",language:"javascript",code:`export function validateEmail(email) {
  const trimmed = email.trim();
  if (!trimmed) {
    return 'Email is required';
  }
  if (!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(trimmed)) {
    return 'Enter a valid email address';
  }
  return '';
}

export function validatePassword(password) {
  if (!password) {
    return 'Password is required';
  }
  if (password.length < 8) {
    return 'Password must be at least 8 characters';
  }
  if (!/[A-Z]/.test(password)) {
    return 'Include at least one uppercase letter';
  }
  if (!/[0-9]/.test(password)) {
    return 'Include at least one number';
  }
  return '';
}

export function validatePhone(phone) {
  const digits = phone.replace(/\\D/g, '');
  if (!digits) {
    return 'Phone is required';
  }
  if (digits.length < 10 || digits.length > 15) {
    return 'Enter a valid phone number (10–15 digits)';
  }
  return '';
}

export function validateForm(values) {
  return {
    email: validateEmail(values.email),
    password: validatePassword(values.password),
    phone: validatePhone(values.phone),
  };
}
`},{path:"src/screens/FormValidationScreen.js",language:"javascript",code:`import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Pressable,
  ScrollView,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { validateForm } from '../utils/validation';

const initialValues = { email: '', password: '', phone: '' };

export default function FormValidationScreen() {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [submitted, setSubmitted] = useState(null);

  const setField = (key, text) => {
    setValues((prev) => ({ ...prev, [key]: text }));
    if (touched[key]) {
      const nextErrors = validateForm({ ...values, [key]: text });
      setErrors((prev) => ({ ...prev, [key]: nextErrors[key] }));
    }
  };

  const blurField = (key) => {
    setTouched((prev) => ({ ...prev, [key]: true }));
    const nextErrors = validateForm(values);
    setErrors((prev) => ({ ...prev, [key]: nextErrors[key] }));
  };

  const handleSubmit = () => {
    const nextErrors = validateForm(values);
    setErrors(nextErrors);
    setTouched({ email: true, password: true, phone: true });
    const hasError = Object.values(nextErrors).some(Boolean);
    if (hasError) {
      setSubmitted(null);
      return;
    }
    setSubmitted({
      email: values.email.trim(),
      phone: values.phone.trim(),
    });
  };

  const handleReset = () => {
    setValues(initialValues);
    setErrors({});
    setTouched({});
    setSubmitted(null);
  };

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>Sign up</Text>
        <Text style={styles.label}>Email</Text>
        <TextInput
          style={styles.input}
          value={values.email}
          onChangeText={(t) => setField('email', t)}
          onBlur={() => blurField('email')}
          keyboardType="email-address"
          autoCapitalize="none"
          placeholder="you@example.com"
        />
        {errors.email ? <Text style={styles.error}>{errors.email}</Text> : null}

        <Text style={styles.label}>Password</Text>
        <TextInput
          style={styles.input}
          value={values.password}
          onChangeText={(t) => setField('password', t)}
          onBlur={() => blurField('password')}
          secureTextEntry
          placeholder="Min 8 chars, 1 upper, 1 number"
        />
        {errors.password ? (
          <Text style={styles.error}>{errors.password}</Text>
        ) : null}

        <Text style={styles.label}>Phone</Text>
        <TextInput
          style={styles.input}
          value={values.phone}
          onChangeText={(t) => setField('phone', t)}
          onBlur={() => blurField('phone')}
          keyboardType="phone-pad"
          placeholder="10–15 digits"
        />
        {errors.phone ? <Text style={styles.error}>{errors.phone}</Text> : null}

        <Pressable style={styles.submit} onPress={handleSubmit}>
          <Text style={styles.submitText}>Submit</Text>
        </Pressable>
        <Pressable style={styles.reset} onPress={handleReset}>
          <Text style={styles.resetText}>Reset</Text>
        </Pressable>

        {submitted ? (
          <View style={styles.successCard}>
            <Text style={styles.successTitle}>Valid submission</Text>
            <Text style={styles.successLine}>Email: {submitted.email}</Text>
            <Text style={styles.successLine}>Phone: {submitted.phone}</Text>
            <Text style={styles.successNote}>Password not shown intentionally.</Text>
          </View>
        ) : null}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  container: { padding: 20, backgroundColor: '#f8fafc', flexGrow: 1 },
  title: { fontSize: 24, fontWeight: '700', marginBottom: 20 },
  label: { fontWeight: '600', marginBottom: 6, color: '#334155' },
  input: {
    borderWidth: 1,
    borderColor: '#cbd5e1',
    borderRadius: 8,
    padding: 12,
    marginBottom: 4,
    backgroundColor: '#fff',
  },
  error: { color: '#dc2626', marginBottom: 12 },
  submit: {
    backgroundColor: '#2563eb',
    padding: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 8,
  },
  submitText: { color: '#fff', fontWeight: '600' },
  reset: {
    padding: 14,
    alignItems: 'center',
    marginTop: 8,
  },
  resetText: { color: '#64748b', fontWeight: '600' },
  successCard: {
    marginTop: 24,
    backgroundColor: '#ecfdf5',
    borderWidth: 1,
    borderColor: '#6ee7b7',
    borderRadius: 8,
    padding: 16,
  },
  successTitle: { fontWeight: '700', color: '#065f46', marginBottom: 8 },
  successLine: { color: '#047857' },
  successNote: { marginTop: 8, fontSize: 12, color: '#059669' },
});
`},{path:"App.js",language:"javascript",code:`import React from 'react';
import { StatusBar, SafeAreaView, StyleSheet } from 'react-native';
import FormValidationScreen from './src/screens/FormValidationScreen';

export default function App() {
  return (
    <>
      <StatusBar barStyle="dark-content" />
      <SafeAreaView style={styles.safe}>
        <FormValidationScreen />
      </SafeAreaView>
    </>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
});
`}],steps:[{id:"create-project",title:"Create project",type:"commands",description:"Initialize app.",commands:["npx @react-native-community/cli@latest init FormValidationApp","cd FormValidationApp"]},{id:"structure",title:"Folder structure",type:"structure",description:"Utils + screen.",structure:`src/
  utils/
    validation.js
  screens/
    FormValidationScreen.js
App.js`},{id:"validation",title:"Validation utils",type:"code",description:"Email, password, phone rules.",filePath:"src/utils/validation.js"},{id:"screen",title:"Form screen",type:"code",description:"Wire inputs to validators.",filePath:"src/screens/FormValidationScreen.js"},{id:"app",title:"App entry",type:"code",description:"Mount form screen.",filePath:"App.js"},{id:"run",title:"Run application",type:"commands",description:"Launch app.",commands:["npm start","npm run android","# or npm run ios"]},{id:"verify",title:"Verify functionality",type:"checklist",description:"Validation checklist.",checklist:["All three validators enforced","Blur shows errors","Submit blocked when invalid","Success card on valid submit","Reset works"]}]},m={slug:"asyncstorage-crud",title:"AsyncStorage CRUD Notes",shortTitle:"Storage CRUD",difficulty:"Beginner",estimatedTime:"35–45 min",category:"Local State & Storage",tags:["AsyncStorage","CRUD","FlatList","Notes"],description:"Create, read, update, and delete notes persisted in AsyncStorage with a single-screen form and FlatList.",overview:"NotesStorage handles JSON serialization. The screen supports create and update via the same form, with delete confirmation.",prerequisites:["AsyncStorage setup","FlatList basics","Alert API"],packages:["@react-native-async-storage/async-storage"],setupCommands:["npx @react-native-community/cli@latest init NotesCrudApp","cd NotesCrudApp","npm install @react-native-async-storage/async-storage"],folderStructure:`NotesCrudApp/
├── App.js
└── src/
    ├── storage/
    │   └── NotesStorage.js
    └── screens/
        └── NotesScreen.js`,requirements:["Create note with title and body","List all notes in FlatList","Edit loads note into form and updates","Delete with confirmation","Persist entire collection in AsyncStorage","Load notes on startup with spinner","Cancel edit resets form","Validation for empty fields"],expectedBehavior:["Create prepends note and clears form","Edit fills form and Update replaces note","Delete removes from list and storage","Restart app shows saved notes","Empty list shows helper text"],commonErrors:[{problem:"Notes disappear after reload",solution:"Call persistNotes after every setNotes mutation."},{problem:"AsyncStorage native module missing",solution:"Install package and rebuild native project."}],notes:["IDs are client-generated strings, not server UUIDs."],files:[{path:"src/storage/NotesStorage.js",language:"javascript",code:`import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = '@notes_crud_v1';

export async function loadNotes() {
  const raw = await AsyncStorage.getItem(STORAGE_KEY);
  if (!raw) {
    return [];
  }
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export async function persistNotes(notes) {
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
}

export function createNoteId() {
  return \`note-$\{Date.now()}-$\{Math.random().toString(36).slice(2, 8)}\`;
}
`},{path:"src/screens/NotesScreen.js",language:"javascript",code:`import React, { useCallback, useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  FlatList,
  Pressable,
  ActivityIndicator,
  Alert,
  StyleSheet,
} from 'react-native';
import {
  createNoteId,
  loadNotes,
  persistNotes,
} from '../storage/NotesStorage';

export default function NotesScreen() {
  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    (async () => {
      const data = await loadNotes();
      if (active) {
        setNotes(data);
        setLoading(false);
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  const saveAll = useCallback(async (next) => {
    setNotes(next);
    await persistNotes(next);
  }, []);

  const resetForm = () => {
    setTitle('');
    setBody('');
    setEditingId(null);
  };

  const handleSave = () => {
    const trimmedTitle = title.trim();
    const trimmedBody = body.trim();
    if (!trimmedTitle || !trimmedBody) {
      Alert.alert('Validation', 'Title and body are required');
      return;
    }

    if (editingId) {
      const next = notes.map((n) =>
        n.id === editingId
          ? { ...n, title: trimmedTitle, body: trimmedBody, updatedAt: Date.now() }
          : n,
      );
      saveAll(next);
    } else {
      const note = {
        id: createNoteId(),
        title: trimmedTitle,
        body: trimmedBody,
        createdAt: Date.now(),
        updatedAt: Date.now(),
      };
      saveAll([note, ...notes]);
    }
    resetForm();
  };

  const handleEdit = (note) => {
    setEditingId(note.id);
    setTitle(note.title);
    setBody(note.body);
  };

  const handleDelete = (id) => {
    Alert.alert('Delete note', 'Remove this note?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: () => {
          const next = notes.filter((n) => n.id !== id);
          saveAll(next);
          if (editingId === id) {
            resetForm();
          }
        },
      },
    ]);
  };

  if (loading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>{editingId ? 'Edit note' : 'New note'}</Text>
      <TextInput
        style={styles.input}
        placeholder="Title"
        value={title}
        onChangeText={setTitle}
      />
      <TextInput
        style={[styles.input, styles.bodyInput]}
        placeholder="Body"
        value={body}
        onChangeText={setBody}
        multiline
      />
      <View style={styles.formActions}>
        {editingId ? (
          <Pressable style={styles.secondaryBtn} onPress={resetForm}>
            <Text style={styles.secondaryText}>Cancel edit</Text>
          </Pressable>
        ) : null}
        <Pressable style={styles.primaryBtn} onPress={handleSave}>
          <Text style={styles.primaryText}>{editingId ? 'Update' : 'Create'}</Text>
        </Pressable>
      </View>
      <Text style={styles.listTitle}>Saved notes ({notes.length})</Text>
      <FlatList
        data={notes}
        keyExtractor={(item) => item.id}
        ListEmptyComponent={
          <Text style={styles.empty}>No notes yet. Create one above.</Text>
        }
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.cardTitle}>{item.title}</Text>
            <Text style={styles.cardBody} numberOfLines={3}>
              {item.body}
            </Text>
            <View style={styles.cardActions}>
              <Pressable onPress={() => handleEdit(item)}>
                <Text style={styles.link}>Edit</Text>
              </Pressable>
              <Pressable onPress={() => handleDelete(item.id)}>
                <Text style={styles.delete}>Delete</Text>
              </Pressable>
            </View>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#f8fafc' },
  centered: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  heading: { fontSize: 20, fontWeight: '700', marginBottom: 8 },
  input: {
    borderWidth: 1,
    borderColor: '#cbd5e1',
    borderRadius: 8,
    padding: 12,
    marginBottom: 8,
    backgroundColor: '#fff',
  },
  bodyInput: { minHeight: 80, textAlignVertical: 'top' },
  formActions: { flexDirection: 'row', gap: 8, marginBottom: 16 },
  primaryBtn: {
    flex: 1,
    backgroundColor: '#2563eb',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  primaryText: { color: '#fff', fontWeight: '600' },
  secondaryBtn: {
    paddingHorizontal: 16,
    justifyContent: 'center',
    backgroundColor: '#e2e8f0',
    borderRadius: 8,
  },
  secondaryText: { fontWeight: '600', color: '#334155' },
  listTitle: { fontWeight: '600', marginBottom: 8 },
  empty: { color: '#64748b', textAlign: 'center', marginTop: 24 },
  card: {
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 12,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  cardTitle: { fontWeight: '700' },
  cardBody: { color: '#475569', marginTop: 4 },
  cardActions: { flexDirection: 'row', gap: 16, marginTop: 8 },
  link: { color: '#2563eb', fontWeight: '600' },
  delete: { color: '#dc2626', fontWeight: '600' },
});
`},{path:"App.js",language:"javascript",code:`import React from 'react';
import { StatusBar, SafeAreaView, StyleSheet } from 'react-native';
import NotesScreen from './src/screens/NotesScreen';

export default function App() {
  return (
    <>
      <StatusBar barStyle="dark-content" />
      <SafeAreaView style={styles.safe}>
        <NotesScreen />
      </SafeAreaView>
    </>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
});
`}],steps:[{id:"create-project",title:"Create project",type:"commands",description:"Initialize NotesCrudApp.",commands:["npx @react-native-community/cli@latest init NotesCrudApp","cd NotesCrudApp"]},{id:"install",title:"Install AsyncStorage",type:"commands",description:"Add persistence dependency.",commands:["npm install @react-native-async-storage/async-storage"]},{id:"structure",title:"Folder structure",type:"structure",description:"Storage + screen.",structure:`src/
  storage/
    NotesStorage.js
  screens/
    NotesScreen.js
App.js`},{id:"storage",title:"Notes storage",type:"code",description:"Load/persist helpers.",filePath:"src/storage/NotesStorage.js"},{id:"screen",title:"Notes screen",type:"code",description:"Full CRUD UI.",filePath:"src/screens/NotesScreen.js"},{id:"app",title:"App entry",type:"code",description:"Mount NotesScreen.",filePath:"App.js"},{id:"run",title:"Run application",type:"commands",description:"Rebuild after native module install.",commands:["npm start","npm run android","# or npm run ios"]},{id:"verify",title:"Verify functionality",type:"checklist",description:"CRUD checklist.",checklist:["Create persists","Edit updates item","Delete removes item","Reload restores data","Validation blocks empty save"]}]};a.s(["G",0,function(a){return a&&Array.isArray(a.files)?a.files.map(a=>{let b=`// ===== ${a.path} =====`;return`${b}
${a.code}`}).join("\n\n"):""},"U",0,[b,c,d,e,f,g,h,i,j,k,l,m]],80983)}]);