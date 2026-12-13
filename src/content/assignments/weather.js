const cities = `export const CITIES = [
  { id: 'delhi', label: 'Delhi', latitude: 28.61, longitude: 77.21 },
  { id: 'mumbai', label: 'Mumbai', latitude: 19.076, longitude: 72.8777 },
  { id: 'bengaluru', label: 'Bengaluru', latitude: 12.9716, longitude: 77.5946 },
  { id: 'chennai', label: 'Chennai', latitude: 13.0827, longitude: 80.2707 },
  { id: 'kolkata', label: 'Kolkata', latitude: 22.5726, longitude: 88.3639 },
];
`;

const weatherService = `export async function fetchCurrentWeather(latitude, longitude) {
  const url = \`https://api.open-meteo.com/v1/forecast?latitude=\${latitude}&longitude=\${longitude}&current_weather=true\`;
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error('Weather request failed');
  }
  const json = await response.json();
  if (!json.current_weather) {
    throw new Error('No current weather in response');
  }
  return json.current_weather;
}
`;

const weatherScreen = `import React, { useEffect, useMemo, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  FlatList,
  Pressable,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';
import { CITIES } from '../data/cities';
import { fetchCurrentWeather } from '../services/WeatherService';

const DEBOUNCE_MS = 250;

export default function WeatherScreen() {
  const [selected, setSelected] = useState(CITIES[0]);
  const [query, setQuery] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedQuery(query), DEBOUNCE_MS);
    return () => clearTimeout(timer);
  }, [query]);

  const filteredCities = useMemo(() => {
    const needle = debouncedQuery.trim().toLowerCase();
    if (!needle) {
      return CITIES;
    }
    return CITIES.filter((c) => c.label.toLowerCase().includes(needle));
  }, [debouncedQuery]);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        setLoading(true);
        setError('');
        const data = await fetchCurrentWeather(
          selected.latitude,
          selected.longitude,
        );
        if (!cancelled) {
          setWeather(data);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err.message || 'Failed to load weather');
          setWeather(null);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [selected]);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Weather</Text>
      <TextInput
        style={styles.input}
        placeholder="Search city..."
        value={query}
        onChangeText={setQuery}
      />
      <FlatList
        horizontal
        data={filteredCities}
        keyExtractor={(item) => item.id}
        showsHorizontalScrollIndicator={false}
        style={styles.cityList}
        renderItem={({ item }) => (
          <Pressable
            style={[
              styles.cityChip,
              selected.id === item.id && styles.cityChipActive,
            ]}
            onPress={() => setSelected(item)}
          >
            <Text
              style={[
                styles.cityText,
                selected.id === item.id && styles.cityTextActive,
              ]}
            >
              {item.label}
            </Text>
          </Pressable>
        )}
      />
      <View style={styles.card}>
        {loading ? (
          <ActivityIndicator size="large" />
        ) : error ? (
          <Text style={styles.error}>{error}</Text>
        ) : weather ? (
          <>
            <Text style={styles.cityName}>{selected.label}</Text>
            <Text style={styles.temp}>{weather.temperature}°C</Text>
            <Text style={styles.meta}>
              Wind {weather.windspeed} km/h · Code {weather.weathercode}
            </Text>
            <Text style={styles.meta}>
              Observed {weather.time}
            </Text>
          </>
        ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#e0f2fe' },
  title: { fontSize: 24, fontWeight: '700', marginBottom: 12 },
  input: {
    backgroundColor: '#fff',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#bae6fd',
  },
  cityList: { maxHeight: 48, marginBottom: 16 },
  cityChip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#fff',
    marginRight: 8,
    borderWidth: 1,
    borderColor: '#7dd3fc',
  },
  cityChipActive: { backgroundColor: '#0284c7', borderColor: '#0284c7' },
  cityText: { fontWeight: '600', color: '#0369a1' },
  cityTextActive: { color: '#fff' },
  card: {
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 24,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#bae6fd',
  },
  cityName: { fontSize: 20, fontWeight: '600', marginBottom: 8 },
  temp: { fontSize: 48, fontWeight: '700', color: '#0c4a6e' },
  meta: { color: '#64748b', marginTop: 8, textAlign: 'center' },
  error: { color: '#dc2626', textAlign: 'center' },
});
`;

