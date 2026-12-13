const notesStorage = `import AsyncStorage from '@react-native-async-storage/async-storage';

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
  return \`note-\${Date.now()}-\${Math.random().toString(36).slice(2, 8)}\`;
}
`;

const notesScreen = `import React, { useCallback, useEffect, useState } from 'react';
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
`;

const appEntry = `import React from 'react';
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
`;

export const asyncStorageCrudAssignment = {
  slug: 'asyncstorage-crud',
  title: 'AsyncStorage CRUD Notes',
  shortTitle: 'Storage CRUD',
  difficulty: 'Beginner',
  estimatedTime: '35–45 min',
  category: 'Local State & Storage',
  tags: ['AsyncStorage', 'CRUD', 'FlatList', 'Notes'],
  description:
    'Create, read, update, and delete notes persisted in AsyncStorage with a single-screen form and FlatList.',
  overview:
    'NotesStorage handles JSON serialization. The screen supports create and update via the same form, with delete confirmation.',
  prerequisites: ['AsyncStorage setup', 'FlatList basics', 'Alert API'],
  packages: ['@react-native-async-storage/async-storage'],
  setupCommands: [
    'npx @react-native-community/cli@latest init NotesCrudApp',
    'cd NotesCrudApp',
    'npm install @react-native-async-storage/async-storage',
  ],
  folderStructure: `NotesCrudApp/
├── App.js
└── src/
    ├── storage/
    │   └── NotesStorage.js
    └── screens/
        └── NotesScreen.js`,
  requirements: [
    'Create note with title and body',
    'List all notes in FlatList',
    'Edit loads note into form and updates',
    'Delete with confirmation',
    'Persist entire collection in AsyncStorage',
    'Load notes on startup with spinner',
    'Cancel edit resets form',
    'Validation for empty fields',
  ],
  expectedBehavior: [
    'Create prepends note and clears form',
    'Edit fills form and Update replaces note',
    'Delete removes from list and storage',
    'Restart app shows saved notes',
    'Empty list shows helper text',
  ],
  commonErrors: [
    {
      problem: 'Notes disappear after reload',
      solution: 'Call persistNotes after every setNotes mutation.',
    },
    {
      problem: 'AsyncStorage native module missing',
      solution: 'Install package and rebuild native project.',
    },
  ],
  notes: ['IDs are client-generated strings, not server UUIDs.'],
  files: [
    {
      path: 'src/storage/NotesStorage.js',
      language: 'javascript',
      code: notesStorage,
    },
    {
      path: 'src/screens/NotesScreen.js',
      language: 'javascript',
      code: notesScreen,
    },
    { path: 'App.js', language: 'javascript', code: appEntry },
  ],
  steps: [
    {
      id: 'create-project',
      title: 'Create project',
      type: 'commands',
      description: 'Initialize NotesCrudApp.',
      commands: [
        'npx @react-native-community/cli@latest init NotesCrudApp',
        'cd NotesCrudApp',
      ],
    },
    {
      id: 'install',
      title: 'Install AsyncStorage',
      type: 'commands',
      description: 'Add persistence dependency.',
      commands: ['npm install @react-native-async-storage/async-storage'],
    },
    {
      id: 'structure',
      title: 'Folder structure',
      type: 'structure',
      description: 'Storage + screen.',
      structure: `src/
  storage/
    NotesStorage.js
  screens/
    NotesScreen.js
App.js`,
    },
    {
      id: 'storage',
      title: 'Notes storage',
      type: 'code',
      description: 'Load/persist helpers.',
      filePath: 'src/storage/NotesStorage.js',
    },
    {
      id: 'screen',
      title: 'Notes screen',
      type: 'code',
      description: 'Full CRUD UI.',
      filePath: 'src/screens/NotesScreen.js',
    },
    {
      id: 'app',
      title: 'App entry',
      type: 'code',
      description: 'Mount NotesScreen.',
      filePath: 'App.js',
    },
    {
      id: 'run',
      title: 'Run application',
      type: 'commands',
      description: 'Rebuild after native module install.',
      commands: ['npm start', 'npm run android', '# or npm run ios'],
    },
    {
      id: 'verify',
      title: 'Verify functionality',
      type: 'checklist',
      description: 'CRUD checklist.',
      checklist: [
        'Create persists',
        'Edit updates item',
        'Delete removes item',
        'Reload restores data',
        'Validation blocks empty save',
      ],
    },
  ],
};