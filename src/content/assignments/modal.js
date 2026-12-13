const modalScreen = `import React, { useState } from 'react';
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
`;

const appEntry = `import React from 'react';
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
`;

export const modalAssignment = {
  slug: 'modal-implementation',
  title: 'Modal Implementation',
  shortTitle: 'Modal',
  difficulty: 'Beginner',
  estimatedTime: '25–30 min',
  category: 'UI Patterns',
  tags: ['Modal', 'Form', 'Validation', 'Overlay'],
  description:
    'Present a bottom-sheet style Modal with a form, validation, open/close actions, and display saved data on the main screen.',
  overview:
    'React Native Modal with transparent backdrop and slide animation. Form state resets on open; Save validates then closes and passes data to parent state.',
  prerequisites: ['Modal component API', 'Controlled inputs'],
  packages: [],
  setupCommands: [
    'npx @react-native-community/cli@latest init ModalApp',
    'cd ModalApp',
  ],
  folderStructure: `ModalApp/
├── App.js
└── src/
    └── screens/
        └── ModalScreen.js`,
  requirements: [
    'Button to open modal',
    'Modal with transparent overlay',
    'Form fields inside modal',
    'Cancel closes without saving',
    'Save validates and closes',
    'Android onRequestClose support',
    'Show saved content on main screen',
    'StyleSheet styling',
  ],
  expectedBehavior: [
    'Open shows modal sheet from bottom',
    'Cancel dismisses modal',
    'Invalid save shows inline errors',
    'Valid save closes and renders card on main screen',
    'Android back button closes modal',
  ],
  commonErrors: [
    {
      problem: 'Modal not covering full screen on Android',
      solution: 'Use transparent + flex overlay with justifyContent flex-end.',
    },
    {
      problem: 'Keyboard hides inputs',
      solution: 'Wrap overlay content in KeyboardAvoidingView.',
    },
  ],
  notes: ['For production apps consider @gorhom/bottom-sheet; this example uses core Modal only.'],
  files: [
    {
      path: 'src/screens/ModalScreen.js',
      language: 'javascript',
      code: modalScreen,
    },
    { path: 'App.js', language: 'javascript', code: appEntry },
  ],
  steps: [
    {
      id: 'create-project',
      title: 'Create project',
      type: 'commands',
      description: 'Initialize ModalApp.',
      commands: [
        'npx @react-native-community/cli@latest init ModalApp',
        'cd ModalApp',
      ],
    },
    {
      id: 'structure',
      title: 'Folder structure',
      type: 'structure',
      description: 'Create screen.',
      structure: `src/
  screens/
    ModalScreen.js
App.js`,
    },
    {
      id: 'screen',
      title: 'Modal screen',
      type: 'code',
      description: 'Modal + form implementation.',
      filePath: 'src/screens/ModalScreen.js',
    },
    {
      id: 'app',
      title: 'App entry',
      type: 'code',
      description: 'Mount ModalScreen.',
      filePath: 'App.js',
    },
    {
      id: 'run',
      title: 'Run application',
      type: 'commands',
      description: 'Launch app.',
      commands: ['npm start', 'npm run android', '# or npm run ios'],
    },
    {
      id: 'verify',
      title: 'Verify functionality',
      type: 'checklist',
      description: 'Modal checklist.',
      checklist: [
        'Open/close works',
        'Validation blocks bad save',
        'Good save shows card',
        'Back button closes modal',
        'Overlay dims background',
      ],
    },
  ],
};