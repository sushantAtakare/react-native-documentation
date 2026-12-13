const todoStorage = `import AsyncStorage from '@react-native-async-storage/async-storage';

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
`;

const todoScreen = `import React, { useCallback, useEffect, useState } from 'react';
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
  return \`\${Date.now()}-\${Math.random().toString(36).slice(2, 9)}\`;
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
`;

const appEntry = `import React from 'react';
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
`;

export const todoAssignment = {
  slug: 'todo-application',
  title: 'Todo Application',
  shortTitle: 'Todo App',
  difficulty: 'Beginner',
  estimatedTime: '30–40 min',
  category: 'Local State & Storage',
  tags: ['Todo', 'FlatList', 'AsyncStorage', 'Filter', 'CRUD'],
  description:
    'Build a todo app with add, toggle, delete, and filter (all/active/completed) using FlatList and AsyncStorage persistence.',
  overview:
    'Tasks are stored in AsyncStorage and mirrored in React state. Filters apply client-side before rendering the FlatList.',
  prerequisites: [
    'Node.js and npm installed',
    'React Native CLI environment configured',
    'Basic familiarity with useState and useEffect',
  ],
  packages: ['@react-native-async-storage/async-storage'],
  setupCommands: [
    'npx @react-native-community/cli@latest init TodoApp',
    'cd TodoApp',
    'npm install @react-native-async-storage/async-storage',
  ],
  folderStructure: `TodoApp/
├── App.js
└── src/
    ├── screens/
    │   └── TodoScreen.js
    └── storage/
        └── TodoStorage.js`,
  requirements: [
    'Add todos from text input',
    'Toggle completed state on tap',
    'Delete todos',
    'Filter: all, active, completed',
    'Persist todos with AsyncStorage',
    'FlatList for rendering',
    'Loading state on first load',
    'StyleSheet styling',
  ],
  expectedBehavior: [
    'New tasks appear at the top of the list',
    'Tapping a task toggles strikethrough completed style',
    'Delete removes the item immediately',
    'Filters show only matching tasks',
    'Relaunching the app restores saved todos',
  ],
  commonErrors: [
    {
      problem: 'AsyncStorage is null on native',
      solution:
        'Run npm install, then rebuild: npm run android or npm run ios. Do not rely on hot reload alone after installing native modules.',
    },
    {
      problem: 'Duplicate key warning in FlatList',
      solution: 'Ensure each todo has a unique id when created.',
    },
  ],
  notes: [
    'You may implement with local state only for learning, but this solution uses AsyncStorage for persistence.',
  ],
  files: [
    {
      path: 'src/storage/TodoStorage.js',
      language: 'javascript',
      code: todoStorage,
    },
    {
      path: 'src/screens/TodoScreen.js',
      language: 'javascript',
      code: todoScreen,
    },
    {
      path: 'App.js',
      language: 'javascript',
      code: appEntry,
    },
  ],
  steps: [
    {
      id: 'create-project',
      title: 'Create project',
      type: 'commands',
      description: 'Initialize the React Native CLI project.',
      commands: [
        'npx @react-native-community/cli@latest init TodoApp',
        'cd TodoApp',
      ],
    },
    {
      id: 'install-deps',
      title: 'Install AsyncStorage',
      type: 'commands',
      description: 'Add AsyncStorage for todo persistence.',
      commands: ['npm install @react-native-async-storage/async-storage'],
    },
    {
      id: 'folder-structure',
      title: 'Create folder structure',
      type: 'structure',
      description: 'Create folders and placeholder files.',
      structure: `src/
  screens/
    TodoScreen.js
  storage/
    TodoStorage.js
App.js`,
    },
    {
      id: 'storage',
      title: 'Storage helper',
      type: 'code',
      description: 'Load and save todos as JSON in AsyncStorage.',
      filePath: 'src/storage/TodoStorage.js',
    },
    {
      id: 'screen',
      title: 'Todo screen',
      type: 'code',
      description: 'Implement UI, filters, and list interactions.',
      filePath: 'src/screens/TodoScreen.js',
    },
    {
      id: 'app-entry',
      title: 'App entry',
      type: 'code',
      description: 'Mount TodoScreen from App.js.',
      filePath: 'App.js',
    },
    {
      id: 'run',
      title: 'Run application',
      type: 'commands',
      description: 'Start Metro and launch the app.',
      commands: ['npm start', 'npm run android', '# or npm run ios'],
    },
    {
      id: 'verify',
      title: 'Verify functionality',
      type: 'checklist',
      description: 'Confirm all requirements.',
      checklist: [
        'Add task works with empty input ignored',
        'Toggle updates visual completed state',
        'Delete removes item',
        'All three filters work',
        'Data survives app restart',
      ],
    },
  ],
};