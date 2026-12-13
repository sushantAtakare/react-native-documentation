const validation = `export function validateEmail(email) {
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
`;

const formValidationScreen = `import React, { useState } from 'react';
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
`;

const appEntry = `import React from 'react';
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
`;

export const formValidationAssignment = {
  slug: 'form-validation',
  title: 'Multi-Field Form Validation',
  shortTitle: 'Form Validation',
  difficulty: 'Beginner',
  estimatedTime: '30–40 min',
  category: 'Forms',
  tags: ['Validation', 'Forms', 'Email', 'Password', 'Phone'],
  description:
    'Build a signup-style form with email, password, and phone validation, inline errors, blur validation, and submit gating — no API.',
  overview:
    'Pure functions in validation.js return error strings. The screen tracks values, touched fields, and shows success only when all validators pass.',
  prerequisites: ['Controlled TextInput', 'Basic regex'],
  packages: [],
  setupCommands: [
    'npx @react-native-community/cli@latest init FormValidationApp',
    'cd FormValidationApp',
  ],
  folderStructure: `FormValidationApp/
├── App.js
└── src/
    ├── screens/
    │   └── FormValidationScreen.js
    └── utils/
        └── validation.js`,
  requirements: [
    'Email format validation',
    'Password strength rules (length, upper, number)',
    'Phone digit length validation',
    'Show errors on blur after touched',
    'Revalidate on change when field already touched',
    'Block submit when invalid',
    'Success summary without showing password',
    'Reset clears form and errors',
    'Separate validation utility module',
  ],
  expectedBehavior: [
    'Empty submit marks all fields and shows errors',
    'Blur on invalid field shows message',
    'Fixing input clears error for that field',
    'Valid submit shows green success card',
    'Reset returns to initial state',
  ],
  commonErrors: [
    {
      problem: 'Errors never clear while typing',
      solution:
        'On change, if touched[field], re-run validateForm for that field.',
    },
    {
      problem: 'Phone rejects formatted numbers',
      solution: 'Strip non-digits before length check in validatePhone.',
    },
  ],
  notes: ['No network layer — focus is client-side validation patterns.'],
  files: [
    {
      path: 'src/utils/validation.js',
      language: 'javascript',
      code: validation,
    },
    {
      path: 'src/screens/FormValidationScreen.js',
      language: 'javascript',
      code: formValidationScreen,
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
        'npx @react-native-community/cli@latest init FormValidationApp',
        'cd FormValidationApp',
      ],
    },
    {
      id: 'structure',
      title: 'Folder structure',
      type: 'structure',
      description: 'Utils + screen.',
      structure: `src/
  utils/
    validation.js
  screens/
    FormValidationScreen.js
App.js`,
    },
    {
      id: 'validation',
      title: 'Validation utils',
      type: 'code',
      description: 'Email, password, phone rules.',
      filePath: 'src/utils/validation.js',
    },
    {
      id: 'screen',
      title: 'Form screen',
      type: 'code',
      description: 'Wire inputs to validators.',
      filePath: 'src/screens/FormValidationScreen.js',
    },
    {
      id: 'app',
      title: 'App entry',
      type: 'code',
      description: 'Mount form screen.',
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
      description: 'Validation checklist.',
      checklist: [
        'All three validators enforced',
        'Blur shows errors',
        'Submit blocked when invalid',
        'Success card on valid submit',
        'Reset works',
      ],
    },
  ],
};