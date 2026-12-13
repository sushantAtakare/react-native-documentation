const authStorage = `import AsyncStorage from '@react-native-async-storage/async-storage';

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
  const token = \`fake-token-\${Date.now()}\`;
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
  const token = \`fake-token-\${Date.now()}\`;
  await saveSession(token, user);
  return { token, user };
}
`;

const appNavigator = `import React, { useEffect, useState } from 'react';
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
`;

const loginScreen = `import React, { useState } from 'react';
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
`;

const registerScreen = `import React, { useState } from 'react';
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
`;

const homeScreen = `import React from 'react';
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

export const authAssignment = {
  slug: 'login-registration',
  title: 'Login and Registration',
  shortTitle: 'Auth',
  difficulty: 'Beginner',
  estimatedTime: '35–45 min',
  category: 'Authentication',
  tags: ['Auth', 'Validation', 'AsyncStorage', 'React Navigation', 'Forms'],
  description:
    'Implement login and registration screens with local validation, fake authentication, and token persistence in AsyncStorage.',
  overview:
    'No real backend: fakeLogin and fakeRegister simulate latency and store a token plus user profile. AppNavigator restores session on launch and switches between auth stack and home.',
  prerequisites: [
    'Node.js and npm installed',
    'React Native CLI environment',
    'Basic React Navigation concepts',
  ],
  packages: [
    '@react-navigation/native',
    '@react-navigation/native-stack',
    'react-native-screens',
    'react-native-safe-area-context',
    '@react-native-async-storage/async-storage',
  ],
  setupCommands: [
    'npx @react-native-community/cli@latest init AuthApp',
    'cd AuthApp',
    'npm install @react-navigation/native @react-navigation/native-stack react-native-screens react-native-safe-area-context @react-native-async-storage/async-storage',
  ],
  folderStructure: `AuthApp/
├── App.js
└── src/
    ├── navigations/
    │   └── AppNavigator.js
    ├── screens/
    │   ├── LoginScreen.js
    │   ├── RegisterScreen.js
    │   └── HomeScreen.js
    └── services/
        └── AuthStorage.js`,
  requirements: [
    'Login screen with email and password validation',
    'Registration screen with name, email, password',
    'Fake async login/register with simulated delay',
    'Persist token and user in AsyncStorage',
    'Restore session on app start',
    'Logout clears storage and returns to login',
    'React Navigation stack for Login, Register, Home',
    'Inline field errors and loading indicators',
  ],
  expectedBehavior: [
    'Invalid email or short password shows errors before submit',
    'Successful login navigates to Home with user details',
    'Register creates session and lands on Home',
    'Killing and reopening the app keeps the user logged in',
    'Logout returns to Login screen',
  ],
  commonErrors: [
    {
      problem: 'Register screen not reachable from Login',
      solution:
        'Ensure both Login and Register are registered in the Stack when session is null.',
    },
    {
      problem: 'Session not restored after restart',
      solution:
        'Call getSession in AppNavigator useEffect and set initial session state.',
    },
  ],
  notes: [
    'This is intentionally fake auth for local practice. Replace fakeLogin with a real API in production.',
  ],
  files: [
    {
      path: 'src/services/AuthStorage.js',
      language: 'javascript',
      code: authStorage,
    },
    {
      path: 'src/navigations/AppNavigator.js',
      language: 'javascript',
      code: appNavigator,
    },
    {
      path: 'src/screens/LoginScreen.js',
      language: 'javascript',
      code: loginScreen,
    },
    {
      path: 'src/screens/RegisterScreen.js',
      language: 'javascript',
      code: registerScreen,
    },
    {
      path: 'src/screens/HomeScreen.js',
      language: 'javascript',
      code: homeScreen,
    },
    { path: 'App.js', language: 'javascript', code: appEntry },
  ],
  steps: [
    {
      id: 'create-project',
      title: 'Create project',
      type: 'commands',
      description: 'Initialize React Native CLI project.',
      commands: [
        'npx @react-native-community/cli@latest init AuthApp',
        'cd AuthApp',
      ],
    },
    {
      id: 'install-deps',
      title: 'Install dependencies',
      type: 'commands',
      description: 'Navigation and AsyncStorage.',
      commands: [
        'npm install @react-navigation/native @react-navigation/native-stack react-native-screens react-native-safe-area-context @react-native-async-storage/async-storage',
      ],
    },
    {
      id: 'structure',
      title: 'Folder structure',
      type: 'structure',
      description: 'Create files before pasting.',
      structure: `src/
  navigations/
    AppNavigator.js
  screens/
    LoginScreen.js
    RegisterScreen.js
    HomeScreen.js
  services/
    AuthStorage.js
App.js`,
    },
    {
      id: 'auth-service',
      title: 'Auth storage',
      type: 'code',
      description: 'Validation helpers and fake login/register.',
      filePath: 'src/services/AuthStorage.js',
    },
    {
      id: 'navigator',
      title: 'App navigator',
      type: 'code',
      description: 'Session bootstrap and conditional stacks.',
      filePath: 'src/navigations/AppNavigator.js',
    },
    {
      id: 'login',
      title: 'Login screen',
      type: 'code',
      description: 'Validated login form.',
      filePath: 'src/screens/LoginScreen.js',
    },
    {
      id: 'register',
      title: 'Register screen',
      type: 'code',
      description: 'Validated registration form.',
      filePath: 'src/screens/RegisterScreen.js',
    },
    {
      id: 'home',
      title: 'Home screen',
      type: 'code',
      description: 'Protected home with logout.',
      filePath: 'src/screens/HomeScreen.js',
    },
    {
      id: 'app',
      title: 'App entry',
      type: 'code',
      description: 'Mount navigator.',
      filePath: 'App.js',
    },
    {
      id: 'run',
      title: 'Run application',
      type: 'commands',
      description: 'Launch on device or emulator.',
      commands: ['npm start', 'npm run android', '# or npm run ios'],
    },
    {
      id: 'verify',
      title: 'Verify functionality',
      type: 'checklist',
      description: 'End-to-end auth flows.',
      checklist: [
        'Validation blocks invalid submits',
        'Login and register show loading',
        'Home displays user after auth',
        'Restart keeps session',
        'Logout clears session',
      ],
    },
  ],
};