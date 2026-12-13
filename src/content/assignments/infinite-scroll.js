const postService = `const BASE_URL = 'https://jsonplaceholder.typicode.com/posts';

export async function fetchPostsPage(page, limit) {
  const response = await fetch(
    \`\${BASE_URL}?_page=\${page}&_limit=\${limit}\`,
  );
  if (!response.ok) {
    throw new Error(\`Failed to load page \${page}\`);
  }
  return response.json();
}
`;

const infiniteScrollScreen = `import React, { useCallback, useEffect, useState } from 'react';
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
`;

const appEntry = `import React from 'react';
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
`;

export const infiniteScrollAssignment = {
  slug: 'infinite-scroll',
  title: 'Infinite Scrolling FlatList',
  shortTitle: 'Infinite Scroll',
  difficulty: 'Intermediate',
  estimatedTime: '30–40 min',
  category: 'API Integration',
  tags: ['Infinite scroll', 'FlatList', 'onEndReached', 'JSONPlaceholder', 'Fetch'],
  description:
    'Append JSONPlaceholder posts as the user scrolls using FlatList onEndReached and paginated Fetch requests.',
  overview:
    'The first page loads on mount. When the user nears the end, the next page appends to state. A footer spinner indicates loading more.',
  api: 'https://jsonplaceholder.typicode.com/posts?_page=1&_limit=10',
  prerequisites: ['FlatList props', 'Fetch', 'React hooks'],
  packages: [],
  setupCommands: [
    'npx @react-native-community/cli@latest init InfiniteScrollApp',
    'cd InfiniteScrollApp',
  ],
  folderStructure: `InfiniteScrollApp/
├── App.js
└── src/
    ├── services/
    │   └── PostService.js
    └── screens/
        └── InfiniteScrollScreen.js`,
  requirements: [
    'Initial page load on mount',
    'onEndReached loads next page',
    'Append items without duplicates',
    'Guard against concurrent loads',
    'Footer loading indicator',
    'Stop when no more data (MAX_PAGES or short page)',
    'Separate Fetch service',
    'StyleSheet styling',
  ],
  expectedBehavior: [
    'First 10 posts appear with loading spinner initially',
    'Scrolling to bottom fetches and appends page 2',
    'Footer spinner shows while loading more',
    'Further scrolling continues until cap or empty page',
    'End message shows when hasMore is false',
  ],
  commonErrors: [
    {
      problem: 'onEndReached fires repeatedly',
      solution:
        'Use loadingMore and hasMore guards; avoid setting onEndReachedThreshold too high during debug.',
    },
    {
      problem: 'Duplicate keys in FlatList',
      solution: 'JSONPlaceholder ids are unique per item; ensure you append, not replace, on load more.',
    },
  ],
  notes: ['MAX_PAGES limits total fetches for demo purposes (10 pages × 10 items).'],
  files: [
    {
      path: 'src/services/PostService.js',
      language: 'javascript',
      code: postService,
    },
    {
      path: 'src/screens/InfiniteScrollScreen.js',
      language: 'javascript',
      code: infiniteScrollScreen,
    },
    { path: 'App.js', language: 'javascript', code: appEntry },
  ],
  steps: [
    {
      id: 'create-project',
      title: 'Create project',
      type: 'commands',
      description: 'Initialize app.',
      commands: [
        'npx @react-native-community/cli@latest init InfiniteScrollApp',
        'cd InfiniteScrollApp',
      ],
    },
    {
      id: 'structure',
      title: 'Folder structure',
      type: 'structure',
      description: 'Service + screen.',
      structure: `src/
  services/
    PostService.js
  screens/
    InfiniteScrollScreen.js
App.js`,
    },
    {
      id: 'service',
      title: 'Post service',
      type: 'code',
      description: 'Paginated fetch helper.',
      filePath: 'src/services/PostService.js',
    },
    {
      id: 'screen',
      title: 'Infinite scroll screen',
      type: 'code',
      description: 'FlatList with onEndReached.',
      filePath: 'src/screens/InfiniteScrollScreen.js',
    },
    {
      id: 'app',
      title: 'App entry',
      type: 'code',
      description: 'Mount screen.',
      filePath: 'App.js',
    },
    {
      id: 'run',
      title: 'Run application',
      type: 'commands',
      description: 'Run with network.',
      commands: ['npm start', 'npm run android', '# or npm run ios'],
    },
    {
      id: 'verify',
      title: 'Verify functionality',
      type: 'checklist',
      description: 'Scroll behavior.',
      checklist: [
        'Initial load shows posts',
        'Scroll triggers more loads',
        'No duplicate fetch storms',
        'Footer spinner while loading',
        'Stops at end with message',
      ],
    },
  ],
};