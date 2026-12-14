import {
  homeScreenSource,
  createUserScreenSource,
  editUserScreenSource,
  patchUserScreenSource,
} from "./snippets/user-screens.js";

export const section = {
  slug: "react-native",
  title: "React Native",
  description:
    "Theory-first guide to building native mobile UIs with React: architecture, core components, layout, platform APIs, navigation, data, and performance.",
  pages: [
    {
      slug: "index",
      title: "Introduction to React Native",
      description:
        "What React Native is, how it maps React to native UI, and how the runtime is organized.",
      keywords: [
        "react native",
        "introduction",
        "native",
        "javascript",
        "architecture",
      ],
      content: [
        {
          type: "heading",
          text: "Introduction",
        },
        {
          type: "paragraph",
          text: "React Native is a framework for building mobile applications using React and JavaScript (or TypeScript). Instead of rendering to the DOM like React on the web, your components describe a tree of native views—UIView on iOS and Android View widgets—that the host operating system draws and interacts with.",
        },
        {
          type: "paragraph",
          text: "You keep one codebase for business logic and much of the UI layer, while still reaching platform-specific behavior when you need it. The mental model matches React: declarative UI, components, props, and state—but the primitives are mobile-focused (View, Text, Image) rather than HTML elements.",
        },
        {
          type: "list",
          items: [
            "Learn once, write anywhere: shared React patterns across iOS and Android.",
            "Native rendering: primitives map to real native controls, not a WebView shell.",
            "Incremental adoption: expose native modules and embed RN in existing apps.",
            "Fast iteration: Metro bundler and hot reloading speed up development.",
          ],
        },
        {
          type: "heading",
          text: "How it works",
        },
        {
          type: "paragraph",
          text: "Your JavaScript bundle runs inside a JavaScript engine on the device (Hermes is common on modern apps). React reconciles your component tree and issues update instructions to the native side. Layout runs through Yoga (flexbox). Touch events and lifecycle flow back into JavaScript so you can respond in event handlers and hooks.",
        },
        {
          type: "paragraph",
          text: "Historically, most cross-language traffic went through an asynchronous bridge that serialized commands as JSON. The New Architecture (Fabric renderer, TurboModules, JSI) reduces copying and enables synchronous native calls where safe—lower latency and a clearer path for concurrent React features. You can still ship apps without deep knowledge of either stack; the public component APIs stay familiar.",
        },
        {
          type: "diagram",
          kind: "flow",
          title: "From JS component to pixels",
          steps: [
            "You render <View> / <Text> and pass styles as props.",
            "React reconciles the tree and commits UI changes.",
            "The native renderer creates or updates native views.",
            "Yoga computes flex layout; the OS composites the frame.",
            "Touch and system events invoke your onPress / callbacks in JS.",
          ],
        },
        {
          type: "diagram",
          kind: "compare-labels",
          title: "Bridge vs New Architecture (conceptual)",
          items: [
            {
              label: "Classic bridge",
              text: "JS and native communicated asynchronously via queued JSON messages. Fine for many apps; overhead on chatty UI or heavy native modules.",
            },
            {
              label: "New Architecture",
              text: "JSI exposes native objects to JS; Fabric lays out and paints with less indirection. TurboModules load native APIs on demand with stronger typing.",
            },
          ],
          caption: "Both aim to run your React tree on native views; migration is gradual and framework-supported.",
        },
        {
          type: "heading",
          text: "What ships in the core",
        },
        {
          type: "table",
          headers: ["Category", "Examples", "Role"],
          rows: [
            [
              "Layout & display",
              "View, Text, Image, ScrollView",
              "Structure screens and content",
            ],
            [
              "Lists",
              "FlatList, SectionList",
              "Virtualized scrolling for large data",
            ],
            [
              "Input & gestures",
              "TextInput, Pressable, TouchableOpacity",
              "Forms and touch feedback",
            ],
            [
              "Feedback",
              "Modal, ActivityIndicator, RefreshControl",
              "Overlays, loading, pull-to-refresh",
            ],
            [
              "Platform",
              "Platform, Dimensions, StyleSheet",
              "OS differences and responsive layout",
            ],
          ],
        },
        {
          type: "heading",
          text: "Real-world use cases",
        },
        {
          type: "list",
          items: [
            "Consumer apps with feed-based UIs and authenticated API backends.",
            "Internal field tools that need camera, GPS, or Bluetooth via native modules.",
            "Brownfield apps adding a React Native screen inside existing Swift/Kotlin shells.",
            "Cross-platform MVPs where speed to market matters more than pixel-perfect platform chrome.",
          ],
        },
        {
          type: "heading",
          text: "Common mistakes",
        },
        {
          type: "list",
          items: [
            "Treating React Native like the web (divs, CSS files, unparsed HTML in Text).",
            "Putting hundreds of rows inside ScrollView instead of FlatList.",
            "Running heavy work on the JS thread during scroll or animations.",
            "Ignoring safe areas and platform status bar insets on notched devices.",
          ],
        },
        {
          type: "heading",
          text: "Best practices",
        },
        {
          type: "list",
          items: [
            "Enable Hermes and the New Architecture when your template and libraries support them.",
            "Split screens into small components; colocate styles with StyleSheet.create.",
            "Prefer community-maintained libraries (navigation, safe area) that match RN versions.",
            "Profile on real devices early—simulators hide GPU and bridge costs.",
          ],
        },
        {
          type: "code",
          fileName: "BasicScreen.js",
          language: "javascript",
          code: `import React from "react";
import {
  View,
  Text,
  StyleSheet,
  StatusBar,
} from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";

export default function BasicScreen() {
  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.safe} edges={["top", "left", "right"]}>
        <StatusBar barStyle="dark-content" />
        <View style={styles.card}>
          <Text style={styles.title}>Orders</Text>
          <Text style={styles.subtitle}>3 shipments in transit</Text>
        </View>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#f6f6f6", padding: 16 },
  card: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 16,
    gap: 4,
  },
  title: { fontSize: 22, fontWeight: "700" },
  subtitle: { fontSize: 14, color: "#555" },
});`,
          explain:
            "A minimal screen uses SafeAreaView (from safe-area-context) for notches, View for layout, and Text for all readable strings. Styles are plain objects registered once via StyleSheet.",
        },
        {
          type: "heading",
          text: "Installation and setup",
        },
        {
          type: "paragraph",
          text: "The steps below create a React Native CLI project, run it on Android, and install the core navigation packages most screens need. Replace MyApp with your own project name. Run these commands in a terminal from the folder where you want the project created.",
        },
        {
          type: "subheading",
          text: "Create a React Native CLI project",
        },
        {
          type: "paragraph",
          text: "Use the React Native Community CLI to scaffold a new native project. This generates the Android and iOS folders plus a Metro-ready JavaScript entry point.",
        },
        {
          type: "code",
          fileName: "create-project.sh",
          language: "bash",
          code: `npx @react-native-community/cli@latest init MyApp`,
          explain:
            "npx downloads the CLI without a global install. MyApp becomes the project folder and the default app name. Change MyApp to your product name before you run the command.",
        },
        {
          type: "subheading",
          text: "Run the project on Android",
        },
        {
          type: "paragraph",
          text: "After the scaffold finishes, move into the project directory, start an Android emulator or connect a device with USB debugging, then build and launch the app.",
        },
        {
          type: "code",
          fileName: "run-android.sh",
          language: "bash",
          code: `cd MyApp
npx react-native run-android`,
          explain:
            "run-android builds the native Android app and installs it on the emulator or device. Keep Metro running so JavaScript changes reload. For iOS on macOS, use npx react-native run-ios after CocoaPods install.",
        },
        {
          type: "subheading",
          text: "Install required navigation packages",
        },
        {
          type: "paragraph",
          text: "Most production apps use React Navigation with a native stack. Install the navigation library, the native-stack navigator, and the peer dependencies that power screens and safe areas.",
        },
        {
          type: "code",
          fileName: "install-navigation.sh",
          language: "bash",
          code: `npm install @react-navigation/native @react-navigation/native-stack react-native-screens react-native-safe-area-context`,
          explain:
            "Installs four packages together: the navigation core, native stack navigator, native screen primitives, and safe-area insets. After install, rebuild the native app (npx react-native run-android) so react-native-screens and safe-area-context link correctly.",
        },
        {
          type: "table",
          headers: ["Package", "Purpose"],
          rows: [
            [
              "@react-navigation/native",
              "Core navigation container and shared APIs",
            ],
            [
              "@react-navigation/native-stack",
              "Native stack navigator for screen transitions",
            ],
            [
              "react-native-screens",
              "Native screen containers used by the stack",
            ],
            [
              "react-native-safe-area-context",
              "Safe area insets for notches and system bars",
            ],
          ],
        },
        {
          type: "callout",
          tone: "info",
          title: "After installing native modules",
          text: "Because react-native-screens and react-native-safe-area-context include native code, restart Metro with a clean cache if needed (npx react-native start --reset-cache) and rebuild the app. Wrap your root tree in NavigationContainer and SafeAreaProvider before navigating.",
        },
        {
          type: "related",
          links: [
            { label: "Architecture", href: "/docs/react-native/architecture" },
            { label: "Components overview", href: "/docs/react-native/components" },
            { label: "Navigation overview", href: "/docs/react-native/navigation" },
            { label: "Flexbox layout", href: "/docs/react-native/flexbox" },
          ],
        },
      ],
    },
    {
      slug: "architecture",
      title: "React Native architecture",
      description:
        "Threads, renderers, native modules, Metro, and how the New Architecture changes the pipeline.",
      keywords: [
        "architecture",
        "fabric",
        "hermes",
        "metro",
        "turbo modules",
        "jsi",
      ],
      content: [
        {
          type: "heading",
          text: "Introduction",
        },
        {
          type: "paragraph",
          text: "A React Native app is a native application whose UI is driven by a JavaScript bundle. Understanding where JavaScript runs, how updates reach native views, and how you call into platform APIs helps you debug jank, crashes at the native boundary, and startup time issues.",
        },
        {
          type: "heading",
          text: "How it works",
        },
        {
          type: "paragraph",
          text: "At runtime you typically have a UI thread (native layout and drawing), a JavaScript thread (your React code and business logic), and often a background thread for layout in the New Architecture. Metro packages your modules for development and release; Hermes (or another engine) executes the bundle.",
        },
        {
          type: "diagram",
          kind: "tree",
          title: "Major layers",
          nodes: [
            { kind: "app", label: "Your React components & hooks", level: 0 },
            { kind: "react", label: "React reconciler", level: 1 },
            { kind: "renderer", label: "Renderer (Fabric / legacy)", level: 2 },
            { kind: "native", label: "Native views & modules (iOS / Android)", level: 3 },
          ],
        },
        {
          type: "subheading",
          text: "Native modules and TurboModules",
        },
        {
          type: "paragraph",
          text: "When JavaScript needs camera, Keychain, or a custom SDK, it calls a native module. Classic modules were looked up at startup. TurboModules load lazily and can use JSI for direct method invocation, which reduces bridge traffic for frequently used APIs.",
        },
        {
          type: "subheading",
          text: "Fabric renderer",
        },
        {
          type: "paragraph",
          text: "Fabric is React Native's modern rendering system. It understands React 18 concurrent features better and computes layout on the C++ side with clearer synchronization rules. Shadow nodes represent the layout tree; host views are the platform widgets users see.",
        },
        {
          type: "table",
          headers: ["Concept", "Responsibility", "You interact via"],
          rows: [
            ["Metro", "Bundle JS, asset resolution, dev server", "npx react-native start"],
            ["Hermes", "Bytecode, faster startup", "android/gradle & ios Pod config"],
            ["Fabric", "Commit UI updates to native", "<View>, <Text>, etc."],
            ["TurboModule", "Native capability surface", "import from 'react-native' or packages"],
            ["Yoga", "Flexbox layout engine", "style prop on views"],
          ],
        },
        {
          type: "heading",
          text: "Real-world use cases",
        },
        {
          type: "list",
          items: [
            "Writing a custom native module when no library exposes a device API.",
            "Tuning startup by deferring non-critical TurboModule init.",
            "Diagnosing 'Unable to load script' or redbox errors at the JS/native boundary.",
          ],
        },
        {
          type: "heading",
          text: "Common mistakes",
        },
        {
          type: "list",
          items: [
            "Blocking the JS thread with synchronous loops during animations.",
            "Assuming web React DOM behavior (portals, div focus) exists on native.",
            "Mixing incompatible library versions across RN, React, and navigation.",
          ],
        },
        {
          type: "heading",
          text: "Best practices",
        },
        {
          type: "list",
          items: [
            "Align React, React Native, and navigation package versions with the upgrade helper.",
            "Use Flipper / React Native DevTools and native logs together for crashes.",
            "Prefer well-maintained modules with New Architecture support when starting new work.",
          ],
        },
        {
          type: "heading",
          text: "Recommended project folder structure",
        },
        {
          type: "paragraph",
          text: "Beyond the JS engine and native renderer, your app also needs a clear source layout. A common React Native CLI pattern keeps App.js at the project root as the entry point, then places all feature code under src/. Navigation lives in one place, screens own UI flows, and shared logic sits in hooks, utils, and components.",
        },
        {
          type: "paragraph",
          text: "The diagram below is a reference architecture for navigation-driven apps (for example a user CRUD flow). App.js wires SafeAreaProvider and NavigationContainer, then renders AppNavigator from src/navigation. That navigator registers each screen from src/screens.",
        },
        {
          type: "diagram",
          kind: "folder-tree",
          title: "Project folder structure",
          nodes: [
            { kind: "root", label: "MyApp/", level: 0, note: "project root" },
            { kind: "file", label: "App.js", level: 1, note: "entry — connects to AppNavigator" },
            { kind: "folder", label: "src/", level: 1, note: "all application source" },
            { kind: "folder", label: "navigation/", level: 2 },
            {
              kind: "file",
              label: "AppNavigator.js",
              level: 3,
              note: "stack routes & screen mapping",
            },
            { kind: "folder", label: "screens/", level: 2 },
            { kind: "file", label: "HomeScreen.js", level: 3, note: "list / dashboard" },
            {
              kind: "file",
              label: "CreateUserScreen.js",
              level: 3,
              note: "create operation",
            },
            {
              kind: "file",
              label: "EditUserScreen.js",
              level: 3,
              note: "update / PUT",
            },
            {
              kind: "file",
              label: "PatchUserScreen.js",
              level: 3,
              note: "partial update / PATCH",
            },
            {
              kind: "file",
              label: "DeleteUserScreen.js",
              level: 3,
              note: "delete confirmation",
            },
            { kind: "folder", label: "components/", level: 2, note: "reusable UI pieces" },
            { kind: "file", label: "UserCard.js", level: 3 },
            { kind: "file", label: "PrimaryButton.js", level: 3 },
            { kind: "folder", label: "hooks/", level: 2, note: "shared React hooks" },
            { kind: "file", label: "useUsers.js", level: 3 },
            { kind: "folder", label: "utils/", level: 2, note: "helpers & API helpers" },
            { kind: "file", label: "api.js", level: 3 },
            { kind: "file", label: "validators.js", level: 3 },
          ],
          caption:
            "Keep screens focused on UI and navigation params. Put fetch logic in utils or hooks, and register every screen once inside AppNavigator.js.",
        },
        {
          type: "diagram",
          kind: "flow",
          title: "How navigation connects these folders",
          steps: [
            "App.js wraps the tree (SafeAreaProvider, NavigationContainer).",
            "App.js renders AppNavigator from src/navigation/AppNavigator.js.",
            "AppNavigator registers Home, CreateUser, EditUser, PatchUser, DeleteUser.",
            "Each route points at a file in src/screens/ (for example HomeScreen.js).",
            "Screens call shared hooks, utils, and components as needed.",
          ],
        },
        {
          type: "table",
          headers: ["Path", "Responsibility"],
          rows: [
            ["App.js", "App entry; mounts providers and AppNavigator"],
            ["src/navigation/AppNavigator.js", "Defines the stack and maps route names to screens"],
            ["src/screens/*.js", "One screen file per route / user operation"],
            ["src/components/", "Reusable presentational pieces used by multiple screens"],
            ["src/hooks/", "Reusable stateful logic (for example fetching users)"],
            ["src/utils/", "API helpers, validation, and pure utilities"],
          ],
        },
        {
          type: "callout",
          tone: "info",
          title: "Navigation architecture tip",
          text: "Name screens after the user job (CreateUserScreen, PatchUserScreen) rather than after HTTP verbs alone. Keep route names in AppNavigator aligned with those files so the folder tree stays easy to scan.",
        },
        {
          type: "related",
          links: [
            { label: "Navigation overview", href: "/docs/react-native/navigation" },
            { label: "Debugging & performance", href: "/docs/react-native/debugging" },
            { label: "Platform-specific code", href: "/docs/react-native/platform" },
          ],
        },
      ],
    },
    {
      slug: "components",
      title: "Components overview",
      description:
        "Core primitives, composition rules, and how RN components differ from the web.",
      keywords: ["components", "primitives", "composition", "Modal"],
      content: [
        {
          type: "heading",
          text: "Introduction",
        },
        {
          type: "paragraph",
          text: "React Native components are React components backed by native implementations. There is no DOM: layout containers are View, all visible strings live in Text, and images use Image. You compose these primitives into screens the same way you compose HTML on the web—but nesting and styling rules differ.",
        },
        {
          type: "heading",
          text: "How it works",
        },
        {
          type: "paragraph",
          text: "Each core component forwards props to native code. Style props merge into a single style object processed by Yoga. Event props (onPress, onChangeText) register native gesture or keyboard listeners that call your JavaScript callbacks.",
        },
        {
          type: "diagram",
          kind: "tree",
          title: "Typical screen tree",
          nodes: [
            { kind: "screen", label: "SafeAreaView / root View", level: 0 },
            { kind: "layout", label: "Header row (flexDirection: row)", level: 1 },
            { kind: "media", label: "Image avatar", level: 2 },
            { kind: "text", label: "Text title & subtitle", level: 2 },
            { kind: "list", label: "FlatList body", level: 1 },
            { kind: "overlay", label: "Modal (conditional)", level: 1 },
          ],
        },
        {
          type: "subheading",
          text: "Modal",
        },
        {
          type: "paragraph",
          text: "Modal presents a separate native window above your app—ideal for confirmations, filters, or short flows. Control visibility with the visible prop and handle Android back with onRequestClose.",
        },
        {
          type: "table",
          headers: ["Component", "Purpose", "Key props"],
          rows: [
            ["View", "Layout container", "style, pointerEvents, testID"],
            ["Text", "Readable strings", "style, numberOfLines, selectable"],
            ["Image", "Bitmap / asset", "source, style, resizeMode"],
            ["ScrollView", "Non-virtualized scroll", "contentContainerStyle, keyboardShouldPersistTaps"],
            ["FlatList", "Virtualized list", "data, renderItem, keyExtractor"],
            ["TextInput", "Text entry", "value, onChangeText, keyboardType"],
            ["Pressable", "Touchable surface", "onPress, style (function), android_ripple"],
            ["Modal", "Overlay", "visible, animationType, transparent"],
            ["ActivityIndicator", "Spinner", "animating, size, color"],
          ],
        },
        {
          type: "heading",
          text: "Real-world use cases",
        },
        {
          type: "list",
          items: [
            "Product catalog cards built from View + Image + Text + Pressable.",
            "Confirm delete flows with Modal instead of navigation stack pushes.",
            "Loading gates wrapping screens with ActivityIndicator while fetching.",
          ],
        },
        {
          type: "heading",
          text: "Common mistakes",
        },
        {
          type: "list",
          items: [
            "Rendering raw strings outside Text (runtime error on native).",
            "Using Modal for every drawer—consider dedicated navigation patterns.",
            "Nesting VirtualizedLists inside ScrollView without care (scroll conflicts).",
          ],
        },
        {
          type: "heading",
          text: "Best practices",
        },
        {
          type: "list",
          items: [
            "Name components by UI role (OrderRow, EmptyState), not by primitive.",
            "Extract repeated style tokens into StyleSheet objects or theme files.",
            "Use testID on critical controls for Detox and accessibility audits.",
          ],
        },
        {
          type: "code",
          fileName: "ConfirmModal.js",
          language: "javascript",
          code: `import React from "react";
import {
  Modal,
  View,
  Text,
  Pressable,
  StyleSheet,
} from "react-native";

export function ConfirmModal({ visible, title, message, onCancel, onConfirm }) {
  return (
    <Modal
      visible={visible}
      animationType="fade"
      transparent
      onRequestClose={onCancel}
    >
      <View style={styles.backdrop}>
        <View style={styles.card}>
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.message}>{message}</Text>
          <View style={styles.actions}>
            <Pressable onPress={onCancel} style={styles.secondary}>
              <Text>Cancel</Text>
            </Pressable>
            <Pressable onPress={onConfirm} style={styles.primary}>
              <Text style={styles.primaryText}>Delete</Text>
            </Pressable>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.45)",
    justifyContent: "center",
    padding: 24,
  },
  card: { backgroundColor: "#fff", borderRadius: 16, padding: 20, gap: 12 },
  title: { fontSize: 18, fontWeight: "700" },
  message: { color: "#444", lineHeight: 20 },
  actions: {
    flexDirection: "row",
    justifyContent: "flex-end",
    gap: 12,
    marginTop: 8,
  },
  secondary: { padding: 10 },
  primary: {
    backgroundColor: "#b00020",
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 8,
  },
  primaryText: { color: "#fff", fontWeight: "600" },
});`,
          explain:
            "Modal blocks interaction with the screen below until dismissed. transparent with a semi-opaque backdrop is a common pattern for dialogs.",
        },
        {
          type: "heading",
          text: "Connecting App.js to navigation",
        },
        {
          type: "paragraph",
          text: "Components become useful when they live inside screens, and screens become useful when they are registered in a navigator. At the project root, App.js mounts providers and hands control to AppNavigator in src/navigation. The navigator’s first route is typically Home, which renders HomeScreen from src/screens.",
        },
        {
          type: "diagram",
          kind: "flow",
          title: "Entry → navigator → home screen",
          steps: [
            "App.js wraps the app with SafeAreaProvider and NavigationContainer.",
            "App.js renders AppNavigator from src/navigation/AppNavigator.js.",
            "AppNavigator registers the Home route pointing at HomeScreen.",
            "HomeScreen composes View, Text, and other components for the UI.",
          ],
        },
        {
          type: "subheading",
          text: "App.js — project entry",
        },
        {
          type: "paragraph",
          text: "Place this file at the project root (next to package.json). It does not define routes itself; it only connects providers to AppNavigator.",
        },
        {
          type: "code",
          fileName: "App.js",
          language: "javascript",
          code: `import React from "react";
import { StatusBar } from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import { SafeAreaProvider } from "react-native-safe-area-context";
import AppNavigator from "./src/navigation/AppNavigator";

export default function App() {
  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <StatusBar barStyle="dark-content" />
        <AppNavigator />
      </NavigationContainer>
    </SafeAreaProvider>
  );
}`,
          explain:
            "SafeAreaProvider supplies safe-area insets. NavigationContainer owns navigation state. AppNavigator (imported from src/navigation) owns the stack and the Home route.",
        },
        {
          type: "subheading",
          text: "AppNavigator.js — stack and Home route",
        },
        {
          type: "paragraph",
          text: "Create src/navigation/AppNavigator.js. This file maps route names to screen components. initialRouteName=\"Home\" opens HomeScreen when the app starts. You can register CreateUser, EditUser, and other screens the same way.",
        },
        {
          type: "code",
          fileName: "src/navigation/AppNavigator.js",
          language: "javascript",
          code: `import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import HomeScreen from "../screens/HomeScreen";
import CreateUserScreen from "../screens/CreateUserScreen";
import EditUserScreen from "../screens/EditUserScreen";
import PatchUserScreen from "../screens/PatchUserScreen";
import DeleteUserScreen from "../screens/DeleteUserScreen";

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  return (
    <Stack.Navigator initialRouteName="Home">
      <Stack.Screen
        name="Home"
        component={HomeScreen}
        options={{ title: "Home" }}
      />
      <Stack.Screen
        name="CreateUser"
        component={CreateUserScreen}
        options={{ title: "Create user" }}
      />
      <Stack.Screen
        name="EditUser"
        component={EditUserScreen}
        options={{ title: "Edit user" }}
      />
      <Stack.Screen
        name="PatchUser"
        component={PatchUserScreen}
        options={{ title: "Patch user" }}
      />
      <Stack.Screen
        name="DeleteUser"
        component={DeleteUserScreen}
        options={{ title: "Delete user" }}
      />
    </Stack.Navigator>
  );
}`,
          explain:
            "Each Stack.Screen links a route name to a file under src/screens. Home is the landing screen. From HomeScreen you navigate with navigation.navigate('CreateUser') (and the other route names) when you add those screen files.",
        },
        {
          type: "subheading",
          text: "HomeScreen.js — first screen using components",
        },
        {
          type: "paragraph",
          text: "Create src/screens/HomeScreen.js so the Home route has something to render. This screen uses core components (View, Text, Pressable) and can push other stack screens.",
        },
        {
          type: "code",
          fileName: "src/screens/HomeScreen.js",
          language: "javascript",
          code: `import React from "react";
import { View, Text, Pressable, StyleSheet } from "react-native";

export default function HomeScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Home</Text>
      <Text style={styles.subtitle}>Choose a user operation</Text>

      <Pressable
        style={styles.button}
        onPress={() => navigation.navigate("CreateUser")}
      >
        <Text style={styles.buttonText}>Create user</Text>
      </Pressable>

      <Pressable
        style={styles.button}
        onPress={() => navigation.navigate("EditUser")}
      >
        <Text style={styles.buttonText}>Edit user</Text>
      </Pressable>

      <Pressable
        style={styles.button}
        onPress={() => navigation.navigate("PatchUser")}
      >
        <Text style={styles.buttonText}>Patch user</Text>
      </Pressable>

      <Pressable
        style={styles.button}
        onPress={() => navigation.navigate("DeleteUser")}
      >
        <Text style={styles.buttonText}>Delete user</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    gap: 12,
    backgroundColor: "#f6f6f6",
  },
  title: { fontSize: 24, fontWeight: "700" },
  subtitle: { fontSize: 14, color: "#555", marginBottom: 8 },
  button: {
    backgroundColor: "#111",
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderRadius: 10,
  },
  buttonText: { color: "#fff", fontWeight: "600", textAlign: "center" },
});`,
          explain:
            "HomeScreen receives navigation from the stack. Pressable buttons call navigation.navigate with the same route names registered in AppNavigator. Add matching screen files under src/screens for CreateUser, EditUser, PatchUser, and DeleteUser.",
        },
        {
          type: "table",
          headers: ["File", "Role"],
          rows: [
            ["App.js", "Entry point — providers + AppNavigator"],
            ["src/navigation/AppNavigator.js", "Stack routes; Home opens first"],
            ["src/screens/HomeScreen.js", "Landing UI built from core components"],
          ],
        },
        {
          type: "callout",
          tone: "info",
          title: "Copy and wire up",
          text: "Install @react-navigation/native, @react-navigation/native-stack, react-native-screens, and react-native-safe-area-context first (see Introduction → Installation and setup). Then paste these three files into the matching paths and rebuild the app.",
        },
        {
          type: "related",
          links: [
            { label: "View and Text", href: "/docs/react-native/view-text" },
            { label: "Pressable", href: "/docs/react-native/pressable" },
            { label: "Navigation overview", href: "/docs/react-native/navigation" },
            { label: "Architecture", href: "/docs/react-native/architecture" },
          ],
        },
      ],
    },
    {
      slug: "view-text",
      title: "View and Text",
      description:
        "Layout containers, text rendering rules, nesting, and accessibility on native.",
      keywords: ["View", "Text", "layout", "nested text"],
      content: [
        {
          type: "heading",
          text: "Introduction",
        },
        {
          type: "paragraph",
          text: "View is the universal layout primitive—think div without HTML semantics. Text is the only component that may display user-visible characters; React Native enforces this at runtime. Together they form almost every screen structure.",
        },
        {
          type: "heading",
          text: "How it works",
        },
        {
          type: "paragraph",
          text: "View maps to a native container that participates in flexbox. Text measures glyphs on the native text stack and supports nested styles (bold links inside paragraphs). Both accept style arrays merged left-to-right.",
        },
        {
          type: "subheading",
          text: "View props (selected)",
        },
        {
          type: "table",
          headers: ["Prop", "Type", "Description"],
          rows: [
            ["style", "StyleProp<ViewStyle>", "Layout, colors, transforms, opacity"],
            ["pointerEvents", "'auto' | 'box-none' | 'none' | ...", "Hit testing for overlays"],
            ["accessible", "boolean", "Include in accessibility tree"],
            ["accessibilityRole", "string", "Semantic role for screen readers"],
            ["testID", "string", "Stable id for tests"],
            ["onLayout", "(event) => void", "Fires when layout dimensions change"],
          ],
        },
        {
          type: "subheading",
          text: "Text props (selected)",
        },
        {
          type: "table",
          headers: ["Prop", "Type", "Description"],
          rows: [
            ["style", "StyleProp<TextStyle>", "Typography and color"],
            ["numberOfLines", "number", "Truncate with ellipsis"],
            ["ellipsizeMode", "head | middle | tail | clip", "Truncation behavior"],
            ["selectable", "boolean", "Allow copy selection where supported"],
            ["onPress", "() => void", "Make text tappable"],
            ["allowFontScaling", "boolean", "Respect user font size settings"],
          ],
        },
        {
          type: "callout",
          tone: "warning",
          text: "Plain strings and numbers must be children of <Text>. Putting them directly inside <View> throws an error.",
        },
        {
          type: "heading",
          text: "Real-world use cases",
        },
        {
          type: "list",
          items: [
            "Card shells with View and typographic hierarchy with nested Text styles.",
            "Touchable legal links using Text onPress inside a paragraph.",
            "Measuring banner height with onLayout before scrolling content.",
          ],
        },
        {
          type: "heading",
          text: "Common mistakes",
        },
        {
          type: "list",
          items: [
            "Using height on Text without width constraints and wondering why it clips.",
            "Expecting CSS inheritance—only Text descendants inherit text styles.",
            "Forgetting fontFamily on Android requires the font file linked in the project.",
          ],
        },
        {
          type: "heading",
          text: "Best practices",
        },
        {
          type: "list",
          items: [
            "Wrap long copy in Text with numberOfLines only when truncation is intentional.",
            "Use accessibilityRole and accessibilityLabel on interactive rows built from Views.",
            "Prefer gap in modern RN versions for spacing between stacked Text lines.",
          ],
        },
        {
          type: "code",
          fileName: "ProfileHeader.js",
          language: "javascript",
          code: `import React from "react";
import { View, Text, Image, StyleSheet } from "react-native";

export function ProfileHeader({ name, bio, avatarUrl }) {
  return (
    <View style={styles.row} accessible accessibilityRole="header">
      <Image source={{ uri: avatarUrl }} style={styles.avatar} />
      <View style={styles.meta}>
        <Text style={styles.name}>{name}</Text>
        <Text style={styles.bio} numberOfLines={2}>
          {bio}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: "row", alignItems: "center", gap: 12, padding: 16 },
  avatar: { width: 56, height: 56, borderRadius: 28, backgroundColor: "#ddd" },
  meta: { flex: 1 },
  name: { fontSize: 18, fontWeight: "600" },
  bio: { marginTop: 4, color: "#555", lineHeight: 20 },
});`,
          explain:
            "View arranges the horizontal row; both name and bio are Text children. Image is a leaf native view with explicit dimensions.",
        },
        {
          type: "heading",
          text: "API config and user service",
        },
        {
          type: "paragraph",
          text: "Screens built with View and Text often load remote data. Keep the API base URL in src/config/api.js and put all user CRUD fetch helpers in src/services/userservice.js. Screens then import the service functions and render results with View and Text.",
        },
        {
          type: "diagram",
          kind: "folder-tree",
          title: "Where these files live under src",
          nodes: [
            { kind: "folder", label: "src/", level: 0 },
            { kind: "folder", label: "config/", level: 1 },
            { kind: "file", label: "api.js", level: 2, note: "BASE_URL" },
            { kind: "folder", label: "services/", level: 1 },
            {
              kind: "file",
              label: "userservice.js",
              level: 2,
              note: "get / create / update / patch / delete",
            },
          ],
          caption:
            "Import BASE_URL from ../config/api inside the service. Screens import functions from ../services/userservice.",
        },
        {
          type: "subheading",
          text: "src/config/api.js",
        },
        {
          type: "paragraph",
          text: "Create the config folder under src and add api.js with the MockAPI users endpoint.",
        },
        {
          type: "code",
          fileName: "src/config/api.js",
          language: "javascript",
          code: `export const BASE_URL =
  'https://6b1f1c911cafc5cf6f038fc2.mockapi.io/api/v1/users';`,
          explain:
            "Copy this file as-is. All user requests in userservice.js build on this BASE_URL.",
        },
        {
          type: "subheading",
          text: "src/services/userservice.js",
        },
        {
          type: "paragraph",
          text: "Create the services folder under src and add userservice.js. This file exposes getUsers, getUserById, createUser, updateUser, patchUser, and deleteUser using fetch.",
        },
        {
          type: "code",
          fileName: "src/services/userservice.js",
          language: "javascript",
          code: `import {BASE_URL} from '../config/api';

const jsonHeaders = {
  'Content-Type': 'application/json',
};

const parseJsonIfPresent = async response => {
  const text = await response.text();

  if (!text) {
    return null;
  }

  return JSON.parse(text);
};

export const getUsers = async () => {
  const response = await fetch(BASE_URL);

  if (!response.ok) {
    throw new Error(\`Failed to fetch users. Status: \${response.status}\`);
  }

  return await response.json();
};

export const getUserById = async id => {
  const response = await fetch(\`\${BASE_URL}/\${id}\`);

  if (!response.ok) {
    throw new Error(\`Failed to fetch user. Status: \${response.status}\`);
  }

  const data = await response.json();

  if (!data || !data.id) {
    throw new Error('User not found');
  }

  return data;
};

export const createUser = async userData => {
  const response = await fetch(BASE_URL, {
    method: 'POST',
    headers: jsonHeaders,
    body: JSON.stringify(userData),
  });

  if (!response.ok) {
    throw new Error(\`Failed to create user. Status: \${response.status}\`);
  }

  return await response.json();
};

export const updateUser = async (id, userData) => {
  const response = await fetch(\`\${BASE_URL}/\${id}\`, {
    method: 'PUT',
    headers: jsonHeaders,
    body: JSON.stringify(userData),
  });

  if (!response.ok) {
    throw new Error(\`Failed to update user. Status: \${response.status}\`);
  }

  return await response.json();
};

export const patchUser = async (id, updatedFields) => {
  const response = await fetch(\`\${BASE_URL}/\${id}\`, {
    method: 'PATCH',
    headers: jsonHeaders,
    body: JSON.stringify(updatedFields),
  });

  if (!response.ok) {
    throw new Error(\`Failed to patch user. Status: \${response.status}\`);
  }

  return await response.json();
};

export const deleteUser = async id => {
  const response = await fetch(\`\${BASE_URL}/\${id}\`, {
    method: 'DELETE',
  });

  if (!response.ok) {
    throw new Error(\`Failed to delete user. Status: \${response.status}\`);
  }

  await parseJsonIfPresent(response);
  return true;
};`,
          explain:
            "Copy this file as-is into src/services/userservice.js. Use the Copy button on the code block to paste it into your project without changing the source.",
        },
        {
          type: "table",
          headers: ["Function", "HTTP method", "Purpose"],
          rows: [
            ["getUsers", "GET", "Fetch all users"],
            ["getUserById", "GET", "Fetch one user by id"],
            ["createUser", "POST", "Create a user"],
            ["updateUser", "PUT", "Replace a user"],
            ["patchUser", "PATCH", "Update selected fields"],
            ["deleteUser", "DELETE", "Remove a user"],
          ],
        },
        {
          type: "callout",
          tone: "info",
          title: "Using these files with screens",
          text: "Import helpers such as getUsers from '../services/userservice' inside your screen components, then render names and fields with Text inside View containers.",
        },
        {
          type: "related",
          links: [
            { label: "Flexbox", href: "/docs/react-native/flexbox" },
            { label: "Image", href: "/docs/react-native/image" },
            { label: "API integration overview", href: "/docs/react-native/api" },
            { label: "Fetch API", href: "/docs/api-reference/fetch" },
          ],
        },
      ],
    },
    {
      slug: "image",
      title: "Image and ImageBackground",
      description:
        "Local and remote images, sizing, caching, and backgrounds behind children.",
      keywords: ["Image", "ImageBackground", "resizeMode", "uri"],
      content: [
        {
          type: "heading",
          text: "Introduction",
        },
        {
          type: "paragraph",
          text: "Image displays bitmaps from bundled assets or network URLs. ImageBackground is a convenience wrapper that paints an image behind child layout—useful for hero sections and cards with overlays.",
        },
        {
          type: "heading",
          text: "How it works",
        },
        {
          type: "paragraph",
          text: "The source prop accepts a require() for static files or { uri, headers?, width?, height? } for remote content. Until dimensions are known, the image may layout at 0×0 unless you set width/height or use aspectRatio. Native pipelines decode off the JS thread, but huge images still cost memory.",
        },
        {
          type: "table",
          headers: ["Prop", "Applies to", "Description"],
          rows: [
            ["source", "Image, ImageBackground", "require('./x.png') or { uri: 'https://...' }"],
            ["style", "Both", "Dimensions, borderRadius, tintColor"],
            ["resizeMode", "Both", "cover | contain | stretch | repeat | center"],
            ["defaultSource", "Image", "Placeholder while loading (iOS-oriented patterns)"],
            ["onLoad", "Both", "Success callback with intrinsic size event"],
            ["onError", "Both", "Network or decode failure"],
            ["imageStyle", "ImageBackground", "Style applied to the image layer only"],
          ],
        },
        {
          type: "heading",
          text: "Real-world use cases",
        },
        {
          type: "list",
          items: [
            "Avatar circles with fixed width/height and borderRadius half of size.",
            "Full-bleed headers with ImageBackground and a darkening overlay View.",
            "CDN thumbnails with explicit size hints to reduce layout shift.",
          ],
        },
        {
          type: "heading",
          text: "Common mistakes",
        },
        {
          type: "list",
          items: [
            "Omitting dimensions on remote images in lists (flicker and CLS-like jumps).",
            "Using progressive JPEG without a placeholder color in style.",
            "Assuming borderRadius clips children on ImageBackground without overflow: 'hidden' on wrapper.",
          ],
        },
        {
          type: "heading",
          text: "Best practices",
        },
        {
          type: "list",
          items: [
            "Prefetch hero images with Image.prefetch when URLs are known early.",
            "Ship @2x/@3x assets or vector where possible; avoid multi-megabyte PNGs.",
            "For advanced caching and GIF/WebP, evaluate mature image libraries.",
          ],
        },
        {
          type: "code",
          fileName: "HeroBackground.js",
          language: "javascript",
          code: `import React from "react";
import { ImageBackground, Text, View, StyleSheet } from "react-native";

export function Hero({ title, imageUri }) {
  return (
    <ImageBackground
      source={{ uri: imageUri }}
      style={styles.hero}
      imageStyle={styles.heroImage}
      resizeMode="cover"
    >
      <View style={styles.scrim}>
        <Text style={styles.title}>{title}</Text>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  hero: { height: 200, justifyContent: "flex-end" },
  heroImage: { borderRadius: 12 },
  scrim: {
    backgroundColor: "rgba(0,0,0,0.35)",
    padding: 16,
    borderBottomLeftRadius: 12,
    borderBottomRightRadius: 12,
  },
  title: { color: "#fff", fontSize: 22, fontWeight: "700" },
});`,
          explain:
            "imageStyle rounds only the bitmap; the scrim View provides readable contrast for Text on top of photos.",
        },
        {
          type: "heading",
          text: "Home and Create User screens",
        },
        {
          type: "paragraph",
          text: "Put screen files under src/screens. HomeScreen lists users with avatar images (Image), search, pull-to-refresh, and actions. CreateUserScreen collects a name and avatar URL, then creates a user and returns to Home with a refresh flag.",
        },
        {
          type: "diagram",
          kind: "folder-tree",
          title: "Screen files under src/screens",
          nodes: [
            { kind: "folder", label: "src/", level: 0 },
            { kind: "folder", label: "screens/", level: 1 },
            {
              kind: "file",
              label: "HomeScreen.js",
              level: 2,
              note: "list, search, Image avatars",
            },
            {
              kind: "file",
              label: "CreateUserScreen.js",
              level: 2,
              note: "create name + avatar URL",
            },
          ],
          caption:
            "These screens import helpers from ../services/UserService and are registered in AppNavigator.",
        },
        {
          type: "subheading",
          text: "src/screens/HomeScreen.js",
        },
        {
          type: "paragraph",
          text: "Copy this file into src/screens/HomeScreen.js. It uses Image for each user’s avatar URI and FlatList to render the cards.",
        },
        {
          type: "code",
          fileName: "src/screens/HomeScreen.js",
          language: "javascript",
          code: homeScreenSource,
          explain:
            "Use the Copy button to paste this file unchanged into your project.",
        },
        {
          type: "subheading",
          text: "src/screens/CreateUserScreen.js",
        },
        {
          type: "paragraph",
          text: "Copy this file into src/screens/CreateUserScreen.js. After a successful create, it calls navigation.goBack(); HomeScreen reloads via useFocusEffect when it regains focus.",
        },
        {
          type: "code",
          fileName: "src/screens/CreateUserScreen.js",
          language: "javascript",
          code: createUserScreenSource,
          explain:
            "Use the Copy button to paste this file unchanged into your project.",
        },
        {
          type: "callout",
          tone: "info",
          title: "Wire-up reminder",
          text: "Ensure AppNavigator registers Home → HomeScreen and CreateUser → CreateUserScreen, and that src/services/UserService.js exports getUsers, getUserById, deleteUser, and createUser.",
        },
        {
          type: "related",
          links: [
            { label: "View and Text", href: "/docs/react-native/view-text" },
            { label: "FlatList", href: "/docs/react-native/flatlist" },
            { label: "TextInput", href: "/docs/react-native/textinput" },
            { label: "Components overview", href: "/docs/react-native/components" },
          ],
        },
      ],
    },
    {
      slug: "scrollview",
      title: "ScrollView",
      description:
        "Scrolling static content, keyboards, horizontal carousels, and when not to use ScrollView.",
      keywords: ["ScrollView", "KeyboardAvoidingView", "horizontal"],
      content: [
        {
          type: "heading",
          text: "Introduction",
        },
        {
          type: "paragraph",
          text: "ScrollView renders all children at once inside a scrollable native container. It fits forms, legal text, settings sections, and short galleries. It is the wrong tool for thousand-row feeds because every child mounts in memory.",
        },
        {
          type: "heading",
          text: "How it works",
        },
        {
          type: "paragraph",
          text: "Vertical is default; horizontal changes scroll axis and often requires flexDirection on children. contentContainerStyle styles the inner wrapper (padding), while style sizes the viewport. Scroll events bubble to onScroll with throttling recommended for parallax.",
        },
        {
          type: "table",
          headers: ["Prop", "Description"],
          rows: [
            ["horizontal", "Scroll along x-axis when true"],
            ["contentContainerStyle", "Padding and flexGrow on inner content"],
            ["keyboardShouldPersistTaps", "handled | always | never — taps while keyboard open"],
            ["showsVerticalScrollIndicator", "Toggle scroll bar visibility"],
            ["refreshControl", "Attach RefreshControl for pull-to-refresh"],
            ["stickyHeaderIndices", "Array of child indexes that stick while scrolling"],
          ],
        },
        {
          type: "callout",
          tone: "warning",
          text: "Do not map hundreds of items inside ScrollView. Use FlatList for long lists.",
        },
        {
          type: "heading",
          text: "Real-world use cases",
        },
        {
          type: "list",
          items: [
            "Multi-section settings with grouped headings.",
            "Checkout forms paired with KeyboardAvoidingView.",
            "Horizontal chip filters with horizontal ScrollView.",
          ],
        },
        {
          type: "heading",
          text: "Common mistakes",
        },
        {
          type: "list",
          items: [
            "Nesting ScrollViews with conflicting orientations without locked heights.",
            "Forgetting keyboardShouldPersistTaps on forms (taps dismissed keyboard only).",
            "Using ScrollView for log screens that grow without bound.",
          ],
        },
        {
          type: "heading",
          text: "Best practices",
        },
        {
          type: "list",
          items: [
            "Wrap keyboard-heavy screens in KeyboardAvoidingView with Platform-specific behavior.",
            "Use contentContainerStyle flexGrow: 1 to center short forms vertically.",
            "Throttle onScroll if driving animations to avoid frame drops.",
          ],
        },
        {
          type: "code",
          fileName: "SettingsScroll.js",
          language: "javascript",
          code: `import React from "react";
import {
  ScrollView,
  Text,
  View,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
} from "react-native";

export function SettingsScreen({ sections }) {
  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        {sections.map((section) => (
          <View key={section.id} style={styles.section}>
            <Text style={styles.heading}>{section.title}</Text>
            {section.items.map((item) => (
              <Text key={item.id} style={styles.item}>
                {item.label}
              </Text>
            ))}
          </View>
        ))}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  content: { padding: 16, gap: 24 },
  section: { gap: 8 },
  heading: {
    fontSize: 13,
    fontWeight: "700",
    color: "#666",
    textTransform: "uppercase",
  },
  item: { fontSize: 16, paddingVertical: 10 },
});`,
          explain:
            "Moderate-sized mapped sections are fine in ScrollView; swap to SectionList if sections become dynamic and very large.",
        },
        {
          type: "heading",
          text: "Edit and Patch user screens",
        },
        {
          type: "paragraph",
          text: "Edit and Patch forms are good ScrollView use cases: a short vertical form with TextInput fields, keyboard handling, and a submit button. Place both files under src/screens and register them in AppNavigator as EditUser and PatchUser.",
        },
        {
          type: "diagram",
          kind: "folder-tree",
          title: "Screen files under src/screens",
          nodes: [
            { kind: "folder", label: "src/", level: 0 },
            { kind: "folder", label: "screens/", level: 1 },
            {
              kind: "file",
              label: "EditUserScreen.js",
              level: 2,
              note: "PUT — replace name and avatar",
            },
            {
              kind: "file",
              label: "PatchUserScreen.js",
              level: 2,
              note: "PATCH — send only changed fields",
            },
          ],
          caption:
            "Both screens wrap their form in ScrollView with keyboardShouldPersistTaps=\"handled\".",
        },
        {
          type: "subheading",
          text: "src/screens/EditUserScreen.js",
        },
        {
          type: "paragraph",
          text: "Copy this file into src/screens/EditUserScreen.js. It receives the user from route.params and calls updateUser (PUT).",
        },
        {
          type: "code",
          fileName: "src/screens/EditUserScreen.js",
          language: "javascript",
          code: editUserScreenSource,
          explain:
            "Use the Copy button to paste this file unchanged into your project.",
        },
        {
          type: "subheading",
          text: "src/screens/PatchUserScreen.js",
        },
        {
          type: "paragraph",
          text: "Copy this file into src/screens/PatchUserScreen.js. It builds an updatedFields object with only values that changed, then calls patchUser (PATCH).",
        },
        {
          type: "code",
          fileName: "src/screens/PatchUserScreen.js",
          language: "javascript",
          code: patchUserScreenSource,
          explain:
            "Use the Copy button to paste this file unchanged into your project.",
        },
        {
          type: "table",
          headers: ["Screen", "HTTP helper", "Behavior"],
          rows: [
            ["EditUserScreen", "updateUser (PUT)", "Replaces both name and avatar"],
            [
              "PatchUserScreen",
              "patchUser (PATCH)",
              "Sends only fields the user changed",
            ],
          ],
        },
        {
          type: "callout",
          tone: "info",
          title: "Wire-up reminder",
          text: "Navigate with navigation.navigate('EditUser', { user }) or navigation.navigate('PatchUser', { user }). After success, both screens call navigation.goBack(); HomeScreen reloads via useFocusEffect.",
        },
        {
          type: "related",
          links: [
            { label: "FlatList", href: "/docs/react-native/flatlist" },
            { label: "TextInput", href: "/docs/react-native/textinput" },
            { label: "Image and ImageBackground", href: "/docs/react-native/image" },
            { label: "API integration overview", href: "/docs/react-native/api" },
          ],
        },
      ],
    },
    {
      slug: "flatlist",
      title: "FlatList and SectionList",
      description:
        "Virtualized lists, sectioned data, keys, empty states, and pull-to-refresh.",
      keywords: ["FlatList", "SectionList", "virtualization", "RefreshControl"],
      content: [
        {
          type: "heading",
          text: "Introduction",
        },
        {
          type: "paragraph",
          text: "FlatList renders only rows near the viewport, recycling native views as users scroll. SectionList adds titled sections—ideal for address books and settings grouped by category. Both are the standard solution for feeds, inboxes, and catalogs.",
        },
        {
          type: "heading",
          text: "How it works",
        },
        {
          type: "paragraph",
          text: "You supply data (array for FlatList, sections array for SectionList), keyExtractor for stable keys, and renderItem to map each row. The list measures optional header/footer components separately. onEndReached loads more when the user nears the bottom.",
        },
        {
          type: "diagram",
          kind: "lifecycle",
          title: "Row lifecycle (conceptual)",
          items: [
            "Row enters window",
            "renderItem mounts",
            "User scrolls away",
            "Native view recycled",
            "New data bound to cell",
          ],
        },
        {
          type: "subheading",
          text: "FlatList props (selected)",
        },
        {
          type: "table",
          headers: ["Prop", "Description"],
          rows: [
            ["data", "Read-only array of row items"],
            ["renderItem", "({ item, index }) => React element"],
            ["keyExtractor", "(item) => string — must be stable across reorder"],
            ["ListHeaderComponent", "Component or element above rows"],
            ["ListEmptyComponent", "Shown when data.length === 0"],
            ["ItemSeparatorComponent", "Between rows"],
            ["onEndReached", "Infinite scroll handler"],
            ["refreshControl", "Pull-to-refresh element"],
          ],
        },
        {
          type: "subheading",
          text: "SectionList props (selected)",
        },
        {
          type: "table",
          headers: ["Prop", "Description"],
          rows: [
            ["sections", "{ title, data: [] }[]"],
            ["renderItem", "Renders row in section.data"],
            ["renderSectionHeader", "({ section }) => header element"],
            ["stickySectionHeadersEnabled", "Pin headers while scrolling"],
            ["SectionSeparatorComponent", "Between sections"],
          ],
        },
        {
          type: "heading",
          text: "Real-world use cases",
        },
        {
          type: "list",
          items: [
            "Social feeds with pull-to-refresh and infinite pagination.",
            "Chat threads with inverted FlatList (maintainScrollAtEnd patterns).",
            "Settings with SectionList sticky headers per group.",
          ],
        },
        {
          type: "heading",
          text: "Common mistakes",
        },
        {
          type: "list",
          items: [
            "Using array index as key when rows insert or sort.",
            "Inline anonymous renderItem on every parent render without useCallback.",
            "Wrapping FlatList in ScrollView with the same orientation.",
          ],
        },
        {
          type: "heading",
          text: "Best practices",
        },
        {
          type: "list",
          items: [
            "Memoize row components with React.memo when rows are complex.",
            "Provide getItemLayout when row height is fixed for faster scroll.",
            "Use RefreshControl with refreshing boolean tied to real network state.",
          ],
        },
        {
          type: "code",
          fileName: "PostsFlatList.js",
          language: "javascript",
          code: `import React, { useCallback, useState } from "react";
import {
  FlatList,
  RefreshControl,
  Text,
  View,
  StyleSheet,
} from "react-native";

export function PostsList({ posts, loadPosts, onSelect }) {
  const [refreshing, setRefreshing] = useState(false);

  const renderItem = useCallback(
    ({ item }) => (
      <View style={styles.row}>
        <Text style={styles.title} onPress={() => onSelect(item.id)}>
          {item.title}
        </Text>
        <Text style={styles.body} numberOfLines={2}>
          {item.body}
        </Text>
      </View>
    ),
    [onSelect]
  );

  const refresh = useCallback(async () => {
    setRefreshing(true);
    try {
      await loadPosts();
    } finally {
      setRefreshing(false);
    }
  }, [loadPosts]);

  return (
    <FlatList
      data={posts}
      keyExtractor={(item) => String(item.id)}
      renderItem={renderItem}
      contentContainerStyle={styles.list}
      ItemSeparatorComponent={() => <View style={styles.separator} />}
      ListEmptyComponent={<Text style={styles.empty}>No posts yet.</Text>}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={refresh} />
      }
    />
  );
}

const styles = StyleSheet.create({
  list: { padding: 16 },
  row: { paddingVertical: 12 },
  title: { fontSize: 16, fontWeight: "600", marginBottom: 4 },
  body: { color: "#444" },
  separator: { height: StyleSheet.hairlineWidth, backgroundColor: "#ddd" },
  empty: { textAlign: "center", marginTop: 48, color: "#666" },
});`,
          explain:
            "RefreshControl pairs with FlatList refreshControl prop. keyExtractor uses business ids, not indexes.",
        },
        {
          type: "callout",
          tone: "info",
          text: "On iOS, tintColor styles the RefreshControl spinner; on Android, use the colors array for Material styling.",
        },
        {
          type: "related",
          links: [{ label: "ScrollView", href: "/docs/react-native/scrollview" }],
        },
      ],
    },
    {
      slug: "textinput",
      title: "TextInput",
      description:
        "Controlled inputs, keyboards, secure entry, focus, and validation UX.",
      keywords: ["TextInput", "keyboardType", "controlled"],
      content: [
        {
          type: "heading",
          text: "Introduction",
        },
        {
          type: "paragraph",
          text: "TextInput is the native text field primitive. It supports one-line and multiline modes, platform keyboards tuned via keyboardType, and secure entry for passwords. Like web inputs, controlled usage with value and onChangeText keeps React state authoritative.",
        },
        {
          type: "heading",
          text: "How it works",
        },
        {
          type: "paragraph",
          text: "Focus triggers the soft keyboard; onSubmitEditing fires when the user taps return. textContentType and autoComplete help iOS and Android password managers. Refs from useRef expose focus(), blur(), and clear() imperatively.",
        },
        {
          type: "table",
          headers: ["Prop", "Description"],
          rows: [
            ["value", "Controlled string value"],
            ["onChangeText", "(text) => void — primary change handler"],
            ["placeholder", "Hint text when empty"],
            ["keyboardType", "default | email-address | numeric | phone-pad | ..."],
            ["secureTextEntry", "Hide characters for passwords"],
            ["autoCapitalize", "none | sentences | words | characters"],
            ["multiline", "Allow height growth with multiple lines"],
            ["returnKeyType", "done | next | search | send — action key label"],
            ["onSubmitEditing", "Fires on action key press"],
          ],
        },
        {
          type: "heading",
          text: "Real-world use cases",
        },
        {
          type: "list",
          items: [
            "Email and password auth with keyboardType and textContentType tuned per field.",
            "Search bars with returnKeyType search triggering API queries.",
            "OTP boxes using maxLength and controlled digit filtering.",
          ],
        },
        {
          type: "heading",
          text: "Common mistakes",
        },
        {
          type: "list",
          items: [
            "Mixing defaultValue with value (switching controlled modes).",
            "Validating only on submit while border never shows error state on blur.",
            "Forgetting autoCapitalize='none' on email fields.",
          ],
        },
        {
          type: "heading",
          text: "Best practices",
        },
        {
          type: "list",
          items: [
            "Lift form state up or use a form library for multi-field validation.",
            "Wire returnKeyType next to focus the following field via refs.",
            "On Android, set importantForAutofill for better credential autofill.",
          ],
        },
        {
          type: "code",
          fileName: "EmailField.js",
          language: "javascript",
          code: `import React, { useState } from "react";
import { View, Text, TextInput, StyleSheet } from "react-native";

export function EmailField({ value, onChangeText, error }) {
  const [focused, setFocused] = useState(false);

  return (
    <View style={styles.wrap}>
      <Text style={styles.label}>Email</Text>
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder="you@company.com"
        autoCapitalize="none"
        keyboardType="email-address"
        textContentType="emailAddress"
        autoComplete="email"
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        style={[
          styles.input,
          focused && styles.inputFocused,
          error && styles.inputError,
        ]}
      />
      {error ? <Text style={styles.error}>{error}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: 6 },
  label: { fontSize: 14, fontWeight: "600" },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 12,
    fontSize: 16,
  },
  inputFocused: { borderColor: "#111" },
  inputError: { borderColor: "#b00020" },
  error: { color: "#b00020", fontSize: 13 },
});`,
          explain:
            "Visual focus and error states are ordinary style arrays; TextInput does not ship a built-in labeled field component.",
        },
        {
          type: "related",
          links: [{ label: "ScrollView", href: "/docs/react-native/scrollview" }],
        },
      ],
    },
    {
      slug: "pressable",
      title: "TouchableOpacity and Pressable",
      description:
        "Touch feedback, ripples, hit slop, disabled states, and migration from legacy touchables.",
      keywords: ["Pressable", "TouchableOpacity", "onPress", "ripple"],
      content: [
        {
          type: "heading",
          text: "Introduction",
        },
        {
          type: "paragraph",
          text: "Pressable is the modern primitive for taps and long presses. It exposes pressed state to style functions and supports Android ripple. TouchableOpacity remains common in older codebases—it fades opacity on press—but new work should prefer Pressable for flexibility and future API alignment.",
        },
        {
          type: "heading",
          text: "How it works",
        },
        {
          type: "paragraph",
          text: "Gesture responders on the native view detect presses. disabled short-circuits handlers. hitSlop expands the touch target without changing layout. Press events include nativeEvent coordinates for advanced cases.",
        },
        {
          type: "table",
          headers: ["Prop", "Pressable", "TouchableOpacity"],
          rows: [
            ["onPress", "Yes", "Yes"],
            ["style as function", "({ pressed }) => [...]", "No (use activeOpacity)"],
            ["android_ripple", "Native ripple config", "Not supported"],
            ["hitSlop", "Insets object", "Supported"],
            ["delayLongPress", "Configurable", "Limited"],
          ],
        },
        {
          type: "heading",
          text: "Real-world use cases",
        },
        {
          type: "list",
          items: [
            "Primary buttons with pressed opacity and disabled styling.",
            "List rows where only part of the row navigates (nested Pressables need care).",
            "Icon buttons with expanded hitSlop for 44pt minimum targets.",
          ],
        },
        {
          type: "heading",
          text: "Common mistakes",
        },
        {
          type: "list",
          items: [
            "Nesting multiple pressables without pointerEvents tuning (accidental double fires).",
            "Using TouchableWithoutFeedback for buttons with no visible feedback.",
            "Forgetting accessibilityRole='button' on custom Pressable surfaces.",
          ],
        },
        {
          type: "heading",
          text: "Best practices",
        },
        {
          type: "list",
          items: [
            "Prefer Pressable for new components; wrap legacy TouchableOpacity gradually.",
            "Use hitSlop on toolbar icons; keep minimum touch targets near 44×44 dp/pt.",
            "Debounce rapid onPress only when business logic requires—not by default.",
          ],
        },
        {
          type: "code",
          fileName: "PrimaryButton.js",
          language: "javascript",
          code: `import React from "react";
import { Pressable, Text, StyleSheet, Platform } from "react-native";

export function PrimaryButton({ title, onPress, disabled }) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      android_ripple={{ color: "rgba(255,255,255,0.25)" }}
      hitSlop={8}
      style={({ pressed }) => [
        styles.button,
        disabled && styles.buttonDisabled,
        pressed && !disabled && styles.buttonPressed,
      ]}
    >
      <Text style={styles.label}>{title}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: "#111",
    paddingVertical: Platform.select({ ios: 14, android: 12 }),
    paddingHorizontal: 20,
    borderRadius: 10,
    alignItems: "center",
  },
  buttonPressed: { opacity: 0.85 },
  buttonDisabled: { opacity: 0.5 },
  label: { color: "#fff", fontWeight: "700", fontSize: 16 },
});`,
          explain:
            "style callback receives pressed so feedback does not require separate animation libraries for simple cases.",
        },
        {
          type: "related",
          links: [{ label: "View and Text", href: "/docs/react-native/view-text" }],
        },
      ],
    },
    {
      slug: "stylesheet",
      title: "StyleSheet",
      description:
        "Registering styles, performance, arrays, hairline borders, and theming hooks.",
      keywords: ["StyleSheet", "styles", "create"],
      content: [
        {
          type: "heading",
          text: "Introduction",
        },
        {
          type: "paragraph",
          text: "Styles in React Native are JavaScript objects, not CSS files. StyleSheet.create registers objects with an ID so native can send numeric references across the bridge efficiently. You can still pass plain objects inline, but shared styles belong in create.",
        },
        {
          type: "heading",
          text: "How it works",
        },
        {
          type: "paragraph",
          text: "Valid keys mirror a subset of CSS—flexbox, colors, transforms—with camelCase names. Style arrays merge in order; later entries override earlier ones. Platform.select and conditional spreads handle per-OS tweaks without duplicating entire sheets.",
        },
        {
          type: "table",
          headers: ["API", "Purpose"],
          rows: [
            ["StyleSheet.create({})", "Define named style objects"],
            ["StyleSheet.compose(a, b)", "Merge two styles with null safety"],
            ["StyleSheet.flatten([a,b])", "Resolve array to one object (debug)"],
            ["StyleSheet.hairlineWidth", "Thinnest physical border width"],
            ["StyleSheet.absoluteFillObject", "position absolute fill parent"],
          ],
        },
        {
          type: "heading",
          text: "Real-world use cases",
        },
        {
          type: "list",
          items: [
            "Design tokens mapped to create once in theme.js.",
            "Pressed/disabled variants composed with arrays on Pressable.",
            "Hairline separators between list rows.",
          ],
        },
        {
          type: "heading",
          text: "Common mistakes",
        },
        {
          type: "list",
          items: [
            "Using unsupported CSS (display: grid, vw units) without polyfills.",
            "Creating new style objects inline on every render for heavy lists.",
            "Expecting percentage margins everywhere—support differs by property.",
          ],
        },
        {
          type: "heading",
          text: "Best practices",
        },
        {
          type: "list",
          items: [
            "Colocate StyleSheet at file bottom; export shared tokens from one module.",
            "Use gap and padding for spacing instead of margin hacks when possible.",
            "Document theme colors as constants, not magic hex sprinkled in screens.",
          ],
        },
        {
          type: "code",
          fileName: "styles-pattern.js",
          language: "javascript",
          code: `import { StyleSheet, Platform } from "react-native";

export const colors = {
  text: "#111",
  muted: "#555",
  border: "#ddd",
  danger: "#b00020",
};

export const shared = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#f6f6f6" },
  card: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 16,
    ...Platform.select({
      ios: { shadowOpacity: 0.08, shadowRadius: 8, shadowOffset: { width: 0, height: 2 } },
      android: { elevation: 2 },
    }),
  },
  hairline: { borderBottomWidth: StyleSheet.hairlineWidth, borderColor: colors.border },
});`,
          explain:
            "Platform.select keeps elevation vs shadow differences in one place. hairlineWidth tracks device pixel density.",
        },
        {
          type: "related",
          links: [{ label: "Flexbox", href: "/docs/react-native/flexbox" }],
        },
      ],
    },
    {
      slug: "flexbox",
      title: "Flexbox layout",
      description:
        "Default column flex, alignment, flex growth, gaps, and RN-specific layout mental model.",
      keywords: ["flexbox", "flex", "alignItems", "justifyContent"],
      content: [
        {
          type: "heading",
          text: "Introduction",
        },
        {
          type: "paragraph",
          text: "React Native layout is flexbox-only: every View defaults to flexDirection column and alignItems stretch. There is no block/inline flow like the web. Mastering flex direction, flex grow/shrink, and alignment props is the fastest path to predictable screens.",
        },
        {
          type: "heading",
          text: "How it works",
        },
        {
          type: "paragraph",
          text: "Yoga computes layout on the native side from the style tree. Parents pass available space to children; flex: 1 tells a child to consume remaining space along the main axis. alignSelf overrides one child's cross-axis alignment.",
        },
        {
          type: "diagram",
          kind: "compare-labels",
          title: "Main vs cross axis",
          items: [
            {
              label: "flexDirection: column (default)",
              text: "Main axis is vertical — justifyContent stacks children top to bottom; alignItems aligns horizontally.",
            },
            {
              label: "flexDirection: row",
              text: "Main axis is horizontal — justifyContent distributes left to right; alignItems aligns vertically.",
            },
          ],
        },
        {
          type: "table",
          headers: ["Property", "Effect"],
          rows: [
            ["flex", "Shorthand flexGrow (and default shrink/basis)"],
            ["flexDirection", "row | column — main axis direction"],
            ["justifyContent", "Align along main axis (center, space-between, ...)"],
            ["alignItems", "Align along cross axis for all children"],
            ["alignSelf", "Override cross alignment for one child"],
            ["flexWrap", "wrap rows/columns when children overflow"],
            ["gap", "Spacing between flex children (modern RN)"],
          ],
        },
        {
          type: "callout",
          tone: "info",
          text: "flex defaults to column in RN. Use flexDirection: 'row' for toolbars and list rows.",
        },
        {
          type: "heading",
          text: "Real-world use cases",
        },
        {
          type: "list",
          items: [
            "Sticky footers: column screen with flex: 1 body and bottom action bar.",
            "Centered empty states: flex 1 + justifyContent center + alignItems center.",
            "Equal-width tabs: row children each with flex: 1.",
          ],
        },
        {
          type: "heading",
          text: "Common mistakes",
        },
        {
          type: "list",
          items: [
            "Using height: '100%' without parent height defined.",
            "Expecting margin: auto to center like the web (limited support).",
            "Putting flex: 1 on every nested View causing collapsed scroll areas.",
          ],
        },
        {
          type: "heading",
          text: "Best practices",
        },
        {
          type: "list",
          items: [
            "Sketch main/cross axis before coding complex screens.",
            "Prefer gap over spacer Views for consistent rhythm.",
            "Use flexShrink: 1 on Text inside rows so long labels ellipsize instead of overflowing.",
          ],
        },
        {
          type: "related",
          links: [
            { label: "Dimensions", href: "/docs/react-native/dimensions" },
            { label: "View and Text", href: "/docs/react-native/view-text" },
          ],
        },
      ],
    },
    {
      slug: "dimensions",
      title: "Dimensions and responsive layouts",
      description:
        "Screen size, orientation, pixel density, percentage widths, and hooks for breakpoints.",
      keywords: ["Dimensions", "PixelRatio", "responsive", "useWindowDimensions"],
      content: [
        {
          type: "heading",
          text: "Introduction",
        },
        {
          type: "paragraph",
          text: "Mobile screens vary in width, notch insets, and density. Dimensions and useWindowDimensions expose viewport size; PixelRatio translates between density-independent pixels and physical pixels. Responsive RN apps combine flex with occasional breakpoint checks—not desktop CSS grids.",
        },
        {
          type: "heading",
          text: "How it works",
        },
        {
          type: "paragraph",
          text: "Dimensions.get('window') returns width/height in dp/pt at launch; listen to 'change' events on orientation or split-screen updates. useWindowDimensions re-renders when the window changes, which is safer in function components than manual listeners.",
        },
        {
          type: "table",
          headers: ["API", "Use"],
          rows: [
            ["Dimensions.get('window' | 'screen')", "Static read of viewport or full screen"],
            ["Dimensions.addEventListener('change', ...)", "Respond to rotation / resize"],
            ["useWindowDimensions()", "Hook returning { width, height, scale, fontScale }"],
            ["PixelRatio.get()", "Device density scale factor"],
            ["PixelRatio.roundToNearestPixel(n)", "Crisp borders on odd densities"],
          ],
        },
        {
          type: "heading",
          text: "Real-world use cases",
        },
        {
          type: "list",
          items: [
            "Two-column master-detail when width exceeds a tablet breakpoint.",
            "Scaling custom charts based on width minus horizontal padding.",
            "Choosing number of grid columns in a product gallery.",
          ],
        },
        {
          type: "heading",
          text: "Common mistakes",
        },
        {
          type: "list",
          items: [
            "Hard-coding iPhone SE widths that break on foldables and tablets.",
            "Using screen dimensions for safe padding ignoring insets.",
            "Listening to Dimensions in every leaf component instead of context.",
          ],
        },
        {
          type: "heading",
          text: "Best practices",
        },
        {
          type: "list",
          items: [
            "Default to flex; reach for breakpoints only when layout truly forks.",
            "Store breakpoint constants in one module; test rotation on real hardware.",
            "Combine with safe area insets for full-bleed backgrounds.",
          ],
        },
        {
          type: "code",
          fileName: "ResponsiveColumns.js",
          language: "javascript",
          code: `import React from "react";
import { View, useWindowDimensions, StyleSheet } from "react-native";

const TABLET_MIN = 768;

export function ResponsiveGrid({ children }) {
  const { width } = useWindowDimensions();
  const columns = width >= TABLET_MIN ? 3 : 2;
  const itemWidth = (width - 32 - (columns - 1) * 12) / columns;

  return (
    <View style={styles.wrap}>
      {React.Children.map(children, (child) => (
        <View style={[styles.item, { width: itemWidth }]}>{child}</View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
    padding: 16,
  },
  item: {},
});`,
          explain:
            "useWindowDimensions triggers re-layout on rotation; itemWidth is derived rather than hard-coded per device name.",
        },
        {
          type: "related",
          links: [{ label: "Safe areas", href: "/docs/react-native/safe-area" }],
        },
      ],
    },
    {
      slug: "safe-area",
      title: "Safe areas",
      description:
        "Notches, status bars, home indicators, and SafeAreaProvider patterns.",
      keywords: ["safe area", "notch", "SafeAreaView", "insets"],
      content: [
        {
          type: "heading",
          text: "Introduction",
        },
        {
          type: "paragraph",
          text: "Modern phones reserve space for cameras, status bars, and gesture bars. Content drawn edge-to-edge under those regions is hard to read and hard to tap. Safe area handling adds padding so interactive UI sits in the unobstructed rectangle.",
        },
        {
          type: "heading",
          text: "How it works",
        },
        {
          type: "paragraph",
          text: "react-native-safe-area-context measures insets via native APIs and exposes SafeAreaProvider, SafeAreaView, and useSafeAreaInsets. The legacy SafeAreaView from react-native only targets iOS 11+ notches and is insufficient for Android gesture navigation alone.",
        },
        {
          type: "diagram",
          kind: "flow",
          title: "Typical setup",
          steps: [
            "Wrap the app root in SafeAreaProvider.",
            "Read insets with useSafeAreaInsets or SafeAreaView edges prop.",
            "Apply paddingTop/Bottom to screens or headers as needed.",
            "Pair StatusBar with barStyle for contrast on colored headers.",
          ],
        },
        {
          type: "table",
          headers: ["Tool", "Role"],
          rows: [
            ["SafeAreaProvider", "Context root measuring insets"],
            ["SafeAreaView", "Applies padding for chosen edges"],
            ["useSafeAreaInsets()", "Hook for manual padding (tabs, modals)"],
            ["edges prop", "Limit which sides receive inset padding"],
            ["StatusBar", "Control light/dark status bar content"],
          ],
        },
        {
          type: "heading",
          text: "Real-world use cases",
        },
        {
          type: "list",
          items: [
            "Full-bleed photos with floating back button inset from the top.",
            "Bottom sheets clearing the home indicator.",
            "Landscape video with horizontal insets on curved displays.",
          ],
        },
        {
          type: "heading",
          text: "Common mistakes",
        },
        {
          type: "list",
          items: [
            "Double-padding by nesting SafeAreaView on every screen inside a padded navigator.",
            "Ignoring bottom inset on Android 3-button vs gesture modes.",
            "Hard-coding paddingTop: 44 instead of dynamic insets.",
          ],
        },
        {
          type: "heading",
          text: "Best practices",
        },
        {
          type: "list",
          items: [
            "Let the navigation library own header safe areas when possible.",
            "Use edges={['top','left','right']} on modals that should extend to bottom.",
            "Test on a notched iPhone and a gesture Android device.",
          ],
        },
        {
          type: "related",
          links: [{ label: "Introduction", href: "/docs/react-native" }],
        },
      ],
    },
    {
      slug: "platform",
      title: "Platform-specific code",
      description:
        "Platform.OS, Select, native file extensions, and when to fork implementations.",
      keywords: ["Platform", "Platform.select", "ios", "android"],
      content: [
        {
          type: "heading",
          text: "Introduction",
        },
        {
          type: "paragraph",
          text: "React Native targets multiple operating systems from one project. Most UI should stay shared; platform-specific code handles design guidelines, permissions, and APIs that differ between iOS and Android.",
        },
        {
          type: "heading",
          text: "How it works",
        },
        {
          type: "paragraph",
          text: "Platform.OS is 'ios' or 'android' at runtime. Platform.select chooses values or functions per OS. Bundler resolution picks Component.ios.js vs Component.android.js when you split files. Native modules may expose entirely different method signatures—wrap them behind your own JS API.",
        },
        {
          type: "table",
          headers: ["Technique", "When to use"],
          rows: [
            ["Platform.select({ ios, android, default })", "Small style or behavior differences"],
            ["Platform.OS === 'ios' branch", "Single conditional in component body"],
            ["*.ios.js / *.android.js", "Larger divergent implementations"],
            ["Native modules", "Hardware/OS services without JS equivalent"],
          ],
        },
        {
          type: "heading",
          text: "Real-world use cases",
        },
        {
          type: "list",
          items: [
            "KeyboardAvoidingView behavior padding on iOS only.",
            "Shadow on iOS vs elevation on Android in shared StyleSheet.",
            "Apple Sign In button only rendered on iOS.",
          ],
        },
        {
          type: "heading",
          text: "Common mistakes",
        },
        {
          type: "list",
          items: [
            "Sprinkling Platform.OS across dozens of files instead of a platform module.",
            "Importing NativeModules in shared code without lazy loading (startup cost).",
            "Assuming feature parity when only one platform implements a native module.",
          ],
        },
        {
          type: "heading",
          text: "Best practices",
        },
        {
          type: "list",
          items: [
            "Hide platform forks behind named functions (getKeyboardBehavior()).",
            "Document unsupported platforms with graceful fallbacks.",
            "Keep parity tests on both CI simulators/emulators.",
          ],
        },
        {
          type: "code",
          fileName: "platform-shadow.js",
          language: "javascript",
          code: `import { Platform, StyleSheet } from "react-native";

export const cardShadow = Platform.select({
  ios: {
    shadowColor: "#000",
    shadowOpacity: 0.12,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
  },
  android: { elevation: 3 },
  default: {},
});

export const styles = StyleSheet.create({
  card: { backgroundColor: "#fff", borderRadius: 12, padding: 16, ...cardShadow },
});`,
          explain:
            "Centralizing Platform.select keeps presentation components free of OS switches.",
        },
        {
          type: "related",
          links: [{ label: "StyleSheet", href: "/docs/react-native/stylesheet" }],
        },
      ],
    },
    {
      slug: "navigation",
      title: "Navigation overview",
      description:
        "Stacks, tabs, deep linking concepts, and how navigation fits the RN architecture.",
      keywords: ["navigation", "react navigation", "stack", "tabs"],
      content: [
        {
          type: "heading",
          text: "Introduction",
        },
        {
          type: "paragraph",
          text: "Core React Native does not ship a router. React Navigation is the de facto library: native-stack for push/pop transitions, bottom tabs for primary sections, and nested navigators for real apps. Navigation state lives in JavaScript and drives which screen components mount.",
        },
        {
          type: "heading",
          text: "How it works",
        },
        {
          type: "paragraph",
          text: "A container holds navigation state (routes, index). Navigators render the active screen and provide hooks like useNavigation and useRoute. Params pass serializable data between screens. Native stack uses platform transitions where configured.",
        },
        {
          type: "diagram",
          kind: "tree",
          title: "Common navigator tree",
          nodes: [
            { kind: "root", label: "NavigationContainer", level: 0 },
            { kind: "tabs", label: "BottomTabNavigator", level: 1 },
            { kind: "stack", label: "NativeStack per tab", level: 2 },
            { kind: "screen", label: "Home, Details, Settings screens", level: 3 },
          ],
        },
        {
          type: "table",
          headers: ["Pattern", "Library building block", "Typical use"],
          rows: [
            ["Push details", "Native stack push", "Drill into item"],
            ["Auth gate", "Conditional navigators", "Signed-in vs signed-out trees"],
            ["Modal flow", "presentation: 'modal'", "Short tasks above stack"],
            ["Tabs", "BottomTabNavigator", "Primary app sections"],
            ["Deep link", "linking config on container", "Open specific screen from URL"],
          ],
        },
        {
          type: "heading",
          text: "Real-world use cases",
        },
        {
          type: "list",
          items: [
            "E-commerce: tabs for Home/Cart/Profile with stack per catalog.",
            "Onboarding wizards as a stack with guarded back navigation.",
            "Universal links opening order status from email.",
          ],
        },
        {
          type: "heading",
          text: "Common mistakes",
        },
        {
          type: "list",
          items: [
            "Passing non-serializable data (class instances) in route params.",
            "Mounting heavy screens in all tabs instead of lazy tab mounting.",
            "Mixing Modal for every subflow instead of stack screens.",
          ],
        },
        {
          type: "heading",
          text: "Best practices",
        },
        {
          type: "list",
          items: [
            "Type routes with TypeScript param lists when using TS.",
            "Reset navigation state on logout to prevent back to authenticated screens.",
            "Colocate screen options (titles, header buttons) with screen components.",
          ],
        },
        {
          type: "related",
          links: [
            { label: "State management", href: "/docs/react-native/state" },
            { label: "Safe areas", href: "/docs/react-native/safe-area" },
          ],
        },
      ],
    },
    {
      slug: "state",
      title: "State management overview",
      description:
        "Local state, context, server cache libraries, and what belongs where in RN apps.",
      keywords: ["state", "context", "redux", "tanstack query"],
      content: [
        {
          type: "heading",
          text: "Introduction",
        },
        {
          type: "paragraph",
          text: "React Native apps use the same state models as React on the web: component useState for UI-local data, Context for dependency-light sharing, and dedicated libraries when many screens read/write shared or server-backed data.",
        },
        {
          type: "heading",
          text: "How it works",
        },
        {
          type: "paragraph",
          text: "State updates schedule re-renders; native views update only where props changed. Server state libraries (TanStack Query, RTK Query) cache fetch results, dedupe requests, and expose loading/error flags. Global client stores (Zustand, Redux) help when unrelated screens must react to the same client-only data.",
        },
        {
          type: "diagram",
          kind: "compare-labels",
          title: "Choosing a layer",
          items: [
            {
              label: "Component state",
              text: "Form field focus, toggles, sheet visibility—data owned by one screen.",
            },
            {
              label: "Server cache",
              text: "API lists and detail payloads with staleness, retries, and background refresh.",
            },
            {
              label: "Global client store",
              text: "Auth session, theme, feature flags consumed across navigators.",
            },
          ],
        },
        {
          type: "heading",
          text: "Real-world use cases",
        },
        {
          type: "list",
          items: [
            "Cart badge count in global store while product pages stay lean.",
            "Infinite feed backed by query cache with pull-to-refresh invalidation.",
            "Authentication context wrapping NavigationContainer trees.",
          ],
        },
        {
          type: "heading",
          text: "Common mistakes",
        },
        {
          type: "list",
          items: [
            "Duplicating API data in global store and query cache.",
            "Storing navigation history manually instead of using the navigator.",
            "Mutating nested state objects without producing new references.",
          ],
        },
        {
          type: "heading",
          text: "Best practices",
        },
        {
          type: "list",
          items: [
            "Start with useState and lift state; add libraries when pain is measured.",
            "Keep derived data as selectors or useMemo, not duplicated state fields.",
            "Persist auth tokens with secure storage, not AsyncStorage alone.",
          ],
        },
        {
          type: "related",
          links: [
            { label: "API integration", href: "/docs/react-native/api" },
            { label: "Storage", href: "/docs/react-native/storage" },
          ],
        },
      ],
    },
    {
      slug: "api",
      title: "API integration overview",
      description:
        "fetch, errors, auth headers, loading UI, and networking constraints on mobile.",
      keywords: ["fetch", "api", "network", "axios"],
      content: [
        {
          type: "heading",
          text: "Introduction",
        },
        {
          type: "paragraph",
          text: "Mobile apps call HTTPS APIs like any client. Differences matter: spotty connectivity, background limitations, certificate pinning requirements, and stricter main-thread expectations for UI feedback while requests run.",
        },
        {
          type: "heading",
          text: "How it works",
        },
        {
          type: "paragraph",
          text: "fetch returns a Promise; parse JSON in a second step and handle non-2xx explicitly. Attach Authorization headers from secure storage. Use AbortController to cancel in-flight requests when screens unmount or search text changes.",
        },
        {
          type: "ordered-list",
          items: [
            "Build request with method, headers, body.",
            "await fetch(url, options) inside try/catch.",
            "Check response.ok; parse JSON or text deliberately.",
            "Map errors to user-visible messages and retry policy.",
            "Update list/detail state or query cache on success.",
          ],
        },
        {
          type: "table",
          headers: ["Concern", "RN consideration"],
          rows: [
            ["Cleartext HTTP", "Blocked by default on Android 9+; use HTTPS"],
            ["Timeouts", "fetch has no default timeout—wrap with AbortSignal"],
            ["Uploads", "FormData supports file URIs from image pickers"],
            ["Offline", "Detect NetInfo; queue or show offline UI"],
          ],
        },
        {
          type: "heading",
          text: "Real-world use cases",
        },
        {
          type: "list",
          items: [
            "Paginated FlatList fed by REST with onEndReached.",
            "OAuth token refresh interceptors in a shared api client module.",
            "GraphQL with a single endpoint and typed operations.",
          ],
        },
        {
          type: "heading",
          text: "Common mistakes",
        },
        {
          type: "list",
          items: [
            "Assuming failed fetch throws (network errors yes; 404 often resolves ok:false).",
            "Logging sensitive tokens in Metro console during development.",
            "Starting requests in render instead of useEffect or event handlers.",
          ],
        },
        {
          type: "heading",
          text: "Best practices",
        },
        {
          type: "list",
          items: [
            "Centralize base URL and auth injection in one api.ts module.",
            "Surface loading and error in UI with ActivityIndicator and retry actions.",
            "Use a server cache library for deduped list/detail fetching.",
          ],
        },
        {
          type: "code",
          fileName: "api-client.js",
          language: "javascript",
          code: `const API_BASE = "https://api.example.com";

export async function apiGet(path, token, signal) {
  const response = await fetch(\`\${API_BASE}\${path}\`, {
    headers: {
      Accept: "application/json",
      Authorization: token ? \`Bearer \${token}\` : "",
    },
    signal,
  });

  if (!response.ok) {
    const message = await response.text();
    throw new Error(message || \`HTTP \${response.status}\`);
  }

  return response.json();
}`,
          explain:
            "Template literals build URLs and auth headers; callers pass AbortSignal from useEffect cleanup to avoid setState after unmount.",
        },
        {
          type: "related",
          links: [{ label: "FlatList", href: "/docs/react-native/flatlist" }],
        },
      ],
    },
    {
      slug: "storage",
      title: "Storage",
      description:
        "AsyncStorage, secure storage, MMKV alternatives, and what not to persist.",
      keywords: ["AsyncStorage", "storage", "persist", "secure"],
      content: [
        {
          type: "heading",
          text: "Introduction",
        },
        {
          type: "paragraph",
          text: "Client-side storage keeps preferences, drafts, and cache entries across app launches. React Native does not include a SQL database in core; most apps use key-value stores and dedicated secure enclaves for secrets.",
        },
        {
          type: "heading",
          text: "How it works",
        },
        {
          type: "paragraph",
          text: "@react-native-async-storage/async-storage persists string keys to native storage asynchronously—never block the UI thread waiting on disk. Values must be serialized (JSON.stringify). For tokens and credentials, use Keychain/Keystore wrappers (expo-secure-store, react-native-keychain).",
        },
        {
          type: "table",
          headers: ["Store", "Data type", "Notes"],
          rows: [
            ["AsyncStorage", "String key/value", "Large blobs slow; not encrypted"],
            ["Secure storage", "Small secrets", "OS-backed encryption"],
            ["MMKV / SQLite libs", "Performance / relational", "Community packages"],
            ["FileSystem", "Media, exports", "Paths differ by platform"],
          ],
        },
        {
          type: "heading",
          text: "Real-world use cases",
        },
        {
          type: "list",
          items: [
            "Onboarding completed flag gating first-launch carousel.",
            "Cached JSON catalog for offline browsing with TTL in metadata key.",
            "Refresh token in secure storage; public prefs in AsyncStorage.",
          ],
        },
        {
          type: "heading",
          text: "Common mistakes",
        },
        {
          type: "list",
          items: [
            "Storing JWT or PII unencrypted in AsyncStorage.",
            "Assuming AsyncStorage is synchronous (always await).",
            "Writing huge objects on every keystroke without debouncing.",
          ],
        },
        {
          type: "heading",
          text: "Best practices",
        },
        {
          type: "list",
          items: [
            "Version persisted schema and migrate keys on app upgrade.",
            "Clear storage on logout for user-scoped caches.",
            "Measure size; prune old cache entries periodically.",
          ],
        },
        {
          type: "code",
          fileName: "persist-settings.js",
          language: "javascript",
          code: `import AsyncStorage from "@react-native-async-storage/async-storage";

const KEY = "settings:v1";

export async function loadSettings() {
  const raw = await AsyncStorage.getItem(KEY);
  return raw ? JSON.parse(raw) : { theme: "system", notifications: true };
}

export async function saveSettings(next) {
  await AsyncStorage.setItem(KEY, JSON.stringify(next));
}`,
          explain:
            "Version the key suffix (v1) so you can migrate without corrupting prior installs.",
        },
        {
          type: "related",
          links: [{ label: "State management", href: "/docs/react-native/state" }],
        },
      ],
    },
    {
      slug: "debugging",
      title: "Debugging and performance",
      description:
        "DevTools, redboxes, Flipper, profiling lists, and JS thread hygiene.",
      keywords: ["debugging", "performance", "hermes", "flipper"],
      content: [
        {
          type: "heading",
          text: "Introduction",
        },
        {
          type: "paragraph",
          text: "Shipping smooth RN apps requires reading errors from Metro, symbolicating native crashes, and measuring frame drops on devices. Performance work targets the JavaScript thread (re-renders, heavy logic) and the UI thread (overdraw, expensive shadows, large images).",
        },
        {
          type: "heading",
          text: "How it works",
        },
        {
          type: "paragraph",
          text: "Development builds connect to Metro for fast refresh. React Native DevTools and Chrome-compatible debugging inspect components and profile renders. Release builds strip dev hooks and use Hermes bytecode for faster startup.",
        },
        {
          type: "diagram",
          kind: "flow",
          title: "Debug workflow",
          steps: [
            "Reproduce on device or emulator with dev menu open.",
            "Read Metro redbox stack; fix JS exceptions first.",
            "Use Performance monitor (FPS) while scrolling lists.",
            "Profile with React DevTools why-did-you-render patterns.",
            "Symbolicate native crashes from Xcode / Android Studio logs.",
          ],
        },
        {
          type: "subheading",
          text: "ActivityIndicator patterns",
        },
        {
          type: "paragraph",
          text: "ActivityIndicator shows indeterminate progress while async work runs. Pair with explicit error UI instead of infinite spinners when requests fail.",
        },
        {
          type: "table",
          headers: ["Prop", "Description"],
          rows: [
            ["animating", "Boolean — pause spinner when false"],
            ["size", "'small' | 'large' or number"],
            ["color", "Tint color of the spinner"],
            ["hidesWhenStopped", "iOS: hide when animating false"],
          ],
        },
        {
          type: "heading",
          text: "Real-world use cases",
        },
        {
          type: "list",
          items: [
            "LoadingGate component wrapping screens until first fetch completes.",
            "Investigating FlatList jank by memoizing rows and fixing keyExtractor.",
            "Reducing TTI by deferring non-critical imports after first paint.",
          ],
        },
        {
          type: "heading",
          text: "Common mistakes",
        },
        {
          type: "list",
          items: [
            "Profiling only on simulators with uncapped CPU.",
            "Leaving console.log in tight scroll handlers.",
            "Animating width/height instead of transform for 60fps motion.",
          ],
        },
        {
          type: "heading",
          text: "Best practices",
        },
        {
          type: "list",
          items: [
            "Use React.memo / useCallback on list rows when profiling proves needed.",
            "Prefer transform and opacity for animations (native driver capable).",
            "Test release builds before signing off performance.",
          ],
        },
        {
          type: "code",
          fileName: "LoadingGate.js",
          language: "javascript",
          code: `import React from "react";
import { ActivityIndicator, View, Text, StyleSheet } from "react-native";

export function LoadingGate({ loading, error, children }) {
  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#111" />
        <Text style={styles.hint}>Loading…</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.center}>
        <Text style={styles.error}>{error}</Text>
      </View>
    );
  }

  return children;
}

const styles = StyleSheet.create({
  center: { flex: 1, justifyContent: "center", alignItems: "center", gap: 12 },
  hint: { color: "#666" },
  error: { color: "#b00020", paddingHorizontal: 24, textAlign: "center" },
});`,
          explain:
            "Early return patterns keep screen components from mounting heavy trees before data is ready.",
        },
        {
          type: "related",
          links: [
            { label: "Architecture", href: "/docs/react-native/architecture" },
            { label: "FlatList", href: "/docs/react-native/flatlist" },
          ],
        },
      ],
    },
  ],
};