const appEntry = `import React from 'react';
import { StatusBar, SafeAreaView, StyleSheet } from 'react-native';
import WeatherScreen from './src/screens/WeatherScreen';

export default function App() {
  return (
    <>
      <StatusBar barStyle="dark-content" />
      <SafeAreaView style={styles.safe}>
        <WeatherScreen />
      </SafeAreaView>
    </>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#e0f2fe' },
});
`;

export const weatherAssignment = {
  slug: 'weather-app',
  title: 'Weather App (Open-Meteo)',
  shortTitle: 'Weather',
  difficulty: 'Intermediate',
  estimatedTime: '35–45 min',
  category: 'API Integration',
  tags: ['Weather', 'Open-Meteo', 'Fetch', 'Search', 'No API key'],
  description:
    'Show current weather from Open-Meteo for hardcoded cities with searchable city chips and coord-based Fetch.',
  overview:
    'Cities map provides latitude/longitude. Selecting or searching a city triggers fetchCurrentWeather without any API key.',
  api: 'https://api.open-meteo.com/v1/forecast?latitude=28.61&longitude=77.21&current_weather=true',
  prerequisites: ['Fetch API', 'useEffect for data loading', 'FlatList horizontal'],
  packages: [],
  setupCommands: [
    'npx @react-native-community/cli@latest init WeatherApp',
    'cd WeatherApp',
  ],
  folderStructure: `WeatherApp/
├── App.js
└── src/
    ├── data/
    │   └── cities.js
    ├── services/
    │   └── WeatherService.js
    └── screens/
        └── WeatherScreen.js`,
  requirements: [
    'Hardcoded city map with lat/lon',
    'Search/filter cities by name',
    'Fetch current_weather from Open-Meteo',
    'Display temperature, wind, weather code, time',
    'Loading and error UI',
    'Horizontal city selector',
    'No API key required',
  ],
  expectedBehavior: [
    'Default city loads weather on launch',
    'Tapping another city refetches weather',
    'Search narrows visible city chips',
    'Spinner shows while fetching',
    'Errors show friendly message',
  ],
  commonErrors: [
    {
      problem: 'Network request failed',
      solution: 'Open-Meteo uses HTTPS; verify device or emulator internet.',
    },
    {
      problem: 'Weather does not update when picking city',
      solution: 'Include selected in useEffect dependency array.',
    },
  ],
  notes: [
    'weathercode is WMO code — optional stretch: map codes to human labels.',
    'Open-Meteo is free for non-commercial use; review their terms for production apps.',
  ],
  files: [
    { path: 'src/data/cities.js', language: 'javascript', code: cities },
    {
      path: 'src/services/WeatherService.js',
      language: 'javascript',
      code: weatherService,
    },
    {
      path: 'src/screens/WeatherScreen.js',
      language: 'javascript',
      code: weatherScreen,
    },
    { path: 'App.js', language: 'javascript', code: appEntry },
  ],
  steps: [
    {
      id: 'create-project',
      title: 'Create project',
      type: 'commands',
      description: 'Initialize WeatherApp.',
      commands: [
        'npx @react-native-community/cli@latest init WeatherApp',
        'cd WeatherApp',
      ],
    },
    {
      id: 'structure',
      title: 'Folder structure',
      type: 'structure',
      description: 'Data, service, screen.',
      structure: `src/
  data/
    cities.js
  services/
    WeatherService.js
  screens/
    WeatherScreen.js
App.js`,
    },
    {
      id: 'cities',
      title: 'Cities data',
      type: 'code',
      description: 'Hardcoded coordinates.',
      filePath: 'src/data/cities.js',
    },
    {
      id: 'service',
      title: 'Weather service',
      type: 'code',
      description: 'Open-Meteo Fetch wrapper.',
      filePath: 'src/services/WeatherService.js',
    },
    {
      id: 'screen',
      title: 'Weather screen',
      type: 'code',
      description: 'Search, chips, weather card.',
      filePath: 'src/screens/WeatherScreen.js',
    },
    {
      id: 'app',
      title: 'App entry',
      type: 'code',
      description: 'Mount WeatherScreen.',
      filePath: 'App.js',
    },
    {
      id: 'run',
      title: 'Run application',
      type: 'commands',
      description: 'Network required.',
      commands: ['npm start', 'npm run android', '# or npm run ios'],
    },
    {
      id: 'verify',
      title: 'Verify functionality',
      type: 'checklist',
      description: 'Weather flows.',
      checklist: [
        'Initial weather loads',
        'City change refetches',
        'Search filters chips',
        'Loading spinner visible',
        'Error path handled',
      ],
    },
  ],
};