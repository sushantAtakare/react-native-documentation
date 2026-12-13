const imagePickerScreen = `import React, { useState } from 'react';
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
          {asset.fileName || 'image'} · {asset.width}×{asset.height}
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
`;

const appEntry = `import React from 'react';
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
`;

export const imagePickerAssignment = {
  slug: 'image-picker',
  title: 'Image Picker',
  shortTitle: 'Image Picker',
  difficulty: 'Beginner',
  estimatedTime: '25–35 min',
  category: 'Device Features',
  tags: ['Image picker', 'Camera', 'Gallery', 'Permissions'],
  description:
    'Use react-native-image-picker to select an image from the gallery or camera and preview it in the app.',
  overview:
    'launchImageLibrary and launchCamera return asset metadata including uri, dimensions, and fileName. The preview uses Image with uri source.',
  prerequisites: [
    'React Native CLI native rebuild after installing picker',
    'Platform permission strings for iOS Info.plist',
    'Android camera permission for physical devices',
  ],
  packages: ['react-native-image-picker'],
  setupCommands: [
    'npx @react-native-community/cli@latest init ImagePickerApp',
    'cd ImagePickerApp',
    'npm install react-native-image-picker',
  ],
  folderStructure: `ImagePickerApp/
├── App.js
└── src/
    └── screens/
        └── ImagePickerScreen.js`,
  requirements: [
    'Pick image from photo library',
    'Capture image from camera',
    'Display selected image preview',
    'Handle cancel and error from picker',
    'Clear selected image',
    'Show basic file metadata',
    'StyleSheet layout',
  ],
  expectedBehavior: [
    'Gallery button opens system picker and shows image on success',
    'Camera button opens camera (device/emulator permitting)',
    'Cancel leaves previous selection unchanged',
    'Clear removes preview',
  ],
  commonErrors: [
    {
      problem: 'Camera permission denied on iOS',
      solution:
        'Add NSCameraUsageDescription and NSPhotoLibraryUsageDescription to Info.plist, then rebuild.',
    },
    {
      problem: 'Module not found after install',
      solution:
        'Rebuild native app: cd ios && pod install && cd .. then npm run ios or npm run android.',
    },
  ],
  notes: [
    'Android 13+ may need READ_MEDIA_IMAGES; follow react-native-image-picker docs for your RN version.',
    'Emulator camera may use a virtual scene; gallery still works with drag-drop images.',
  ],
  files: [
    {
      path: 'src/screens/ImagePickerScreen.js',
      language: 'javascript',
      code: imagePickerScreen,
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
        'npx @react-native-community/cli@latest init ImagePickerApp',
        'cd ImagePickerApp',
      ],
    },
    {
      id: 'install',
      title: 'Install image picker',
      type: 'commands',
      description: 'Add react-native-image-picker.',
      commands: ['npm install react-native-image-picker'],
    },
    {
      id: 'structure',
      title: 'Folder structure',
      type: 'structure',
      description: 'Screen file + App.js.',
      structure: `src/
  screens/
    ImagePickerScreen.js
App.js`,
    },
    {
      id: 'screen',
      title: 'Image picker screen',
      type: 'code',
      description: 'Gallery, camera, preview.',
      filePath: 'src/screens/ImagePickerScreen.js',
    },
    {
      id: 'app',
      title: 'App entry',
      type: 'code',
      description: 'Mount screen.',
      filePath: 'App.js',
    },
    {
      id: 'permissions',
      title: 'Configure permissions',
      type: 'commands',
      description: 'iOS: edit ios/ImagePickerApp/Info.plist. Android: manifest per library docs. Then rebuild.',
      commands: [
        'cd ios && pod install && cd ..',
        'npm run ios',
        '# or',
        'npm run android',
      ],
    },
    {
      id: 'verify',
      title: 'Verify functionality',
      type: 'checklist',
      description: 'Picker checklist.',
      checklist: [
        'Gallery selection shows preview',
        'Camera capture works or fails gracefully',
        'Cancel does not crash',
        'Clear resets UI',
        'Errors surface in alert',
      ],
    },
  ],
};