const postService = `const BASE_URL = 'https://jsonplaceholder.typicode.com/posts';

export async function fetchPostsPage(page, limit) {
  const response = await fetch(
    \`\${BASE_URL}?_page=\${page}&_limit=\${limit}\`,
  );
  if (!response.ok) {
    throw new Error(\`Failed to load page \${page}\`);
  }
  const data = await response.json();
  const totalHeader = response.headers.get('x-total-count');
  const total = totalHeader ? Number(totalHeader) : 100;
  return { data, total, page, limit };
}
`;

const paginationScreen = `import React, { useCallback, useEffect, useState } from 'react';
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
        Page {page} of {totalPages} · {total} posts total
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
`;

const appEntry = `import React from 'react';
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
`;

export const paginationAssignment = {
  slug: 'pagination',
  title: 'Page-Number Pagination',
  shortTitle: 'Pagination',
  difficulty: 'Intermediate',
  estimatedTime: '30–40 min',
  category: 'API Integration',
  tags: ['Pagination', 'Fetch', 'JSONPlaceholder', 'FlatList'],
  description:
    'Load JSONPlaceholder posts page by page using ?_page= and &_limit= with prev/next and numbered page controls.',
  overview:
    'Each page fetch replaces the FlatList data. Total count comes from the x-total-count response header when available.',
  api: 'https://jsonplaceholder.typicode.com/posts?_page=1&_limit=10',
  prerequisites: ['Fetch API basics', 'React Native CLI', 'FlatList usage'],
  packages: [],
  setupCommands: [
    'npx @react-native-community/cli@latest init PaginationApp',
    'cd PaginationApp',
  ],
  folderStructure: `PaginationApp/
├── App.js
└── src/
    ├── services/
    │   └── PostService.js
    └── screens/
        └── PaginationScreen.js`,
  requirements: [
    'Fetch posts with _page and _limit query params',
    'Display current page of results in FlatList',
    'Prev and Next buttons with disabled states',
    'Tappable page number chips',
    'Loading indicator while fetching',
    'Error message on failure',
    'Show page x of y and total count',
    'Dedicated service file for Fetch',
  ],
  expectedBehavior: [
    'App opens on page 1 with 10 posts',
    'Next loads page 2 and updates highlight',
    'Prev goes back and disables on page 1',
    'Tapping a page number loads that page',
    'Loading spinner shows during fetch',
  ],
  commonErrors: [
    {
      problem: 'x-total-count is null',
      solution:
        'JSONPlaceholder usually sends the header; fallback total of 100 is used in the service.',
    },
    {
      problem: 'Same posts on every page',
      solution: 'Verify _page and _limit are interpolated correctly in the URL.',
    },
  ],
  notes: [
    'Page size is fixed at 10. Adjust PAGE_SIZE constant to experiment.',
  ],
  files: [
    {
      path: 'src/services/PostService.js',
      language: 'javascript',
      code: postService,
    },
    {
      path: 'src/screens/PaginationScreen.js',
      language: 'javascript',
      code: paginationScreen,
    },
    { path: 'App.js', language: 'javascript', code: appEntry },
  ],
  steps: [
    {
      id: 'create-project',
      title: 'Create project',
      type: 'commands',
      description: 'Initialize React Native app.',
      commands: [
        'npx @react-native-community/cli@latest init PaginationApp',
        'cd PaginationApp',
      ],
    },
    {
      id: 'structure',
      title: 'Folder structure',
      type: 'structure',
      description: 'Create service and screen.',
      structure: `src/
  services/
    PostService.js
  screens/
    PaginationScreen.js
App.js`,
    },
    {
      id: 'service',
      title: 'Post service',
      type: 'code',
      description: 'fetchPostsPage with Fetch API.',
      filePath: 'src/services/PostService.js',
    },
    {
      id: 'screen',
      title: 'Pagination screen',
      type: 'code',
      description: 'UI controls and list.',
      filePath: 'src/screens/PaginationScreen.js',
    },
    {
      id: 'app',
      title: 'App entry',
      type: 'code',
      description: 'Mount PaginationScreen.',
      filePath: 'App.js',
    },
    {
      id: 'run',
      title: 'Run application',
      type: 'commands',
      description: 'Launch app with network access.',
      commands: ['npm start', 'npm run android', '# or npm run ios'],
    },
    {
      id: 'verify',
      title: 'Verify functionality',
      type: 'checklist',
      description: 'Pagination checklist.',
      checklist: [
        'Page 1 loads on start',
        'Next/Prev respect bounds',
        'Page chips load correct data',
        'Loading and error states work',
        'Footer shows correct page info',
      ],
    },
  ],
};