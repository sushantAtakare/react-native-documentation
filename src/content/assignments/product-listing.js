const productService = `const BASE_URL = 'https://fakestoreapi.com/products';

export async function fetchProducts() {
  const response = await fetch(BASE_URL);
  if (!response.ok) {
    throw new Error('Failed to load products');
  }
  return response.json();
}
`;

const productListingScreen = `import React, { useCallback, useEffect, useState } from 'react';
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
            <Text style={styles.price}>\${item.price.toFixed(2)}</Text>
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
        <Text style={styles.price}>\${item.price.toFixed(2)}</Text>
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
`;

const appEntry = `import React from 'react';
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
`;

export const productListingAssignment = {
  slug: 'product-listing',
  title: 'Product Grid / List',
  shortTitle: 'Products',
  difficulty: 'Intermediate',
  estimatedTime: '35–45 min',
  category: 'API Integration',
  tags: ['Fake Store API', 'FlatList', 'Grid', 'Image', 'Fetch'],
  description:
    'Fetch products from Fake Store API and display them in a toggleable two-column grid or single-column list.',
  overview:
    'ProductService loads all products once. FlatList switches layout via key and numColumns when toggling grid vs list.',
  api: 'https://fakestoreapi.com/products',
  prerequisites: ['FlatList numColumns', 'Image component', 'Network permissions'],
  packages: [],
  setupCommands: [
    'npx @react-native-community/cli@latest init ProductListingApp',
    'cd ProductListingApp',
  ],
  folderStructure: `ProductListingApp/
├── App.js
└── src/
    ├── services/
    │   └── ProductService.js
    └── screens/
        └── ProductListingScreen.js`,
  requirements: [
    'Fetch products from Fake Store API',
    'Show title, price, image',
    'Grid view with 2 columns',
    'List view with horizontal row layout',
    'Toggle between grid and list',
    'Loading and error states',
    'StyleSheet styling',
  ],
  expectedBehavior: [
    'Products load with spinner then render',
    'Grid shows two cards per row with images',
    'List shows thumbnail plus details',
    'Toggle re-lays out without crash',
    'Prices formatted to two decimals',
  ],
  commonErrors: [
    {
      problem: 'Changing numColumns throws invariant error',
      solution: 'Set key={viewMode} on FlatList to remount when columns change.',
    },
    {
      problem: 'Images not loading on Android',
      solution: 'Fake Store uses https; ensure emulator has internet access.',
    },
  ],
  notes: ['Fake Store API is public and does not require an API key.'],
  files: [
    {
      path: 'src/services/ProductService.js',
      language: 'javascript',
      code: productService,
    },
    {
      path: 'src/screens/ProductListingScreen.js',
      language: 'javascript',
      code: productListingScreen,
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
        'npx @react-native-community/cli@latest init ProductListingApp',
        'cd ProductListingApp',
      ],
    },
    {
      id: 'structure',
      title: 'Folder structure',
      type: 'structure',
      description: 'Service and screen files.',
      structure: `src/
  services/
    ProductService.js
  screens/
    ProductListingScreen.js
App.js`,
    },
    {
      id: 'service',
      title: 'Product service',
      type: 'code',
      description: 'Fetch all products.',
      filePath: 'src/services/ProductService.js',
    },
    {
      id: 'screen',
      title: 'Product listing screen',
      type: 'code',
      description: 'Grid/list toggle UI.',
      filePath: 'src/screens/ProductListingScreen.js',
    },
    {
      id: 'app',
      title: 'App entry',
      type: 'code',
      description: 'Mount listing screen.',
      filePath: 'App.js',
    },
    {
      id: 'run',
      title: 'Run application',
      type: 'commands',
      description: 'Launch with network.',
      commands: ['npm start', 'npm run android', '# or npm run ios'],
    },
    {
      id: 'verify',
      title: 'Verify functionality',
      type: 'checklist',
      description: 'Product UI checklist.',
      checklist: [
        'Products fetch successfully',
        'Grid layout is two columns',
        'List layout shows rows',
        'Toggle works both ways',
        'Loading and error handled',
      ],
    },
  ],
};