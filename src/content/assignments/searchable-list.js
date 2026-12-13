const sampleData = `export const CONTACTS = [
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
`;

const searchableListScreen = `import React, { useEffect, useMemo, useState } from 'react';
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
      const haystack = \`\${item.name} \${item.role} \${item.city}\`.toLowerCase();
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
              {item.role} · {item.city}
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
`;

const appEntry = `import React from 'react';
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
`;

export const searchableListAssignment = {
  slug: 'searchable-list',
  title: 'Searchable FlatList',
  shortTitle: 'Search List',
  difficulty: 'Beginner',
  estimatedTime: '25–35 min',
  category: 'Lists & UI',
  tags: ['FlatList', 'Search', 'Debounce', 'useMemo', 'Filter'],
  description:
    'Filter a FlatList as the user types using a debounced search query and client-side matching.',
  overview:
    'A TextInput updates immediate query state; useEffect debounces updates to debouncedQuery. useMemo derives the filtered array without hitting an API.',
  prerequisites: ['React Native CLI setup', 'Hooks: useState, useEffect, useMemo'],
  packages: [],
  setupCommands: [
    'npx @react-native-community/cli@latest init SearchListApp',
    'cd SearchListApp',
  ],
  folderStructure: `SearchListApp/
├── App.js
└── src/
    ├── data/
    │   └── contacts.js
    └── screens/
        └── SearchableListScreen.js`,
  requirements: [
    'Static list dataset',
    'TextInput search field',
    'Debounce search (~300ms)',
    'Filter by multiple fields (name, role, city)',
    'Show result count',
    'Empty state when no matches',
    'FlatList with StyleSheet',
  ],
  expectedBehavior: [
    'Typing pauses then updates the list after debounce',
    'Clearing search restores full list',
    'Case-insensitive partial matches work',
    'Empty state message shows current query',
  ],
  commonErrors: [
    {
      problem: 'List flickers on every keystroke',
      solution: 'Filter on debouncedQuery, not raw query state.',
    },
    {
      problem: 'Keyboard dismisses when tapping list items',
      solution: 'Set keyboardShouldPersistTaps="handled" on FlatList.',
    },
  ],
  notes: ['Debounce is implemented with setTimeout/clearTimeout — no extra libraries required.'],
  files: [
    { path: 'src/data/contacts.js', language: 'javascript', code: sampleData },
    {
      path: 'src/screens/SearchableListScreen.js',
      language: 'javascript',
      code: searchableListScreen,
    },
    { path: 'App.js', language: 'javascript', code: appEntry },
  ],
  steps: [
    {
      id: 'create-project',
      title: 'Create project',
      type: 'commands',
      description: 'Initialize the app.',
      commands: [
        'npx @react-native-community/cli@latest init SearchListApp',
        'cd SearchListApp',
      ],
    },
    {
      id: 'structure',
      title: 'Folder structure',
      type: 'structure',
      description: 'Create data and screen files.',
      structure: `src/
  data/
    contacts.js
  screens/
    SearchableListScreen.js
App.js`,
    },
    {
      id: 'data',
      title: 'Sample data',
      type: 'code',
      description: 'Export CONTACTS array.',
      filePath: 'src/data/contacts.js',
    },
    {
      id: 'screen',
      title: 'Searchable list screen',
      type: 'code',
      description: 'Debounce + filter + FlatList.',
      filePath: 'src/screens/SearchableListScreen.js',
    },
    {
      id: 'app',
      title: 'App entry',
      type: 'code',
      description: 'Mount the screen.',
      filePath: 'App.js',
    },
    {
      id: 'run',
      title: 'Run application',
      type: 'commands',
      description: 'Launch the app.',
      commands: ['npm start', 'npm run android', '# or npm run ios'],
    },
    {
      id: 'verify',
      title: 'Verify functionality',
      type: 'checklist',
      description: 'Search behavior checklist.',
      checklist: [
        'Debounce delays filtering',
        'Multi-field search works',
        'Count label updates',
        'Empty state appears',
        'Full list returns when cleared',
      ],
    },
  ],
};