(()=>{"use strict";(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,39692,a=>{var b=a.i(43476),c=a.i(71645),d=a.i(18566),e=a.i(93583),f=a.i(66595),g=a.i(63676),h=a.i(15730),i=a.i(56420);let j={name:"moon",size:24,node:[["path",{d:"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401",key:"kfwtm"}]]};j.node;let k=(0,i.f)(j),l={name:"sun",size:24,node:[["circle",{cx:"12",cy:"12",r:"4",key:"4exip2"}],["path",{d:"M12 2v2",key:"tus03m"}],["path",{d:"M12 20v2",key:"1lh1kg"}],["path",{d:"m4.93 4.93 1.41 1.41",key:"149t6j"}],["path",{d:"m17.66 17.66 1.41 1.41",key:"ptbguv"}],["path",{d:"M2 12h2",key:"1t8f8n"}],["path",{d:"M20 12h2",key:"1q8mjw"}],["path",{d:"m6.34 17.66-1.41 1.41",key:"1m8zz5"}],["path",{d:"m19.07 4.93-1.41 1.41",key:"1shlcs"}]]};l.node;let m=(0,i.f)(l);var n=a.i(10494);function o(){let{theme:a,toggleTheme:c,ready:d}=(0,n.useTheme)(),e=!!d&&"dark"===a;return(0,b.jsx)("button",{type:"button",onClick:c,className:"nb-btn nb-btn-cyan h-10 w-10","aria-label":e?"Switch to light theme":"Switch to dark theme",children:e?(0,b.jsx)(m,{className:"h-4 w-4"}):(0,b.jsx)(k,{className:"h-4 w-4"})})}let p=[{label:"Home",href:"/",section:"home"},{label:"React Native",href:"/docs/react-native",section:"react-native"},{label:"React",href:"/docs/react-fundamentals",section:"react-fundamentals"},{label:"JavaScript",href:"/docs/javascript",section:"javascript"},{label:"CSS",href:"/docs/css",section:"css"},{label:"Hooks",href:"/docs/hooks",section:"hooks"},{label:"API Reference",href:"/docs/api-reference",section:"api-reference"},{label:"Developer Q&A",href:"/docs/developer-qa",section:"developer-qa"},{label:"Practical Examples",href:"/examples",section:"examples"}],q="masudfcs1",r={name:"RN Docs",shortName:"RN Docs",title:"RN Docs — React Native Developer Documentation",description:"React Native developer documentation: components, hooks, APIs, React, JavaScript, CSS, and practical references.",githubRepo:q,githubUrl:`https://github.com/${q}`,githubPagesRepoName:q.split("/")[1],siteUrl:`https://${q.split("/")[0]}.github.io/${q.split("/")[1]}`};function s({className:a="h-4 w-4"}){return(0,b.jsx)("svg",{viewBox:"0 0 24 24","aria-hidden":"true",className:a,fill:"currentColor",children:(0,b.jsx)("path",{d:"M12 .5a12 12 0 0 0-3.79 23.4c.6.11.82-.26.82-.58v-2.02c-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.33-1.76-1.33-1.76-1.09-.74.08-.73.08-.73 1.2.08 1.84 1.24 1.84 1.24 1.07 1.83 2.8 1.3 3.49.99.11-.78.42-1.3.76-1.6-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.12-.3-.54-1.52.12-3.17 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.65.24 2.87.12 3.17.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.62-5.49 5.92.43.37.81 1.1.81 2.22v3.29c0 .32.22.7.83.58A12 12 0 0 0 12 .5Z"})})}function t({onOpenSearch:a}){var i;let j=(i=(0,d.usePathname)())&&"/"!==i?i.startsWith("/examples")?"examples":i.startsWith("/docs/react-native")?"react-native":i.startsWith("/docs/javascript")?"javascript":i.startsWith("/docs/react-fundamentals")?"react-fundamentals":i.startsWith("/docs/hooks")?"hooks":i.startsWith("/docs/css")?"css":i.startsWith("/docs/api-reference")?"api-reference":i.startsWith("/docs/developer-qa")?"developer-qa":null:"home",[k,l]=(0,c.useState)(!1);return(0,b.jsxs)("header",{className:"sticky top-0 z-40 border-b-2 border-border bg-nav-bg",children:[(0,b.jsxs)("div",{className:"nb-shell nb-pad flex h-16 items-center gap-2 sm:gap-3",children:[(0,b.jsx)("button",{type:"button",className:"nb-btn nb-mobile-only h-10 w-10 shrink-0",onClick:()=>l(a=>!a),"aria-label":k?"Close navigation":"Open navigation","aria-expanded":k,children:k?(0,b.jsx)(g.X,{className:"h-4 w-4"}):(0,b.jsx)(e.f,{className:"h-4 w-4"})}),(0,b.jsx)(h.default,{href:"/",className:"nb-display nb-fill-solid shrink-0 border-2 border-border px-3 py-1.5 text-sm font-bold tracking-tight shadow-[3px_3px_0_var(--border)]",children:"RN Docs"}),(0,b.jsx)("nav",{className:"nb-desktop-nav nb-nav-scroll min-w-0 flex-1 items-center gap-1","aria-label":"Primary",children:p.map(a=>{let c=j===a.section;return(0,b.jsx)(h.default,{href:a.href,className:`nb-nav-link shrink-0 whitespace-nowrap ${c?"nb-nav-link-active":""}`,children:a.label},a.href)})}),(0,b.jsxs)("div",{className:"ml-auto flex shrink-0 items-center gap-2",children:[(0,b.jsxs)("button",{type:"button",onClick:a,className:"nb-btn px-3 py-2 text-sm",children:[(0,b.jsx)(f.f,{className:"h-4 w-4"}),(0,b.jsx)("span",{className:"hidden sm:inline",children:"Search"}),(0,b.jsx)("span",{className:"nb-kbd hidden xl:inline",children:"Ctrl K"})]}),(0,b.jsx)("a",{href:r.githubUrl,target:"_blank",rel:"noopener noreferrer",className:"nb-btn h-10 w-10","aria-label":"Open project source repository on GitHub",title:"Source repository",children:(0,b.jsx)(s,{className:"h-4 w-4"})}),(0,b.jsx)(o,{})]})]}),k?(0,b.jsx)("div",{className:"nb-mobile-only border-t-2 border-border bg-surface px-4 py-3",children:(0,b.jsxs)("div",{className:"flex w-full flex-col gap-2",children:[p.map(a=>{let c=j===a.section;return(0,b.jsx)(h.default,{href:a.href,onClick:()=>l(!1),className:`nb-sidebar-link ${c?"nb-sidebar-link-active":""}`,children:a.label},a.href)}),(0,b.jsxs)("a",{href:r.githubUrl,target:"_blank",rel:"noopener noreferrer",className:"nb-sidebar-link inline-flex items-center gap-2",onClick:()=>l(!1),children:[(0,b.jsx)(s,{className:"h-4 w-4"}),"Source repository"]})]})}):null]})}let u={name:"file-code-corner",size:24,node:[["path",{d:"M4 12.15V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.706.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2h-3.35",key:"1wthlu"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5",key:"wfsgrz"}],["path",{d:"m5 16-3 3 3 3",key:"331omg"}],["path",{d:"m9 22 3-3-3-3",key:"lsp7cz"}]],aliases:["file-code-2"]};u.node;let v=(0,i.f)(u),w={name:"book-open",size:24,node:[["path",{d:"M12 5v16",key:"1f6ucr"}],["path",{d:"M20.001 19A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2z",key:"1hjely"}]]};w.node;let x=(0,i.f)(w),y={name:"code-xml",size:24,node:[["path",{d:"m18 16 4-4-4-4",key:"1inbqp"}],["path",{d:"m6 8-4 4 4 4",key:"15zrgr"}],["path",{d:"m14.5 4-5 16",key:"e7oirm"}]],aliases:["code-2"]};y.node;let z=(0,i.f)(y);var A=a.i(80983);let B=[{slug:"react-native",title:"React Native",description:"Theory-first guide to building native mobile UIs with React: architecture, core components, layout, platform APIs, navigation, data, and performance.",pages:[{slug:"index",title:"Introduction to React Native",description:"What React Native is, how it maps React to native UI, and how the runtime is organized.",keywords:["react native","introduction","native","javascript","architecture"],content:[{type:"heading",text:"Introduction"},{type:"paragraph",text:"React Native is a framework for building mobile applications using React and JavaScript (or TypeScript). Instead of rendering to the DOM like React on the web, your components describe a tree of native views—UIView on iOS and Android View widgets—that the host operating system draws and interacts with."},{type:"paragraph",text:"You keep one codebase for business logic and much of the UI layer, while still reaching platform-specific behavior when you need it. The mental model matches React: declarative UI, components, props, and state—but the primitives are mobile-focused (View, Text, Image) rather than HTML elements."},{type:"list",items:["Learn once, write anywhere: shared React patterns across iOS and Android.","Native rendering: primitives map to real native controls, not a WebView shell.","Incremental adoption: expose native modules and embed RN in existing apps.","Fast iteration: Metro bundler and hot reloading speed up development."]},{type:"heading",text:"How it works"},{type:"paragraph",text:"Your JavaScript bundle runs inside a JavaScript engine on the device (Hermes is common on modern apps). React reconciles your component tree and issues update instructions to the native side. Layout runs through Yoga (flexbox). Touch events and lifecycle flow back into JavaScript so you can respond in event handlers and hooks."},{type:"paragraph",text:"Historically, most cross-language traffic went through an asynchronous bridge that serialized commands as JSON. The New Architecture (Fabric renderer, TurboModules, JSI) reduces copying and enables synchronous native calls where safe—lower latency and a clearer path for concurrent React features. You can still ship apps without deep knowledge of either stack; the public component APIs stay familiar."},{type:"diagram",kind:"flow",title:"From JS component to pixels",steps:["You render <View> / <Text> and pass styles as props.","React reconciles the tree and commits UI changes.","The native renderer creates or updates native views.","Yoga computes flex layout; the OS composites the frame.","Touch and system events invoke your onPress / callbacks in JS."]},{type:"diagram",kind:"compare-labels",title:"Bridge vs New Architecture (conceptual)",items:[{label:"Classic bridge",text:"JS and native communicated asynchronously via queued JSON messages. Fine for many apps; overhead on chatty UI or heavy native modules."},{label:"New Architecture",text:"JSI exposes native objects to JS; Fabric lays out and paints with less indirection. TurboModules load native APIs on demand with stronger typing."}],caption:"Both aim to run your React tree on native views; migration is gradual and framework-supported."},{type:"heading",text:"What ships in the core"},{type:"table",headers:["Category","Examples","Role"],rows:[["Layout & display","View, Text, Image, ScrollView","Structure screens and content"],["Lists","FlatList, SectionList","Virtualized scrolling for large data"],["Input & gestures","TextInput, Pressable, TouchableOpacity","Forms and touch feedback"],["Feedback","Modal, ActivityIndicator, RefreshControl","Overlays, loading, pull-to-refresh"],["Platform","Platform, Dimensions, StyleSheet","OS differences and responsive layout"]]},{type:"heading",text:"Real-world use cases"},{type:"list",items:["Consumer apps with feed-based UIs and authenticated API backends.","Internal field tools that need camera, GPS, or Bluetooth via native modules.","Brownfield apps adding a React Native screen inside existing Swift/Kotlin shells.","Cross-platform MVPs where speed to market matters more than pixel-perfect platform chrome."]},{type:"heading",text:"Common mistakes"},{type:"list",items:["Treating React Native like the web (divs, CSS files, unparsed HTML in Text).","Putting hundreds of rows inside ScrollView instead of FlatList.","Running heavy work on the JS thread during scroll or animations.","Ignoring safe areas and platform status bar insets on notched devices."]},{type:"heading",text:"Best practices"},{type:"list",items:["Enable Hermes and the New Architecture when your template and libraries support them.","Split screens into small components; colocate styles with StyleSheet.create.","Prefer community-maintained libraries (navigation, safe area) that match RN versions.","Profile on real devices early—simulators hide GPU and bridge costs."]},{type:"code",fileName:"BasicScreen.js",language:"javascript",code:`import React from "react";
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
});`,explain:"A minimal screen uses SafeAreaView (from safe-area-context) for notches, View for layout, and Text for all readable strings. Styles are plain objects registered once via StyleSheet."},{type:"heading",text:"Installation and setup"},{type:"paragraph",text:"The steps below create a React Native CLI project, run it on Android, and install the core navigation packages most screens need. Replace MyApp with your own project name. Run these commands in a terminal from the folder where you want the project created."},{type:"subheading",text:"Create a React Native CLI project"},{type:"paragraph",text:"Use the React Native Community CLI to scaffold a new native project. This generates the Android and iOS folders plus a Metro-ready JavaScript entry point."},{type:"code",fileName:"create-project.sh",language:"bash",code:"npx @react-native-community/cli@latest init MyApp",explain:"npx downloads the CLI without a global install. MyApp becomes the project folder and the default app name. Change MyApp to your product name before you run the command."},{type:"subheading",text:"Run the project on Android"},{type:"paragraph",text:"After the scaffold finishes, move into the project directory, start an Android emulator or connect a device with USB debugging, then build and launch the app."},{type:"code",fileName:"run-android.sh",language:"bash",code:`cd MyApp
npx react-native run-android`,explain:"run-android builds the native Android app and installs it on the emulator or device. Keep Metro running so JavaScript changes reload. For iOS on macOS, use npx react-native run-ios after CocoaPods install."},{type:"subheading",text:"Install required navigation packages"},{type:"paragraph",text:"Most production apps use React Navigation with a native stack. Install the navigation library, the native-stack navigator, and the peer dependencies that power screens and safe areas."},{type:"code",fileName:"install-navigation.sh",language:"bash",code:"npm install @react-navigation/native @react-navigation/native-stack react-native-screens react-native-safe-area-context",explain:"Installs four packages together: the navigation core, native stack navigator, native screen primitives, and safe-area insets. After install, rebuild the native app (npx react-native run-android) so react-native-screens and safe-area-context link correctly."},{type:"table",headers:["Package","Purpose"],rows:[["@react-navigation/native","Core navigation container and shared APIs"],["@react-navigation/native-stack","Native stack navigator for screen transitions"],["react-native-screens","Native screen containers used by the stack"],["react-native-safe-area-context","Safe area insets for notches and system bars"]]},{type:"callout",tone:"info",title:"After installing native modules",text:"Because react-native-screens and react-native-safe-area-context include native code, restart Metro with a clean cache if needed (npx react-native start --reset-cache) and rebuild the app. Wrap your root tree in NavigationContainer and SafeAreaProvider before navigating."},{type:"related",links:[{label:"Architecture",href:"/docs/react-native/architecture"},{label:"Components overview",href:"/docs/react-native/components"},{label:"Navigation overview",href:"/docs/react-native/navigation"},{label:"Flexbox layout",href:"/docs/react-native/flexbox"}]}]},{slug:"architecture",title:"React Native architecture",description:"Threads, renderers, native modules, Metro, and how the New Architecture changes the pipeline.",keywords:["architecture","fabric","hermes","metro","turbo modules","jsi"],content:[{type:"heading",text:"Introduction"},{type:"paragraph",text:"A React Native app is a native application whose UI is driven by a JavaScript bundle. Understanding where JavaScript runs, how updates reach native views, and how you call into platform APIs helps you debug jank, crashes at the native boundary, and startup time issues."},{type:"heading",text:"How it works"},{type:"paragraph",text:"At runtime you typically have a UI thread (native layout and drawing), a JavaScript thread (your React code and business logic), and often a background thread for layout in the New Architecture. Metro packages your modules for development and release; Hermes (or another engine) executes the bundle."},{type:"diagram",kind:"tree",title:"Major layers",nodes:[{kind:"app",label:"Your React components & hooks",level:0},{kind:"react",label:"React reconciler",level:1},{kind:"renderer",label:"Renderer (Fabric / legacy)",level:2},{kind:"native",label:"Native views & modules (iOS / Android)",level:3}]},{type:"subheading",text:"Native modules and TurboModules"},{type:"paragraph",text:"When JavaScript needs camera, Keychain, or a custom SDK, it calls a native module. Classic modules were looked up at startup. TurboModules load lazily and can use JSI for direct method invocation, which reduces bridge traffic for frequently used APIs."},{type:"subheading",text:"Fabric renderer"},{type:"paragraph",text:"Fabric is React Native's modern rendering system. It understands React 18 concurrent features better and computes layout on the C++ side with clearer synchronization rules. Shadow nodes represent the layout tree; host views are the platform widgets users see."},{type:"table",headers:["Concept","Responsibility","You interact via"],rows:[["Metro","Bundle JS, asset resolution, dev server","npx react-native start"],["Hermes","Bytecode, faster startup","android/gradle & ios Pod config"],["Fabric","Commit UI updates to native","<View>, <Text>, etc."],["TurboModule","Native capability surface","import from 'react-native' or packages"],["Yoga","Flexbox layout engine","style prop on views"]]},{type:"heading",text:"Real-world use cases"},{type:"list",items:["Writing a custom native module when no library exposes a device API.","Tuning startup by deferring non-critical TurboModule init.","Diagnosing 'Unable to load script' or redbox errors at the JS/native boundary."]},{type:"heading",text:"Common mistakes"},{type:"list",items:["Blocking the JS thread with synchronous loops during animations.","Assuming web React DOM behavior (portals, div focus) exists on native.","Mixing incompatible library versions across RN, React, and navigation."]},{type:"heading",text:"Best practices"},{type:"list",items:["Align React, React Native, and navigation package versions with the upgrade helper.","Use Flipper / React Native DevTools and native logs together for crashes.","Prefer well-maintained modules with New Architecture support when starting new work."]},{type:"heading",text:"Recommended project folder structure"},{type:"paragraph",text:"Beyond the JS engine and native renderer, your app also needs a clear source layout. A common React Native CLI pattern keeps App.js at the project root as the entry point, then places all feature code under src/. Navigation lives in one place, screens own UI flows, and shared logic sits in hooks, utils, and components."},{type:"paragraph",text:"The diagram below is a reference architecture for navigation-driven apps (for example a user CRUD flow). App.js wires SafeAreaProvider and NavigationContainer, then renders AppNavigator from src/navigation. That navigator registers each screen from src/screens."},{type:"diagram",kind:"folder-tree",title:"Project folder structure",nodes:[{kind:"root",label:"MyApp/",level:0,note:"project root"},{kind:"file",label:"App.js",level:1,note:"entry — connects to AppNavigator"},{kind:"folder",label:"src/",level:1,note:"all application source"},{kind:"folder",label:"navigation/",level:2},{kind:"file",label:"AppNavigator.js",level:3,note:"stack routes & screen mapping"},{kind:"folder",label:"screens/",level:2},{kind:"file",label:"HomeScreen.js",level:3,note:"list / dashboard"},{kind:"file",label:"CreateUserScreen.js",level:3,note:"create operation"},{kind:"file",label:"EditUserScreen.js",level:3,note:"update / PUT"},{kind:"file",label:"PatchUserScreen.js",level:3,note:"partial update / PATCH"},{kind:"file",label:"DeleteUserScreen.js",level:3,note:"delete confirmation"},{kind:"folder",label:"components/",level:2,note:"reusable UI pieces"},{kind:"file",label:"UserCard.js",level:3},{kind:"file",label:"PrimaryButton.js",level:3},{kind:"folder",label:"hooks/",level:2,note:"shared React hooks"},{kind:"file",label:"useUsers.js",level:3},{kind:"folder",label:"utils/",level:2,note:"helpers & API helpers"},{kind:"file",label:"api.js",level:3},{kind:"file",label:"validators.js",level:3}],caption:"Keep screens focused on UI and navigation params. Put fetch logic in utils or hooks, and register every screen once inside AppNavigator.js."},{type:"diagram",kind:"flow",title:"How navigation connects these folders",steps:["App.js wraps the tree (SafeAreaProvider, NavigationContainer).","App.js renders AppNavigator from src/navigation/AppNavigator.js.","AppNavigator registers Home, CreateUser, EditUser, PatchUser, DeleteUser.","Each route points at a file in src/screens/ (for example HomeScreen.js).","Screens call shared hooks, utils, and components as needed."]},{type:"table",headers:["Path","Responsibility"],rows:[["App.js","App entry; mounts providers and AppNavigator"],["src/navigation/AppNavigator.js","Defines the stack and maps route names to screens"],["src/screens/*.js","One screen file per route / user operation"],["src/components/","Reusable presentational pieces used by multiple screens"],["src/hooks/","Reusable stateful logic (for example fetching users)"],["src/utils/","API helpers, validation, and pure utilities"]]},{type:"callout",tone:"info",title:"Navigation architecture tip",text:"Name screens after the user job (CreateUserScreen, PatchUserScreen) rather than after HTTP verbs alone. Keep route names in AppNavigator aligned with those files so the folder tree stays easy to scan."},{type:"related",links:[{label:"Navigation overview",href:"/docs/react-native/navigation"},{label:"Debugging & performance",href:"/docs/react-native/debugging"},{label:"Platform-specific code",href:"/docs/react-native/platform"}]}]},{slug:"components",title:"Components overview",description:"Core primitives, composition rules, and how RN components differ from the web.",keywords:["components","primitives","composition","Modal"],content:[{type:"heading",text:"Introduction"},{type:"paragraph",text:"React Native components are React components backed by native implementations. There is no DOM: layout containers are View, all visible strings live in Text, and images use Image. You compose these primitives into screens the same way you compose HTML on the web—but nesting and styling rules differ."},{type:"heading",text:"How it works"},{type:"paragraph",text:"Each core component forwards props to native code. Style props merge into a single style object processed by Yoga. Event props (onPress, onChangeText) register native gesture or keyboard listeners that call your JavaScript callbacks."},{type:"diagram",kind:"tree",title:"Typical screen tree",nodes:[{kind:"screen",label:"SafeAreaView / root View",level:0},{kind:"layout",label:"Header row (flexDirection: row)",level:1},{kind:"media",label:"Image avatar",level:2},{kind:"text",label:"Text title & subtitle",level:2},{kind:"list",label:"FlatList body",level:1},{kind:"overlay",label:"Modal (conditional)",level:1}]},{type:"subheading",text:"Modal"},{type:"paragraph",text:"Modal presents a separate native window above your app—ideal for confirmations, filters, or short flows. Control visibility with the visible prop and handle Android back with onRequestClose."},{type:"table",headers:["Component","Purpose","Key props"],rows:[["View","Layout container","style, pointerEvents, testID"],["Text","Readable strings","style, numberOfLines, selectable"],["Image","Bitmap / asset","source, style, resizeMode"],["ScrollView","Non-virtualized scroll","contentContainerStyle, keyboardShouldPersistTaps"],["FlatList","Virtualized list","data, renderItem, keyExtractor"],["TextInput","Text entry","value, onChangeText, keyboardType"],["Pressable","Touchable surface","onPress, style (function), android_ripple"],["Modal","Overlay","visible, animationType, transparent"],["ActivityIndicator","Spinner","animating, size, color"]]},{type:"heading",text:"Real-world use cases"},{type:"list",items:["Product catalog cards built from View + Image + Text + Pressable.","Confirm delete flows with Modal instead of navigation stack pushes.","Loading gates wrapping screens with ActivityIndicator while fetching."]},{type:"heading",text:"Common mistakes"},{type:"list",items:["Rendering raw strings outside Text (runtime error on native).","Using Modal for every drawer—consider dedicated navigation patterns.","Nesting VirtualizedLists inside ScrollView without care (scroll conflicts)."]},{type:"heading",text:"Best practices"},{type:"list",items:["Name components by UI role (OrderRow, EmptyState), not by primitive.","Extract repeated style tokens into StyleSheet objects or theme files.","Use testID on critical controls for Detox and accessibility audits."]},{type:"code",fileName:"ConfirmModal.js",language:"javascript",code:`import React from "react";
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
});`,explain:"Modal blocks interaction with the screen below until dismissed. transparent with a semi-opaque backdrop is a common pattern for dialogs."},{type:"heading",text:"Connecting App.js to navigation"},{type:"paragraph",text:"Components become useful when they live inside screens, and screens become useful when they are registered in a navigator. At the project root, App.js mounts providers and hands control to AppNavigator in src/navigation. The navigator’s first route is typically Home, which renders HomeScreen from src/screens."},{type:"diagram",kind:"flow",title:"Entry → navigator → home screen",steps:["App.js wraps the app with SafeAreaProvider and NavigationContainer.","App.js renders AppNavigator from src/navigation/AppNavigator.js.","AppNavigator registers the Home route pointing at HomeScreen.","HomeScreen composes View, Text, and other components for the UI."]},{type:"subheading",text:"App.js — project entry"},{type:"paragraph",text:"Place this file at the project root (next to package.json). It does not define routes itself; it only connects providers to AppNavigator."},{type:"code",fileName:"App.js",language:"javascript",code:`import React from "react";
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
}`,explain:"SafeAreaProvider supplies safe-area insets. NavigationContainer owns navigation state. AppNavigator (imported from src/navigation) owns the stack and the Home route."},{type:"subheading",text:"AppNavigator.js — stack and Home route"},{type:"paragraph",text:'Create src/navigation/AppNavigator.js. This file maps route names to screen components. initialRouteName="Home" opens HomeScreen when the app starts. You can register CreateUser, EditUser, and other screens the same way.'},{type:"code",fileName:"src/navigation/AppNavigator.js",language:"javascript",code:`import React from "react";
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
}`,explain:"Each Stack.Screen links a route name to a file under src/screens. Home is the landing screen. From HomeScreen you navigate with navigation.navigate('CreateUser') (and the other route names) when you add those screen files."},{type:"subheading",text:"HomeScreen.js — first screen using components"},{type:"paragraph",text:"Create src/screens/HomeScreen.js so the Home route has something to render. This screen uses core components (View, Text, Pressable) and can push other stack screens."},{type:"code",fileName:"src/screens/HomeScreen.js",language:"javascript",code:`import React from "react";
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
});`,explain:"HomeScreen receives navigation from the stack. Pressable buttons call navigation.navigate with the same route names registered in AppNavigator. Add matching screen files under src/screens for CreateUser, EditUser, PatchUser, and DeleteUser."},{type:"table",headers:["File","Role"],rows:[["App.js","Entry point — providers + AppNavigator"],["src/navigation/AppNavigator.js","Stack routes; Home opens first"],["src/screens/HomeScreen.js","Landing UI built from core components"]]},{type:"callout",tone:"info",title:"Copy and wire up",text:"Install @react-navigation/native, @react-navigation/native-stack, react-native-screens, and react-native-safe-area-context first (see Introduction → Installation and setup). Then paste these three files into the matching paths and rebuild the app."},{type:"related",links:[{label:"View and Text",href:"/docs/react-native/view-text"},{label:"Pressable",href:"/docs/react-native/pressable"},{label:"Navigation overview",href:"/docs/react-native/navigation"},{label:"Architecture",href:"/docs/react-native/architecture"}]}]},{slug:"view-text",title:"View and Text",description:"Layout containers, text rendering rules, nesting, and accessibility on native.",keywords:["View","Text","layout","nested text"],content:[{type:"heading",text:"Introduction"},{type:"paragraph",text:"View is the universal layout primitive—think div without HTML semantics. Text is the only component that may display user-visible characters; React Native enforces this at runtime. Together they form almost every screen structure."},{type:"heading",text:"How it works"},{type:"paragraph",text:"View maps to a native container that participates in flexbox. Text measures glyphs on the native text stack and supports nested styles (bold links inside paragraphs). Both accept style arrays merged left-to-right."},{type:"subheading",text:"View props (selected)"},{type:"table",headers:["Prop","Type","Description"],rows:[["style","StyleProp<ViewStyle>","Layout, colors, transforms, opacity"],["pointerEvents","'auto' | 'box-none' | 'none' | ...","Hit testing for overlays"],["accessible","boolean","Include in accessibility tree"],["accessibilityRole","string","Semantic role for screen readers"],["testID","string","Stable id for tests"],["onLayout","(event) => void","Fires when layout dimensions change"]]},{type:"subheading",text:"Text props (selected)"},{type:"table",headers:["Prop","Type","Description"],rows:[["style","StyleProp<TextStyle>","Typography and color"],["numberOfLines","number","Truncate with ellipsis"],["ellipsizeMode","head | middle | tail | clip","Truncation behavior"],["selectable","boolean","Allow copy selection where supported"],["onPress","() => void","Make text tappable"],["allowFontScaling","boolean","Respect user font size settings"]]},{type:"callout",tone:"warning",text:"Plain strings and numbers must be children of <Text>. Putting them directly inside <View> throws an error."},{type:"heading",text:"Real-world use cases"},{type:"list",items:["Card shells with View and typographic hierarchy with nested Text styles.","Touchable legal links using Text onPress inside a paragraph.","Measuring banner height with onLayout before scrolling content."]},{type:"heading",text:"Common mistakes"},{type:"list",items:["Using height on Text without width constraints and wondering why it clips.","Expecting CSS inheritance—only Text descendants inherit text styles.","Forgetting fontFamily on Android requires the font file linked in the project."]},{type:"heading",text:"Best practices"},{type:"list",items:["Wrap long copy in Text with numberOfLines only when truncation is intentional.","Use accessibilityRole and accessibilityLabel on interactive rows built from Views.","Prefer gap in modern RN versions for spacing between stacked Text lines."]},{type:"code",fileName:"ProfileHeader.js",language:"javascript",code:`import React from "react";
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
});`,explain:"View arranges the horizontal row; both name and bio are Text children. Image is a leaf native view with explicit dimensions."},{type:"heading",text:"API config and user service"},{type:"paragraph",text:"Screens built with View and Text often load remote data. Keep the API base URL in src/config/api.js and put all user CRUD fetch helpers in src/services/userservice.js. Screens then import the service functions and render results with View and Text."},{type:"diagram",kind:"folder-tree",title:"Where these files live under src",nodes:[{kind:"folder",label:"src/",level:0},{kind:"folder",label:"config/",level:1},{kind:"file",label:"api.js",level:2,note:"BASE_URL"},{kind:"folder",label:"services/",level:1},{kind:"file",label:"userservice.js",level:2,note:"get / create / update / patch / delete"}],caption:"Import BASE_URL from ../config/api inside the service. Screens import functions from ../services/userservice."},{type:"subheading",text:"src/config/api.js"},{type:"paragraph",text:"Create the config folder under src and add api.js with the MockAPI users endpoint."},{type:"code",fileName:"src/config/api.js",language:"javascript",code:`export const BASE_URL =
  'https://6b1f1c911cafc5cf6f038fc2.mockapi.io/api/v1/users';`,explain:"Copy this file as-is. All user requests in userservice.js build on this BASE_URL."},{type:"subheading",text:"src/services/userservice.js"},{type:"paragraph",text:"Create the services folder under src and add userservice.js. This file exposes getUsers, getUserById, createUser, updateUser, patchUser, and deleteUser using fetch."},{type:"code",fileName:"src/services/userservice.js",language:"javascript",code:`import {BASE_URL} from '../config/api';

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
    throw new Error(\`Failed to fetch users. Status: $\{response.status}\`);
  }

  return await response.json();
};

export const getUserById = async id => {
  const response = await fetch(\`$\{BASE_URL}/$\{id}\`);

  if (!response.ok) {
    throw new Error(\`Failed to fetch user. Status: $\{response.status}\`);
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
    throw new Error(\`Failed to create user. Status: $\{response.status}\`);
  }

  return await response.json();
};

export const updateUser = async (id, userData) => {
  const response = await fetch(\`$\{BASE_URL}/$\{id}\`, {
    method: 'PUT',
    headers: jsonHeaders,
    body: JSON.stringify(userData),
  });

  if (!response.ok) {
    throw new Error(\`Failed to update user. Status: $\{response.status}\`);
  }

  return await response.json();
};

export const patchUser = async (id, updatedFields) => {
  const response = await fetch(\`$\{BASE_URL}/$\{id}\`, {
    method: 'PATCH',
    headers: jsonHeaders,
    body: JSON.stringify(updatedFields),
  });

  if (!response.ok) {
    throw new Error(\`Failed to patch user. Status: $\{response.status}\`);
  }

  return await response.json();
};

export const deleteUser = async id => {
  const response = await fetch(\`$\{BASE_URL}/$\{id}\`, {
    method: 'DELETE',
  });

  if (!response.ok) {
    throw new Error(\`Failed to delete user. Status: $\{response.status}\`);
  }

  await parseJsonIfPresent(response);
  return true;
};`,explain:"Copy this file as-is into src/services/userservice.js. Use the Copy button on the code block to paste it into your project without changing the source."},{type:"table",headers:["Function","HTTP method","Purpose"],rows:[["getUsers","GET","Fetch all users"],["getUserById","GET","Fetch one user by id"],["createUser","POST","Create a user"],["updateUser","PUT","Replace a user"],["patchUser","PATCH","Update selected fields"],["deleteUser","DELETE","Remove a user"]]},{type:"callout",tone:"info",title:"Using these files with screens",text:"Import helpers such as getUsers from '../services/userservice' inside your screen components, then render names and fields with Text inside View containers."},{type:"related",links:[{label:"Flexbox",href:"/docs/react-native/flexbox"},{label:"Image",href:"/docs/react-native/image"},{label:"API integration overview",href:"/docs/react-native/api"},{label:"Fetch API",href:"/docs/api-reference/fetch"}]}]},{slug:"image",title:"Image and ImageBackground",description:"Local and remote images, sizing, caching, and backgrounds behind children.",keywords:["Image","ImageBackground","resizeMode","uri"],content:[{type:"heading",text:"Introduction"},{type:"paragraph",text:"Image displays bitmaps from bundled assets or network URLs. ImageBackground is a convenience wrapper that paints an image behind child layout—useful for hero sections and cards with overlays."},{type:"heading",text:"How it works"},{type:"paragraph",text:"The source prop accepts a require() for static files or { uri, headers?, width?, height? } for remote content. Until dimensions are known, the image may layout at 0×0 unless you set width/height or use aspectRatio. Native pipelines decode off the JS thread, but huge images still cost memory."},{type:"table",headers:["Prop","Applies to","Description"],rows:[["source","Image, ImageBackground","require('./x.png') or { uri: 'https://...' }"],["style","Both","Dimensions, borderRadius, tintColor"],["resizeMode","Both","cover | contain | stretch | repeat | center"],["defaultSource","Image","Placeholder while loading (iOS-oriented patterns)"],["onLoad","Both","Success callback with intrinsic size event"],["onError","Both","Network or decode failure"],["imageStyle","ImageBackground","Style applied to the image layer only"]]},{type:"heading",text:"Real-world use cases"},{type:"list",items:["Avatar circles with fixed width/height and borderRadius half of size.","Full-bleed headers with ImageBackground and a darkening overlay View.","CDN thumbnails with explicit size hints to reduce layout shift."]},{type:"heading",text:"Common mistakes"},{type:"list",items:["Omitting dimensions on remote images in lists (flicker and CLS-like jumps).","Using progressive JPEG without a placeholder color in style.","Assuming borderRadius clips children on ImageBackground without overflow: 'hidden' on wrapper."]},{type:"heading",text:"Best practices"},{type:"list",items:["Prefetch hero images with Image.prefetch when URLs are known early.","Ship @2x/@3x assets or vector where possible; avoid multi-megabyte PNGs.","For advanced caching and GIF/WebP, evaluate mature image libraries."]},{type:"code",fileName:"HeroBackground.js",language:"javascript",code:`import React from "react";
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
});`,explain:"imageStyle rounds only the bitmap; the scrim View provides readable contrast for Text on top of photos."},{type:"heading",text:"Home and Create User screens"},{type:"paragraph",text:"Put screen files under src/screens. HomeScreen lists users with avatar images (Image), search, pull-to-refresh, and actions. CreateUserScreen collects a name and avatar URL, then creates a user and returns to Home with a refresh flag."},{type:"diagram",kind:"folder-tree",title:"Screen files under src/screens",nodes:[{kind:"folder",label:"src/",level:0},{kind:"folder",label:"screens/",level:1},{kind:"file",label:"HomeScreen.js",level:2,note:"list, search, Image avatars"},{kind:"file",label:"CreateUserScreen.js",level:2,note:"create name + avatar URL"}],caption:"These screens import helpers from ../services/UserService and are registered in AppNavigator."},{type:"subheading",text:"src/screens/HomeScreen.js"},{type:"paragraph",text:"Copy this file into src/screens/HomeScreen.js. It uses Image for each user’s avatar URI and FlatList to render the cards."},{type:"code",fileName:"src/screens/HomeScreen.js",language:"javascript",code:"import React, {useState, useCallback} from 'react';\r\nimport {\r\n  View,\r\n  Text,\r\n  TextInput,\r\n  FlatList,\r\n  ActivityIndicator,\r\n  StyleSheet,\r\n  RefreshControl,\r\n  TouchableOpacity,\r\n  Image,\r\n  Alert,\r\n} from 'react-native';\r\nimport {useFocusEffect} from '@react-navigation/native';\r\n\r\nimport {getUsers, getUserById, deleteUser} from '../services/UserService';\r\n\r\nconst HomeScreen = ({navigation}) => {\r\n  const [users, setUsers] = useState([]);\r\n  const [displayedUsers, setDisplayedUsers] = useState([]);\r\n  const [loading, setLoading] = useState(true);\r\n  const [refreshing, setRefreshing] = useState(false);\r\n  const [error, setError] = useState('');\r\n  const [searchText, setSearchText] = useState('');\r\n  const [searchLoading, setSearchLoading] = useState(false);\r\n\r\n  const fetchUsers = useCallback(async () => {\r\n    try {\r\n      setError('');\r\n      const data = await getUsers();\r\n      setUsers(data);\r\n      setDisplayedUsers(data);\r\n      setSearchText('');\r\n    } catch (err) {\r\n      setError(err.message || 'Failed to fetch users');\r\n    } finally {\r\n      setLoading(false);\r\n      setRefreshing(false);\r\n    }\r\n  }, []);\r\n\r\n  useFocusEffect(\r\n    useCallback(() => {\r\n      fetchUsers();\r\n    }, [fetchUsers]),\r\n  );\r\n\r\n  const onRefresh = () => {\r\n    setRefreshing(true);\r\n    fetchUsers();\r\n  };\r\n\r\n  const onRetry = () => {\r\n    setLoading(true);\r\n    fetchUsers();\r\n  };\r\n\r\n  const handleSearchChange = text => {\r\n    setSearchText(text);\r\n    setError('');\r\n\r\n    if (!text.trim()) {\r\n      setDisplayedUsers(users);\r\n    }\r\n  };\r\n\r\n  const clearSearch = () => {\r\n    setSearchText('');\r\n    setError('');\r\n    setDisplayedUsers(users);\r\n  };\r\n\r\n  const handleSearch = async () => {\r\n    const query = searchText.trim();\r\n\r\n    if (!query) {\r\n      setDisplayedUsers(users);\r\n      return;\r\n    }\r\n\r\n    if (/^\\d+$/.test(query)) {\r\n      try {\r\n        setSearchLoading(true);\r\n        setError('');\r\n        const user = await getUserById(query);\r\n        setDisplayedUsers([user]);\r\n      } catch (err) {\r\n        setDisplayedUsers([]);\r\n        setError(err.message || 'User not found');\r\n        Alert.alert('Search Error', err.message || 'User not found');\r\n      } finally {\r\n        setSearchLoading(false);\r\n      }\r\n      return;\r\n    }\r\n\r\n    const filtered = users.filter(user =>\r\n      (user.name || '').toLowerCase().includes(query.toLowerCase()),\r\n    );\r\n    setDisplayedUsers(filtered);\r\n  };\r\n\r\n  const handleDelete = user => {\r\n    Alert.alert(\r\n      'Delete User',\r\n      `Are you sure you want to delete \"${user.name}\"?`,\r\n      [\r\n        {text: 'Cancel', style: 'cancel'},\r\n        {\r\n          text: 'Delete',\r\n          style: 'destructive',\r\n          onPress: async () => {\r\n            try {\r\n              await deleteUser(user.id);\r\n              Alert.alert('Success', 'User deleted successfully');\r\n              setLoading(true);\r\n              fetchUsers();\r\n            } catch (err) {\r\n              Alert.alert('Delete Error', err.message);\r\n            }\r\n          },\r\n        },\r\n      ],\r\n    );\r\n  };\r\n\r\n  const renderUser = ({item}) => (\r\n    <View style={styles.card}>\r\n      <View style={styles.cardHeader}>\r\n        <Image source={{uri: item.avatar}} style={styles.avatar} />\r\n        <View style={styles.cardInfo}>\r\n          <Text style={styles.label}>ID: {item.id}</Text>\r\n          <Text style={styles.name}>{item.name}</Text>\r\n        </View>\r\n      </View>\r\n\r\n      <View style={styles.actionRow}>\r\n        <TouchableOpacity\r\n          style={[styles.actionButton, styles.editButton]}\r\n          onPress={() => navigation.navigate('EditUser', {user: item})}>\r\n          <Text style={styles.actionText}>Edit</Text>\r\n        </TouchableOpacity>\r\n\r\n        <TouchableOpacity\r\n          style={[styles.actionButton, styles.patchButton]}\r\n          onPress={() => navigation.navigate('PatchUser', {user: item})}>\r\n          <Text style={styles.actionText}>PATCH</Text>\r\n        </TouchableOpacity>\r\n\r\n        <TouchableOpacity\r\n          style={[styles.actionButton, styles.deleteButton]}\r\n          onPress={() => handleDelete(item)}>\r\n          <Text style={styles.actionText}>Delete</Text>\r\n        </TouchableOpacity>\r\n      </View>\r\n    </View>\r\n  );\r\n\r\n  if (loading) {\r\n    return (\r\n      <View style={styles.center}>\r\n        <ActivityIndicator size=\"large\" color=\"#2563EB\" />\r\n        <Text style={styles.message}>Loading users...</Text>\r\n      </View>\r\n    );\r\n  }\r\n\r\n  if (error && users.length === 0) {\r\n    return (\r\n      <View style={styles.center}>\r\n        <Text style={styles.error}>{error}</Text>\r\n        <TouchableOpacity style={styles.retryButton} onPress={onRetry}>\r\n          <Text style={styles.retryButtonText}>Retry</Text>\r\n        </TouchableOpacity>\r\n      </View>\r\n    );\r\n  }\r\n\r\n  return (\r\n    <View style={styles.container}>\r\n      <FlatList\r\n        data={displayedUsers}\r\n        keyExtractor={item => item.id.toString()}\r\n        renderItem={renderUser}\r\n        keyboardShouldPersistTaps=\"handled\"\r\n        refreshControl={\r\n          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />\r\n        }\r\n        ListHeaderComponent={\r\n          <View>\r\n            <TouchableOpacity\r\n              style={styles.createButton}\r\n              onPress={() => navigation.navigate('CreateUser')}>\r\n              <Text style={styles.createButtonText}>+ Create User</Text>\r\n            </TouchableOpacity>\r\n\r\n            <Text style={styles.heading}>\r\n              Users ({displayedUsers.length})\r\n            </Text>\r\n\r\n            <Text style={styles.sectionTitle}>Search</Text>\r\n            <View style={styles.searchRow}>\r\n              <View style={styles.searchInputWrapper}>\r\n                <TextInput\r\n                  style={styles.searchInput}\r\n                  placeholder=\"Search by name or ID\"\r\n                  placeholderTextColor=\"#9CA3AF\"\r\n                  value={searchText}\r\n                  onChangeText={handleSearchChange}\r\n                  onSubmitEditing={handleSearch}\r\n                />\r\n                {!!searchText && (\r\n                  <TouchableOpacity\r\n                    style={styles.clearButton}\r\n                    onPress={clearSearch}\r\n                    hitSlop={{top: 8, bottom: 8, left: 8, right: 8}}>\r\n                    <Text style={styles.clearButtonText}>✕</Text>\r\n                  </TouchableOpacity>\r\n                )}\r\n              </View>\r\n              <TouchableOpacity\r\n                style={styles.searchButton}\r\n                onPress={handleSearch}\r\n                disabled={searchLoading}>\r\n                {searchLoading ? (\r\n                  <ActivityIndicator color=\"#FFFFFF\" />\r\n                ) : (\r\n                  <Text style={styles.actionText}>Search</Text>\r\n                )}\r\n              </TouchableOpacity>\r\n            </View>\r\n\r\n            {!!error && (\r\n              <View style={styles.errorContainer}>\r\n                <Text style={styles.error}>{error}</Text>\r\n                <TouchableOpacity onPress={onRetry}>\r\n                  <Text style={styles.retry}>Retry</Text>\r\n                </TouchableOpacity>\r\n              </View>\r\n            )}\r\n          </View>\r\n        }\r\n        ListEmptyComponent={\r\n          !error ? (\r\n            <Text style={styles.message}>No users available.</Text>\r\n          ) : null\r\n        }\r\n        contentContainerStyle={styles.listContent}\r\n      />\r\n    </View>\r\n  );\r\n};\r\n\r\nconst styles = StyleSheet.create({\r\n  container: {\r\n    flex: 1,\r\n    backgroundColor: '#FFFFFF',\r\n  },\r\n  listContent: {\r\n    padding: 16,\r\n  },\r\n  createButton: {\r\n    backgroundColor: '#16A34A',\r\n    padding: 14,\r\n    borderRadius: 8,\r\n    alignItems: 'center',\r\n    marginBottom: 16,\r\n  },\r\n  createButtonText: {\r\n    color: '#FFFFFF',\r\n    fontSize: 16,\r\n    fontWeight: 'bold',\r\n  },\r\n  heading: {\r\n    fontSize: 22,\r\n    fontWeight: 'bold',\r\n    color: '#111827',\r\n    marginBottom: 12,\r\n  },\r\n  sectionTitle: {\r\n    fontSize: 16,\r\n    fontWeight: 'bold',\r\n    color: '#111827',\r\n    marginBottom: 8,\r\n  },\r\n  searchRow: {\r\n    flexDirection: 'row',\r\n    marginBottom: 16,\r\n    alignItems: 'center',\r\n  },\r\n  searchInputWrapper: {\r\n    flex: 1,\r\n    flexDirection: 'row',\r\n    alignItems: 'center',\r\n    borderWidth: 1,\r\n    borderColor: '#D1D5DB',\r\n    borderRadius: 8,\r\n    marginRight: 8,\r\n    paddingRight: 8,\r\n  },\r\n  searchInput: {\r\n    flex: 1,\r\n    height: 44,\r\n    paddingHorizontal: 12,\r\n    color: '#111827',\r\n  },\r\n  clearButton: {\r\n    width: 28,\r\n    height: 28,\r\n    borderRadius: 14,\r\n    backgroundColor: '#E5E7EB',\r\n    justifyContent: 'center',\r\n    alignItems: 'center',\r\n  },\r\n  clearButtonText: {\r\n    color: '#4B5563',\r\n    fontSize: 14,\r\n    fontWeight: 'bold',\r\n  },\r\n  searchButton: {\r\n    backgroundColor: '#2563EB',\r\n    paddingHorizontal: 16,\r\n    justifyContent: 'center',\r\n    borderRadius: 8,\r\n    minWidth: 80,\r\n    alignItems: 'center',\r\n    height: 44,\r\n  },\r\n  card: {\r\n    backgroundColor: '#FFFFFF',\r\n    borderWidth: 1,\r\n    borderColor: '#D1D5DB',\r\n    borderRadius: 8,\r\n    padding: 14,\r\n    marginBottom: 12,\r\n  },\r\n  cardHeader: {\r\n    flexDirection: 'row',\r\n    alignItems: 'center',\r\n    marginBottom: 12,\r\n  },\r\n  avatar: {\r\n    width: 48,\r\n    height: 48,\r\n    borderRadius: 24,\r\n    backgroundColor: '#E5E7EB',\r\n    marginRight: 12,\r\n  },\r\n  cardInfo: {\r\n    flex: 1,\r\n  },\r\n  label: {\r\n    fontSize: 12,\r\n    color: '#6B7280',\r\n    marginBottom: 2,\r\n  },\r\n  name: {\r\n    fontSize: 16,\r\n    fontWeight: 'bold',\r\n    color: '#111827',\r\n  },\r\n  actionRow: {\r\n    flexDirection: 'row',\r\n  },\r\n  actionButton: {\r\n    flex: 1,\r\n    paddingVertical: 10,\r\n    borderRadius: 6,\r\n    alignItems: 'center',\r\n    marginHorizontal: 3,\r\n  },\r\n  editButton: {\r\n    backgroundColor: '#2563EB',\r\n  },\r\n  patchButton: {\r\n    backgroundColor: '#9333EA',\r\n  },\r\n  deleteButton: {\r\n    backgroundColor: '#DC2626',\r\n  },\r\n  actionText: {\r\n    color: '#FFFFFF',\r\n    fontWeight: 'bold',\r\n    fontSize: 12,\r\n  },\r\n  center: {\r\n    flex: 1,\r\n    justifyContent: 'center',\r\n    alignItems: 'center',\r\n    backgroundColor: '#FFFFFF',\r\n    padding: 24,\r\n  },\r\n  message: {\r\n    textAlign: 'center',\r\n    color: '#6B7280',\r\n    marginTop: 12,\r\n  },\r\n  errorContainer: {\r\n    padding: 12,\r\n    alignItems: 'center',\r\n    marginBottom: 12,\r\n  },\r\n  error: {\r\n    color: '#DC2626',\r\n    textAlign: 'center',\r\n    marginBottom: 8,\r\n  },\r\n  retry: {\r\n    color: '#2563EB',\r\n    fontWeight: 'bold',\r\n  },\r\n  retryButton: {\r\n    backgroundColor: '#2563EB',\r\n    paddingHorizontal: 24,\r\n    paddingVertical: 12,\r\n    borderRadius: 8,\r\n    marginTop: 8,\r\n  },\r\n  retryButtonText: {\r\n    color: '#FFFFFF',\r\n    fontWeight: 'bold',\r\n    fontSize: 15,\r\n  },\r\n});\r\n\r\nexport default HomeScreen;\r\n",explain:"Use the Copy button to paste this file unchanged into your project."},{type:"subheading",text:"src/screens/CreateUserScreen.js"},{type:"paragraph",text:"Copy this file into src/screens/CreateUserScreen.js. After a successful create, it calls navigation.goBack(); HomeScreen reloads via useFocusEffect when it regains focus."},{type:"code",fileName:"src/screens/CreateUserScreen.js",language:"javascript",code:"import React, {useState} from 'react';\r\nimport {\r\n  View,\r\n  Text,\r\n  TextInput,\r\n  TouchableOpacity,\r\n  StyleSheet,\r\n  ActivityIndicator,\r\n  Alert,\r\n  ScrollView,\r\n} from 'react-native';\r\n\r\nimport {createUser} from '../services/UserService';\r\n\r\nconst CreateUserScreen = ({navigation}) => {\r\n  const [name, setName] = useState('');\r\n  const [avatar, setAvatar] = useState('');\r\n  const [loading, setLoading] = useState(false);\r\n\r\n  const handleCreate = async () => {\r\n    if (!name.trim() || !avatar.trim()) {\r\n      Alert.alert('Validation', 'Please enter both name and avatar URL');\r\n      return;\r\n    }\r\n\r\n    try {\r\n      setLoading(true);\r\n\r\n      await createUser({\r\n        name: name.trim(),\r\n        avatar: avatar.trim(),\r\n      });\r\n\r\n      navigation.goBack();\r\n    } catch (error) {\r\n      Alert.alert('Error', error.message);\r\n    } finally {\r\n      setLoading(false);\r\n    }\r\n  };\r\n\r\n  return (\r\n    <ScrollView\r\n      style={styles.container}\r\n      contentContainerStyle={styles.content}\r\n      keyboardShouldPersistTaps=\"handled\">\r\n      <Text style={styles.heading}>Create User</Text>\r\n\r\n      <Text style={styles.label}>Name</Text>\r\n      <TextInput\r\n        style={styles.input}\r\n        placeholder=\"Enter name\"\r\n        placeholderTextColor=\"#9CA3AF\"\r\n        value={name}\r\n        onChangeText={setName}\r\n      />\r\n\r\n      <Text style={styles.label}>Avatar URL</Text>\r\n      <TextInput\r\n        style={styles.input}\r\n        placeholder=\"Enter avatar URL\"\r\n        placeholderTextColor=\"#9CA3AF\"\r\n        value={avatar}\r\n        onChangeText={setAvatar}\r\n        autoCapitalize=\"none\"\r\n      />\r\n\r\n      <TouchableOpacity\r\n        style={styles.button}\r\n        onPress={handleCreate}\r\n        disabled={loading}>\r\n        {loading ? (\r\n          <ActivityIndicator color=\"#FFFFFF\" />\r\n        ) : (\r\n          <Text style={styles.buttonText}>Create User</Text>\r\n        )}\r\n      </TouchableOpacity>\r\n    </ScrollView>\r\n  );\r\n};\r\n\r\nconst styles = StyleSheet.create({\r\n  container: {\r\n    flex: 1,\r\n    backgroundColor: '#FFFFFF',\r\n  },\r\n  content: {\r\n    padding: 20,\r\n  },\r\n  heading: {\r\n    fontSize: 22,\r\n    fontWeight: 'bold',\r\n    color: '#111827',\r\n    marginBottom: 24,\r\n  },\r\n  label: {\r\n    fontSize: 15,\r\n    fontWeight: '600',\r\n    color: '#374151',\r\n    marginBottom: 8,\r\n  },\r\n  input: {\r\n    backgroundColor: '#FFFFFF',\r\n    borderWidth: 1,\r\n    borderColor: '#D1D5DB',\r\n    borderRadius: 8,\r\n    paddingHorizontal: 12,\r\n    height: 48,\r\n    color: '#111827',\r\n    marginBottom: 20,\r\n  },\r\n  button: {\r\n    backgroundColor: '#16A34A',\r\n    padding: 16,\r\n    borderRadius: 8,\r\n    alignItems: 'center',\r\n  },\r\n  buttonText: {\r\n    color: '#FFFFFF',\r\n    fontWeight: 'bold',\r\n    fontSize: 16,\r\n  },\r\n});\r\n\r\nexport default CreateUserScreen;\r\n",explain:"Use the Copy button to paste this file unchanged into your project."},{type:"callout",tone:"info",title:"Wire-up reminder",text:"Ensure AppNavigator registers Home → HomeScreen and CreateUser → CreateUserScreen, and that src/services/UserService.js exports getUsers, getUserById, deleteUser, and createUser."},{type:"related",links:[{label:"View and Text",href:"/docs/react-native/view-text"},{label:"FlatList",href:"/docs/react-native/flatlist"},{label:"TextInput",href:"/docs/react-native/textinput"},{label:"Components overview",href:"/docs/react-native/components"}]}]},{slug:"scrollview",title:"ScrollView",description:"Scrolling static content, keyboards, horizontal carousels, and when not to use ScrollView.",keywords:["ScrollView","KeyboardAvoidingView","horizontal"],content:[{type:"heading",text:"Introduction"},{type:"paragraph",text:"ScrollView renders all children at once inside a scrollable native container. It fits forms, legal text, settings sections, and short galleries. It is the wrong tool for thousand-row feeds because every child mounts in memory."},{type:"heading",text:"How it works"},{type:"paragraph",text:"Vertical is default; horizontal changes scroll axis and often requires flexDirection on children. contentContainerStyle styles the inner wrapper (padding), while style sizes the viewport. Scroll events bubble to onScroll with throttling recommended for parallax."},{type:"table",headers:["Prop","Description"],rows:[["horizontal","Scroll along x-axis when true"],["contentContainerStyle","Padding and flexGrow on inner content"],["keyboardShouldPersistTaps","handled | always | never — taps while keyboard open"],["showsVerticalScrollIndicator","Toggle scroll bar visibility"],["refreshControl","Attach RefreshControl for pull-to-refresh"],["stickyHeaderIndices","Array of child indexes that stick while scrolling"]]},{type:"callout",tone:"warning",text:"Do not map hundreds of items inside ScrollView. Use FlatList for long lists."},{type:"heading",text:"Real-world use cases"},{type:"list",items:["Multi-section settings with grouped headings.","Checkout forms paired with KeyboardAvoidingView.","Horizontal chip filters with horizontal ScrollView."]},{type:"heading",text:"Common mistakes"},{type:"list",items:["Nesting ScrollViews with conflicting orientations without locked heights.","Forgetting keyboardShouldPersistTaps on forms (taps dismissed keyboard only).","Using ScrollView for log screens that grow without bound."]},{type:"heading",text:"Best practices"},{type:"list",items:["Wrap keyboard-heavy screens in KeyboardAvoidingView with Platform-specific behavior.","Use contentContainerStyle flexGrow: 1 to center short forms vertically.","Throttle onScroll if driving animations to avoid frame drops."]},{type:"code",fileName:"SettingsScroll.js",language:"javascript",code:`import React from "react";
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
});`,explain:"Moderate-sized mapped sections are fine in ScrollView; swap to SectionList if sections become dynamic and very large."},{type:"heading",text:"Edit and Patch user screens"},{type:"paragraph",text:"Edit and Patch forms are good ScrollView use cases: a short vertical form with TextInput fields, keyboard handling, and a submit button. Place both files under src/screens and register them in AppNavigator as EditUser and PatchUser."},{type:"diagram",kind:"folder-tree",title:"Screen files under src/screens",nodes:[{kind:"folder",label:"src/",level:0},{kind:"folder",label:"screens/",level:1},{kind:"file",label:"EditUserScreen.js",level:2,note:"PUT — replace name and avatar"},{kind:"file",label:"PatchUserScreen.js",level:2,note:"PATCH — send only changed fields"}],caption:'Both screens wrap their form in ScrollView with keyboardShouldPersistTaps="handled".'},{type:"subheading",text:"src/screens/EditUserScreen.js"},{type:"paragraph",text:"Copy this file into src/screens/EditUserScreen.js. It receives the user from route.params and calls updateUser (PUT)."},{type:"code",fileName:"src/screens/EditUserScreen.js",language:"javascript",code:"import React, {useState} from 'react';\r\nimport {\r\n  View,\r\n  Text,\r\n  TextInput,\r\n  TouchableOpacity,\r\n  StyleSheet,\r\n  ActivityIndicator,\r\n  Alert,\r\n  ScrollView,\r\n} from 'react-native';\r\n\r\nimport {updateUser} from '../services/UserService';\r\n\r\nconst EditUserScreen = ({route, navigation}) => {\r\n  const {user} = route.params;\r\n\r\n  const [name, setName] = useState(user.name || '');\r\n  const [avatar, setAvatar] = useState(user.avatar || '');\r\n  const [loading, setLoading] = useState(false);\r\n\r\n  const handleUpdate = async () => {\r\n    if (!name.trim() || !avatar.trim()) {\r\n      Alert.alert('Validation', 'Please enter both name and avatar URL');\r\n      return;\r\n    }\r\n\r\n    try {\r\n      setLoading(true);\r\n\r\n      await updateUser(user.id, {\r\n        name: name.trim(),\r\n        avatar: avatar.trim(),\r\n      });\r\n\r\n      navigation.goBack();\r\n    } catch (error) {\r\n      Alert.alert('PUT Error', error.message);\r\n    } finally {\r\n      setLoading(false);\r\n    }\r\n  };\r\n\r\n  return (\r\n    <ScrollView\r\n      style={styles.container}\r\n      contentContainerStyle={styles.content}\r\n      keyboardShouldPersistTaps=\"handled\">\r\n      <Text style={styles.heading}>Edit User #{user.id}</Text>\r\n      <Text style={styles.info}>PUT replaces both name and avatar.</Text>\r\n\r\n      <Text style={styles.label}>Name</Text>\r\n      <TextInput\r\n        style={styles.input}\r\n        placeholder=\"Enter name\"\r\n        placeholderTextColor=\"#9CA3AF\"\r\n        value={name}\r\n        onChangeText={setName}\r\n      />\r\n\r\n      <Text style={styles.label}>Avatar URL</Text>\r\n      <TextInput\r\n        style={styles.input}\r\n        placeholder=\"Enter avatar URL\"\r\n        placeholderTextColor=\"#9CA3AF\"\r\n        value={avatar}\r\n        onChangeText={setAvatar}\r\n        autoCapitalize=\"none\"\r\n      />\r\n\r\n      <TouchableOpacity\r\n        style={styles.button}\r\n        onPress={handleUpdate}\r\n        disabled={loading}>\r\n        {loading ? (\r\n          <ActivityIndicator color=\"#FFFFFF\" />\r\n        ) : (\r\n          <Text style={styles.buttonText}>Update User (PUT)</Text>\r\n        )}\r\n      </TouchableOpacity>\r\n    </ScrollView>\r\n  );\r\n};\r\n\r\nconst styles = StyleSheet.create({\r\n  container: {\r\n    flex: 1,\r\n    backgroundColor: '#FFFFFF',\r\n  },\r\n  content: {\r\n    padding: 20,\r\n  },\r\n  heading: {\r\n    fontSize: 22,\r\n    fontWeight: 'bold',\r\n    color: '#111827',\r\n    marginBottom: 8,\r\n  },\r\n  info: {\r\n    color: '#6B7280',\r\n    marginBottom: 24,\r\n  },\r\n  label: {\r\n    fontSize: 15,\r\n    fontWeight: '600',\r\n    color: '#374151',\r\n    marginBottom: 8,\r\n  },\r\n  input: {\r\n    backgroundColor: '#FFFFFF',\r\n    borderWidth: 1,\r\n    borderColor: '#D1D5DB',\r\n    borderRadius: 8,\r\n    paddingHorizontal: 12,\r\n    height: 48,\r\n    color: '#111827',\r\n    marginBottom: 20,\r\n  },\r\n  button: {\r\n    backgroundColor: '#2563EB',\r\n    padding: 16,\r\n    borderRadius: 8,\r\n    alignItems: 'center',\r\n  },\r\n  buttonText: {\r\n    color: '#FFFFFF',\r\n    fontWeight: 'bold',\r\n    fontSize: 16,\r\n  },\r\n});\r\n\r\nexport default EditUserScreen;\r\n",explain:"Use the Copy button to paste this file unchanged into your project."},{type:"subheading",text:"src/screens/PatchUserScreen.js"},{type:"paragraph",text:"Copy this file into src/screens/PatchUserScreen.js. It builds an updatedFields object with only values that changed, then calls patchUser (PATCH)."},{type:"code",fileName:"src/screens/PatchUserScreen.js",language:"javascript",code:"import React, {useState} from 'react';\r\nimport {\r\n  View,\r\n  Text,\r\n  TextInput,\r\n  TouchableOpacity,\r\n  StyleSheet,\r\n  ActivityIndicator,\r\n  Alert,\r\n  ScrollView,\r\n} from 'react-native';\r\n\r\nimport {patchUser} from '../services/UserService';\r\n\r\nconst PatchUserScreen = ({route, navigation}) => {\r\n  const {user} = route.params;\r\n\r\n  const [name, setName] = useState(user.name || '');\r\n  const [avatar, setAvatar] = useState(user.avatar || '');\r\n  const [loading, setLoading] = useState(false);\r\n\r\n  const handlePatch = async () => {\r\n    const updatedFields = {};\r\n\r\n    if (name.trim() !== (user.name || '')) {\r\n      updatedFields.name = name.trim();\r\n    }\r\n\r\n    if (avatar.trim() !== (user.avatar || '')) {\r\n      updatedFields.avatar = avatar.trim();\r\n    }\r\n\r\n    if (Object.keys(updatedFields).length === 0) {\r\n      Alert.alert('Validation', 'No changes to update');\r\n      return;\r\n    }\r\n\r\n    if (\r\n      (updatedFields.name !== undefined && !updatedFields.name) ||\r\n      (updatedFields.avatar !== undefined && !updatedFields.avatar)\r\n    ) {\r\n      Alert.alert('Validation', 'Updated fields cannot be empty');\r\n      return;\r\n    }\r\n\r\n    try {\r\n      setLoading(true);\r\n\r\n      await patchUser(user.id, updatedFields);\r\n\r\n      navigation.goBack();\r\n    } catch (error) {\r\n      Alert.alert('PATCH Error', error.message);\r\n    } finally {\r\n      setLoading(false);\r\n    }\r\n  };\r\n\r\n  return (\r\n    <ScrollView\r\n      style={styles.container}\r\n      contentContainerStyle={styles.content}\r\n      keyboardShouldPersistTaps=\"handled\">\r\n      <Text style={styles.heading}>Patch User #{user.id}</Text>\r\n      <Text style={styles.info}>\r\n        PATCH sends only the fields you change.\r\n      </Text>\r\n\r\n      <Text style={styles.label}>Name</Text>\r\n      <TextInput\r\n        style={styles.input}\r\n        placeholder=\"Enter name\"\r\n        placeholderTextColor=\"#9CA3AF\"\r\n        value={name}\r\n        onChangeText={setName}\r\n      />\r\n\r\n      <Text style={styles.label}>Avatar URL</Text>\r\n      <TextInput\r\n        style={styles.input}\r\n        placeholder=\"Enter avatar URL\"\r\n        placeholderTextColor=\"#9CA3AF\"\r\n        value={avatar}\r\n        onChangeText={setAvatar}\r\n        autoCapitalize=\"none\"\r\n      />\r\n\r\n      <TouchableOpacity\r\n        style={styles.button}\r\n        onPress={handlePatch}\r\n        disabled={loading}>\r\n        {loading ? (\r\n          <ActivityIndicator color=\"#FFFFFF\" />\r\n        ) : (\r\n          <Text style={styles.buttonText}>Update User (PATCH)</Text>\r\n        )}\r\n      </TouchableOpacity>\r\n    </ScrollView>\r\n  );\r\n};\r\n\r\nconst styles = StyleSheet.create({\r\n  container: {\r\n    flex: 1,\r\n    backgroundColor: '#FFFFFF',\r\n  },\r\n  content: {\r\n    padding: 20,\r\n  },\r\n  heading: {\r\n    fontSize: 22,\r\n    fontWeight: 'bold',\r\n    color: '#111827',\r\n    marginBottom: 8,\r\n  },\r\n  info: {\r\n    color: '#6B7280',\r\n    marginBottom: 24,\r\n  },\r\n  label: {\r\n    fontSize: 15,\r\n    fontWeight: '600',\r\n    color: '#374151',\r\n    marginBottom: 8,\r\n  },\r\n  input: {\r\n    backgroundColor: '#FFFFFF',\r\n    borderWidth: 1,\r\n    borderColor: '#D1D5DB',\r\n    borderRadius: 8,\r\n    paddingHorizontal: 12,\r\n    height: 48,\r\n    color: '#111827',\r\n    marginBottom: 20,\r\n  },\r\n  button: {\r\n    backgroundColor: '#9333EA',\r\n    padding: 16,\r\n    borderRadius: 8,\r\n    alignItems: 'center',\r\n  },\r\n  buttonText: {\r\n    color: '#FFFFFF',\r\n    fontWeight: 'bold',\r\n    fontSize: 16,\r\n  },\r\n});\r\n\r\nexport default PatchUserScreen;\r\n",explain:"Use the Copy button to paste this file unchanged into your project."},{type:"table",headers:["Screen","HTTP helper","Behavior"],rows:[["EditUserScreen","updateUser (PUT)","Replaces both name and avatar"],["PatchUserScreen","patchUser (PATCH)","Sends only fields the user changed"]]},{type:"callout",tone:"info",title:"Wire-up reminder",text:"Navigate with navigation.navigate('EditUser', { user }) or navigation.navigate('PatchUser', { user }). After success, both screens call navigation.goBack(); HomeScreen reloads via useFocusEffect."},{type:"related",links:[{label:"FlatList",href:"/docs/react-native/flatlist"},{label:"TextInput",href:"/docs/react-native/textinput"},{label:"Image and ImageBackground",href:"/docs/react-native/image"},{label:"API integration overview",href:"/docs/react-native/api"}]}]},{slug:"flatlist",title:"FlatList and SectionList",description:"Virtualized lists, sectioned data, keys, empty states, and pull-to-refresh.",keywords:["FlatList","SectionList","virtualization","RefreshControl"],content:[{type:"heading",text:"Introduction"},{type:"paragraph",text:"FlatList renders only rows near the viewport, recycling native views as users scroll. SectionList adds titled sections—ideal for address books and settings grouped by category. Both are the standard solution for feeds, inboxes, and catalogs."},{type:"heading",text:"How it works"},{type:"paragraph",text:"You supply data (array for FlatList, sections array for SectionList), keyExtractor for stable keys, and renderItem to map each row. The list measures optional header/footer components separately. onEndReached loads more when the user nears the bottom."},{type:"diagram",kind:"lifecycle",title:"Row lifecycle (conceptual)",items:["Row enters window","renderItem mounts","User scrolls away","Native view recycled","New data bound to cell"]},{type:"subheading",text:"FlatList props (selected)"},{type:"table",headers:["Prop","Description"],rows:[["data","Read-only array of row items"],["renderItem","({ item, index }) => React element"],["keyExtractor","(item) => string — must be stable across reorder"],["ListHeaderComponent","Component or element above rows"],["ListEmptyComponent","Shown when data.length === 0"],["ItemSeparatorComponent","Between rows"],["onEndReached","Infinite scroll handler"],["refreshControl","Pull-to-refresh element"]]},{type:"subheading",text:"SectionList props (selected)"},{type:"table",headers:["Prop","Description"],rows:[["sections","{ title, data: [] }[]"],["renderItem","Renders row in section.data"],["renderSectionHeader","({ section }) => header element"],["stickySectionHeadersEnabled","Pin headers while scrolling"],["SectionSeparatorComponent","Between sections"]]},{type:"heading",text:"Real-world use cases"},{type:"list",items:["Social feeds with pull-to-refresh and infinite pagination.","Chat threads with inverted FlatList (maintainScrollAtEnd patterns).","Settings with SectionList sticky headers per group."]},{type:"heading",text:"Common mistakes"},{type:"list",items:["Using array index as key when rows insert or sort.","Inline anonymous renderItem on every parent render without useCallback.","Wrapping FlatList in ScrollView with the same orientation."]},{type:"heading",text:"Best practices"},{type:"list",items:["Memoize row components with React.memo when rows are complex.","Provide getItemLayout when row height is fixed for faster scroll.","Use RefreshControl with refreshing boolean tied to real network state."]},{type:"code",fileName:"PostsFlatList.js",language:"javascript",code:`import React, { useCallback, useState } from "react";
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
});`,explain:"RefreshControl pairs with FlatList refreshControl prop. keyExtractor uses business ids, not indexes."},{type:"callout",tone:"info",text:"On iOS, tintColor styles the RefreshControl spinner; on Android, use the colors array for Material styling."},{type:"related",links:[{label:"ScrollView",href:"/docs/react-native/scrollview"}]}]},{slug:"textinput",title:"TextInput",description:"Controlled inputs, keyboards, secure entry, focus, and validation UX.",keywords:["TextInput","keyboardType","controlled"],content:[{type:"heading",text:"Introduction"},{type:"paragraph",text:"TextInput is the native text field primitive. It supports one-line and multiline modes, platform keyboards tuned via keyboardType, and secure entry for passwords. Like web inputs, controlled usage with value and onChangeText keeps React state authoritative."},{type:"heading",text:"How it works"},{type:"paragraph",text:"Focus triggers the soft keyboard; onSubmitEditing fires when the user taps return. textContentType and autoComplete help iOS and Android password managers. Refs from useRef expose focus(), blur(), and clear() imperatively."},{type:"table",headers:["Prop","Description"],rows:[["value","Controlled string value"],["onChangeText","(text) => void — primary change handler"],["placeholder","Hint text when empty"],["keyboardType","default | email-address | numeric | phone-pad | ..."],["secureTextEntry","Hide characters for passwords"],["autoCapitalize","none | sentences | words | characters"],["multiline","Allow height growth with multiple lines"],["returnKeyType","done | next | search | send — action key label"],["onSubmitEditing","Fires on action key press"]]},{type:"heading",text:"Real-world use cases"},{type:"list",items:["Email and password auth with keyboardType and textContentType tuned per field.","Search bars with returnKeyType search triggering API queries.","OTP boxes using maxLength and controlled digit filtering."]},{type:"heading",text:"Common mistakes"},{type:"list",items:["Mixing defaultValue with value (switching controlled modes).","Validating only on submit while border never shows error state on blur.","Forgetting autoCapitalize='none' on email fields."]},{type:"heading",text:"Best practices"},{type:"list",items:["Lift form state up or use a form library for multi-field validation.","Wire returnKeyType next to focus the following field via refs.","On Android, set importantForAutofill for better credential autofill."]},{type:"code",fileName:"EmailField.js",language:"javascript",code:`import React, { useState } from "react";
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
});`,explain:"Visual focus and error states are ordinary style arrays; TextInput does not ship a built-in labeled field component."},{type:"related",links:[{label:"ScrollView",href:"/docs/react-native/scrollview"}]}]},{slug:"pressable",title:"TouchableOpacity and Pressable",description:"Touch feedback, ripples, hit slop, disabled states, and migration from legacy touchables.",keywords:["Pressable","TouchableOpacity","onPress","ripple"],content:[{type:"heading",text:"Introduction"},{type:"paragraph",text:"Pressable is the modern primitive for taps and long presses. It exposes pressed state to style functions and supports Android ripple. TouchableOpacity remains common in older codebases—it fades opacity on press—but new work should prefer Pressable for flexibility and future API alignment."},{type:"heading",text:"How it works"},{type:"paragraph",text:"Gesture responders on the native view detect presses. disabled short-circuits handlers. hitSlop expands the touch target without changing layout. Press events include nativeEvent coordinates for advanced cases."},{type:"table",headers:["Prop","Pressable","TouchableOpacity"],rows:[["onPress","Yes","Yes"],["style as function","({ pressed }) => [...]","No (use activeOpacity)"],["android_ripple","Native ripple config","Not supported"],["hitSlop","Insets object","Supported"],["delayLongPress","Configurable","Limited"]]},{type:"heading",text:"Real-world use cases"},{type:"list",items:["Primary buttons with pressed opacity and disabled styling.","List rows where only part of the row navigates (nested Pressables need care).","Icon buttons with expanded hitSlop for 44pt minimum targets."]},{type:"heading",text:"Common mistakes"},{type:"list",items:["Nesting multiple pressables without pointerEvents tuning (accidental double fires).","Using TouchableWithoutFeedback for buttons with no visible feedback.","Forgetting accessibilityRole='button' on custom Pressable surfaces."]},{type:"heading",text:"Best practices"},{type:"list",items:["Prefer Pressable for new components; wrap legacy TouchableOpacity gradually.","Use hitSlop on toolbar icons; keep minimum touch targets near 44×44 dp/pt.","Debounce rapid onPress only when business logic requires—not by default."]},{type:"code",fileName:"PrimaryButton.js",language:"javascript",code:`import React from "react";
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
});`,explain:"style callback receives pressed so feedback does not require separate animation libraries for simple cases."},{type:"related",links:[{label:"View and Text",href:"/docs/react-native/view-text"}]}]},{slug:"stylesheet",title:"StyleSheet",description:"Registering styles, performance, arrays, hairline borders, and theming hooks.",keywords:["StyleSheet","styles","create"],content:[{type:"heading",text:"Introduction"},{type:"paragraph",text:"Styles in React Native are JavaScript objects, not CSS files. StyleSheet.create registers objects with an ID so native can send numeric references across the bridge efficiently. You can still pass plain objects inline, but shared styles belong in create."},{type:"heading",text:"How it works"},{type:"paragraph",text:"Valid keys mirror a subset of CSS—flexbox, colors, transforms—with camelCase names. Style arrays merge in order; later entries override earlier ones. Platform.select and conditional spreads handle per-OS tweaks without duplicating entire sheets."},{type:"table",headers:["API","Purpose"],rows:[["StyleSheet.create({})","Define named style objects"],["StyleSheet.compose(a, b)","Merge two styles with null safety"],["StyleSheet.flatten([a,b])","Resolve array to one object (debug)"],["StyleSheet.hairlineWidth","Thinnest physical border width"],["StyleSheet.absoluteFillObject","position absolute fill parent"]]},{type:"heading",text:"Real-world use cases"},{type:"list",items:["Design tokens mapped to create once in theme.js.","Pressed/disabled variants composed with arrays on Pressable.","Hairline separators between list rows."]},{type:"heading",text:"Common mistakes"},{type:"list",items:["Using unsupported CSS (display: grid, vw units) without polyfills.","Creating new style objects inline on every render for heavy lists.","Expecting percentage margins everywhere—support differs by property."]},{type:"heading",text:"Best practices"},{type:"list",items:["Colocate StyleSheet at file bottom; export shared tokens from one module.","Use gap and padding for spacing instead of margin hacks when possible.","Document theme colors as constants, not magic hex sprinkled in screens."]},{type:"code",fileName:"styles-pattern.js",language:"javascript",code:`import { StyleSheet, Platform } from "react-native";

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
});`,explain:"Platform.select keeps elevation vs shadow differences in one place. hairlineWidth tracks device pixel density."},{type:"related",links:[{label:"Flexbox",href:"/docs/react-native/flexbox"}]}]},{slug:"flexbox",title:"Flexbox layout",description:"Default column flex, alignment, flex growth, gaps, and RN-specific layout mental model.",keywords:["flexbox","flex","alignItems","justifyContent"],content:[{type:"heading",text:"Introduction"},{type:"paragraph",text:"React Native layout is flexbox-only: every View defaults to flexDirection column and alignItems stretch. There is no block/inline flow like the web. Mastering flex direction, flex grow/shrink, and alignment props is the fastest path to predictable screens."},{type:"heading",text:"How it works"},{type:"paragraph",text:"Yoga computes layout on the native side from the style tree. Parents pass available space to children; flex: 1 tells a child to consume remaining space along the main axis. alignSelf overrides one child's cross-axis alignment."},{type:"diagram",kind:"compare-labels",title:"Main vs cross axis",items:[{label:"flexDirection: column (default)",text:"Main axis is vertical — justifyContent stacks children top to bottom; alignItems aligns horizontally."},{label:"flexDirection: row",text:"Main axis is horizontal — justifyContent distributes left to right; alignItems aligns vertically."}]},{type:"table",headers:["Property","Effect"],rows:[["flex","Shorthand flexGrow (and default shrink/basis)"],["flexDirection","row | column — main axis direction"],["justifyContent","Align along main axis (center, space-between, ...)"],["alignItems","Align along cross axis for all children"],["alignSelf","Override cross alignment for one child"],["flexWrap","wrap rows/columns when children overflow"],["gap","Spacing between flex children (modern RN)"]]},{type:"callout",tone:"info",text:"flex defaults to column in RN. Use flexDirection: 'row' for toolbars and list rows."},{type:"heading",text:"Real-world use cases"},{type:"list",items:["Sticky footers: column screen with flex: 1 body and bottom action bar.","Centered empty states: flex 1 + justifyContent center + alignItems center.","Equal-width tabs: row children each with flex: 1."]},{type:"heading",text:"Common mistakes"},{type:"list",items:["Using height: '100%' without parent height defined.","Expecting margin: auto to center like the web (limited support).","Putting flex: 1 on every nested View causing collapsed scroll areas."]},{type:"heading",text:"Best practices"},{type:"list",items:["Sketch main/cross axis before coding complex screens.","Prefer gap over spacer Views for consistent rhythm.","Use flexShrink: 1 on Text inside rows so long labels ellipsize instead of overflowing."]},{type:"related",links:[{label:"Dimensions",href:"/docs/react-native/dimensions"},{label:"View and Text",href:"/docs/react-native/view-text"}]}]},{slug:"dimensions",title:"Dimensions and responsive layouts",description:"Screen size, orientation, pixel density, percentage widths, and hooks for breakpoints.",keywords:["Dimensions","PixelRatio","responsive","useWindowDimensions"],content:[{type:"heading",text:"Introduction"},{type:"paragraph",text:"Mobile screens vary in width, notch insets, and density. Dimensions and useWindowDimensions expose viewport size; PixelRatio translates between density-independent pixels and physical pixels. Responsive RN apps combine flex with occasional breakpoint checks—not desktop CSS grids."},{type:"heading",text:"How it works"},{type:"paragraph",text:"Dimensions.get('window') returns width/height in dp/pt at launch; listen to 'change' events on orientation or split-screen updates. useWindowDimensions re-renders when the window changes, which is safer in function components than manual listeners."},{type:"table",headers:["API","Use"],rows:[["Dimensions.get('window' | 'screen')","Static read of viewport or full screen"],["Dimensions.addEventListener('change', ...)","Respond to rotation / resize"],["useWindowDimensions()","Hook returning { width, height, scale, fontScale }"],["PixelRatio.get()","Device density scale factor"],["PixelRatio.roundToNearestPixel(n)","Crisp borders on odd densities"]]},{type:"heading",text:"Real-world use cases"},{type:"list",items:["Two-column master-detail when width exceeds a tablet breakpoint.","Scaling custom charts based on width minus horizontal padding.","Choosing number of grid columns in a product gallery."]},{type:"heading",text:"Common mistakes"},{type:"list",items:["Hard-coding iPhone SE widths that break on foldables and tablets.","Using screen dimensions for safe padding ignoring insets.","Listening to Dimensions in every leaf component instead of context."]},{type:"heading",text:"Best practices"},{type:"list",items:["Default to flex; reach for breakpoints only when layout truly forks.","Store breakpoint constants in one module; test rotation on real hardware.","Combine with safe area insets for full-bleed backgrounds."]},{type:"code",fileName:"ResponsiveColumns.js",language:"javascript",code:`import React from "react";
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
});`,explain:"useWindowDimensions triggers re-layout on rotation; itemWidth is derived rather than hard-coded per device name."},{type:"related",links:[{label:"Safe areas",href:"/docs/react-native/safe-area"}]}]},{slug:"safe-area",title:"Safe areas",description:"Notches, status bars, home indicators, and SafeAreaProvider patterns.",keywords:["safe area","notch","SafeAreaView","insets"],content:[{type:"heading",text:"Introduction"},{type:"paragraph",text:"Modern phones reserve space for cameras, status bars, and gesture bars. Content drawn edge-to-edge under those regions is hard to read and hard to tap. Safe area handling adds padding so interactive UI sits in the unobstructed rectangle."},{type:"heading",text:"How it works"},{type:"paragraph",text:"react-native-safe-area-context measures insets via native APIs and exposes SafeAreaProvider, SafeAreaView, and useSafeAreaInsets. The legacy SafeAreaView from react-native only targets iOS 11+ notches and is insufficient for Android gesture navigation alone."},{type:"diagram",kind:"flow",title:"Typical setup",steps:["Wrap the app root in SafeAreaProvider.","Read insets with useSafeAreaInsets or SafeAreaView edges prop.","Apply paddingTop/Bottom to screens or headers as needed.","Pair StatusBar with barStyle for contrast on colored headers."]},{type:"table",headers:["Tool","Role"],rows:[["SafeAreaProvider","Context root measuring insets"],["SafeAreaView","Applies padding for chosen edges"],["useSafeAreaInsets()","Hook for manual padding (tabs, modals)"],["edges prop","Limit which sides receive inset padding"],["StatusBar","Control light/dark status bar content"]]},{type:"heading",text:"Real-world use cases"},{type:"list",items:["Full-bleed photos with floating back button inset from the top.","Bottom sheets clearing the home indicator.","Landscape video with horizontal insets on curved displays."]},{type:"heading",text:"Common mistakes"},{type:"list",items:["Double-padding by nesting SafeAreaView on every screen inside a padded navigator.","Ignoring bottom inset on Android 3-button vs gesture modes.","Hard-coding paddingTop: 44 instead of dynamic insets."]},{type:"heading",text:"Best practices"},{type:"list",items:["Let the navigation library own header safe areas when possible.","Use edges={['top','left','right']} on modals that should extend to bottom.","Test on a notched iPhone and a gesture Android device."]},{type:"related",links:[{label:"Introduction",href:"/docs/react-native"}]}]},{slug:"platform",title:"Platform-specific code",description:"Platform.OS, Select, native file extensions, and when to fork implementations.",keywords:["Platform","Platform.select","ios","android"],content:[{type:"heading",text:"Introduction"},{type:"paragraph",text:"React Native targets multiple operating systems from one project. Most UI should stay shared; platform-specific code handles design guidelines, permissions, and APIs that differ between iOS and Android."},{type:"heading",text:"How it works"},{type:"paragraph",text:"Platform.OS is 'ios' or 'android' at runtime. Platform.select chooses values or functions per OS. Bundler resolution picks Component.ios.js vs Component.android.js when you split files. Native modules may expose entirely different method signatures—wrap them behind your own JS API."},{type:"table",headers:["Technique","When to use"],rows:[["Platform.select({ ios, android, default })","Small style or behavior differences"],["Platform.OS === 'ios' branch","Single conditional in component body"],["*.ios.js / *.android.js","Larger divergent implementations"],["Native modules","Hardware/OS services without JS equivalent"]]},{type:"heading",text:"Real-world use cases"},{type:"list",items:["KeyboardAvoidingView behavior padding on iOS only.","Shadow on iOS vs elevation on Android in shared StyleSheet.","Apple Sign In button only rendered on iOS."]},{type:"heading",text:"Common mistakes"},{type:"list",items:["Sprinkling Platform.OS across dozens of files instead of a platform module.","Importing NativeModules in shared code without lazy loading (startup cost).","Assuming feature parity when only one platform implements a native module."]},{type:"heading",text:"Best practices"},{type:"list",items:["Hide platform forks behind named functions (getKeyboardBehavior()).","Document unsupported platforms with graceful fallbacks.","Keep parity tests on both CI simulators/emulators."]},{type:"code",fileName:"platform-shadow.js",language:"javascript",code:`import { Platform, StyleSheet } from "react-native";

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
});`,explain:"Centralizing Platform.select keeps presentation components free of OS switches."},{type:"related",links:[{label:"StyleSheet",href:"/docs/react-native/stylesheet"}]}]},{slug:"navigation",title:"Navigation overview",description:"Stacks, tabs, deep linking concepts, and how navigation fits the RN architecture.",keywords:["navigation","react navigation","stack","tabs"],content:[{type:"heading",text:"Introduction"},{type:"paragraph",text:"Core React Native does not ship a router. React Navigation is the de facto library: native-stack for push/pop transitions, bottom tabs for primary sections, and nested navigators for real apps. Navigation state lives in JavaScript and drives which screen components mount."},{type:"heading",text:"How it works"},{type:"paragraph",text:"A container holds navigation state (routes, index). Navigators render the active screen and provide hooks like useNavigation and useRoute. Params pass serializable data between screens. Native stack uses platform transitions where configured."},{type:"diagram",kind:"tree",title:"Common navigator tree",nodes:[{kind:"root",label:"NavigationContainer",level:0},{kind:"tabs",label:"BottomTabNavigator",level:1},{kind:"stack",label:"NativeStack per tab",level:2},{kind:"screen",label:"Home, Details, Settings screens",level:3}]},{type:"table",headers:["Pattern","Library building block","Typical use"],rows:[["Push details","Native stack push","Drill into item"],["Auth gate","Conditional navigators","Signed-in vs signed-out trees"],["Modal flow","presentation: 'modal'","Short tasks above stack"],["Tabs","BottomTabNavigator","Primary app sections"],["Deep link","linking config on container","Open specific screen from URL"]]},{type:"heading",text:"Real-world use cases"},{type:"list",items:["E-commerce: tabs for Home/Cart/Profile with stack per catalog.","Onboarding wizards as a stack with guarded back navigation.","Universal links opening order status from email."]},{type:"heading",text:"Common mistakes"},{type:"list",items:["Passing non-serializable data (class instances) in route params.","Mounting heavy screens in all tabs instead of lazy tab mounting.","Mixing Modal for every subflow instead of stack screens."]},{type:"heading",text:"Best practices"},{type:"list",items:["Type routes with TypeScript param lists when using TS.","Reset navigation state on logout to prevent back to authenticated screens.","Colocate screen options (titles, header buttons) with screen components."]},{type:"related",links:[{label:"State management",href:"/docs/react-native/state"},{label:"Safe areas",href:"/docs/react-native/safe-area"}]}]},{slug:"state",title:"State management overview",description:"Local state, context, server cache libraries, and what belongs where in RN apps.",keywords:["state","context","redux","tanstack query"],content:[{type:"heading",text:"Introduction"},{type:"paragraph",text:"React Native apps use the same state models as React on the web: component useState for UI-local data, Context for dependency-light sharing, and dedicated libraries when many screens read/write shared or server-backed data."},{type:"heading",text:"How it works"},{type:"paragraph",text:"State updates schedule re-renders; native views update only where props changed. Server state libraries (TanStack Query, RTK Query) cache fetch results, dedupe requests, and expose loading/error flags. Global client stores (Zustand, Redux) help when unrelated screens must react to the same client-only data."},{type:"diagram",kind:"compare-labels",title:"Choosing a layer",items:[{label:"Component state",text:"Form field focus, toggles, sheet visibility—data owned by one screen."},{label:"Server cache",text:"API lists and detail payloads with staleness, retries, and background refresh."},{label:"Global client store",text:"Auth session, theme, feature flags consumed across navigators."}]},{type:"heading",text:"Real-world use cases"},{type:"list",items:["Cart badge count in global store while product pages stay lean.","Infinite feed backed by query cache with pull-to-refresh invalidation.","Authentication context wrapping NavigationContainer trees."]},{type:"heading",text:"Common mistakes"},{type:"list",items:["Duplicating API data in global store and query cache.","Storing navigation history manually instead of using the navigator.","Mutating nested state objects without producing new references."]},{type:"heading",text:"Best practices"},{type:"list",items:["Start with useState and lift state; add libraries when pain is measured.","Keep derived data as selectors or useMemo, not duplicated state fields.","Persist auth tokens with secure storage, not AsyncStorage alone."]},{type:"related",links:[{label:"API integration",href:"/docs/react-native/api"},{label:"Storage",href:"/docs/react-native/storage"}]}]},{slug:"api",title:"API integration overview",description:"fetch, errors, auth headers, loading UI, and networking constraints on mobile.",keywords:["fetch","api","network","axios"],content:[{type:"heading",text:"Introduction"},{type:"paragraph",text:"Mobile apps call HTTPS APIs like any client. Differences matter: spotty connectivity, background limitations, certificate pinning requirements, and stricter main-thread expectations for UI feedback while requests run."},{type:"heading",text:"How it works"},{type:"paragraph",text:"fetch returns a Promise; parse JSON in a second step and handle non-2xx explicitly. Attach Authorization headers from secure storage. Use AbortController to cancel in-flight requests when screens unmount or search text changes."},{type:"ordered-list",items:["Build request with method, headers, body.","await fetch(url, options) inside try/catch.","Check response.ok; parse JSON or text deliberately.","Map errors to user-visible messages and retry policy.","Update list/detail state or query cache on success."]},{type:"table",headers:["Concern","RN consideration"],rows:[["Cleartext HTTP","Blocked by default on Android 9+; use HTTPS"],["Timeouts","fetch has no default timeout—wrap with AbortSignal"],["Uploads","FormData supports file URIs from image pickers"],["Offline","Detect NetInfo; queue or show offline UI"]]},{type:"heading",text:"Real-world use cases"},{type:"list",items:["Paginated FlatList fed by REST with onEndReached.","OAuth token refresh interceptors in a shared api client module.","GraphQL with a single endpoint and typed operations."]},{type:"heading",text:"Common mistakes"},{type:"list",items:["Assuming failed fetch throws (network errors yes; 404 often resolves ok:false).","Logging sensitive tokens in Metro console during development.","Starting requests in render instead of useEffect or event handlers."]},{type:"heading",text:"Best practices"},{type:"list",items:["Centralize base URL and auth injection in one api.ts module.","Surface loading and error in UI with ActivityIndicator and retry actions.","Use a server cache library for deduped list/detail fetching."]},{type:"code",fileName:"api-client.js",language:"javascript",code:`const API_BASE = "https://api.example.com";

export async function apiGet(path, token, signal) {
  const response = await fetch(\`$\{API_BASE}$\{path}\`, {
    headers: {
      Accept: "application/json",
      Authorization: token ? \`Bearer $\{token}\` : "",
    },
    signal,
  });

  if (!response.ok) {
    const message = await response.text();
    throw new Error(message || \`HTTP $\{response.status}\`);
  }

  return response.json();
}`,explain:"Template literals build URLs and auth headers; callers pass AbortSignal from useEffect cleanup to avoid setState after unmount."},{type:"related",links:[{label:"FlatList",href:"/docs/react-native/flatlist"}]}]},{slug:"storage",title:"Storage",description:"AsyncStorage, secure storage, MMKV alternatives, and what not to persist.",keywords:["AsyncStorage","storage","persist","secure"],content:[{type:"heading",text:"Introduction"},{type:"paragraph",text:"Client-side storage keeps preferences, drafts, and cache entries across app launches. React Native does not include a SQL database in core; most apps use key-value stores and dedicated secure enclaves for secrets."},{type:"heading",text:"How it works"},{type:"paragraph",text:"@react-native-async-storage/async-storage persists string keys to native storage asynchronously—never block the UI thread waiting on disk. Values must be serialized (JSON.stringify). For tokens and credentials, use Keychain/Keystore wrappers (expo-secure-store, react-native-keychain)."},{type:"table",headers:["Store","Data type","Notes"],rows:[["AsyncStorage","String key/value","Large blobs slow; not encrypted"],["Secure storage","Small secrets","OS-backed encryption"],["MMKV / SQLite libs","Performance / relational","Community packages"],["FileSystem","Media, exports","Paths differ by platform"]]},{type:"heading",text:"Real-world use cases"},{type:"list",items:["Onboarding completed flag gating first-launch carousel.","Cached JSON catalog for offline browsing with TTL in metadata key.","Refresh token in secure storage; public prefs in AsyncStorage."]},{type:"heading",text:"Common mistakes"},{type:"list",items:["Storing JWT or PII unencrypted in AsyncStorage.","Assuming AsyncStorage is synchronous (always await).","Writing huge objects on every keystroke without debouncing."]},{type:"heading",text:"Best practices"},{type:"list",items:["Version persisted schema and migrate keys on app upgrade.","Clear storage on logout for user-scoped caches.","Measure size; prune old cache entries periodically."]},{type:"code",fileName:"persist-settings.js",language:"javascript",code:`import AsyncStorage from "@react-native-async-storage/async-storage";

const KEY = "settings:v1";

export async function loadSettings() {
  const raw = await AsyncStorage.getItem(KEY);
  return raw ? JSON.parse(raw) : { theme: "system", notifications: true };
}

export async function saveSettings(next) {
  await AsyncStorage.setItem(KEY, JSON.stringify(next));
}`,explain:"Version the key suffix (v1) so you can migrate without corrupting prior installs."},{type:"related",links:[{label:"State management",href:"/docs/react-native/state"}]}]},{slug:"debugging",title:"Debugging and performance",description:"DevTools, redboxes, Flipper, profiling lists, and JS thread hygiene.",keywords:["debugging","performance","hermes","flipper"],content:[{type:"heading",text:"Introduction"},{type:"paragraph",text:"Shipping smooth RN apps requires reading errors from Metro, symbolicating native crashes, and measuring frame drops on devices. Performance work targets the JavaScript thread (re-renders, heavy logic) and the UI thread (overdraw, expensive shadows, large images)."},{type:"heading",text:"How it works"},{type:"paragraph",text:"Development builds connect to Metro for fast refresh. React Native DevTools and Chrome-compatible debugging inspect components and profile renders. Release builds strip dev hooks and use Hermes bytecode for faster startup."},{type:"diagram",kind:"flow",title:"Debug workflow",steps:["Reproduce on device or emulator with dev menu open.","Read Metro redbox stack; fix JS exceptions first.","Use Performance monitor (FPS) while scrolling lists.","Profile with React DevTools why-did-you-render patterns.","Symbolicate native crashes from Xcode / Android Studio logs."]},{type:"subheading",text:"ActivityIndicator patterns"},{type:"paragraph",text:"ActivityIndicator shows indeterminate progress while async work runs. Pair with explicit error UI instead of infinite spinners when requests fail."},{type:"table",headers:["Prop","Description"],rows:[["animating","Boolean — pause spinner when false"],["size","'small' | 'large' or number"],["color","Tint color of the spinner"],["hidesWhenStopped","iOS: hide when animating false"]]},{type:"heading",text:"Real-world use cases"},{type:"list",items:["LoadingGate component wrapping screens until first fetch completes.","Investigating FlatList jank by memoizing rows and fixing keyExtractor.","Reducing TTI by deferring non-critical imports after first paint."]},{type:"heading",text:"Common mistakes"},{type:"list",items:["Profiling only on simulators with uncapped CPU.","Leaving console.log in tight scroll handlers.","Animating width/height instead of transform for 60fps motion."]},{type:"heading",text:"Best practices"},{type:"list",items:["Use React.memo / useCallback on list rows when profiling proves needed.","Prefer transform and opacity for animations (native driver capable).","Test release builds before signing off performance."]},{type:"code",fileName:"LoadingGate.js",language:"javascript",code:`import React from "react";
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
});`,explain:"Early return patterns keep screen components from mounting heavy trees before data is ready."},{type:"related",links:[{label:"Architecture",href:"/docs/react-native/architecture"},{label:"FlatList",href:"/docs/react-native/flatlist"}]}]}]},{slug:"javascript",title:"JavaScript",description:"Language fundamentals for React Native: values, functions, async flow, and patterns you use in every screen.",pages:[{slug:"index",title:"JavaScript overview",description:"What JavaScript is and which topics matter most in React Native apps.",keywords:["javascript","es6","overview"],content:[{type:"heading",text:"Introduction"},{type:"paragraph",text:"JavaScript is the programming language behind React Native. Your components, hooks, API clients, and business logic all run in a JavaScript runtime (Hermes on most modern RN projects). Understanding the language—not just React APIs—makes debugging, performance work, and state updates far easier."},{type:"paragraph",text:"This section walks from values and functions through async patterns and modules. Everything here applies in Metro bundler targets; there is no separate “React Native JavaScript.”"},{type:"heading",text:"What you will learn"},{type:"ordered-list",items:["Declare and update data with variables, types, and operators.","Structure logic with functions, scope, and closures.","Work with collections: arrays, objects, destructuring, and spread.","Handle network and timers with promises, async/await, and the event loop.","Organize code with classes, modules, and debounce/throttle utilities."]},{type:"diagram",kind:"flow",title:"Typical data flow in a React Native screen",steps:["User action (tap, type) fires an event handler.","Handler updates state or calls an async function.","fetch resolves JSON; you map it into component state.","React re-renders; native views update on the UI thread."]},{type:"related",links:[{label:"Variables",href:"/docs/javascript/variables"},{label:"Promises",href:"/docs/javascript/promises"},{label:"React overview",href:"/docs/react-fundamentals/index"},{label:"API overview",href:"/docs/api-reference/index"}]}]},{slug:"variables",title:"Variables",description:"var, let, and const—when to use each in app code.",keywords:["var","let","const","declaration"],content:[{type:"heading",text:"Introduction"},{type:"paragraph",text:"Variables are named bindings to values. In modern JavaScript you choose among three keywords. React Native codebases should default to const and let; avoid var in new code because its scope rules cause hard-to-spot bugs in callbacks and loops."},{type:"subheading",text:"const, let, and var compared"},{type:"table",headers:["Keyword","Reassign?","Scope","Typical use"],rows:[["const","No (binding)","Block","Default choice: state holders, imports, config"],["let","Yes","Block","Counters, loop indices, values that change"],["var","Yes","Function (legacy)","Avoid in new RN code"]]},{type:"paragraph",text:"const prevents rebinding the variable name; it does not freeze objects. You can still mutate object properties or array contents—React state updates usually replace the whole value instead of mutating in place."},{type:"heading",text:"Examples"},{type:"code",fileName:"variables.js",language:"javascript",code:`const API_VERSION = "v1"; // never reassign the name

let retryCount = 0;
retryCount += 1;

const user = { name: "Asha" };
user.name = "Asha N."; // OK: mutating properties, not rebinding user

// let and const are block-scoped
if (true) {
  const secret = "token";
}
// console.log(secret); // ReferenceError

for (let i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 0); // 0, 1, 2 — let captures each iteration
}`},{type:"callout",tone:"warning",text:"Using var in a loop with setTimeout logs the same final index every time. That pattern still appears in old snippets—prefer let."},{type:"related",links:[{label:"Data types",href:"/docs/javascript/data-types"},{label:"Scope",href:"/docs/javascript/scope"}]}]},{slug:"data-types",title:"Data types",description:"Primitives, objects, typeof, and checking values safely.",keywords:["string","number","boolean","null","undefined"],content:[{type:"heading",text:"Introduction"},{type:"paragraph",text:"JavaScript values belong to a small set of primitive types or to objects (including arrays and functions). API JSON maps cleanly to these types; knowing how equality and typeof behave prevents subtle UI bugs."},{type:"list",items:["Primitives: string, number, bigint, boolean, undefined, symbol.",'null is a special primitive (typeof quirk: typeof null === "object").',"Objects: plain objects, arrays, Date, Map, Set, functions.","All function components and hooks are values—functions are first-class."]},{type:"heading",text:"Checking and converting values"},{type:"code",fileName:"data-types.js",language:"javascript",code:`const title = "Hello";
const count = 42;
const active = true;
const missing = undefined;
const empty = null;

typeof title; // "string"
typeof count; // "number"
typeof active; // "boolean"
typeof missing; // "undefined"
typeof empty; // "object" (historical bug)

const items = ["a", "b"];
Array.isArray(items); // true

// Safe optional display
const label = user?.name ?? "Guest";

// Strict vs loose equality (prefer ===)
0 === false; // false
0 == false; // true — avoid == in app code`},{type:"callout",tone:"info",text:"React Native Text children must be strings or numbers. Coerce explicitly: String(value) or value?.toString() when rendering unknown API fields."},{type:"related",links:[{label:"Operators",href:"/docs/javascript/operators"},{label:"Objects",href:"/docs/javascript/objects"}]}]},{slug:"operators",title:"Operators",description:"Arithmetic, comparison, logic, and optional chaining for app logic.",keywords:["operators","===","&&","??","optional chaining"],content:[{type:"heading",text:"Introduction"},{type:"paragraph",text:"Operators combine values into expressions. In React Native you use them in event handlers, dependency arrays, and render conditions. Prefer predictable operators: === for equality, ?? for defaults, && for conditional rendering."},{type:"subheading",text:"Operators you reach for daily"},{type:"list",items:["Arithmetic: +, -, *, /, %, ** — watch string concatenation with +.","Comparison: ===, !==, >, <, >=, <=.","Logical: &&, ||, ! — short-circuit; && hides UI when left side is falsy.","Nullish coalescing: ?? — default only for null/undefined.","Optional chaining: ?. and ?.() — safe deep reads from API objects."]},{type:"heading",text:"Examples"},{type:"code",fileName:"operators.js",language:"javascript",code:`const price = 19.99;
const qty = 2;
const total = price * qty;

const isLoggedIn = Boolean(token);
const canSubmit = isLoggedIn && !isLoading && title.trim().length > 0;

// Defaults: ?? only replaces null/undefined
const pageSize = userSetting ?? 20;
const label = "" || "Untitled"; // "" is falsy — || replaces it (sometimes unwanted)

// Optional chaining on nested JSON
const city = profile?.address?.city;

// In JSX-style conditions (conceptually)
// {error && <ErrorBanner message={error} />}
// {items?.length > 0 ? <List data={items} /> : <EmptyState />}`},{type:"callout",tone:"tip",text:"Use Number.isNaN(x) instead of x === NaN. NaN is the only value not equal to itself."},{type:"related",links:[{label:"Conditional rendering",href:"/docs/react-fundamentals/conditional-rendering"}]}]},{slug:"functions",title:"Functions",description:"Declarations, expressions, arrow functions, and parameters.",keywords:["function","arrow","callback"],content:[{type:"heading",text:"Introduction"},{type:"paragraph",text:"Functions package reusable logic. React components are functions. Event handlers, fetch helpers, and custom hooks are functions too. Arrow functions are common because they are concise; they also lexically bind this (important for class methods vs callbacks)."},{type:"subheading",text:"Declaration styles"},{type:"list",items:["Function declaration: hoisted, good for top-level utilities.","Function expression: assigned to a const.","Arrow function: (args) => expression or block body.","Default parameters and rest: (...args) => {}."]},{type:"heading",text:"Examples"},{type:"code",fileName:"functions.js",language:"javascript",code:`function formatCurrency(amount, currency = "USD") {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
  }).format(amount);
}

const double = (n) => n * 2;

const sum = (first, ...rest) => rest.reduce((acc, n) => acc + n, first);

// Callback passed to array methods or FlatList
const ids = users.map((user) => user.id);

// Higher-order: returns a configured fetcher
function createGetResource(baseUrl) {
  return async function getResource(path) {
    const res = await fetch(\`$\{baseUrl}$\{path}\`);
    if (!res.ok) throw new Error(\`HTTP $\{res.status}\`);
    return res.json();
  };
}`},{type:"related",links:[{label:"Closures",href:"/docs/javascript/closures"},{label:"this keyword",href:"/docs/javascript/this-keyword"}]}]},{slug:"scope",title:"Scope",description:"Global, function, and block scope—and why it matters in hooks.",keywords:["scope","block","lexical"],content:[{type:"heading",text:"Introduction"},{type:"paragraph",text:"Scope determines where a variable name is visible. JavaScript uses lexical scoping: inner functions see outer bindings. React hooks rely on stable closures over scope from the render where they were created—misunderstanding scope leads to stale state in effects and callbacks."},{type:"diagram",kind:"tree",title:"Lexical scope nesting",nodes:[{kind:"module",label:"Module scope (imports, top-level const)",level:0},{kind:"function",label:"Function component scope (props, hooks)",level:1},{kind:"block",label:"Block scope (if, for, { } inside handler)",level:2},{kind:"inner",label:"Inner arrow callback sees outer bindings",level:3}]},{type:"heading",text:"Examples"},{type:"code",fileName:"scope.js",language:"javascript",code:`const theme = "dark"; // module scope

export function SettingsScreen({ userId, notifications, onSave }) {
  const handleSave = () => {
    // Closes over notifications and userId from this render
    onSave({ userId, notifications });
  };

  if (!userId) {
    const message = "Missing user"; // block scope only inside if
    return message;
  }

  return handleSave;
}`},{type:"callout",tone:"info",text:"Each render of a function component creates a fresh scope. Hooks always read variables from the render that created them unless you use refs or functional updates."},{type:"related",links:[{label:"Closures",href:"/docs/javascript/closures"},{label:"useState",href:"/docs/hooks/usestate"}]}]},{slug:"closures",title:"Closures",description:"Functions that remember their outer variables.",keywords:["closure","factory","stale closure"],content:[{type:"heading",text:"Introduction"},{type:"paragraph",text:"A closure is created when a function is defined inside another function and references variables from the outer function. The inner function keeps access to those variables even after the outer function returns. Closures power custom hooks, debounce helpers, and private module state."},{type:"paragraph",text:"In React Native, stale closures happen when an event handler or timer still references old state from a previous render. Fix with updated dependencies, functional setState, or refs for mutable latest values."},{type:"heading",text:"Examples"},{type:"code",fileName:"closures.js",language:"javascript",code:`function createLimiter(max) {
  let calls = 0;
  return function allowed() {
    if (calls >= max) return false;
    calls += 1;
    return true;
  };
}

const canRetry = createLimiter(3);

function makeGreeter(prefix) {
  return (name) => \`$\{prefix}, $\{name}\`;
}

const hi = makeGreeter("Hi");
hi("Asha"); // "Hi, Asha"

// Stale closure sketch (React)
// useEffect(() => {
//   const id = setInterval(() => {
//     setCount(count + 1); // always uses count from effect creation — stale
//   }, 1000);
//   return () => clearInterval(id);
// }, []); // fix: [count] or setCount(c => c + 1)`},{type:"related",links:[{label:"useEffect",href:"/docs/hooks/useeffect"},{label:"Debounce & throttle",href:"/docs/javascript/debounce-throttle"}]}]},{slug:"arrays",title:"Arrays",description:"Create, iterate, and update arrays immutably for React state.",keywords:["array","map","filter","immutable"],content:[{type:"heading",text:"Introduction"},{type:"paragraph",text:"Arrays model ordered lists: API rows, chat messages, onboarding steps. React state should be updated immutably—copy the array, change the copy, call setState—so React can detect changes and reconcile lists correctly."},{type:"list",items:["Read by index; length gives size.","map, filter, find, some, every, reduce transform without mutating originals.","Spread and concat add items; filter removes; map replaces one element.","sort reverses order in place—copy first if the array lives in state."]},{type:"heading",text:"Examples"},{type:"code",fileName:"arrays.js",language:"javascript",code:`const todos = [
  { id: 1, text: "Ship build", done: true },
  { id: 2, text: "Write tests", done: false },
];

const titles = todos.map((t) => t.text);
const open = todos.filter((t) => !t.done);

const addTodo = (list, text) => [
  ...list,
  { id: Date.now(), text, done: false },
];

const toggleTodo = (list, id) =>
  list.map((t) => (t.id === id ? { ...t, done: !t.done } : t));

const sorted = [...todos].sort((a, b) => a.text.localeCompare(b.text));`},{type:"callout",tone:"warning",text:"For long lists in React Native, pass arrays to FlatList instead of mapping huge arrays inside ScrollView."},{type:"related",links:[{label:"Lists and keys",href:"/docs/react-fundamentals/lists-keys"},{label:"Spread",href:"/docs/javascript/spread"}]}]},{slug:"objects",title:"Objects",description:"Records, nested JSON, and immutable updates.",keywords:["object","property","immutable"],content:[{type:"heading",text:"Introduction"},{type:"paragraph",text:"Objects store keyed fields—user profiles, navigation params, StyleSheet bundles. API responses deserialize to plain objects. When objects sit in React state, shallow-copy each level you change so references update and components re-render."},{type:"heading",text:"Examples"},{type:"code",fileName:"objects.js",language:"javascript",code:`const profile = {
  id: 10,
  name: "Asha",
  settings: { theme: "dark", push: true },
};

const renamed = { ...profile, name: "Asha N." };

const pushOff = {
  ...profile,
  settings: { ...profile.settings, push: false },
};

Object.keys(profile); // ["id", "name", "settings"]
Object.entries(profile.settings).forEach(([key, value]) => {
  console.log(key, value);
});

const field = "name";
profile[field]; // dynamic access`},{type:"related",links:[{label:"Destructuring",href:"/docs/javascript/destructuring"},{label:"JSON",href:"/docs/api-reference/json"}]}]},{slug:"destructuring",title:"Destructuring",description:"Unpack arrays and objects into local bindings.",keywords:["destructuring","rest","default"],content:[{type:"heading",text:"Introduction"},{type:"paragraph",text:"Destructuring pulls fields out of objects or elements out of arrays in one expression. It keeps React components readable: destructure props, hook return values, and API payloads at the top of your function."},{type:"heading",text:"Examples"},{type:"code",fileName:"destructuring.js",language:"javascript",code:`const user = { id: 1, name: "Asha", role: "admin" };
const { name, role = "viewer" } = user;

const [first, second, ...rest] = ["a", "b", "c", "d"];
// first "a", second "b", rest ["c", "d"]

function ProfileCard({ name, avatarUrl, onPress }) {
  return null; // props destructured in parameters
}

// Inside an async loader:
// const { data: posts, error } = await fetchPosts();

// Swap without temp variable
let a = 1;
let b = 2;
[a, b] = [b, a];`},{type:"related",links:[{label:"Props",href:"/docs/react-fundamentals/props"},{label:"Spread",href:"/docs/javascript/spread"}]}]},{slug:"spread",title:"Spread and rest",description:"Copy arrays and objects; collect remaining arguments.",keywords:["spread","rest","immutable"],content:[{type:"heading",text:"Introduction"},{type:"paragraph",text:"The ... syntax has two roles: spread expands iterables into literals or call arguments; rest collects remaining items into an array. Spread is the standard way to clone shallow structures and merge props in JSX."},{type:"heading",text:"Examples"},{type:"code",fileName:"spread.js",language:"javascript",code:`const defaults = { fontSize: 16, color: "#111" };
const titleStyle = { ...defaults, fontSize: 20, fontWeight: "700" };

const a = [1, 2];
const merged = [...a, 3, 4];

function logAll(level, ...messages) {
  messages.forEach((m) => console.log(level, m));
}

// React Native: pass style arrays — later entries win
// <Text style={[styles.base, isError && styles.error]} />

const extraProps = { accessibilityLabel: "Submit order" };
// <Pressable {...extraProps} onPress={submit} />`},{type:"callout",tone:"info",text:"Spread is shallow. Nested objects still share inner references unless you copy each nested level you mutate."},{type:"related",links:[{label:"Objects",href:"/docs/javascript/objects"},{label:"Composition",href:"/docs/react-fundamentals/composition"}]}]},{slug:"promises",title:"Promises",description:"Represent async results and chain network work.",keywords:["promise","then","catch","fetch"],content:[{type:"heading",text:"Introduction"},{type:"paragraph",text:"A Promise is an object representing a value that may arrive later—success (fulfilled) or failure (rejected). fetch returns a Promise; so do many React Native APIs. Promises let you chain .then handlers or await them inside async functions."},{type:"diagram",kind:"lifecycle",title:"Promise states",items:["Pending","Fulfilled","Rejected"],caption:"A promise settles once—either with a value or an error reason."},{type:"heading",text:"Examples"},{type:"code",fileName:"promises.js",language:"javascript",code:`function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

fetch("https://jsonplaceholder.typicode.com/posts/1")
  .then((res) => {
    if (!res.ok) throw new Error(\`HTTP $\{res.status}\`);
    return res.json();
  })
  .then((post) => console.log(post.title))
  .catch((err) => console.error(err))
  .finally(() => console.log("done"));

async function loadPost(id) {
  const res = await fetch(
    \`https://jsonplaceholder.typicode.com/posts/$\{id}\`
  );
  if (!res.ok) throw new Error(\`HTTP $\{res.status}\`);
  return res.json();
}

const results = await Promise.all([
  loadPost(1),
  loadPost(2),
]);`},{type:"related",links:[{label:"async/await",href:"/docs/javascript/async-await"},{label:"fetch",href:"/docs/api-reference/fetch"}]}]},{slug:"async-await",title:"async / await",description:"Write asynchronous code with synchronous style.",keywords:["async","await","try catch"],content:[{type:"heading",text:"Introduction"},{type:"paragraph",text:"async functions always return a Promise. await pauses within an async function until a Promise settles, then yields the fulfilled value or throws on rejection. Use try/catch around await for readable error handling in screens and services."},{type:"heading",text:"Examples"},{type:"code",fileName:"async-await.js",language:"javascript",code:`async function fetchProfile(token) {
  try {
    const response = await fetch("https://api.example.com/me", {
      headers: {
        Accept: "application/json",
        Authorization: \`Bearer $\{token}\`,
      },
    });

    if (!response.ok) {
      throw new Error(\`HTTP $\{response.status}\`);
    }

    return await response.json();
  } catch (error) {
    console.error("Profile load failed", error);
    throw error;
  }
}

// In React: call async functions from useEffect or event handlers
// useEffect(() => {
//   let cancelled = false;
//   (async () => {
//     const data = await fetchProfile(token);
//     if (!cancelled) setProfile(data);
//   })();
//   return () => { cancelled = true; };
// }, [token]);`},{type:"callout",tone:"warning",text:"Do not mark a React component function async—render must stay synchronous. Keep async work in effects or handlers."},{type:"related",links:[{label:"Event loop",href:"/docs/javascript/event-loop"},{label:"Error handling",href:"/docs/api-reference/error-handling"}]}]},{slug:"event-loop",title:"Event loop",description:"How JavaScript schedules work on a single thread.",keywords:["event loop","microtask","macrotask"],content:[{type:"heading",text:"Introduction"},{type:"paragraph",text:"JavaScript on React Native runs on one thread for your app logic (Hermes). The event loop takes tasks from queues: run synchronous code first, drain microtasks (promise callbacks), then take the next macrotask (timeouts, I/O callbacks). Long synchronous loops block touches, animations, and re-renders."},{type:"diagram",kind:"flow",title:"Simplified tick order",steps:["Execute the current synchronous call stack until empty.","Run all pending microtasks (Promise .then, queueMicrotask).","Render updates may be scheduled (React batching).","Take one macrotask (setTimeout, network callback) and repeat."]},{type:"heading",text:"Examples"},{type:"code",fileName:"event-loop.js",language:"javascript",code:`console.log("1 sync");

setTimeout(() => console.log("4 timeout"), 0);

Promise.resolve().then(() => console.log("3 microtask"));

console.log("2 sync");

// Output order: 1, 2, 3, 4

function heavySyncWork(rows) {
  // Bad: blocks UI — chunk work or move to native/worker if huge
  let sum = 0;
  for (let i = 0; i < rows; i++) sum += i;
  return sum;
}`},{type:"callout",tone:"info",text:"React 18 batches state updates inside events and promises. You still should not perform massive synchronous work on the JS thread during scroll or animation."},{type:"related",links:[{label:"Performance",href:"/docs/react-fundamentals/performance"},{label:"Promises",href:"/docs/javascript/promises"}]}]},{slug:"this-keyword",title:"this keyword",description:"How this is bound in functions, methods, and classes.",keywords:["this","bind","arrow function"],content:[{type:"heading",text:"Introduction"},{type:"paragraph",text:"this is a runtime binding—not a closure variable. Its value depends on how a function is called. Modern React Native apps rely on function components where this rarely matters; it still appears in class components, some native module callbacks, and event emitters."},{type:"list",items:["Method call: obj.method() — this is obj.","Plain function call: fn() — this is undefined in strict mode (modules are strict).","Arrow functions: no own this; inherit lexical this from surrounding scope.","class fields with arrow methods: stable this for passing callbacks."]},{type:"heading",text:"Examples"},{type:"code",fileName:"this-keyword.js",language:"javascript",code:`"use strict";

const counter = {
  value: 0,
  increment() {
    this.value += 1;
    return this.value;
  },
};

counter.increment(); // this === counter

const inc = counter.increment;
// inc(); // TypeError in strict mode — lost this

class Timer {
  constructor() {
    this.seconds = 0;
  }

  start() {
    this.id = setInterval(() => {
      this.seconds += 1; // arrow keeps lexical this from start()
    }, 1000);
  }

  stop() {
    clearInterval(this.id);
  }
}`},{type:"related",links:[{label:"Classes",href:"/docs/javascript/classes"},{label:"Functions",href:"/docs/javascript/functions"}]}]},{slug:"classes",title:"Classes",description:"Constructor syntax for objects and rare class components.",keywords:["class","extends","constructor"],content:[{type:"heading",text:"Introduction"},{type:"paragraph",text:"Classes are syntactic sugar over prototypes. New React Native UI should use function components, but you still see classes in older code, error types, and some third-party libraries. Know extends, super, and instance fields."},{type:"heading",text:"Examples"},{type:"code",fileName:"classes.js",language:"javascript",code:`class ApiError extends Error {
  constructor(message, { status, body } = {}) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.body = body;
  }
}

class SessionStore {
  #token = null;

  setToken(token) {
    this.#token = token;
  }

  get authHeader() {
    return this.#token ? { Authorization: \`Bearer $\{this.#token}\` } : {};
  }
}

const store = new SessionStore();
store.setToken("abc");
store.authHeader;`},{type:"callout",tone:"tip",text:"Prefer plain functions and hooks for UI. Use classes when extending built-ins like Error is clearest."},{type:"related",links:[{label:"Modules",href:"/docs/javascript/modules"},{label:"Error handling",href:"/docs/api-reference/error-handling"}]}]},{slug:"modules",title:"Modules",description:"import, export, and file boundaries in Metro projects.",keywords:["import","export","esm"],content:[{type:"heading",text:"Introduction"},{type:"paragraph",text:"ES modules split code into files with explicit dependencies. Metro bundles import graphs for React Native. Default exports work but named exports scale better for tree shaking clarity and refactoring."},{type:"list",items:["export const / export function — named exports.","export default — one primary export per file (screens often default-export).",'import { X } from "./file" — static, hoisted; circular imports need care.','Side-effect imports: import "./polyfill".']},{type:"heading",text:"Examples"},{type:"code",fileName:"modules",language:"javascript",code:`// api/client.js
export async function getJson(path) {
  const res = await fetch(path);
  if (!res.ok) throw new Error(\`HTTP $\{res.status}\`);
  return res.json();
}

export const API_BASE = "https://api.example.com";

// screens/FeedScreen.js
import React, { useEffect, useState } from "react";
import { Text, View } from "react-native";
import { API_BASE, getJson } from "../api/client";

export default function FeedScreen() {
  const [title, setTitle] = useState("Loading…");

  useEffect(() => {
    getJson(\`$\{API_BASE}/feed\`)
      .then((data) => setTitle(data.title))
      .catch(() => setTitle("Failed to load"));
  }, []);

  return (
    <View>
      <Text>{title}</Text>
    </View>
  );
}`},{type:"related",links:[{label:"Service architecture",href:"/docs/api-reference/service-architecture"}]}]},{slug:"debounce-throttle",title:"Debounce and throttle",description:"Limit how often handlers run for search, scroll, and resize.",keywords:["debounce","throttle","performance"],content:[{type:"heading",text:"Introduction"},{type:"paragraph",text:"Debounce waits until input pauses, then runs once—ideal for search-as-you-type. Throttle runs at most once per interval—ideal for scroll position listeners. Both use closures over timers; wire them in TextInput onChangeText or Animated event callbacks."},{type:"diagram",kind:"compare-labels",title:"Debounce vs throttle",items:[{label:"Debounce",text:"Fire after the user stops typing for N ms. Only the last burst runs."},{label:"Throttle",text:"Fire at most every N ms while events keep arriving. Keeps sampling steady."}]},{type:"heading",text:"Examples"},{type:"code",fileName:"debounce-throttle.js",language:"javascript",code:`function debounce(fn, waitMs) {
  let timeoutId;
  return function debounced(...args) {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => fn.apply(this, args), waitMs);
  };
}

function throttle(fn, waitMs) {
  let last = 0;
  let trailing;
  return function throttled(...args) {
    const now = Date.now();
    const remaining = waitMs - (now - last);
    if (remaining <= 0) {
      last = now;
      fn.apply(this, args);
    } else if (!trailing) {
      trailing = setTimeout(() => {
        last = Date.now();
        trailing = null;
        fn.apply(this, args);
      }, remaining);
    }
  };
}

// const onQueryChange = debounce((text) => fetchResults(text), 300);`},{type:"callout",tone:"warning",text:"Clear timers on unmount. In useEffect cleanups, call debounced.cancel if you add one, or store the timeout id in a ref."},{type:"related",links:[{label:"Closures",href:"/docs/javascript/closures"},{label:"Performance",href:"/docs/react-fundamentals/performance"}]}]}]},{slug:"react-fundamentals",title:"React",description:"Component model, state, and rendering concepts shared by React on the web and React Native.",pages:[{slug:"index",title:"What is React?",description:"Declarative UI, components, and how React Native fits the picture.",keywords:["react","declarative","react native"],content:[{type:"heading",text:"Introduction"},{type:"paragraph",text:"React is a library for building user interfaces from reusable components. You describe what the UI should look like for a given state; React updates the view when state changes. On the web, React targets the DOM; React Native uses the same ideas but renders to native iOS and Android views."},{type:"paragraph",text:"You do not imperatively tweak widgets. Instead you pass data into components as props, hold local data in state, and let React reconcile differences between renders."},{type:"diagram",kind:"compare-labels",title:"React web vs React Native",items:[{label:"React (web)",text:"Components return JSX mapped to HTML elements (div, button). Styling uses CSS. Events are DOM events (onClick)."},{label:"React Native",text:"Components return JSX mapped to native primitives (View, Text, Pressable). Styling uses StyleSheet objects. Gestures use the native responder system."}],caption:"Hooks, context, and reconciliation rules are the same; primitives and layout differ."},{type:"heading",text:"Mental model"},{type:"list",items:["UI = f(state, props).","One-way data flow: props down, events up.","Re-renders are cheap to request but should stay purposeful.","Composition beats inheritance for sharing UI."]},{type:"code",fileName:"HelloApp.js",language:"javascript",code:`import React from "react";
import { SafeAreaView, Text, StyleSheet } from "react-native";

export default function App() {
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Hello, React Native</Text>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center" },
  title: { fontSize: 20, fontWeight: "600" },
});`},{type:"related",links:[{label:"JSX",href:"/docs/react-fundamentals/jsx"},{label:"React Native basics",href:"/docs/react-native/index"}]}]},{slug:"jsx",title:"JSX",description:"Syntax for describing UI trees in JavaScript.",keywords:["jsx","elements","fragments"],content:[{type:"heading",text:"Introduction"},{type:"paragraph",text:"JSX is a syntax extension that looks like HTML inside JavaScript. Under the hood, JSX compiles to React.createElement(type, props, ...children). You must close all tags, use className on the web but style objects in React Native, and wrap adjacent elements in a fragment or parent."},{type:"subheading",text:"Rules of thumb"},{type:"list",items:["One parent per return (or use <>...</> fragments).","Embed expressions with {curly braces}.","camelCase prop names (onPress, not onclick in RN).","JSX is not a string—do not quote it."]},{type:"heading",text:"Examples"},{type:"code",fileName:"jsx.js",language:"javascript",code:`import React from "react";
import { View, Text } from "react-native";

export function Greeting({ name, vip }) {
  return (
  <>
      <View>
        <Text>Hello, {name ?? "Guest"}</Text>
        {vip ? <Text>VIP</Text> : null}
      </View>
    </>
  );
}

// Compiled shape (simplified):
// React.createElement(
//   View,
//   null,
//   React.createElement(Text, null, "Hello, ", name)
// );`},{type:"related",links:[{label:"Components",href:"/docs/react-fundamentals/components"}]}]},{slug:"components",title:"Components",description:"Function components, files, and composition.",keywords:["component","function component"],content:[{type:"heading",text:"Introduction"},{type:"paragraph",text:"Components are named, reusable UI units. Modern code uses function components exclusively. Split screens into presentational pieces (Card, Avatar, EmptyState) with clear prop interfaces. React Native screens typically live under app/ or src/screens/ and default-export one component."},{type:"heading",text:"Examples"},{type:"code",fileName:"ProductCard.js",language:"javascript",code:`import React from "react";
import { View, Text, StyleSheet } from "react-native";

function Badge({ label }) {
  return (
    <View style={styles.badge}>
      <Text style={styles.badgeText}>{label}</Text>
    </View>
  );
}

export function ProductCard({ title, price, tag }) {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.price}>$\{price}</Text>
      {tag ? <Badge label={tag} /> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  card: { padding: 16, borderWidth: 1, borderColor: "#ccc", borderRadius: 8 },
  title: { fontSize: 16, fontWeight: "600" },
  price: { marginTop: 4 },
  badge: { marginTop: 8, alignSelf: "flex-start", paddingHorizontal: 8, paddingVertical: 2, backgroundColor: "#eee" },
  badgeText: { fontSize: 12 },
});`},{type:"callout",tone:"info",text:"On the web you might use semantic HTML elements; in React Native you compose View and Text instead of div and span."},{type:"related",links:[{label:"Composition",href:"/docs/react-fundamentals/composition"},{label:"Props",href:"/docs/react-fundamentals/props"}]}]},{slug:"props",title:"Props",description:"Inputs to components—read-only data from parents.",keywords:["props","read-only","children"],content:[{type:"heading",text:"Introduction"},{type:"paragraph",text:"Props are arguments to your component function. They flow from parent to child and must be treated as immutable inside the child. Changing UI means the parent passes new props or updates its own state. children is a special prop: nested JSX between opening and closing tags."},{type:"heading",text:"Examples"},{type:"code",fileName:"props.js",language:"javascript",code:`import React from "react";
import { Pressable, Text, View, StyleSheet } from "react-native";

export function PrimaryButton({ label, onPress, disabled }) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={[styles.btn, disabled && styles.disabled]}
    >
      <Text style={styles.label}>{label}</Text>
    </Pressable>
  );
}

export function Card({ title, children }) {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>{title}</Text>
      {children}
    </View>
  );
}

// <PrimaryButton label="Save" onPress={save} />
// <Card title="Details"><Text>Body</Text></Card>`},{type:"callout",tone:"warning",text:"Do not mutate props or objects you receive from parents. Clone or lift state up when both sides need write access."},{type:"related",links:[{label:"State",href:"/docs/react-fundamentals/state"},{label:"Lifting state",href:"/docs/react-fundamentals/lifting-state"}]}]},{slug:"state",title:"State",description:"Local mutable UI data and setState patterns.",keywords:["state","useState","re-render"],content:[{type:"heading",text:"Introduction"},{type:"paragraph",text:"State is data a component owns and can change over time. When state updates, React schedules a re-render. In function components use the useState hook (see Hooks section for detail). Updates are asynchronous and may batch—use functional updates when the next state depends on the previous."},{type:"heading",text:"Examples"},{type:"code",fileName:"state-counter.js",language:"javascript",code:`import React, { useState } from "react";
import { Pressable, Text, View, StyleSheet } from "react-native";

export function Counter() {
  const [count, setCount] = useState(0);

  return (
    <View style={styles.row}>
      <Pressable style={styles.btn} onPress={() => setCount((c) => c - 1)}>
        <Text>−</Text>
      </Pressable>
      <Text style={styles.value}>{count}</Text>
      <Pressable style={styles.btn} onPress={() => setCount((c) => c + 1)}>
        <Text>+</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: "row", alignItems: "center", gap: 12 },
  btn: { padding: 12, borderWidth: 1, borderColor: "#111" },
  value: { minWidth: 32, textAlign: "center", fontSize: 18 },
});`},{type:"related",links:[{label:"useState",href:"/docs/hooks/usestate"},{label:"Rendering",href:"/docs/react-fundamentals/rendering"}]}]},{slug:"rendering",title:"Rendering",description:"When React paints UI and what triggers a render.",keywords:["render","re-render","batch"],content:[{type:"heading",text:"Introduction"},{type:"paragraph",text:"Render is calling your component function to produce an element tree. React compares the new tree with the last one and applies minimal updates to the host (DOM or native). A component re-renders when its state changes, its parent re-renders and passes new props, or a subscribed context value changes."},{type:"ordered-list",items:["Event handler calls setState or parent updates props.","React calls the component function again.","Reconciliation diffing decides which host nodes move, update props, or unmount.","React Native commits layout and paint on the native side."]},{type:"callout",tone:"info",text:"Rendering is not committing. Keep render pure—no network side effects or subscriptions inside the component body; use useEffect instead."},{type:"related",links:[{label:"Virtual DOM",href:"/docs/react-fundamentals/virtual-dom"},{label:"Performance",href:"/docs/react-fundamentals/performance"}]}]},{slug:"virtual-dom",title:"Virtual DOM and reconciliation",description:"Element trees, diffing, and the Fiber model (conceptual).",keywords:["reconciliation","fiber","virtual dom"],content:[{type:"heading",text:"Introduction"},{type:"paragraph",text:"React builds a lightweight description of UI—React elements—as a tree. On each render it compares the new tree with the previous snapshot (reconciliation) to find changes. The term Virtual DOM is shorthand; React 18’s Fiber architecture can pause, prioritize, and resume work for smoother UX."},{type:"paragraph",text:"React Native uses the same reconciler; host components are View and Text instead of div and span. Keys help React match list items across renders."},{type:"diagram",kind:"flow",title:"Reconciliation at a glance",steps:["Render produces a new element tree.","Diff against previous tree per component type and key.","Mark prop/text changes on host nodes.","Commit updates to native views or DOM."]},{type:"related",links:[{label:"Lists and keys",href:"/docs/react-fundamentals/lists-keys"}]}]},{slug:"conditional-rendering",title:"Conditional rendering",description:"Show UI branches based on state and props.",keywords:["conditional","&&","ternary"],content:[{type:"heading",text:"Introduction"},{type:"paragraph",text:"Not every component tree is static. Return different elements based on loading flags, errors, permissions, or empty data. Use if/return for early exits, ternary for two branches, and && for optional single elements—mind falsy numbers (0) rendering accidentally."},{type:"heading",text:"Examples"},{type:"code",fileName:"conditional.js",language:"javascript",code:`import React from "react";
import { ActivityIndicator, Text, View } from "react-native";

export function Feed({ status, error, items }) {
  if (status === "loading") {
    return <ActivityIndicator />;
  }

  if (error) {
    return <Text role="alert">{error}</Text>;
  }

  if (items.length === 0) {
    return <Text>No posts yet.</Text>;
  }

  return (
    <View>
      {items.map((item) => (
        <Text key={item.id}>{item.title}</Text>
      ))}
    </View>
  );
}`},{type:"callout",tone:"tip",text:"Prefer early returns for loading and error screens—they keep the happy path unindented."},{type:"related",links:[{label:"Loading states",href:"/docs/api-reference/loading-states"}]}]},{slug:"lists-keys",title:"Lists and keys",description:"Render collections and why stable keys matter.",keywords:["list","key","flatlist"],content:[{type:"heading",text:"Introduction"},{type:"paragraph",text:"Lists map data rows to row components. Keys tell React which item is which across reorders, inserts, and deletes. Use stable ids from your data—never array index when the list can change order. On React Native, prefer FlatList or SectionList for performance; map is fine for tiny static lists."},{type:"heading",text:"Examples"},{type:"code",fileName:"lists-keys.js",language:"javascript",code:`import React from "react";
import { FlatList, Text, View, StyleSheet } from "react-native";

export function MessageList({ messages }) {
  return (
    <FlatList
      data={messages}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <View style={styles.row}>
          <Text>{item.author}</Text>
          <Text>{item.body}</Text>
        </View>
      )}
      ItemSeparatorComponent={() => <View style={styles.sep} />}
    />
  );
}

const styles = StyleSheet.create({
  row: { padding: 12 },
  sep: { height: 1, backgroundColor: "#eee" },
});`},{type:"callout",tone:"warning",text:"Web virtualized libraries (react-window) differ from RN lists, but the key rules are identical."},{type:"related",links:[{label:"Arrays",href:"/docs/javascript/arrays"}]}]},{slug:"events",title:"Events",description:"Handlers, synthetic events on web, and Pressable in RN.",keywords:["events","onPress","handler"],content:[{type:"heading",text:"Introduction"},{type:"paragraph",text:"Events connect user input to state updates. On the web, React normalizes DOM events (onClick). React Native uses direct props like onPress and onChangeText on built-in components. Handlers receive an event object or value; call setState or invoke a parent callback passed via props."},{type:"heading",text:"Examples"},{type:"code",fileName:"events.js",language:"javascript",code:`import React, { useState } from "react";
import { Pressable, Text, TextInput, View, StyleSheet } from "react-native";

export function SearchField({ onSubmit }) {
  const [query, setQuery] = useState("");

  return (
    <View style={styles.row}>
      <TextInput
        value={query}
        onChangeText={setQuery}
        placeholder="Search"
        style={styles.input}
        returnKeyType="search"
        onSubmitEditing={() => onSubmit(query)}
      />
      <Pressable style={styles.btn} onPress={() => onSubmit(query)}>
        <Text>Go</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: "row", gap: 8, padding: 16 },
  input: { flex: 1, borderWidth: 1, borderColor: "#ccc", padding: 10 },
  btn: { padding: 10, borderWidth: 1, borderColor: "#111" },
});`},{type:"related",links:[{label:"Forms",href:"/docs/react-fundamentals/forms"}]}]},{slug:"forms",title:"Forms",description:"Controlled inputs and submit flow in React Native.",keywords:["forms","controlled","TextInput"],content:[{type:"heading",text:"Introduction"},{type:"paragraph",text:"A controlled input displays value from state and pipes changes through onChangeText. The React state is the source of truth—ideal for validation and submit buttons. On the web you also handle form onSubmit; in React Native you typically wire Pressable or onSubmitEditing instead of a native form element."},{type:"heading",text:"Examples"},{type:"code",fileName:"forms.js",language:"javascript",code:`import React, { useState } from "react";
import { Pressable, Text, TextInput, View, StyleSheet } from "react-native";

export function SignInForm({ onSignIn }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const valid = email.includes("@") && password.length >= 8;

  return (
    <View style={styles.form}>
      <TextInput
        autoCapitalize="none"
        keyboardType="email-address"
        value={email}
        onChangeText={setEmail}
        placeholder="Email"
        style={styles.input}
      />
      <TextInput
        secureTextEntry
        value={password}
        onChangeText={setPassword}
        placeholder="Password"
        style={styles.input}
      />
      <Pressable
        disabled={!valid}
        style={[styles.submit, !valid && styles.disabled]}
        onPress={() => onSignIn({ email, password })}
      >
        <Text>Sign in</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  form: { padding: 16, gap: 12 },
  input: { borderWidth: 1, borderColor: "#ccc", padding: 12, borderRadius: 8 },
  submit: { padding: 14, alignItems: "center", borderWidth: 1, borderColor: "#111" },
  disabled: { opacity: 0.5 },
});`},{type:"related",links:[{label:"State",href:"/docs/react-fundamentals/state"}]}]},{slug:"context",title:"Context",description:"Share values without prop drilling.",keywords:["context","provider","useContext"],content:[{type:"heading",text:"Introduction"},{type:"paragraph",text:"Context passes data through the tree without manually threading props on every level. Create a context, wrap a subtree with Provider, read with useContext. Good for theme, auth session, or locale—avoid putting fast-changing values in context or everything below re-renders."},{type:"heading",text:"Examples"},{type:"code",fileName:"context-theme.js",language:"javascript",code:`import React, { createContext, useContext, useMemo, useState } from "react";
import { Text, View } from "react-native";

const ThemeContext = createContext({ mode: "light" });

export function ThemeProvider({ children }) {
  const [mode, setMode] = useState("light");
  const value = useMemo(() => ({ mode, setMode }), [mode]);
  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
}

export function ThemedTitle({ children }) {
  const { mode } = useContext(ThemeContext);
  return (
    <View>
      <Text style={{ color: mode === "dark" ? "#fff" : "#111" }}>{children}</Text>
    </View>
  );
}`},{type:"related",links:[{label:"Composition",href:"/docs/react-fundamentals/composition"}]}]},{slug:"composition",title:"Composition",description:"Build complex UI by nesting components and slots.",keywords:["composition","children","slots"],content:[{type:"heading",text:"Introduction"},{type:"paragraph",text:"React favors composition over class inheritance. Share behavior with hooks and share layout by wrapping children. A Screen can render a Header, pass actions as props, or expose children for flexible content—same pattern on web and React Native."},{type:"heading",text:"Examples"},{type:"code",fileName:"composition.js",language:"javascript",code:`import React from "react";
import { View, Text, StyleSheet } from "react-native";

export function Screen({ title, actions, children }) {
  return (
    <View style={styles.screen}>
      <View style={styles.header}>
        <Text style={styles.title}>{title}</Text>
        <View style={styles.actions}>{actions}</View>
      </View>
      <View style={styles.body}>{children}</View>
    </View>
  );
}

// <Screen title="Inbox" actions={<FilterButton />}>
//   <MessageList />
// </Screen>`},{type:"related",links:[{label:"Components",href:"/docs/react-fundamentals/components"}]}]},{slug:"lifting-state",title:"Lifting state up",description:"Share sibling state from a common parent.",keywords:["lifting state","shared state"],content:[{type:"heading",text:"Introduction"},{type:"paragraph",text:"When two components must reflect the same data, move state to their closest common ancestor and pass values down via props. Callbacks let children request updates. This pattern powers filters with lists, wizards with steps, and controlled form fields."},{type:"diagram",kind:"tree",title:"State lifted to parent",nodes:[{kind:"parent",label:"Parent holds selectedId state",level:0},{kind:"child",label:"List receives selectedId + onSelect",level:1},{kind:"child",label:"Detail receives selectedId",level:1}]},{type:"heading",text:"Examples"},{type:"code",fileName:"lifting-state.js",language:"javascript",code:`import React, { useState } from "react";
import { Pressable, Text, View } from "react-native";

function ItemList({ items, selectedId, onSelect }) {
  return items.map((item) => (
    <Pressable key={item.id} onPress={() => onSelect(item.id)}>
      <Text style={{ fontWeight: item.id === selectedId ? "700" : "400" }}>
        {item.label}
      </Text>
    </Pressable>
  ));
}

function ItemDetail({ items, selectedId }) {
  const item = items.find((i) => i.id === selectedId);
  return <Text>{item ? item.description : "Select an item"}</Text>;
}

export function Browser() {
  const items = [
    { id: "a", label: "Alpha", description: "First item" },
    { id: "b", label: "Beta", description: "Second item" },
  ];
  const [selectedId, setSelectedId] = useState(items[0].id);

  return (
    <View>
      <ItemList items={items} selectedId={selectedId} onSelect={setSelectedId} />
      <ItemDetail items={items} selectedId={selectedId} />
    </View>
  );
}`},{type:"related",links:[{label:"Props",href:"/docs/react-fundamentals/props"},{label:"Context",href:"/docs/react-fundamentals/context"}]}]},{slug:"performance",title:"Performance",description:"Memoization, lists, and avoiding wasted renders.",keywords:["performance","memo","useCallback"],content:[{type:"heading",text:"Introduction"},{type:"paragraph",text:"React is fast by default, but mobile devices punish unnecessary work. Measure first with the React Native perf monitor or Flipper. Then apply targeted fixes: virtualized lists, stable keys, React.memo for pure rows, useCallback/useMemo where profiling shows benefit—not everywhere."},{type:"list",items:["Avoid huge maps inside ScrollView—use FlatList.","Split context so infrequent values do not disturb lists.","Keep state as local as possible.","Defer heavy JS with InteractionManager.runAfterInteractions when appropriate."]},{type:"heading",text:"Examples"},{type:"code",fileName:"performance-memo.js",language:"javascript",code:`import React, { memo, useCallback } from "react";
import { FlatList, Pressable, Text, StyleSheet } from "react-native";

const Row = memo(function Row({ title, onPress }) {
  return (
    <Pressable style={styles.row} onPress={onPress}>
      <Text>{title}</Text>
    </Pressable>
  );
});

export function ItemList({ items, onOpen }) {
  const renderItem = useCallback(
    ({ item }) => <Row title={item.title} onPress={() => onOpen(item.id)} />,
    [onOpen]
  );

  return (
    <FlatList
      data={items}
      keyExtractor={(item) => item.id}
      renderItem={renderItem}
      initialNumToRender={12}
    />
  );
}

const styles = StyleSheet.create({ row: { padding: 16 } });`},{type:"related",links:[{label:"useCallback",href:"/docs/hooks/usecallback"},{label:"Event loop",href:"/docs/javascript/event-loop"}]}]}]},{slug:"hooks",title:"Hooks",description:"Theory-first guide to React Hooks in React Native: state, effects, context, refs, memoization, reducers, and custom hooks.",pages:[{slug:"index",title:"Hooks overview",description:"What Hooks are, why they exist, the Rules of Hooks, and how they fit functional components in React Native.",keywords:["hooks","rules of hooks","functional components","react native"],content:[{type:"heading",text:"Introduction"},{type:"paragraph",text:"Hooks are functions that let you use React features—state, lifecycle side effects, context, and more—from function components. Before Hooks, those capabilities lived mainly in class components or higher-order patterns. Today, function components plus Hooks are the standard way to build React Native screens."},{type:"paragraph",text:"A Hook call always starts with use (useState, useEffect, useRef). Each call is tied to one place in your component tree. React stores Hook state on the fiber for that component instance, so the same component type rendered in two places has two independent sets of Hook data."},{type:"heading",text:"Why Hooks were introduced"},{type:"list",items:["Reuse stateful logic without wrapper components (render props, HOCs) or deep trees.","Colocate related logic instead of splitting it across lifecycle methods (componentDidMount, componentDidUpdate, componentWillUnmount).","Simpler mental model: one function component, explicit dependencies, predictable data flow.","Same React model for web and React Native—Hooks work identically in both."]},{type:"callout",tone:"info",text:"React Native does not ship alternate Hook APIs. You import Hooks from react, and use React Native primitives (View, Text, FlatList) inside the component body like any React app."},{type:"heading",text:"How it works"},{type:"paragraph",text:"On each render, React walks your function from top to bottom. Hook calls must happen in the same order every time. React associates the first useState with slot 0, the first useEffect with slot 1, and so on. If you skip a Hook on one render and call it on the next, the slots shift and state corrupts—that is why the Rules of Hooks exist."},{type:"diagram",kind:"lifecycle",title:"One render cycle (simplified)",items:["Component function runs","Hooks read/update stored state","Return JSX (native views)"],caption:"After JSX is committed, layout runs and passive effects (useEffect) are scheduled."},{type:"subheading",text:"Hooks and functional components"},{type:"paragraph",text:"Function components are plain JavaScript functions that accept props and return React elements. Hooks are only valid inside those functions (or inside custom Hooks). They do not run inside class components, regular event handlers, or arbitrary utility functions."},{type:"diagram",kind:"tree",title:"Where Hook state lives",nodes:[{kind:"screen",label:"ProfileScreen (instance A)",level:0},{kind:"hook",label:"useState → name, avatarUrl",level:1},{kind:"hook",label:"useEffect → subscription cleanup",level:1},{kind:"screen",label:"ProfileScreen (instance B)",level:0},{kind:"hook",label:"Separate useState / useEffect slots",level:1}],caption:"Two mounts of the same component type do not share Hook state."},{type:"heading",text:"Rules of Hooks"},{type:"ordered-list",items:["Only call Hooks at the top level—never inside loops, conditions, or nested functions (except custom Hooks).","Only call Hooks from React function components or from custom Hooks (functions whose names start with use)."]},{type:"diagram",kind:"flow",title:"Valid vs invalid Hook placement",steps:["Top level of ProfileScreen → valid","Inside if (loggedIn) { useState(...) } → invalid","Inside items.map(() => useEffect(...)) → invalid","Inside function useProfile() { useState(...) } → valid (custom Hook)"],caption:"Lint rules eslint-plugin-react-hooks enforce these patterns."},{type:"callout",tone:"warning",text:"Breaking the Rules of Hooks causes subtle bugs: wrong state values, effects that never run, or crashes. Fix structure first; do not rely on runtime warnings alone."},{type:"heading",text:"Built-in Hooks at a glance"},{type:"table",headers:["Hook","Primary purpose"],rows:[["useState","Local component state"],["useReducer","State with explicit transitions / complex updates"],["useEffect","Side effects after paint (fetch, subscriptions, timers)"],["useLayoutEffect","Synchronous effects after layout, before paint"],["useContext","Read context without prop drilling"],["useRef","Mutable value that persists; host instance refs"],["useMemo","Cache expensive calculations"],["useCallback","Cache function identity"]]},{type:"heading",text:"Syntax and structure"},{type:"paragraph",text:"Import Hooks from react. Call them unconditionally at the top of your component, then use the returned values in JSX or other Hooks."},{type:"code",fileName:"hooks-import-pattern.js",language:"javascript",explain:"Shows the typical import list for a screen that combines state, effects, and memoization.",code:`import React, {
  useState,
  useEffect,
  useRef,
  useCallback,
  useMemo,
} from "react";
import { View, Text, ActivityIndicator } from "react-native";

export function DataScreen({ userId }) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const cancelled = useRef(false);

  const refetch = useCallback(async () => {
    setLoading(true);
    try {
      const response = await fetch(\`https://api.example.com/users/$\{userId}\`);
      const json = await response.json();
      if (!cancelled.current) setData(json);
    } finally {
      if (!cancelled.current) setLoading(false);
    }
  }, [userId]);

  useEffect(() => {
    cancelled.current = false;
    refetch();
    return () => {
      cancelled.current = true;
    };
  }, [refetch]);

  const title = useMemo(() => data?.name ?? "User", [data]);

  if (loading) return <ActivityIndicator />;
  return (
    <View>
      <Text>{title}</Text>
    </View>
  );
}`},{type:"heading",text:"Common mistakes"},{type:"list",items:["Calling Hooks after an early return when that return is conditional across renders.","Treating Hook return values as global—each component instance has its own.","Using useEffect for everything that should be event handlers or derived render logic.","Memoizing prematurely with useMemo/useCallback before measuring real re-render cost."]},{type:"heading",text:"Best practices"},{type:"list",items:["Enable eslint-plugin-react-hooks and fix dependency warnings deliberately.","Extract repeated stateful logic into custom Hooks named useSomething.","Keep components focused; compose Hooks rather than creating god-screens.","Learn one Hook deeply (useState, useEffect) before optimizing with memo Hooks."]},{type:"related",links:[{label:"useState",href:"/docs/hooks/usestate"},{label:"useEffect",href:"/docs/hooks/useeffect"},{label:"Custom hooks",href:"/docs/hooks/custom-hooks"}]}]},{slug:"usestate",title:"useState",description:"Declare and update local state in function components, including functional updates and lazy initialization.",keywords:["useState","setState","re-render","functional update"],content:[{type:"heading",text:"Introduction"},{type:"paragraph",text:"useState adds local, component-scoped state to a function component. When you call the setter, React schedules a re-render with the new value. In React Native, that means your screen re-renders and native views update to match the latest state."},{type:"paragraph",text:"State updates are asynchronous and may be batched when several setters run in the same event turn. React compares the next state to the previous with Object.is and skips re-render if nothing changed."},{type:"heading",text:"How it works"},{type:"paragraph",text:"On the first render, useState(initial) stores initial in Hook memory and returns [state, setState]. On later renders, React returns the latest stored value. setState(next) or setState(prev => next) enqueues an update; after render, subscribers (your component) run again."},{type:"diagram",kind:"flow",title:"State update flow",steps:["User taps Switch → onValueChange fires","setEnabled(next) enqueues update","React re-renders NotificationSettings","Switch receives new value prop"]},{type:"heading",text:"Syntax and structure"},{type:"table",headers:["Form","Meaning"],rows:[["useState(initial)","Initial state for first render only"],["useState(() => initial)","Lazy initial state; initializer runs once"],["setState(value)","Replace state with value"],["setState(prev => next)","Compute next state from previous"]]},{type:"callout",tone:"tip",text:"Use the functional form setCount(c => c + 1) when the new state depends on the previous state, especially inside callbacks that may close over stale values."},{type:"heading",text:"Practical example"},{type:"code",fileName:"useStateForm.js",language:"javascript",explain:"Toggle and counter on one screen: direct value update plus functional increment.",code:`import React, { useState } from "react";
import { Switch, Text, View, StyleSheet } from "react-native";

export function NotificationSettings() {
  const [enabled, setEnabled] = useState(false);
  const [times, setTimes] = useState(0);

  return (
    <View style={styles.row}>
      <Text>Push notifications</Text>
      <Switch
        value={enabled}
        onValueChange={(next) => {
          setEnabled(next);
          setTimes((t) => t + 1);
        }}
      />
      <Text>Toggled {times} times</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { padding: 16, gap: 8 },
});`},{type:"code",fileName:"useStateLazyInit.js",language:"javascript",explain:"Lazy initializer avoids recomputing expensive default state on every render.",code:`import React, { useState } from "react";
import { Text } from "react-native";

function readCachedTheme() {
  // Called only on first mount when using the function form.
  return "light";
}

export function ThemeBadge() {
  const [theme] = useState(() => readCachedTheme());
  return <Text>Theme: {theme}</Text>;
}`},{type:"callout",tone:"info",text:"Objects and arrays in state must be updated immutably: spread or copy, then setState. Mutating state in place does not trigger a re-render."},{type:"heading",text:"Common mistakes"},{type:"list",items:["Mutating state directly (items.push, user.name = 'x') instead of creating new references.","Assuming setState merges top-level keys like class setState—useState replaces the whole value unless you store an object and spread it yourself.","Reading state immediately after setState expecting it to be updated in the same function.","Storing derived values in state that you can compute from props or other state during render."]},{type:"heading",text:"Best practices"},{type:"list",items:["Split unrelated state into separate useState calls for clarity.","Lift state up when multiple children need the same data.","Use useReducer when transitions have many fields or explicit action types.","Colocate state as close as possible to the UI that uses it."]},{type:"related",links:[{label:"useReducer",href:"/docs/hooks/usereducer"},{label:"Hooks overview",href:"/docs/hooks"}]}]},{slug:"useeffect",title:"useEffect",description:"Synchronize components with external systems: network, timers, AppState, subscriptions, and cleanup.",keywords:["useEffect","dependencies","cleanup","subscription","fetch"],content:[{type:"heading",text:"Introduction"},{type:"paragraph",text:"useEffect runs imperative code after React commits UI updates to the screen. Use it to synchronize with systems outside React: APIs, timers, keyboard listeners, AppState, and native event subscriptions. The component body should stay pure; effects hold the side effects."},{type:"paragraph",text:"In React Native, effects are the usual place to subscribe to AppState, Dimensions changes, or to start intervals—but always pair subscriptions and timers with cleanup so leaks do not survive navigation unmounts."},{type:"heading",text:"How it works"},{type:"paragraph",text:"After paint, React runs your effect function. If you return a function from the effect, React calls it before the next effect run and before unmount. That cleanup is how you clear intervals, remove listeners, and cancel in-flight requests."},{type:"diagram",kind:"lifecycle",title:"useEffect lifecycle on one dependency change",items:["Render with new props/state","Commit native updates","Cleanup previous effect (if any)","Run new effect"],caption:"Passive effects do not block painting; useLayoutEffect runs earlier when you must measure layout first."},{type:"diagram",kind:"flow",title:"Effect decision flow",steps:["Need to sync with external system after UI updates?","Put setup in useEffect callback","List every reactive value the effect reads in deps","Return cleanup to undo setup"]},{type:"subheading",text:"Dependency array"},{type:"paragraph",text:"The second argument is the dependency array. React compares deps with Object.is from the previous render. If any dep changed, the effect runs again. Omitting the array runs the effect after every render; an empty array [] runs once after mount (plus cleanup on unmount)."},{type:"table",headers:["Dependency array","When effect runs"],rows:[["(omitted)","After every committed render"],["[]","After mount; cleanup on unmount"],["[a, b]","When a or b changes since last run"]]},{type:"callout",tone:"warning",text:"Include every value from the component scope that the effect reads (props, state, functions) unless you intentionally stabilize them with useCallback/useRef. The react-hooks/exhaustive-deps rule helps catch omissions."},{type:"heading",text:"Syntax and structure"},{type:"code",fileName:"useEffect-signature.js",language:"javascript",code:`useEffect(() => {
  // Setup: subscribe, fetch, start timer
  return () => {
    // Cleanup: unsubscribe, clear timer, abort fetch
  };
}, [dep1, dep2]);`},{type:"heading",text:"Practical example"},{type:"code",fileName:"useEffectTimersAndAppState.js",language:"javascript",explain:"Empty deps for mount-once timers and AppState listener with remove() cleanup.",code:`import React, { useEffect, useState } from "react";
import { AppState, Text, View, StyleSheet } from "react-native";

export function LiveClock() {
  const [now, setNow] = useState(() => new Date());
  const [appState, setAppState] = useState(AppState.currentState);

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const subscription = AppState.addEventListener("change", setAppState);
    return () => subscription.remove();
  }, []);

  return (
    <View style={styles.box}>
      <Text>App: {appState}</Text>
      <Text>{now.toLocaleTimeString()}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  box: { padding: 16, gap: 4 },
});`},{type:"code",fileName:"useEffectFetchWithDeps.js",language:"javascript",explain:"Fetch when userId changes; ignore stale responses with a cancelled flag in cleanup.",code:`import React, { useEffect, useState } from "react";
import { ActivityIndicator, Text } from "react-native";

export function UserHeadline({ userId }) {
  const [name, setName] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;
    setName(null);
    setError(null);

    (async () => {
      try {
        const res = await fetch(\`https://api.example.com/users/$\{userId}\`);
        if (!res.ok) throw new Error("Request failed");
        const json = await res.json();
        if (!cancelled) setName(json.name);
      } catch (e) {
        if (!cancelled) setError(e.message);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [userId]);

  if (error) return <Text>Error: {error}</Text>;
  if (!name) return <ActivityIndicator />;
  return <Text>{name}</Text>;
}`},{type:"subheading",text:"Subscriptions and event listeners"},{type:"paragraph",text:"Native modules and React Native APIs often return a subscription object with .remove(). Always call remove in cleanup. If you use Linking, NetInfo, or Keyboard, follow each API’s documented unsubscribe pattern inside useEffect."},{type:"heading",text:"Common mistakes"},{type:"list",items:["Missing dependencies and reading stale props or state inside effects.","Using useEffect to transform data for render—compute during render or with useMemo instead.","Forgetting cleanup for setInterval, requestAnimationFrame, or listeners → memory leaks after leaving a screen.","Setting state unconditionally on every effect run without guards, causing fetch loops when deps include unstable objects.","Treating empty deps [] while closing over props that should refetch when they change."]},{type:"heading",text:"Best practices"},{type:"list",items:["Separate unrelated effects (timers vs fetch vs AppState) into multiple useEffect calls.","Extract data-loading into custom hooks (useFetch) for consistent cancellation and loading flags.","Use AbortController with fetch when your runtime supports it, in addition to ignore-on-unmount flags.","Prefer event handlers for user-driven work; reserve effects for synchronization with external systems."]},{type:"related",links:[{label:"useLayoutEffect",href:"/docs/hooks/uselayouteffect"},{label:"Custom hooks",href:"/docs/hooks/custom-hooks"},{label:"useCallback",href:"/docs/hooks/usecallback"}]}]},{slug:"usecontext",title:"useContext",description:"Read shared values from React context without passing props through every layer.",keywords:["useContext","Context.Provider","prop drilling"],content:[{type:"heading",text:"Introduction"},{type:"paragraph",text:"useContext lets a component subscribe to the nearest matching Context.Provider above it in the tree. When the provider’s value changes, consuming components re-render. In React Native apps, context commonly carries theme, authentication session, localization, or feature flags."},{type:"paragraph",text:"Context solves prop drilling; it does not replace a global store for high-frequency updates across huge trees. Keep provider values stable or memoized when possible to avoid unnecessary re-renders."},{type:"heading",text:"How it works"},{type:"paragraph",text:"React.createContext(defaultValue) returns a Context object. A parent renders <MyContext.Provider value={...}>; descendants call useContext(MyContext) to read value. If no provider is found, React uses the default from createContext."},{type:"diagram",kind:"tree",title:"Provider and consumers",nodes:[{kind:"provider",label:"ThemeProvider value={theme}",level:0},{kind:"screen",label:"HomeScreen (useContext Theme)",level:1},{kind:"screen",label:"SettingsStack (no direct theme prop)",level:1},{kind:"leaf",label:"Row label reads theme via useContext",level:2}]},{type:"heading",text:"Syntax and structure"},{type:"table",headers:["API","Role"],rows:[["createContext(default)","Create context object"],["<Context.Provider value={v}>","Supply value to subtree"],["useContext(Context)","Read current value in component"]]},{type:"heading",text:"Practical example"},{type:"code",fileName:"ThemeContext.js",language:"javascript",explain:"Minimal theme context with a provider at the app root and a consumer screen.",code:`import React, { createContext, useContext, useMemo, useState } from "react";
import { Pressable, Text, View, StyleSheet } from "react-native";

const ThemeContext = createContext({ mode: "light", toggle: () => {} });

export function ThemeProvider({ children }) {
  const [mode, setMode] = useState("light");
  const value = useMemo(
    () => ({
      mode,
      toggle: () => setMode((m) => (m === "light" ? "dark" : "light")),
    }),
    [mode]
  );
  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
}

export function ThemePreview() {
  const { mode, toggle } = useContext(ThemeContext);
  const backgroundColor = mode === "light" ? "#fff" : "#111";
  const color = mode === "light" ? "#111" : "#fff";

  return (
    <View style={[styles.box, { backgroundColor }]}>
      <Text style={{ color }}>Mode: {mode}</Text>
      <Pressable onPress={toggle}>
        <Text style={{ color }}>Toggle</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  box: { padding: 16, gap: 8, borderRadius: 8 },
});`},{type:"callout",tone:"info",text:"A new object or inline function as provider value every render re-renders all consumers. Memoize the value object when it contains multiple fields or callbacks."},{type:"heading",text:"Common mistakes"},{type:"list",items:["Putting fast-changing data in one giant context that forces the whole app to re-render.","Creating context inside a component file without exporting a custom hook—call sites import the wrong object.","Using default context value for required auth data instead of failing fast when provider is missing.","Replacing all state management with context instead of local useState where sufficient."]},{type:"heading",text:"Best practices"},{type:"list",items:["Export useTheme() that wraps useContext(ThemeContext) for a single import path.","Split contexts by concern (AuthContext, ThemeContext) rather than one AppContext.","Pass children to providers as in the example; avoid mounting providers only for side effects.","Combine with useMemo for value when the provider re-renders often."]},{type:"related",links:[{label:"useMemo",href:"/docs/hooks/usememo"},{label:"Hooks overview",href:"/docs/hooks"}]}]},{slug:"useref",title:"useRef",description:"Persist mutable values across renders without re-renders, and hold references to host components.",keywords:["useRef","TextInput","focus","mutable ref"],content:[{type:"heading",text:"Introduction"},{type:"paragraph",text:"useRef returns a mutable object { current } that stays the same for the lifetime of the component instance. Updating ref.current does not trigger a re-render. Two main uses in React Native: holding a reference to a native component (TextInput, ScrollView) and storing instance values like timers IDs or mounted flags."},{type:"heading",text:"How it works"},{type:"paragraph",text:"On first render, React creates the ref object. You pass ref={inputRef} to a host component that supports refs. After commit, React sets ref.current to the instance. Changing ref.current yourself is allowed anytime and is invisible to React’s render phase."},{type:"diagram",kind:"compare-labels",title:"useRef vs useState",items:[{label:"useRef",text:"Update .current anytime; no re-render; ideal for DOM/native handles and imperative flags."},{label:"useState",text:"Updates schedule re-render; ideal for data shown in UI."}]},{type:"heading",text:"Syntax and structure"},{type:"table",headers:["Pattern","Usage"],rows:[["useRef(null)","Host component ref; current set after mount"],["useRef(initialValue)","Mutable instance variable"],["ref.current = x","Write without setState"]]},{type:"heading",text:"Practical example"},{type:"code",fileName:"useRefFocus.js",language:"javascript",explain:"Focus and clear a TextInput; track render count without causing extra renders.",code:`import React, { useRef, useEffect } from "react";
import { TextInput, Pressable, Text, View, StyleSheet } from "react-native";

export function SearchBar({ autoFocus }) {
  const inputRef = useRef(null);
  const renderCount = useRef(0);
  renderCount.current += 1;

  useEffect(() => {
    if (autoFocus) {
      inputRef.current?.focus();
    }
  }, [autoFocus]);

  return (
    <View style={styles.row}>
      <TextInput ref={inputRef} placeholder="Search" style={styles.input} />
      <Pressable onPress={() => inputRef.current?.clear()}>
        <Text>Clear</Text>
      </Pressable>
      <Text>Renders: {renderCount.current}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: "row", alignItems: "center", gap: 8, padding: 16 },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 10,
  },
});`},{type:"code",fileName:"useRefMountedFlag.js",language:"javascript",explain:"Common pattern: guard setState after async work when screen may unmount.",code:`import { useEffect, useRef } from "react";

export function useIsMounted() {
  const mounted = useRef(false);
  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
    };
  }, []);
  return mounted;
}`},{type:"heading",text:"Common mistakes"},{type:"list",items:["Reading or writing ref.current during render for logic that should be state (UI will not update).","Assuming ref is set on first render—use useEffect for focus/measure after mount.","Passing ref to function components that do not forward refs with React.forwardRef.","Storing values in ref to avoid dependency arrays when the UI should react to changes."]},{type:"heading",text:"Best practices"},{type:"list",items:["Use refs for imperative native APIs (focus, scrollTo) documented on the component.","Prefer useEffect cleanup over mounted refs when cancellation is enough.","Forward refs in reusable input wrappers so parents can focus them.","Do not put ref-held counters in JSX if they must update visually—use state instead."]},{type:"related",links:[{label:"useEffect",href:"/docs/hooks/useeffect"},{label:"useLayoutEffect",href:"/docs/hooks/uselayouteffect"}]}]},{slug:"usememo",title:"useMemo",description:"Memoize expensive calculations and stable object identities between renders.",keywords:["useMemo","derived data","performance"],content:[{type:"heading",text:"Introduction"},{type:"paragraph",text:"useMemo caches the result of a calculation until its dependencies change. On each render, if deps are unchanged, React returns the cached value instead of running the function again. In React Native list screens, this helps with filtering large arrays or building derived labels—when the work is actually expensive."},{type:"callout",tone:"tip",text:"useMemo is a performance optimization, not a semantic guarantee. React may discard the cache. Correctness must not depend on memoization always running."},{type:"heading",text:"How it works"},{type:"paragraph",text:"useMemo(() => compute(), [deps]) runs compute on mount and when any dep changes. The returned value is stored on the fiber. Child components wrapped in React.memo benefit when you pass memoized objects or arrays as props with stable identity."},{type:"heading",text:"Syntax and structure"},{type:"code",fileName:"useMemo-signature.js",language:"javascript",code:`const value = useMemo(() => {
  return expensiveFilter(items, query);
}, [items, query]);`},{type:"heading",text:"Practical example"},{type:"code",fileName:"useMemoFilter.js",language:"javascript",explain:"Filter users as query changes; derive a summary label from lengths.",code:`import React, { useMemo, useState } from "react";
import { FlatList, TextInput, Text, StyleSheet } from "react-native";

export function UserPicker({ users }) {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return users;
    return users.filter((u) => u.name.toLowerCase().includes(q));
  }, [users, query]);

  const totalLabel = useMemo(
    () => \`$\{filtered.length} of $\{users.length}\`,
    [filtered.length, users.length]
  );

  return (
    <>
      <TextInput
        value={query}
        onChangeText={setQuery}
        placeholder="Filter users"
        style={styles.input}
      />
      <Text style={styles.meta}>{totalLabel}</Text>
      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <Text style={styles.row}>{item.name}</Text>}
      />
    </>
  );
}

const styles = StyleSheet.create({
  input: { margin: 16, borderWidth: 1, borderColor: "#ccc", borderRadius: 8, padding: 10 },
  meta: { marginHorizontal: 16, color: "#666" },
  row: { padding: 16 },
});`},{type:"heading",text:"Common mistakes"},{type:"list",items:["Wrapping every expression in useMemo without profiling—added complexity with no gain.","Wrong or missing deps, returning stale filtered data when inputs change.","Using useMemo to fix bugs from mutating props instead of fixing data flow.","Expecting useMemo to prevent child re-renders when other props still change every render."]},{type:"heading",text:"Best practices"},{type:"list",items:["Profile first (React DevTools Profiler, why-did-you-render in development) before memoizing.","Keep compute functions pure; side effects belong in useEffect.","Pair with React.memo on heavy list rows when row props can stay stable.","Memoize context provider values when passing objects to Context.Provider."]},{type:"related",links:[{label:"useCallback",href:"/docs/hooks/usecallback"},{label:"useContext",href:"/docs/hooks/usecontext"}]}]},{slug:"usecallback",title:"useCallback",description:"Return a stable function reference when dependencies are unchanged.",keywords:["useCallback","React.memo","FlatList"],content:[{type:"heading",text:"Introduction"},{type:"paragraph",text:"useCallback memoizes a function definition. It returns the same function reference between renders until a dependency changes. That matters when you pass callbacks to children wrapped in React.memo or when a function is listed in a useEffect dependency array."},{type:"paragraph",text:"In React Native, list performance often involves memoized row components and stable renderItem or keyExtractor callbacks. useCallback is one tool—not a substitute for good list keys and reasonable item complexity."},{type:"heading",text:"How it works"},{type:"paragraph",text:"useCallback(fn, deps) is equivalent to useMemo(() => fn, deps) for functions. React stores fn and returns it again if deps are unchanged. If deps change, a new function is created."},{type:"diagram",kind:"compare-labels",title:"When useCallback helps",items:[{label:"Helps",text:"Memoized child compares props; effect lists the function in deps; referential equality in custom comparators."},{label:"Often unnecessary",text:"Callback only passed to native components (Pressable, TextInput) that do not rely on reference equality."}]},{type:"heading",text:"Syntax and structure"},{type:"code",fileName:"useCallback-signature.js",language:"javascript",code:`const onSelect = useCallback((id) => {
  setSelectedId(id);
}, []);`},{type:"callout",tone:"info",text:"setState from useState is stable; you can omit it from dependency arrays. Values from props and state are not stable unless you include them."},{type:"heading",text:"Practical example"},{type:"code",fileName:"useCallbackList.js",language:"javascript",explain:"Stable handleSelect for memoized rows; renderItem still depends on selectedId via extraData.",code:`import React, { useCallback, useState, memo } from "react";
import { FlatList, Pressable, Text, StyleSheet } from "react-native";

const Row = memo(function Row({ title, selected, onPress }) {
  return (
    <Pressable
      style={[styles.row, selected && styles.selected]}
      onPress={onPress}
    >
      <Text>{title}</Text>
    </Pressable>
  );
});

export function ItemList({ items }) {
  const [selectedId, setSelectedId] = useState(null);

  const renderItem = useCallback(
    ({ item }) => (
      <Row
        title={item.title}
        selected={item.id === selectedId}
        onPress={() => setSelectedId(item.id)}
      />
    ),
    [selectedId]
  );

  return (
    <FlatList
      data={items}
      keyExtractor={(item) => item.id}
      renderItem={renderItem}
      extraData={selectedId}
    />
  );
}

const styles = StyleSheet.create({
  row: { padding: 16, borderBottomWidth: StyleSheet.hairlineWidth, borderColor: "#ddd" },
  selected: { backgroundColor: "#eef" },
});`},{type:"heading",text:"Common mistakes"},{type:"list",items:["Empty deps while closing over props that should refresh the callback.","useCallback wrapping inline arrows that still create new functions inside renderItem.","Memoizing every handler before proving list rows are a bottleneck.","Forgetting extraData on FlatList when row content depends on external state."]},{type:"heading",text:"Best practices"},{type:"list",items:["Stabilize callbacks that are effect dependencies or passed to memoized children.","Use functional setState to reduce deps when the callback only updates state from prior value.","Measure scroll performance before adding memo layers to entire screens.","Consider passing item id to a stable handler instead of one callback per row when patterns allow."]},{type:"related",links:[{label:"useMemo",href:"/docs/hooks/usememo"},{label:"useEffect",href:"/docs/hooks/useeffect"}]}]},{slug:"usereducer",title:"useReducer",description:"Model state updates with a reducer function and explicit actions.",keywords:["useReducer","dispatch","reducer","form state"],content:[{type:"heading",text:"Introduction"},{type:"paragraph",text:"useReducer is an alternative to useState for state that updates through well-defined actions. You pass a reducer (state, action) => newState and receive [state, dispatch]. Dispatching an action asks React to run the reducer and re-render with the result—similar in spirit to Redux, but local to one component or custom hook."},{type:"paragraph",text:"Reach for useReducer when multiple fields change together, when the next state depends on logic you do not want scattered across handlers, or when you want readable action types for debugging."},{type:"heading",text:"How it works"},{type:"paragraph",text:"React stores the current state on the Hook fiber. dispatch(action) schedules an update; React calls your reducer with the previous state and action, then stores the returned state. The reducer must be pure: no mutations, no side effects."},{type:"diagram",kind:"flow",title:"Dispatch flow",steps:["Event handler calls dispatch({ type: 'increment' })","React runs reducer(prevState, action)","New state stored; component re-renders"]},{type:"heading",text:"Syntax and structure"},{type:"table",headers:["Form","Meaning"],rows:[["useReducer(reducer, initialState)","State with initial value"],["useReducer(reducer, initArg, init)","Lazy init function third argument"],["dispatch(action)","Trigger a state transition"]]},{type:"heading",text:"Practical example"},{type:"code",fileName:"useReducerCounter.js",language:"javascript",explain:"Simple counter with explicit action types.",code:`import React, { useReducer } from "react";
import { Pressable, Text, View, StyleSheet } from "react-native";

const initial = { count: 0 };

function reducer(state, action) {
  switch (action.type) {
    case "increment":
      return { count: state.count + 1 };
    case "decrement":
      return { count: state.count - 1 };
    case "reset":
      return initial;
    default:
      return state;
  }
}

export function Stepper() {
  const [state, dispatch] = useReducer(reducer, initial);

  return (
    <View style={styles.row}>
      <Pressable onPress={() => dispatch({ type: "decrement" })}>
        <Text>−</Text>
      </Pressable>
      <Text style={styles.value}>{state.count}</Text>
      <Pressable onPress={() => dispatch({ type: "increment" })}>
        <Text>+</Text>
      </Pressable>
      <Pressable onPress={() => dispatch({ type: "reset" })}>
        <Text>Reset</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: "row", alignItems: "center", gap: 16, padding: 16 },
  value: { fontSize: 20, minWidth: 32, textAlign: "center" },
});`},{type:"code",fileName:"useReducerForm.js",language:"javascript",explain:"Form fields as one state object updated by field name in the action.",code:`import React, { useReducer } from "react";
import { TextInput, Text, StyleSheet } from "react-native";

function formReducer(state, action) {
  switch (action.type) {
    case "field":
      return { ...state, [action.name]: action.value };
    case "reset":
      return { email: "", note: "" };
    default:
      return state;
  }
}

export function ContactFields() {
  const [state, dispatch] = useReducer(formReducer, { email: "", note: "" });

  return (
    <>
      <TextInput
        value={state.email}
        onChangeText={(value) =>
          dispatch({ type: "field", name: "email", value })
        }
        placeholder="Email"
        style={styles.input}
      />
      <TextInput
        value={state.note}
        onChangeText={(value) =>
          dispatch({ type: "field", name: "note", value })
        }
        placeholder="Note"
        style={styles.input}
      />
      <Text onPress={() => dispatch({ type: "reset" })}>Clear</Text>
    </>
  );
}

const styles = StyleSheet.create({
  input: { margin: 8, borderWidth: 1, borderColor: "#ccc", padding: 10 },
});`},{type:"heading",text:"Common mistakes"},{type:"list",items:["Mutating state inside the reducer instead of returning new objects.","Putting async logic inside the reducer—side effects belong in useEffect or event handlers after dispatch.","Default case missing, silently returning undefined and breaking state.","Using useReducer for a single boolean toggle without benefit over useState."]},{type:"heading",text:"Best practices"},{type:"list",items:["Keep action types as plain strings or constants shared with tests.","Colocate reducer with the screen or extract to useLoginForm-style custom hooks.","Use lazy init when initial state is expensive or read from storage once.","Compose useReducer with useContext to pass [state, dispatch] through a provider when needed."]},{type:"related",links:[{label:"useState",href:"/docs/hooks/usestate"},{label:"Custom hooks",href:"/docs/hooks/custom-hooks"}]}]},{slug:"uselayouteffect",title:"useLayoutEffect",description:"Run effects synchronously after layout and before the screen is painted.",keywords:["useLayoutEffect","layout","measure"],content:[{type:"heading",text:"Introduction"},{type:"paragraph",text:"useLayoutEffect has the same API as useEffect, but React runs it synchronously after all DOM or native mutations and before the browser or native frame paints. Use it when you must read layout or size and synchronously adjust state before the user sees a frame—avoiding a flash of wrong content."},{type:"paragraph",text:"On React Native, useLayoutEffect runs after layout is calculated for the native views in that commit. Prefer useEffect by default; reach for useLayoutEffect only when you observe visual flicker or incorrect first paint that measurement fixes."},{type:"heading",text:"How it works"},{type:"paragraph",text:"Render → commit native tree → useLayoutEffect fires → paint. Because it blocks painting, heavy work in useLayoutEffect hurts perceived performance. Cleanup runs with the same timing rules as useEffect, but on the layout pass."},{type:"diagram",kind:"compare-labels",title:"useLayoutEffect vs useEffect",items:[{label:"useLayoutEffect",text:"Synchronous after layout, before paint. Use for measure-then-update UI."},{label:"useEffect",text:"Runs after paint (passive). Default for fetch, subscriptions, logging."}]},{type:"callout",tone:"warning",text:"On the server, useLayoutEffect triggers a warning because layout does not exist. React Native apps are client-only; still avoid blocking the JS thread with long layout effects."},{type:"heading",text:"Syntax and structure"},{type:"code",fileName:"useLayoutEffect-signature.js",language:"javascript",code:`useLayoutEffect(() => {
  // Read layout, then setState synchronously
  return () => {
    // Cleanup
  };
}, [deps]);`},{type:"heading",text:"Practical example"},{type:"code",fileName:"useLayoutEffectMeasure.js",language:"javascript",explain:"Measure a View height on layout and store it before paint to position a tooltip.",code:`import React, { useLayoutEffect, useRef, useState } from "react";
import { View, Text, StyleSheet } from "react-native";

export function LabelWithTooltip({ label, hint }) {
  const anchorRef = useRef(null);
  const [anchorHeight, setAnchorHeight] = useState(0);

  useLayoutEffect(() => {
    anchorRef.current?.measure((_x, _y, _w, h) => {
      setAnchorHeight(h);
    });
  }, [label]);

  return (
    <View>
      <View ref={anchorRef} collapsable={false}>
        <Text style={styles.label}>{label}</Text>
      </View>
      {hint ? (
        <Text style={[styles.hint, { marginTop: anchorHeight > 0 ? 4 : 0 }]}>
          {hint}
        </Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  label: { fontSize: 16, fontWeight: "600" },
  hint: { fontSize: 12, color: "#555" },
});`},{type:"heading",text:"Common mistakes"},{type:"list",items:["Using useLayoutEffect for data fetching or subscriptions—blocks paint unnecessarily.","Calling measure without collapsable={false} on Android when the view may be optimized away.","Setting large state updates in layout effect on every render, janking scroll.","Duplicating the same logic in useEffect and useLayoutEffect without a clear reason."]},{type:"heading",text:"Best practices"},{type:"list",items:["Default to useEffect; upgrade to useLayoutEffect only when flicker is reproducible.","Keep layout effect work small: measure, compute, single setState.","Consider onLayout prop for many RN layout needs—it fires when layout changes.","Document why layout timing is required when future readers see useLayoutEffect."]},{type:"related",links:[{label:"useEffect",href:"/docs/hooks/useeffect"},{label:"useRef",href:"/docs/hooks/useref"}]}]},{slug:"custom-hooks",title:"Custom hooks",description:"Extract and reuse stateful logic with functions named useSomething.",keywords:["custom hook","useFetch","composition"],content:[{type:"heading",text:"Introduction"},{type:"paragraph",text:"A custom Hook is a JavaScript function whose name starts with use and that may call other Hooks. It is not a React API—it is a pattern for sharing stateful logic between components. Each call site gets its own isolated Hook state, just like useState."},{type:"paragraph",text:"React Native teams use custom hooks for data fetching, keyboard height, debounced search, permissions, and auth session reads—keeping screens thin and testable."},{type:"heading",text:"How it works"},{type:"paragraph",text:"Custom hooks follow the same Rules of Hooks: call them only at the top level of components or other custom hooks. They compose built-in hooks and return whatever API you design: values, setters, or imperative handles."},{type:"diagram",kind:"flow",title:"Composing hooks",steps:["useFetch calls useState + useEffect + useCallback","ProfileScreen calls useFetch(url)","SettingsScreen calls useFetch(otherUrl)","Separate state per screen instance"]},{type:"heading",text:"Syntax and structure"},{type:"list",items:["Name must start with use so linters enforce Hook rules.","May accept parameters and return any structure (object, tuple, functions).","Side effects inside custom hooks use useEffect, not the custom hook body directly."]},{type:"heading",text:"Practical example"},{type:"code",fileName:"useFetch.js",language:"javascript",explain:"Reusable fetch hook with loading, error, data, and reload.",code:`import { useCallback, useEffect, useState } from "react";

export function useFetch(url) {
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(Boolean(url));

  const reload = useCallback(async () => {
    if (!url) return;
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(url);
      if (!response.ok) throw new Error(\`HTTP $\{response.status}\`);
      const json = await response.json();
      setData(json);
    } catch (e) {
      setError(e.message);
      setData(null);
    } finally {
      setLoading(false);
    }
  }, [url]);

  useEffect(() => {
    let active = true;
    (async () => {
      await reload();
      if (!active) return;
    })();
    return () => {
      active = false;
    };
  }, [reload]);

  return { data, error, loading, reload };
}`},{type:"code",fileName:"useFetchScreen.js",language:"javascript",explain:"Screen consumes the hook; UI stays declarative.",code:`import React from "react";
import { ActivityIndicator, Pressable, Text, View } from "react-native";
import { useFetch } from "./useFetch";

export function PostsScreen() {
  const { data, loading, error, reload } = useFetch(
    "https://api.example.com/posts"
  );

  if (loading) return <ActivityIndicator />;
  if (error) {
    return (
      <View>
        <Text>{error}</Text>
        <Pressable onPress={reload}>
          <Text>Retry</Text>
        </Pressable>
      </View>
    );
  }

  return <Text>{data?.length ?? 0} posts</Text>;
}`},{type:"code",fileName:"useKeyboardHeight.js",language:"javascript",explain:"Wrap Keyboard API listeners; typical RN-specific custom hook.",code:`import { useEffect, useState } from "react";
import { Keyboard, Platform } from "react-native";

export function useKeyboardHeight() {
  const [height, setHeight] = useState(0);

  useEffect(() => {
    const showEvent = Platform.OS === "ios" ? "keyboardWillShow" : "keyboardDidShow";
    const hideEvent = Platform.OS === "ios" ? "keyboardWillHide" : "keyboardDidHide";

    const show = Keyboard.addListener(showEvent, (e) => {
      setHeight(e.endCoordinates.height);
    });
    const hide = Keyboard.addListener(hideEvent, () => setHeight(0));

    return () => {
      show.remove();
      hide.remove();
    };
  }, []);

  return height;
}`},{type:"heading",text:"Common mistakes"},{type:"list",items:["Naming a function useFoo without calling Hooks inside—confuses tooling and readers.","Calling custom hooks conditionally or from class components.","Returning new object literals every render from the hook without useMemo when consumers depend on referential equality.","Hiding required cleanup—every subscription in a custom hook should unwind in useEffect return."]},{type:"heading",text:"Best practices"},{type:"list",items:["One concern per hook (useFetch, useDebounce, useAuth) rather than useEverything.","Return stable callbacks with useCallback when exposing reload or imperative actions.","Document parameters and return shape; TypeScript interfaces help consumers.","Unit-test reducers and pure helpers; test hooks with @testing-library/react-native where needed."]},{type:"related",links:[{label:"useEffect",href:"/docs/hooks/useeffect"},{label:"Hooks overview",href:"/docs/hooks"},{label:"useReducer",href:"/docs/hooks/usereducer"}]}]}]},{slug:"css",title:"CSS",description:"Theory-first CSS for web UIs and frontend literacy—visual examples, Neo-Brutalist patterns, and notes on how React Native StyleSheet differs from browser CSS.",pages:[{slug:"introduction",title:"CSS Introduction",description:"What CSS is, why it exists alongside HTML, and how it shapes the look of this docs site.",keywords:["css","cascade","stylesheet","introduction","web"],content:[{type:"heading",text:"Introduction"},{type:"paragraph",text:"CSS (Cascading Style Sheets) is the language browsers use to style documents. HTML describes structure—headings, paragraphs, links, forms—while CSS answers presentation questions: what colour is this text, how wide is this column, where does the sidebar sit, how do elements respond when the window shrinks?"},{type:"paragraph",text:"CSS exists because separating structure from presentation keeps sites maintainable. You can restyle every page by editing one stylesheet, ship light and dark themes with variables, and reuse component classes across hundreds of routes. Without CSS, every visual decision would be trapped in inline attributes or duplicated markup."},{type:"heading",text:"Why it matters for developers"},{type:"list",items:["Documentation sites, marketing pages, and admin dashboards are still web UIs—CSS is how they look and feel.","Design systems (spacing scales, typography, shadows) are expressed as CSS rules and custom properties.","Understanding the cascade, box model, and layout modes makes debugging layout bugs faster everywhere.","React Native uses a CSS-like style object model, but not full browser CSS—this section teaches browser concepts that transfer as mental models."]},{type:"diagram",kind:"flow",title:"How HTML and CSS work together",steps:["The browser parses HTML into a tree of elements (the DOM).","Linked stylesheets and <style> blocks provide CSS rules.","For each element, the engine resolves which rules apply (cascade + specificity).","Computed styles drive layout (box sizes, flex/grid tracks) and painting (colours, borders).","The user sees a styled page; interaction updates classes or inline styles and the cycle repeats."]},{type:"subheading",text:"Where styles live on the web"},{type:"ordered-list",items:["External stylesheet: a .css file linked from HTML—best for sites and design tokens.","Internal <style> block in the document head—fine for small pages or critical CSS.","Inline style attributes on elements—use sparingly; hard to theme and override."]},{type:"heading",text:"In practice"},{type:"code",fileName:"link-stylesheet.html",language:"html",code:`<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <title>Docs</title>
    <link rel="stylesheet" href="/styles.css" />
  </head>
  <body>
    <main class="docs-prose">Hello, styled world.</main>
  </body>
</html>`},{type:"callout",tone:"info",text:"This Neo-Brutalist docs site reads colours and fonts from CSS variables on :root and theme classes. Change --surface once and every card, sidebar, and code block that references it updates."},{type:"callout",tone:"info",text:"React Native note: styles live in JavaScript objects (StyleSheet.create) passed to components. There is no global stylesheet cascade, no element selectors, and only a subset of properties (camelCase names like backgroundColor, borderRadius). The ideas—spacing, flex layout, typography—still apply; the syntax and delivery differ."},{type:"related",links:[{label:"CSS syntax",href:"/docs/css/syntax"},{label:"Box model",href:"/docs/css/box-model"},{label:"Box styling comparison",href:"/docs/css/box-comparisons"},{label:"React Native StyleSheet",href:"/docs/react-native/stylesheet"}]}]},{slug:"syntax",title:"CSS Syntax",description:"Rules, selectors, declaration blocks, properties, values, and comments—the grammar of every stylesheet.",keywords:["syntax","rule","declaration","property","value"],content:[{type:"heading",text:"Introduction"},{type:"paragraph",text:"A stylesheet is a list of rules. Each rule says which elements to target (the selector) and which visual traits to set (declarations inside curly braces). The browser parses this text, throws away invalid lines when it can, and builds a computed style for every element in the DOM."},{type:"paragraph",text:"Syntax is intentionally readable: one property per line, semicolons between declarations, and /* comments */ for notes. Consistent formatting matters more in CSS than in many languages because diffs and design reviews are often visual."},{type:"heading",text:"Anatomy of a rule"},{type:"table",headers:["Part","Role","Example"],rows:[["Selector","Which nodes receive the declarations",".card, button.primary"],["Declaration block","Braced list of property–value pairs","{ ... }"],["Property","What aspect to change","padding, color, display"],["Value","How to change it","16px, #1a1625, flex"],["At-rules","Special directives","@media, @import, @keyframes"]]},{type:"heading",text:"In practice"},{type:"code",fileName:"syntax.css",language:"css",code:`/* selector { property: value; } */

.card {
  background-color: var(--surface, #ffffff);
  border: 2px solid var(--border, #1a1625);
  padding: 16px;
  box-shadow: 4px 4px 0 var(--border, #1a1625);
}

/* Multiple selectors share one block */
.card:focus-visible,
.card:hover {
  outline: 2px solid var(--accent, #7c6bff);
  outline-offset: 2px;
}`},{type:"list",items:["Every declaration needs a colon between property and value, and usually ends with a semicolon.","Comments do not nest; a single */ closes the comment.","Custom properties (variables) are declared with --name and read with var(--name).","Invalid values for a property cause that declaration to be ignored, not the whole rule."]},{type:"callout",tone:"warning",text:"React Native StyleSheet values are JavaScript literals (numbers for dp, strings for colours). There are no units like rem on all properties, and no var() in core RN—use theme objects in JS instead."},{type:"related",links:[{label:"Selectors",href:"/docs/css/selectors"},{label:"Specificity",href:"/docs/css/specificity"}]}]},{slug:"selectors",title:"Selectors",description:"Target elements by type, class, id, attribute, and DOM relationship—without rewriting HTML.",keywords:["selector","class","id","descendant","pseudo-class"],content:[{type:"heading",text:"Introduction"},{type:"paragraph",text:"Selectors are patterns that match elements in the DOM tree. CSS applies a rule only when the selector matches. Good selector hygiene keeps styles predictable: short patterns, reusable classes, and ids reserved for unique landmarks—not for every button in a design system."},{type:"paragraph",text:"The left-to-right reading model helps debugging: .docs-prose a means “an <a> that lives somewhere inside an element with class docs-prose.” The more specific your pattern, the fewer elements match—and the harder overrides become later."},{type:"heading",text:"Common selector families"},{type:"table",headers:["Pattern","Matches","Typical use"],rows:[["p","All <p> elements","Base typography for prose"],[".nb-btn","Elements with class nb-btn","Reusable buttons"],["#site-header","One element with id site-header","Unique layout region"],["article h2","h2 descendants of article","Scoped headings"],["button:disabled","Buttons in disabled state","State without extra classes"],[".card > .title","Direct child .title inside .card","Tighter scope than descendant"]]},{type:"diagram",kind:"tree",title:"DOM snippet selectors might match",nodes:[{kind:"article",label:"article.docs-page",level:0},{kind:"div",label:"div.card",level:1},{kind:"h2",label:"h2.title",level:2},{kind:"p",label:"p (prose)",level:2},{kind:"a",label:"a[href]",level:3}],caption:"article h2 matches the heading; .card > .title matches only the direct h2 under .card."},{type:"heading",text:"In practice"},{type:"code",fileName:"selectors.css",language:"css",code:`/* Element */
p {
  line-height: 1.7;
  margin-block: 0.75rem;
}

/* Class — prefer for components */
.nb-btn {
  border: 2px solid var(--border);
  padding: 0.5rem 1rem;
  font-weight: 800;
}

/* ID — one per page region */
#docs-sidebar {
  position: sticky;
  top: 0;
}

/* Descendant vs child */
.docs-prose a {
  text-decoration: underline;
  text-underline-offset: 3px;
}

.card > .title {
  margin-top: 0;
}

/* Interaction */
.nb-btn:hover {
  transform: translate(1px, 1px);
  box-shadow: 2px 2px 0 var(--border);
}`},{type:"callout",tone:"info",text:"React Native does not use CSS selectors. You apply styles by passing a style prop (or style arrays) directly to <View>, <Text>, etc. Think of each component as carrying its own class block inline."},{type:"related",links:[{label:"Specificity",href:"/docs/css/specificity"},{label:"Display",href:"/docs/css/display"}]}]},{slug:"specificity",title:"Specificity, Cascade, and Inheritance",description:"Why multiple rules can target the same element—and which declaration wins.",keywords:["specificity","cascade","inheritance","important"],content:[{type:"heading",text:"Introduction"},{type:"paragraph",text:"The cascade is the algorithm browsers use to merge competing styles. When two rules set the same property on the same element, the engine compares origin, importance, specificity, and source order to pick a winner. Inheritance passes some properties from parent to child (color, font-family) while layout properties usually do not."},{type:"paragraph",text:"Understanding specificity prevents “mystery overrides.” If a margin refuses to change, a more specific selector or an !important flag may be beating your new rule. The goal is not memorizing scores—it is writing simple selectors so you rarely need heavy overrides."},{type:"heading",text:"Specificity (simplified)"},{type:"ordered-list",items:["Inline style attributes beat stylesheet rules (unless !important fights back).","More specific selectors beat less specific ones (ids beat classes beat elements).","If specificity ties, the rule that appears later in the cascade wins.","!important flips priority within the same origin—use as a last resort."]},{type:"table",headers:["Selector example","Rough weight","Notes"],rows:[["p","Low (element)","Easy to override"],[".card .title","Medium (classes)","Common component styling"],["#hero h1","Higher (id + element)","Prefer class on h1 instead"],['style="…"',"Inline","Avoid for maintainability"]]},{type:"subheading",text:"Inheritance"},{type:"list",items:["Inherited: color, font-family, line-height, visibility, cursor, and more.","Not inherited: margin, padding, border, width, height, background, display.","inherit keyword forces a property to take the parent computed value.","initial resets to the CSS spec default (not always what you expect—test)."]},{type:"heading",text:"In practice"},{type:"code",fileName:"cascade.css",language:"css",code:`.docs-prose p {
  color: var(--muted);
}

.docs-prose .lead {
  color: var(--foreground);
  font-size: 1.125rem;
}

/* Same specificity — later rule wins for color */
.docs-prose .lead {
  font-weight: 700;
}

/* Prefer raising clarity over !important */
.docs-prose p.callout-line {
  color: var(--accent);
}`},{type:"callout",tone:"warning",text:"React Native has no document-wide cascade or inheritance chain like the DOM. Text styles on a parent do not flow to nested <Text> children unless you compose styles manually. Each native view owns its style object."},{type:"related",links:[{label:"Selectors",href:"/docs/css/selectors"},{label:"Box model",href:"/docs/css/box-model"}]}]},{slug:"box-model",title:"Box Model",description:"Every element is a rectangular box: content, padding, border, and margin—from the inside out.",keywords:["box model","content","padding","border","margin","box-sizing"],content:[{type:"heading",text:"Introduction"},{type:"paragraph",text:"The CSS box model is how browsers size and space elements. At the core is the content box (text and replaced media). Padding wraps the content inside the border. The border draws the edge users perceive. Margin sits outside the border, creating breathing room between siblings without changing the element’s own background."},{type:"paragraph",text:"Layout bugs often come from mixing width semantics: in the default content-box model, width: 300px sets only the content width—padding and border add on top. Most modern apps set box-sizing: border-box globally so width includes padding and border, matching designer mockups."},{type:"heading",text:"Visual map"},{type:"diagram",kind:"box-model",title:"The CSS box model",caption:"From inside out: content (width × height) → padding → border → margin. Margin is transparent and collapses vertically between block siblings in normal flow."},{type:"list",items:["Content box — where text and inline children sit; sized by width/height when set.","Padding — inside the border; inherits the element’s background.","Border — visible stroke; included in border-box width when box-sizing: border-box.","Margin — outside the border; used for gaps between components, not inner spacing."]},{type:"heading",text:"In practice"},{type:"code",fileName:"box-model.css",language:"css",code:`/* Global border-box is a common reset */
*,
*::before,
*::after {
  box-sizing: border-box;
}

.nb-card {
  width: 280px;
  padding: 16px;
  border: 2px solid var(--border);
  margin: 12px;
  background-color: var(--surface);
}`},{type:"callout",tone:"info",text:"React Native layout uses Yoga (flexbox-first). width, height, padding, margin, and borderWidth exist, but there is no margin collapse between siblings like on the web. Always think in terms of flex children and explicit spacing."},{type:"related",links:[{label:"Margin and padding",href:"/docs/css/margin-padding"},{label:"Width and height",href:"/docs/css/width-height"}]}]},{slug:"width-height",title:"Width and Height",description:"Control how large boxes grow, shrink, and respect min/max constraints.",keywords:["width","height","min-width","max-width","sizing"],content:[{type:"heading",text:"Introduction"},{type:"paragraph",text:"Width and height define the preferred size of an element’s box (subject to box-sizing). In block layout, width often stretches to the parent; height defaults to auto so content defines the block’s vertical size. min-* and max-* properties clamp those preferences so layouts stay readable on small phones and ultra-wide monitors."},{type:"paragraph",text:"Percentage widths resolve against the containing block’s width. That is powerful for fluid layouts but breaks when parents lack an explicit width—always trace the chain up to a sized ancestor."},{type:"heading",text:"Sizing vocabulary"},{type:"table",headers:["Property","Effect"],rows:[["width / height","Preferred size along each axis"],["min-width / min-height","Floor—element will not shrink below this"],["max-width / max-height","Ceiling—element will not grow beyond this"],["width: auto","Block elements fill available width; height follows content"],["aspect-ratio","Locks width:height relationship for media and cards"]]},{type:"heading",text:"In practice"},{type:"code",fileName:"size.css",language:"css",code:`.article-body {
  width: 100%;
  max-width: 42rem;
  margin-inline: auto;
  min-height: 50vh;
}

.hero-banner {
  width: min(100%, 960px);
  aspect-ratio: 16 / 9;
  object-fit: cover;
}

.sidebar-panel {
  width: 280px;
  max-height: calc(100vh - 4rem);
  overflow-y: auto;
}`},{type:"callout",tone:"info",text:"In React Native, numeric width/height are density-independent pixels. Flex properties often replace explicit widths; use flex: 1 for stretching and percentage widths when the parent has a defined size."},{type:"related",links:[{label:"Box model",href:"/docs/css/box-model"},{label:"Overflow",href:"/docs/css/overflow"}]}]},{slug:"margin-padding",title:"Margin and Padding",description:"Inner space (padding) vs outer space (margin)—shorthand, longhand, and logical properties.",keywords:["margin","padding","spacing","gap"],content:[{type:"heading",text:"Introduction"},{type:"paragraph",text:"Padding pushes content away from the element’s border from the inside; the element’s background colour fills the padded area. Margin pushes other elements away from the outside of the border; margins are transparent and do not pick up background fills."},{type:"paragraph",text:"Shorthand properties follow a consistent clock order: top, right, bottom, left. Two-value shorthands mean vertical | horizontal. Modern logical properties (padding-inline, margin-block) describe start/end relative to writing direction—handy for RTL and future-proof layout."},{type:"heading",text:"See spacing on a real box"},{type:"css-example",id:"padded-box"},{type:"heading",text:"In practice"},{type:"code",fileName:"spacing.css",language:"css",code:`.card {
  padding: 20px; /* all sides */
  margin: 16px 0; /* vertical | horizontal */
}

.card__header {
  padding-inline: 20px;
  padding-block: 12px;
  margin-bottom: 8px;
}

.stack-lg > * + * {
  margin-top: 1.5rem; /* owl selector for vertical rhythm */
}`},{type:"list",items:["Use padding for hit targets and readable text inset inside a card.","Use margin to separate siblings; prefer gap on flex/grid parents when you can.","Vertical margin collapse only happens in block flow—flex and grid items do not collapse."]},{type:"related",links:[{label:"Border",href:"/docs/css/border"},{label:"Flexbox",href:"/docs/css/flexbox"}]}]},{slug:"border",title:"Border",description:"Draw edges with width, style, and colour—the Neo-Brutalist outline language.",keywords:["border","outline","stroke","border-width"],content:[{type:"heading",text:"Introduction"},{type:"paragraph",text:"Borders trace the boundary between an element and its surroundings. They participate in the box model (unlike outlines, which sit on top for focus rings). On this docs site, crisp 2px solid borders paired with hard shadows define the Neo-Brutalist look."},{type:"paragraph",text:"You can style each side independently with border-top, border-inline-end, and friends, or set all sides at once with the border shorthand: width style color."},{type:"heading",text:"Live border emphasis"},{type:"css-example",id:"bordered-box"},{type:"heading",text:"In practice"},{type:"code",fileName:"border.css",language:"css",code:`.nb-card {
  border: 2px solid var(--border);
}

.nb-card--accent {
  border-width: 2px 2px 4px 2px; /* heavier bottom edge */
  border-style: solid;
  border-color: var(--border);
}

.nb-input:focus-visible {
  outline: none;
  border-color: var(--accent);
  box-shadow: 0 0 0 3px var(--accent-soft);
}`},{type:"table",headers:["border-style","Appearance"],rows:[["solid","Continuous line (default for UI chrome)"],["dashed","Broken line—drop zones, placeholders"],["dotted","Dotted—subtle separators"],["none","Removes border—pair with background for flat panels"]]},{type:"callout",tone:"info",text:"React Native uses borderWidth, borderColor, and borderStyle on views. Per-side borders need borderTopWidth and matching sides; borderRadius is a separate property."},{type:"related",links:[{label:"Border radius",href:"/docs/css/border-radius"},{label:"Shadows",href:"/docs/css/shadows"}]}]},{slug:"background",title:"Background",description:"Fill boxes with solid colours, gradients, images, and theme tokens.",keywords:["background","background-color","gradient","theme"],content:[{type:"heading",text:"Introduction"},{type:"paragraph",text:"Background properties paint the area behind an element’s content and padding. background-color is the workhorse for cards and panels; background-image layers photos or gradients. Multiple backgrounds stack with the first listed on top when they overlap."},{type:"paragraph",text:"On themed sites, custom properties keep backgrounds consistent: var(--surface) for cards, var(--muted-bg) for inset regions, var(--accent-soft) for highlights. Hard-coded hex is fine for examples, but production UI should respect light/dark toggles."},{type:"heading",text:"In practice"},{type:"code",fileName:"background.css",language:"css",code:`.panel {
  background-color: var(--surface);
}

.panel--inset {
  background: var(--muted-bg);
}

.hero-strip {
  background: linear-gradient(
    135deg,
    var(--accent-soft) 0%,
    var(--accent-cyan) 100%
  );
}

.code-block {
  background-color: #1a1625;
  color: #f5f0e8;
}`},{type:"list",items:["background is a shorthand for colour, image, position, size, and repeat.","background-size: cover fills the box; contain preserves the whole image.","Semi-transparent colours use rgba() or hex with alpha (#1a162580)."]},{type:"callout",tone:"info",text:"React Native backgroundColor accepts solid colours and some platforms support background images on ImageBackground. There is no linear-gradient in core StyleSheet—use libraries or SVG for gradients in RN."},{type:"related",links:[{label:"Colour tokens on this site",href:"/docs/css/introduction"},{label:"Box styling",href:"/docs/css/styled-box"}]}]},{slug:"display",title:"Display",description:"How elements participate in layout: block, inline, flex, grid, and none.",keywords:["display","block","inline","flex","grid","none"],content:[{type:"heading",text:"Introduction"},{type:"paragraph",text:"The display property defines an element’s outer display type (how it behaves among siblings) and inner formatting context (how children layout). display: block stacks vertically and stretches width; inline flows with text; inline-block mixes width control with inline flow."},{type:"paragraph",text:"display: none removes an element from layout and accessibility trees (unless overridden). display: flex and display: grid enable modern alignment—this site’s docs chrome and component rows rely heavily on flex."},{type:"diagram",kind:"compare-labels",title:"Display modes at a glance",items:[{label:"block",text:"Full-width stacking; respects width/height; starts on a new line."},{label:"inline / inline-block",text:"Sits in text flow; inline-block accepts width and vertical padding."},{label:"flex / grid",text:"Children follow flex or grid algorithms—primary tools for UI layout."}]},{type:"heading",text:"In practice"},{type:"code",fileName:"display.css",language:"css",code:`.stack {
  display: block;
}

.chip {
  display: inline-block;
  padding: 0.25rem 0.5rem;
  border: 2px solid var(--border);
}

.toolbar {
  display: flex;
  align-items: center;
  gap: 12px;
}

.sr-only-focusable:not(:focus) {
  display: none;
}`},{type:"callout",tone:"info",text:"Every React Native <View> defaults to flex display with flexDirection: column. There is no inline or grid in core RN—only flex and absolute positioning patterns."},{type:"related",links:[{label:"Flexbox",href:"/docs/css/flexbox"},{label:"Grid",href:"/docs/css/grid"}]}]},{slug:"flexbox",title:"Flexbox",description:"One-dimensional layout: align and distribute children along a row or column.",keywords:["flexbox","flex","justify-content","align-items","gap"],content:[{type:"heading",text:"Introduction"},{type:"paragraph",text:"Flexbox arranges children in a single main axis (row or column). The container controls distribution with justify-content (main axis) and align-items (cross axis). Flex items can grow (flex-grow), shrink (flex-shrink), and declare a basis size—ideal for toolbars, centered modals, and equal-width columns."},{type:"paragraph",text:"gap adds consistent spacing between items without margin hacks on first/last child. For documentation layouts, flex is how sidebars, header bars, and mobile nav rows stay aligned when fonts or labels change."},{type:"heading",text:"Flex row preview"},{type:"css-example",id:"flex-row"},{type:"heading",text:"In practice"},{type:"code",fileName:"flexbox.css",language:"css",code:`.docs-header {
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}

.center-stage {
  display: flex;
  min-height: 240px;
  align-items: center;
  justify-content: center;
}

.flex-1 {
  flex: 1 1 0;
  min-width: 0; /* allow shrinking in rows */
}`},{type:"list",items:["flex-direction: row | column — choose the main axis.","flex-wrap: wrap — allow items to break to new lines.","align-self — per-item cross-axis override.","order — visual reorder without DOM changes (use carefully for a11y)."]},{type:"callout",tone:"info",text:"React Native layout is flex-first. justifyContent, alignItems, flexDirection, and flex mirror CSS flexbox with camelCase names. Yoga is the underlying engine on both web RN and native."},{type:"related",links:[{label:"Display",href:"/docs/css/display"},{label:"Grid",href:"/docs/css/grid"}]}]},{slug:"grid",title:"CSS Grid",description:"Two-dimensional layouts: rows, columns, and named areas for page shells.",keywords:["grid","grid-template","fr","gap","layout"],content:[{type:"heading",text:"Introduction"},{type:"paragraph",text:"CSS Grid divides a container into rows and columns simultaneously. Unlike flexbox’s single axis, grid lets you pin items to tracks, span multiple cells, and name regions for entire page templates—ideal for docs shells with sidebar + content + optional toc."},{type:"paragraph",text:"fr units distribute free space proportionally. minmax() keeps tracks readable. gap mirrors flex gap for gutters between cells. Grid does not replace flex for small components; it shines at macro layout."},{type:"heading",text:"In practice"},{type:"code",fileName:"grid.css",language:"css",code:`.docs-shell {
  display: grid;
  min-height: 100vh;
  grid-template-columns: 260px 1fr;
  grid-template-rows: auto 1fr;
  gap: 0;
}

.docs-shell__header {
  grid-column: 1 / -1;
}

.docs-shell__sidebar {
  grid-row: 2;
  border-right: 2px solid var(--border);
}

.docs-shell__main {
  grid-row: 2;
  padding: 2rem;
  max-width: 48rem;
}

@media (max-width: 1023px) {
  .docs-shell {
    grid-template-columns: 1fr;
  }
  .docs-shell__sidebar {
    display: none;
  }
}`},{type:"list",items:["grid-template-areas for readable ASCII blueprints in CSS.","place-items centers content inside each cell quickly.","auto-fit / minmax() for responsive card grids without media queries."]},{type:"callout",tone:"info",text:"React Native has no CSS Grid equivalent in core layout. Build multi-column screens with nested flex rows or community grid helpers; flexbox covers most mobile patterns."},{type:"related",links:[{label:"Flexbox",href:"/docs/css/flexbox"},{label:"Responsive",href:"/docs/css/responsive"}]}]},{slug:"positioning",title:"Positioning",description:"static, relative, absolute, fixed, and sticky—controlling where boxes sit in space.",keywords:["position","absolute","fixed","sticky","z-index"],content:[{type:"heading",text:"Introduction"},{type:"paragraph",text:"Positioned layout takes elements out of—or adjusts them within—normal document flow. static is the default: elements stack in source order. relative offsets a box without changing layout space for neighbours; it also establishes a containing block for absolute descendants."},{type:"paragraph",text:"absolute positions against the nearest positioned ancestor. fixed anchors to the viewport—handy for modals and mobile nav drawers. sticky hybridizes:relative until a scroll threshold, then sticks like fixed along one axis."},{type:"diagram",kind:"flow",title:"Choosing a position mode",steps:["Need normal flow? Stay static.","Need subtle nudge or anchor for children? relative.","Need overlay inside a card? absolute on child, relative on parent.","Need viewport-locked chrome? fixed (watch safe areas on mobile web).","Need section heading that sticks while reading? sticky with top offset."]},{type:"heading",text:"In practice"},{type:"code",fileName:"position.css",language:"css",code:`.docs-navbar {
  position: sticky;
  top: 0;
  z-index: 50;
  background: var(--surface);
  border-bottom: 2px solid var(--border);
}

.drawer {
  position: fixed;
  inset: 0 auto 0 0;
  width: min(100%, 320px);
  background: var(--surface);
  box-shadow: 8px 0 0 var(--border);
}

.badge {
  position: absolute;
  top: -8px;
  right: -8px;
}

.card {
  position: relative;
}`},{type:"callout",tone:"warning",text:"z-index only competes among siblings in the same stacking context. Randomly high values escalate wars—group overlays with a small scale (10, 20, 30)."},{type:"callout",tone:"info",text:"React Native uses position: relative | absolute with top/left/right/bottom. There is no position: fixed—use libraries or portal patterns for overlays; sticky is not available in core RN."},{type:"related",links:[{label:"Display",href:"/docs/css/display"},{label:"Overflow",href:"/docs/css/overflow"}]}]},{slug:"typography",title:"Typography",description:"Fonts, sizes, weights, line height, and readable prose on screen.",keywords:["font","typography","line-height","letter-spacing"],content:[{type:"heading",text:"Introduction"},{type:"paragraph",text:"Typography CSS controls how text reads: typeface stacks, scale, weight, tracking, and line box height. Good defaults make long documentation scannable—clear hierarchy between titles and body copy, comfortable line length, and sufficient contrast against backgrounds."},{type:"paragraph",text:"Use relative units (rem) for font-size so user zoom and root settings propagate. Pair font-size with line-height (1.5–1.75 for body). Limit line length with max-width on prose containers—around 65–75 characters is a common target."},{type:"heading",text:"In practice"},{type:"code",fileName:"typography.css",language:"css",code:`:root {
  font-family: var(--font-body), system-ui, sans-serif;
  font-size: 16px;
  line-height: 1.6;
}

.nb-display {
  font-family: var(--font-display), sans-serif;
  font-weight: 800;
  letter-spacing: -0.03em;
  line-height: 1.15;
}

.docs-prose {
  font-size: 1rem;
  line-height: 1.75;
  color: var(--foreground);
}

.docs-prose h2 {
  font-size: 1.5rem;
  margin-block: 2rem 0.75rem;
}

.docs-prose a {
  font-weight: 700;
  text-underline-offset: 3px;
}`},{type:"table",headers:["Property","Purpose"],rows:[["font-family","Ordered list of typefaces to try"],["font-size","Scale of text (prefer rem for body)"],["font-weight","Thickness (400 regular, 700 bold, 800 display)"],["line-height","Vertical rhythm inside lines"],["letter-spacing","Tracking—tighten large headings slightly"],["font-variant-numeric","Tabular numbers in tables and metrics"]]},{type:"callout",tone:"info",text:"React Native Text uses fontFamily, fontSize, fontWeight, lineHeight, and letterSpacing in style objects. Custom fonts require linking assets per platform."},{type:"related",links:[{label:"Width and height",href:"/docs/css/width-height"},{label:"Colour and background",href:"/docs/css/background"}]}]},{slug:"shadows",title:"Shadows",description:"Depth with box-shadow—hard Neo-Brutalist offsets vs soft diffuse shadows.",keywords:["box-shadow","shadow","depth","neo-brutalist"],content:[{type:"heading",text:"Introduction"},{type:"paragraph",text:"box-shadow paints one or more shadows behind an element’s box. Syntax is offset-x, offset-y, blur, spread, then colour. This design system favours zero blur and solid offsets so cards look stamped and tactile in both light and dark themes."},{type:"paragraph",text:"Shadows do not affect layout—they do not push siblings. Combine border + shadow so the shadow colour matches the outline for cohesive Neo-Brutalist blocks."},{type:"heading",text:"Hard shadow preview"},{type:"css-example",id:"shadow-box"},{type:"heading",text:"In practice"},{type:"code",fileName:"shadows.css",language:"css",code:`.raised {
  border: 2px solid var(--border);
  box-shadow: 4px 4px 0 var(--border);
}

.raised-lg {
  box-shadow: 8px 8px 0 var(--border);
}

.soft-ui {
  /* diffuse shadow for non-brutalist contexts */
  box-shadow: 0 12px 32px rgba(26, 22, 37, 0.12);
}

.button-press:active {
  transform: translate(2px, 2px);
  box-shadow: 2px 2px 0 var(--border);
}`},{type:"callout",tone:"info",text:"React Native shadows split by platform: iOS uses shadowColor, shadowOffset, shadowOpacity, shadowRadius on views; Android often uses elevation. There is no single box-shadow string in StyleSheet."},{type:"related",links:[{label:"Border",href:"/docs/css/border"},{label:"Border radius",href:"/docs/css/border-radius"}]}]},{slug:"border-radius",title:"Border Radius",description:"Round corners with border-radius—from subtle chips to full pills.",keywords:["border-radius","corners","rounding"],content:[{type:"heading",text:"Introduction"},{type:"paragraph",text:"border-radius curves the border box corners. A single length applies to all corners; four values follow top-left, top-right, bottom-right, bottom-left. Percentages relate to the element’s own width and height—50% on a square makes a circle."},{type:"paragraph",text:"Neo-Brutalist UI often keeps radii modest (4–8px) so shapes stay bold. Larger radii (16px+) soften cards; 999px or 9999px creates pill buttons and tags."},{type:"heading",text:"Rounded box preview"},{type:"css-example",id:"rounded-box"},{type:"heading",text:"In practice"},{type:"code",fileName:"radius.css",language:"css",code:`.card {
  border-radius: 6px;
}

.chip {
  border-radius: 999px;
  padding: 0.25rem 0.75rem;
}

.asymmetric {
  border-radius: 12px 12px 0 0; /* tabs attached to a panel */
}

.avatar {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  object-fit: cover;
}`},{type:"callout",tone:"info",text:"React Native uses borderRadius on views. For per-corner control, borderTopLeftRadius and siblings exist on both web and native style objects."},{type:"related",links:[{label:"Border",href:"/docs/css/border"},{label:"Box comparisons",href:"/docs/css/box-comparisons"}]}]},{slug:"overflow",title:"Overflow",description:"What happens when content is larger than the box—clip, scroll, or spill.",keywords:["overflow","scroll","clip","hidden"],content:[{type:"heading",text:"Introduction"},{type:"paragraph",text:"overflow controls whether child content may render outside the padding edge. visible (default) lets content paint past the box—useful for dropdowns but risky for layout. hidden clips anything outside—common for image crops and rounded masks. scroll and auto add scrollbars when content exceeds the box."},{type:"paragraph",text:"overflow-x and overflow-y split axes. Pair overflow: auto with max-height on sidebars and code panels so long docs stay usable without stretching the page infinitely."},{type:"heading",text:"In practice"},{type:"code",fileName:"overflow.css",language:"css",code:`.sidebar-nav {
  max-height: calc(100vh - 5rem);
  overflow-y: auto;
  overscroll-behavior: contain;
}

.thumbnail {
  width: 120px;
  height: 120px;
  overflow: hidden;
  border-radius: 8px;
}

.thumbnail img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.code-panel {
  overflow-x: auto;
}`},{type:"list",items:["text-overflow: ellipsis needs overflow: hidden and often white-space: nowrap.","scroll-padding helps anchor links land below sticky headers.","Avoid scroll chaining surprises with overscroll-behavior on modals."]},{type:"callout",tone:"info",text:"React Native ScrollView and FlatList own scrolling. overflow: hidden works on views; there is no separate overflow-x—use horizontal ScrollView instead."},{type:"related",links:[{label:"Width and height",href:"/docs/css/width-height"},{label:"Positioning",href:"/docs/css/positioning"}]}]},{slug:"transitions",title:"Transitions",description:"Animate property changes smoothly with transition and prefers-reduced-motion.",keywords:["transition","animation","motion","easing"],content:[{type:"heading",text:"Introduction"},{type:"paragraph",text:"CSS transitions interpolate between old and new values when a property changes—often on :hover, :focus, or class toggles from JavaScript. transition-property lists what animates; duration and timing-function control speed and easing."},{type:"paragraph",text:"Respect accessibility: @media (prefers-reduced-motion: reduce) should disable or shorten motion for users who opt out. Neo-Brutalist buttons on this site may snap transform instantly when motion is reduced."},{type:"heading",text:"In practice"},{type:"code",fileName:"transitions.css",language:"css",code:`.nb-btn {
  border: 2px solid var(--border);
  box-shadow: 4px 4px 0 var(--border);
  transition: transform 120ms ease, box-shadow 120ms ease;
}

.nb-btn:hover {
  transform: translate(-1px, -1px);
  box-shadow: 5px 5px 0 var(--border);
}

@media (prefers-reduced-motion: reduce) {
  .nb-btn {
    transition: none;
  }
}`},{type:"list",items:["Only animatable properties transition (not display: none → block—use opacity/visibility patterns).","transition: all is convenient but can animate expensive properties accidentally.","Keyframes (@keyframes) handle multi-step loops; transitions handle A-to-B tweaks."]},{type:"callout",tone:"info",text:"React Native does not use CSS transitions. Use Animated, Reanimated, or LayoutAnimation for motion on native views."},{type:"related",links:[{label:"Shadows",href:"/docs/css/shadows"},{label:"Responsive",href:"/docs/css/responsive"}]}]},{slug:"responsive",title:"Responsive Styling",description:"Media queries, fluid layout, and mobile-first breakpoints for docs and apps.",keywords:["responsive","media query","breakpoint","mobile-first"],content:[{type:"heading",text:"Introduction"},{type:"paragraph",text:"Responsive CSS adapts layout and typography to viewport width, height, resolution, and user preferences. Media queries wrap rules in conditions—most often min-width breakpoints that layer desktop enhancements onto a mobile-first base."},{type:"paragraph",text:"This docs site collapses the sidebar behind a mobile nav below 1024px and expands prose to full width. The technique is declarative: default styles target narrow screens; wider screens opt into multi-column chrome."},{type:"diagram",kind:"compare-labels",title:"Mobile-first vs desktop-first",items:[{label:"Mobile-first",text:"Base CSS for small viewports; min-width queries add columns and reveal sidebars as space grows."},{label:"Desktop-first",text:"Base CSS for large layouts; max-width queries tighten styles for phones—works but overrides can sprawl."}]},{type:"heading",text:"In practice"},{type:"code",fileName:"responsive.css",language:"css",code:`.nb-mobile-only {
  display: inline-flex;
}

.nb-docs-sidebar {
  display: none;
}

.docs-prose {
  padding: 1.25rem;
}

@media (min-width: 768px) {
  .docs-prose {
    padding: 2rem 3rem;
  }
}

@media (min-width: 1024px) {
  .nb-mobile-only {
    display: none !important;
  }
  .nb-docs-sidebar {
    display: block;
  }
}

@media (prefers-reduced-motion: reduce) {
  * {
    scroll-behavior: auto !important;
  }
}`},{type:"list",items:["Prefer layout needs over device names—break when the design breaks, not at iPhone widths.","Use clamp() for fluid type: font-size: clamp(1rem, 0.9rem + 1vw, 1.25rem).","Container queries (@container) style components based on parent width—useful for cards in grids."]},{type:"callout",tone:"info",text:"React Native has no CSS media queries. Use useWindowDimensions, Dimensions, or platform checks to branch layouts; appearance APIs handle light/dark separately from width."},{type:"related",links:[{label:"Grid",href:"/docs/css/grid"},{label:"Flexbox",href:"/docs/css/flexbox"}]}]},{slug:"box-comparisons",title:"Box Styling Comparison",description:"Side-by-side live examples—from basic boxes to flex rows and fully styled cards.",keywords:["comparison","gallery","box","visual"],content:[{type:"heading",text:"Introduction"},{type:"paragraph",text:"Small property changes stack into very different silhouettes. This gallery places registered examples next to one another so you can compare padding, borders, radius, shadows, and flex distribution without retyping CSS."},{type:"paragraph",text:"Each block below is wired to the same source as its copyable CSS panel—preview and code cannot drift. Use the gallery when teaching or when choosing which pattern matches a Neo-Brutalist component on this site."},{type:"heading",text:"Visual gallery"},{type:"css-gallery",ids:["basic-box","padded-box","bordered-box","rounded-box","shadow-box","styled-box","flex-row"]},{type:"table",headers:["Example id","What it highlights"],rows:[["basic-box","Minimal size, fill, and border"],["padded-box","Padding and margin breathing room"],["bordered-box","Heavy border emphasis"],["rounded-box","corner radius only"],["shadow-box","hard offset shadow"],["styled-box","combined Neo-Brutalist treatment"],["flex-row","flex alignment along a row"]]},{type:"related",links:[{label:"Before and after",href:"/docs/css/before-after"},{label:"Box styling deep dive",href:"/docs/css/styled-box"}]}]},{slug:"before-after",title:"Before and After",description:"See how padding, colour, border, radius, and shadow transform a plain block into a card.",keywords:["before","after","comparison","styling"],content:[{type:"heading",text:"Introduction"},{type:"paragraph",text:"Most polished UI is a stack of simple decisions: give content room to breathe, define a frame, add a fill so the shape reads as an object, soften or sharpen corners, then add depth. The before state strips those layers away so you can see each addition deliberately."},{type:"paragraph",text:"Compare the two live boxes below, then read which properties changed. The after box is not magic—it is the same markup with a fuller declaration block."},{type:"heading",text:"What changed"},{type:"table",headers:["Property","Before","After"],rows:[["padding","none","18px inner inset"],["background-color","transparent","accent fill token"],["border","none","2px solid outline"],["border-radius","0","8px rounded corners"],["box-shadow","none","4px hard offset shadow"],["font-weight / align","600, default","800, centered label"]]},{type:"subheading",text:"Before"},{type:"paragraph",text:"Baseline block with width and text colour only—almost no chrome."},{type:"css-example",id:"before-box"},{type:"subheading",text:"After"},{type:"paragraph",text:"Fully styled card: padding, border, radius, background, and shadow create a tactile Neo-Brutalist panel."},{type:"css-example",id:"after-box"},{type:"callout",tone:"info",text:"In React Native you would compose the after look by merging style objects—[{ base }, { padding: 18, borderWidth: 2, ... }] on a <View>—not by toggling classes in a stylesheet."},{type:"related",links:[{label:"Box comparisons gallery",href:"/docs/css/box-comparisons"},{label:"Margin and padding",href:"/docs/css/margin-padding"}]}]},{slug:"styled-box",title:"Box Styling",description:"Deep dive: one Neo-Brutalist box with live preview, copyable CSS, and property breakdown.",keywords:["styled-box","demo","neo-brutalist","padding","shadow","flex"],content:[{type:"heading",text:"Introduction"},{type:"paragraph",text:"This page decomposes a single styled box—the same pattern used across callouts, cards, and example stages on the site. You get a live preview, the exact CSS string used to paint it, optional HTML markup, and a property table explaining each line."},{type:"paragraph",text:"Treat it as a checklist when building new components: size the box, add inner padding, set a border and background token, round corners slightly, apply a hard shadow, then use flex to center content. Tweak one variable at a time and watch the preview update from the shared registry."},{type:"list",items:["Sizing: width and min-height establish the frame.","Spacing: padding and margin separate content from neighbours.","Surface: background-color and border use theme tokens.","Personality: border-radius and box-shadow deliver Neo-Brutalist depth.","Alignment: display: flex with justify and align centers the label."]},{type:"heading",text:"Full interactive example"},{type:"css-example",id:"styled-box"},{type:"related",links:[{label:"Box comparisons",href:"/docs/css/box-comparisons"},{label:"Shadows",href:"/docs/css/shadows"},{label:"Flexbox",href:"/docs/css/flexbox"}]}]}]},{slug:"api-reference",title:"API Reference",description:"HTTP, JSON, and client patterns for React Native apps using fetch and axios.",pages:[{slug:"index",title:"What is an API?",description:"Client-server communication, REST, and how mobile apps consume backends.",keywords:["api","rest","client-server"],content:[{type:"heading",text:"Introduction"},{type:"paragraph",text:"An API (Application Programming Interface) is a contract for how software talks to other software. Mobile apps usually call HTTP APIs on a server: send a request, receive a response. REST is a popular style that uses URLs for resources and HTTP methods for actions."},{type:"paragraph",text:"React Native has no special networking stack requirement beyond JavaScript: global fetch works out of the box. Many teams wrap fetch or axios in a small client module so screens stay thin and auth headers stay consistent."},{type:"diagram",kind:"flow",title:"Client-server request flow",steps:["Screen triggers load (mount or pull-to-refresh).","Client builds URL, method, headers, and JSON body.","Server authenticates, runs business logic, queries data stores.","Server responds with status code and JSON body.","Client parses JSON, updates UI state or surfaces an error."]},{type:"subheading",text:"REST conventions (typical)"},{type:"list",items:["Resources are nouns in paths: /users, /orders/{id}.","HTTP methods express intent: GET read, POST create, PUT/PATCH update, DELETE remove.","JSON is the common wire format; Content-Type: application/json.","Errors return non-2xx status with a machine-readable body when possible."]},{type:"heading",text:"Shared client sketch"},{type:"code",fileName:"apiClient.js",language:"javascript",code:`const API_BASE =
  process.env.EXPO_PUBLIC_API_URL ?? "https://api.example.com";

export class ApiError extends Error {
  constructor(message, { status, body } = {}) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.body = body;
  }
}

export async function apiRequest(path, options = {}) {
  const { method = "GET", token, body, headers } = options;

  const response = await fetch(\`$\{API_BASE}$\{path}\`, {
    method,
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
      ...(token ? { Authorization: \`Bearer $\{token}\` } : {}),
      ...headers,
    },
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });

  const text = await response.text();
  const parsed = text ? JSON.parse(text) : null;

  if (!response.ok) {
    throw new ApiError(parsed?.message ?? \`HTTP $\{response.status}\`, {
      status: response.status,
      body: parsed,
    });
  }

  return parsed;
}`},{type:"related",links:[{label:"HTTP methods",href:"/docs/api-reference/http-methods"},{label:"fetch",href:"/docs/api-reference/fetch"},{label:"Service architecture",href:"/docs/api-reference/service-architecture"}]}]},{slug:"http-methods",title:"HTTP methods",description:"GET, POST, PUT, PATCH, DELETE semantics for REST clients.",keywords:["GET","POST","PUT","PATCH","DELETE"],content:[{type:"heading",text:"Introduction"},{type:"paragraph",text:"HTTP methods tell the server what kind of operation you intend. Idempotent methods (GET, PUT, DELETE) can be retried safely in many cases; POST often creates side effects. Match the method your backend documents—do not tunnel everything through POST unless the API requires it."},{type:"table",headers:["Method","Typical use","Request body"],rows:[["GET","Read resource or collection","None"],["POST","Create resource or RPC action","Often JSON"],["PUT","Replace resource entirely","JSON"],["PATCH","Partial update","JSON patch fields"],["DELETE","Remove resource","Rarely"]]},{type:"heading",text:"Examples"},{type:"code",fileName:"http-methods.js",language:"javascript",code:`import { apiRequest } from "./apiClient";

export function listPosts(token) {
  return apiRequest("/posts", { token });
}

export function createPost(token, draft) {
  return apiRequest("/posts", {
    method: "POST",
    token,
    body: { title: draft.title, body: draft.body },
  });
}

export function updatePost(token, id, patch) {
  return apiRequest(\`/posts/$\{id}\`, {
    method: "PATCH",
    token,
    body: patch,
  });
}

export function deletePost(token, id) {
  return apiRequest(\`/posts/$\{id}\`, { method: "DELETE", token });
}`},{type:"related",links:[{label:"Status codes",href:"/docs/api-reference/status-codes"}]}]},{slug:"status-codes",title:"Status codes",description:"Interpret HTTP responses in mobile clients.",keywords:["status","401","404","500"],content:[{type:"heading",text:"Introduction"},{type:"paragraph",text:"Every HTTP response includes a numeric status code. Groups: 2xx success, 3xx redirect, 4xx client error, 5xx server error. Your client should branch on status (or centralized apiRequest) before assuming JSON shape."},{type:"table",headers:["Code","Meaning","App handling"],rows:[["200","OK","Parse body normally"],["201","Created","Navigate to new resource"],["204","No content","Skip JSON parse"],["400","Bad request","Show validation message"],["401","Unauthorized","Clear session, go to login"],["403","Forbidden","Show permission error"],["404","Not found","Empty state or toast"],["429","Rate limited","Backoff / retry later"],["500","Server error","Generic retry message"]]},{type:"callout",tone:"info",text:"response.ok is true only for status 200–299. Always check ok or status before treating a body as success data."},{type:"related",links:[{label:"Error handling",href:"/docs/api-reference/error-handling"}]}]},{slug:"json",title:"JSON",description:"Serialize and parse data on the wire.",keywords:["json","parse","stringify"],content:[{type:"heading",text:"Introduction"},{type:"paragraph",text:"JSON (JavaScript Object Notation) encodes objects, arrays, strings, numbers, booleans, and null. fetch does not parse JSON automatically—you call response.json(). Outbound bodies use JSON.stringify. Invalid JSON throws; wrap parse in try/catch when responses may be empty or HTML error pages."},{type:"heading",text:"Examples"},{type:"code",fileName:"json.js",language:"javascript",code:`const payload = {
  title: "Hello",
  tags: ["mobile", "react-native"],
  published: true,
  meta: null,
};

const wire = JSON.stringify(payload);
const copy = JSON.parse(wire);

async function readJson(response) {
  const text = await response.text();
  if (!text) return null;
  try {
    return JSON.parse(text);
  } catch {
    throw new Error("Response was not valid JSON");
  }
}`},{type:"callout",tone:"warning",text:"JSON does not support Date, Map, or undefined. Convert dates to ISO strings before sending."},{type:"related",links:[{label:"fetch",href:"/docs/api-reference/fetch"}]}]},{slug:"fetch",title:"fetch",description:"Built-in HTTP in React Native without extra dependencies.",keywords:["fetch","GET","POST","signal"],content:[{type:"heading",text:"Introduction"},{type:"paragraph",text:"fetch returns a Promise that resolves to a Response. Use it for JSON REST calls, downloads, and any standard HTTP workflow. Pass signal from AbortController to cancel in-flight requests when screens unmount or search queries change."},{type:"heading",text:"React Native example"},{type:"code",fileName:"fetchPostsScreen.js",language:"javascript",code:`import React, { useEffect, useState } from "react";
import { ActivityIndicator, FlatList, Text, View, StyleSheet } from "react-native";

export function PostsScreen() {
  const [posts, setPosts] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const controller = new AbortController();

    async function load() {
      try {
        setLoading(true);
        setError(null);
        const response = await fetch(
          "https://jsonplaceholder.typicode.com/posts",
          {
            method: "GET",
            headers: { Accept: "application/json" },
            signal: controller.signal,
          }
        );

        if (!response.ok) {
          throw new Error(\`HTTP $\{response.status}\`);
        }

        const data = await response.json();
        setPosts(data);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message ?? "Request failed");
        }
      } finally {
        setLoading(false);
      }
    }

    load();
    return () => controller.abort();
  }, []);

  if (loading) return <ActivityIndicator style={styles.centered} />;
  if (error) return <Text style={styles.error}>{error}</Text>;

  return (
    <FlatList
      data={posts}
      keyExtractor={(item) => String(item.id)}
      renderItem={({ item }) => (
        <View style={styles.row}>
          <Text style={styles.title}>{item.title}</Text>
        </View>
      )}
    />
  );
}

const styles = StyleSheet.create({
  centered: { marginTop: 40 },
  error: { color: "crimson", padding: 16 },
  row: { padding: 16, borderBottomWidth: 1, borderColor: "#eee" },
  title: { fontWeight: "600" },
});`},{type:"related",links:[{label:"axios",href:"/docs/api-reference/axios"},{label:"Loading states",href:"/docs/api-reference/loading-states"}]}]},{slug:"axios",title:"axios",description:"HTTP client with interceptors and ergonomic JSON defaults.",keywords:["axios","interceptors","instance"],content:[{type:"heading",text:"Introduction"},{type:"paragraph",text:"axios is a third-party client (install with your package manager). It transforms JSON bodies automatically, throws on non-2xx by default, supports request/response interceptors for auth refresh, and works in React Native when you add it as a dependency. Use axios.create for a base URL and shared headers."},{type:"heading",text:"Examples"},{type:"code",fileName:"axios-client.js",language:"javascript",code:`import axios from "axios";
import { readToken } from "./auth-tokens";

export const http = axios.create({
  baseURL: process.env.EXPO_PUBLIC_API_URL ?? "https://api.example.com",
  timeout: 15000,
  headers: { Accept: "application/json" },
});

http.interceptors.request.use(async (config) => {
  const token = await readToken();
  if (token) {
    config.headers.Authorization = \`Bearer $\{token}\`;
  }
  return config;
});

export async function getPosts() {
  const { data } = await http.get("/posts");
  return data;
}

export async function createPost(body) {
  const { data } = await http.post("/posts", body);
  return data;
}`},{type:"subheading",text:"fetch vs axios"},{type:"table",headers:["Topic","fetch","axios"],rows:[["Dependency","Built into React Native","npm package"],["JSON body","Manual JSON.stringify / response.json()","Auto-serializes objects"],["Errors","Only network failures reject; check response.ok","Rejects on non-2xx (configurable)"],["Interceptors","Wrap in your own helper","Built-in request/response chains"],["Cancel","AbortController + signal","AbortController (v1+) or CancelToken (legacy)"],["Timeouts","Not built-in; use AbortController + setTimeout","timeout option on requests"]]},{type:"callout",tone:"tip",text:"Either client is fine if you centralize auth, parsing, and errors. Pick one per app unless you have a strong reason to mix."},{type:"related",links:[{label:"fetch",href:"/docs/api-reference/fetch"},{label:"Auth tokens",href:"/docs/api-reference/auth-tokens"}]}]},{slug:"async-await",title:"async/await in API code",description:"Structure network calls with readable control flow.",keywords:["async","await","try catch"],content:[{type:"heading",text:"Introduction"},{type:"paragraph",text:"async/await wraps Promises returned by fetch and axios. await sequentializes dependent calls; Promise.all parallelizes independent reads. Keep async logic in services or hooks, not in component bodies marked async."},{type:"heading",text:"Examples"},{type:"code",fileName:"async-api.js",language:"javascript",code:`import { apiRequest } from "./apiClient";

export async function loadDashboard(token) {
  const [profile, notifications] = await Promise.all([
    apiRequest("/me", { token }),
    apiRequest("/notifications?limit=5", { token }),
  ]);

  return { profile, notifications };
}

export async function publishPost(token, draft) {
  const created = await apiRequest("/posts", {
    method: "POST",
    token,
    body: draft,
  });
  await apiRequest(\`/posts/$\{created.id}/publish\`, {
    method: "POST",
    token,
  });
  return created;
}`},{type:"related",links:[{label:"JavaScript async/await",href:"/docs/javascript/async-await"}]}]},{slug:"loading-states",title:"Loading states",description:"Represent in-flight requests in UI.",keywords:["loading","skeleton","refresh"],content:[{type:"heading",text:"Introduction"},{type:"paragraph",text:"Users should see feedback while network work runs. Model status explicitly: idle, loading, success, error. Initial mount often sets loading true; pull-to-refresh sets a separate refreshing flag so lists keep showing stale data. Disable destructive buttons while submitting."},{type:"heading",text:"Examples"},{type:"code",fileName:"loading-states.js",language:"javascript",code:`import React, { useCallback, useState } from "react";
import { ActivityIndicator, FlatList, RefreshControl, Text, View } from "react-native";
import { getPosts } from "./postsService";

export function PostsWithRefresh() {
  const [posts, setPosts] = useState([]);
  const [status, setStatus] = useState("loading"); // idle | loading | success | error
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState(null);

  const load = useCallback(async (mode) => {
    try {
      if (mode === "refresh") setRefreshing(true);
      else setStatus("loading");
      setError(null);
      const data = await getPosts();
      setPosts(data);
      setStatus("success");
    } catch (err) {
      setError(err.message ?? "Failed");
      setStatus("error");
    } finally {
      setRefreshing(false);
    }
  }, []);

  if (status === "loading" && posts.length === 0) {
    return <ActivityIndicator />;
  }

  return (
    <FlatList
      data={posts}
      keyExtractor={(item) => String(item.id)}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={() => load("refresh")} />
      }
      ListHeaderComponent={error ? <Text>{error}</Text> : null}
      renderItem={({ item }) => <Text>{item.title}</Text>}
    />
  );
}`},{type:"related",links:[{label:"Error handling",href:"/docs/api-reference/error-handling"},{label:"Conditional rendering",href:"/docs/react-fundamentals/conditional-rendering"}]}]},{slug:"error-handling",title:"Error handling",description:"Normalize failures and show actionable UI.",keywords:["error","retry","ApiError"],content:[{type:"heading",text:"Introduction"},{type:"paragraph",text:"Network code fails often: offline, timeouts, 401, validation errors. Centralize parsing in one module, throw typed errors with status and body, and map them to user-visible strings at the screen edge. Log technical details in development only."},{type:"heading",text:"Examples"},{type:"code",fileName:"error-handling.js",language:"javascript",code:`import { ApiError } from "./apiClient";

export function messageForApiError(error) {
  if (error instanceof ApiError) {
    if (error.status === 401) return "Session expired. Sign in again.";
    if (error.status === 404) return "That item is no longer available.";
    if (error.status >= 500) return "Server error. Try again shortly.";
    return error.body?.message ?? error.message;
  }
  if (error?.message === "Network request failed") {
    return "You appear to be offline.";
  }
  return "Something went wrong.";
}

export async function withRetry(task, { attempts = 3, delayMs = 400 } = {}) {
  let lastError;
  for (let i = 0; i < attempts; i += 1) {
    try {
      return await task();
    } catch (error) {
      lastError = error;
      if (error instanceof ApiError && error.status < 500) throw error;
      await new Promise((r) => setTimeout(r, delayMs * (i + 1)));
    }
  }
  throw lastError;
}`},{type:"related",links:[{label:"Status codes",href:"/docs/api-reference/status-codes"}]}]},{slug:"auth-tokens",title:"Auth tokens",description:"Bearer tokens, secure storage, and attaching credentials.",keywords:["auth","bearer","jwt","secure store"],content:[{type:"heading",text:"Introduction"},{type:"paragraph",text:"Many APIs authenticate with a bearer token (often a JWT) in the Authorization header. After login, persist the token with a secure store (expo-secure-store, react-native-keychain)—not AsyncStorage for high-sensitivity secrets unless product requirements allow it. Inject the token in one HTTP layer so individual screens stay unaware."},{type:"heading",text:"Examples"},{type:"code",fileName:"auth-tokens.js",language:"javascript",code:`import * as SecureStore from "expo-secure-store";
import { apiRequest } from "./apiClient";

const TOKEN_KEY = "session_token";

export async function saveToken(token) {
  await SecureStore.setItemAsync(TOKEN_KEY, token);
}

export async function readToken() {
  return SecureStore.getItemAsync(TOKEN_KEY);
}

export async function clearToken() {
  await SecureStore.deleteItemAsync(TOKEN_KEY);
}

export async function fetchWithSession(path, options = {}) {
  const token = await readToken();
  if (!token) throw new Error("Not signed in");
  return apiRequest(path, { ...options, token });
}

// Login flow
export async function signIn(email, password) {
  const { token } = await apiRequest("/auth/login", {
    method: "POST",
    body: { email, password },
  });
  await saveToken(token);
  return token;
}`},{type:"callout",tone:"warning",text:"Never log tokens or commit them to source control. Rotate credentials if a leak occurs."},{type:"related",links:[{label:"axios interceptors",href:"/docs/api-reference/axios"}]}]},{slug:"pagination",title:"Pagination",description:"Cursor and offset patterns for infinite lists.",keywords:["pagination","cursor","offset","infinite scroll"],content:[{type:"heading",text:"Introduction"},{type:"paragraph",text:"Large collections should load in pages. Offset/limit is simple (page=2&limit=20); cursor pagination uses an opaque nextCursor token and behaves better when data changes under scroll. FlatList onEndReached is the common React Native hook for loading more."},{type:"heading",text:"Examples"},{type:"code",fileName:"pagination.js",language:"javascript",code:`import React, { useCallback, useState } from "react";
import { ActivityIndicator, FlatList, Text } from "react-native";
import { apiRequest } from "./apiClient";

export function CursorFeed({ token }) {
  const [items, setItems] = useState([]);
  const [cursor, setCursor] = useState(null);
  const [loadingMore, setLoadingMore] = useState(false);
  const [hasMore, setHasMore] = useState(true);

  const loadMore = useCallback(async () => {
    if (loadingMore || !hasMore) return;
    setLoadingMore(true);
    try {
      const query = cursor ? \`?cursor=$\{encodeURIComponent(cursor)}\` : "";
      const page = await apiRequest(\`/feed$\{query}\`, { token });
      setItems((prev) => [...prev, ...page.items]);
      setCursor(page.nextCursor);
      setHasMore(Boolean(page.nextCursor));
    } finally {
      setLoadingMore(false);
    }
  }, [cursor, hasMore, loadingMore, token]);

  return (
    <FlatList
      data={items}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => <Text>{item.title}</Text>}
      onEndReached={loadMore}
      onEndReachedThreshold={0.4}
      ListFooterComponent={loadingMore ? <ActivityIndicator /> : null}
    />
  );
}`},{type:"related",links:[{label:"Lists and keys",href:"/docs/react-fundamentals/lists-keys"}]}]},{slug:"service-architecture",title:"Service architecture",description:"Layer screens, services, and the HTTP client.",keywords:["architecture","services","separation"],content:[{type:"heading",text:"Introduction"},{type:"paragraph",text:"Keep screens focused on UI state and user flows. Move URL paths, parsing, and retries into service modules (postsService.js, authService.js). One low-level client handles fetch configuration; services export domain functions the hooks and screens call."},{type:"diagram",kind:"tree",title:"Suggested layers",nodes:[{kind:"ui",label:"Screens & hooks (loading UI, navigation)",level:0},{kind:"service",label:"Domain services (getPosts, signIn)",level:1},{kind:"client",label:"HTTP client (base URL, auth, JSON parse)",level:2},{kind:"host",label:"Remote REST API",level:3}]},{type:"heading",text:"Examples"},{type:"code",fileName:"postsService.js",language:"javascript",code:`import { apiRequest } from "./apiClient";

export async function getPosts(token) {
  return apiRequest("/posts", { token });
}

export async function getPost(token, id) {
  return apiRequest(\`/posts/$\{id}\`, { token });
}

// screens/PostDetailScreen.js — thin consumer
// useEffect(() => {
//   getPost(token, postId).then(setPost).catch(setError);
// }, [token, postId]);`},{type:"list",items:["One module per domain area (auth, catalog, checkout).","Type or document return shapes if you use TypeScript.","Mock services in tests; do not mock fetch in every screen.","Share query keys if you adopt a data library later (TanStack Query, etc.)."]},{type:"related",links:[{label:"fetch",href:"/docs/api-reference/fetch"},{label:"Modules",href:"/docs/javascript/modules"}]}]}]},{slug:"developer-qa",title:"Developer Q&A",description:"Short Q&A for JavaScript, React, React Native, APIs, navigation, and debugging.",pages:[{slug:"index",title:"How to use this section",description:"Review common questions and compare your explanation with the reference answers.",keywords:["qa","reference","learning"],content:[{type:"paragraph",text:"Each page groups common developer topics. Read the question, answer in your own words, then compare with the model answer. Mention real project examples when you can."},{type:"list",items:["JavaScript — language mechanics and async.","React — rendering, keys, state lifting.","React Native — lists, performance, platform.","API integration — auth, errors, offline.","Navigation — stacks, params, deep links.","Debugging — Metro, Flipper, production crashes."]}]},{slug:"javascript",title:"JavaScript",description:"Core language questions for React Native developers.",keywords:["closure","event loop","equality"],content:[{type:"heading",text:"Q: What is the difference between == and ===?"},{type:"paragraph",text:"=== is strict equality (no type coercion). == coerces types and can produce surprising results. In production code, prefer === and explicit conversion."},{type:"heading",text:"Q: Explain closures with a practical example."},{type:"paragraph",text:"A closure is a function that remembers variables from its outer scope. Useful for private state in factories and event handlers."},{type:"code",fileName:"closure-counter.js",language:"javascript",code:`function createCounter(start = 0) {
  let value = start;
  return {
    increment() {
      value += 1;
      return value;
    },
    read() {
      return value;
    },
  };
}

const counter = createCounter(10);
counter.increment(); // 11`},{type:"heading",text:"Q: How does the event loop relate to async code in RN?"},{type:"paragraph",text:"JS runs on a single thread. Promises and timers schedule work on microtasks/macrotasks. Long synchronous work blocks UI updates; offload heavy work with chunks, workers, or native modules."}]},{slug:"react",title:"React",description:"Component lifecycle concepts without class APIs.",keywords:["re-render","keys","memo"],content:[{type:"heading",text:"Q: What causes a component to re-render?"},{type:"paragraph",text:"State changes in the component, parent re-renders (new props), or context value changes. React.memo skips re-render if props are shallow-equal."},{type:"heading",text:"Q: Why are keys important in lists?"},{type:"paragraph",text:"Keys help React match items across renders. Stable unique ids prevent wrong row reuse (state bleeding between rows) when lists reorder, filter, or insert items."},{type:"heading",text:"Q: Controlled vs uncontrolled inputs?"},{type:"paragraph",text:"Controlled: value comes from React state (value + onChangeText). Uncontrolled: input keeps its own state; read via ref on submit. Mobile forms are usually controlled for validation."}]},{slug:"react-native",title:"React Native",description:"Platform-specific UI and performance questions.",keywords:["FlatList","bridge","StyleSheet"],content:[{type:"heading",text:"Q: FlatList vs ScrollView + map?"},{type:"paragraph",text:"FlatList virtualizes rows (renders only visible items). ScrollView renders all children at once — fine for short content, poor for long lists."},{type:"heading",text:"Q: How do you avoid unnecessary list re-renders?"},{type:"list",items:["Stable keyExtractor (id, not index).","memo on row component + useCallback for renderItem when needed.","Pass extraData when row depends on external selection state.","Avoid inline object/array props (style arrays are OK if static)."]},{type:"heading",text:"Q: How is styling different from the web?"},{type:"paragraph",text:"Flexbox is default; no cascading CSS. Use StyleSheet.create for performance. Platform-specific files: Component.ios.js / Component.android.js or Platform.select."}]},{slug:"api-integration",title:"API integration",description:"Networking, auth, and resilience.",keywords:["JWT","refresh","offline"],content:[{type:"heading",text:"Q: Where do you store tokens in React Native?"},{type:"paragraph",text:"Never in plain AsyncStorage for high-risk apps without encryption. Prefer secure storage (Keychain / Keystore) via libraries like react-native-keychain. At minimum, isolate token access in one module."},{type:"heading",text:"Q: How do you handle token refresh?"},{type:"paragraph",text:"On 401 from an API call, pause requests, refresh using refresh token, update stored access token, retry original request once. Use an axios/fetch wrapper or interceptor to centralize this."},{type:"heading",text:"Q: How do you show errors vs empty states?"},{type:"paragraph",text:"Empty: successful response with zero items. Error: request failed — show retry. Distinguish 4xx (user/action) vs 5xx/network (retry/backoff)."}]},{slug:"navigation",title:"Navigation",description:"React Navigation concepts common in React Native apps.",keywords:["stack","params","deep linking"],content:[{type:"heading",text:"Q: Stack vs tab navigator — when to use each?"},{type:"paragraph",text:"Tabs for top-level sections with parallel entry points. Stack for hierarchical drill-down (list → details → edit). Nest stacks inside tabs for each tab's own history."},{type:"code",fileName:"navigation-params.js",language:"javascript",code:`// Navigate with params
navigation.navigate("Details", { itemId: post.id });

// Read params in screen
function DetailsScreen({ route, navigation }) {
  const { itemId } = route.params;
  // fetch itemId...
}`},{type:"heading",text:"Q: How do you type-check or validate route params?"},{type:"paragraph",text:"Define a param list type (TypeScript) or runtime guards when params are missing. Handle undefined params from deep links with defaults or redirect to Home."}]},{slug:"debugging",title:"Debugging",description:"Tracing bugs from dev through production.",keywords:["metro","redbox","flipper"],content:[{type:"heading",text:"Q: App shows redbox 'Network request failed' — what do you check?"},{type:"list",items:["Device/emulator has network; HTTPS cert issues on Android.","iOS App Transport Security / cleartext HTTP blocked.","Wrong base URL for platform (localhost vs 10.0.2.2 on Android emulator).","CORS is a browser issue; RN fetch is not subject to CORS but SSL/proxy still matters."]},{type:"heading",text:"Q: How do you debug a performance jank issue?"},{type:"paragraph",text:"Use React DevTools profiler, enable Perf Monitor, check for heavy work on JS thread during scroll, verify list virtualization, and look for state updates on every scroll event."},{type:"heading",text:"Q: How do you investigate production crashes?"},{type:"paragraph",text:"Integrate Sentry/Crashlytics, upload source maps, reproduce on the same OS version, and trace breadcrumbs (navigation, API errors) before the crash."}]}]}];function C(a){return String(a||"").toLowerCase().replace(/\s+/g," ").trim()}function D(a,b,c=1){let d=C(a);if(!d)return 0;let e=0;for(let a of b){let b=C(a);b&&(b===d?e+=100*c:b.startsWith(d)?e+=60*c:b.includes(d)?e+=30*c:d.split(" ").filter(Boolean).every(a=>b.includes(a))&&(e+=18*c))}return e}let E="/react-native-documentation",F={example:z,assignment:z,file:v,doc:x},G={example:"bg-accent-soft",assignment:"bg-accent-soft",file:"bg-accent-cyan",doc:"bg-accent-pink"};function H({onClose:a}){let d=(0,c.useRef)(null),[e,h]=(0,c.useState)(""),[i,j]=(0,c.useState)(0),k=(0,c.useMemo)(()=>(function(a,b=20){let c=function(){let a=[];for(let b of A.U)for(let c of(a.push({id:`example:${b.slug}`,type:"example",title:b.title,description:b.description,href:`/examples/${b.slug}`,keywords:[b.category,...b.tags||[],b.difficulty],priority:3}),b.files||[]))a.push({id:`file:${b.slug}:${c.path}`,type:"file",title:c.path,description:`${b.title} \xb7 ${c.path}`,href:`/examples/${b.slug}?file=${encodeURIComponent(c.path)}`,keywords:[b.title,b.slug,c.language],priority:2});for(let b of function(){let a=[];for(let b of B){let c=b.pages[0];if(c)for(let d of(a.push({sectionSlug:b.slug,pageSlug:c.slug,sectionTitle:b.title,title:c.title,description:c.description,href:`/docs/${b.slug}`,isSectionRoot:!0}),b.pages))a.push({sectionSlug:b.slug,pageSlug:d.slug,sectionTitle:b.title,title:d.title,description:d.description,href:`/docs/${b.slug}/${d.slug}`,isSectionRoot:d.slug===c.slug})}return a}())b.isSectionRoot&&b.href.split("/").length,a.push({id:`doc:${b.href}`,type:"doc",title:b.title,description:`${b.sectionTitle} — ${b.description||""}`,href:b.href,keywords:[b.sectionTitle,b.pageSlug,b.sectionSlug],priority:1});return a}(),d=C(a);return d?c.map(a=>{let b=D(d,[a.title],3*a.priority)+D(d,[a.description],1.5*a.priority)+D(d,a.keywords||[],a.priority);return{...a,score:b}}).filter(a=>a.score>0).sort((a,b)=>b.score-a.score||b.priority-a.priority).slice(0,b):c.filter(a=>"example"===a.type).slice(0,b)})(e,24),[e]);function l(b){a(),window.location.assign(b?.startsWith("/")&&window.location.pathname.startsWith(E)?b.startsWith(E)?b:`${E}${b}`:b)}return(0,c.useEffect)(()=>{let a=window.setTimeout(()=>d.current?.focus(),20);return()=>window.clearTimeout(a)},[]),(0,b.jsxs)("div",{role:"dialog","aria-modal":"true","aria-label":"Search documentation",className:"relative z-10 w-full max-w-2xl overflow-hidden rounded-md border-2 border-border bg-surface text-foreground shadow-[8px_8px_0_var(--border)]",children:[(0,b.jsxs)("div",{className:"nb-fill-primary flex items-center gap-2 border-b-2 border-border px-3",children:[(0,b.jsx)(f.f,{className:"h-4 w-4"}),(0,b.jsx)("input",{ref:d,value:e,onChange:a=>{h(a.target.value),j(0)},onKeyDown:function(b){if("Escape"===b.key){b.preventDefault(),a();return}if("ArrowDown"===b.key){b.preventDefault(),j(a=>Math.min(a+1,Math.max(k.length-1,0)));return}if("ArrowUp"===b.key){b.preventDefault(),j(a=>Math.max(a-1,0));return}"Enter"===b.key&&k[i]&&(b.preventDefault(),l(k[i].href))},placeholder:"Search examples, files, topics...",className:"h-14 w-full bg-transparent text-sm font-semibold text-[inherit] outline-none placeholder:opacity-60"}),(0,b.jsx)("button",{type:"button",onClick:a,className:"nb-btn h-9 w-9","aria-label":"Close",children:(0,b.jsx)(g.X,{className:"h-4 w-4"})})]}),(0,b.jsx)("div",{className:"max-h-[50vh] overflow-y-auto p-3 scrollbar-thin",children:0===k.length?(0,b.jsx)("div",{className:"nb-card nb-fill-tertiary mx-auto my-6 max-w-sm p-4 text-center",children:(0,b.jsxs)("p",{className:"text-sm font-bold",children:["No results for “",e,"”."]})}):(0,b.jsx)("ul",{className:"flex flex-col gap-2",children:k.map((a,c)=>{let d=F[a.type]||x,e=c===i;return(0,b.jsx)("li",{children:(0,b.jsxs)("button",{type:"button",onMouseEnter:()=>j(c),onClick:()=>l(a.href),className:`flex w-full items-start gap-3 rounded-md border-2 px-3 py-3 text-left transition ${e?"border-border bg-accent-lime text-on-accent shadow-[3px_3px_0_var(--border)]":"border-transparent text-foreground hover:border-border hover:bg-muted-bg"}`,children:[(0,b.jsx)("span",{className:`inline-flex h-8 w-8 shrink-0 items-center justify-center border-2 border-border text-on-accent ${G[a.type]||"bg-surface"}`,children:(0,b.jsx)(d,{className:"h-4 w-4"})}),(0,b.jsxs)("span",{className:"min-w-0",children:[(0,b.jsx)("span",{className:"block truncate text-sm font-bold",children:a.title}),(0,b.jsxs)("span",{className:"mt-0.5 block truncate text-xs font-medium opacity-75",children:[a.type," · ",a.description]})]})]})},a.id)})})}),(0,b.jsxs)("div",{className:"flex items-center gap-3 border-t-2 border-border bg-muted-bg px-3 py-2 text-[11px] font-bold uppercase tracking-wide text-foreground",children:[(0,b.jsx)("span",{children:"↑↓ navigate"}),(0,b.jsx)("span",{children:"↵ open"}),(0,b.jsx)("span",{children:"esc close"})]})]})}function I({open:a,onClose:d}){return((0,c.useEffect)(()=>{function b(b){(b.ctrlKey||b.metaKey)&&"k"===b.key.toLowerCase()&&(b.preventDefault(),a?d():window.dispatchEvent(new CustomEvent("rn-docs:open-search")))}return window.addEventListener("keydown",b),()=>window.removeEventListener("keydown",b)},[a,d]),a)?(0,b.jsxs)("div",{className:"fixed inset-0 z-50 flex items-start justify-center bg-black/50 px-4 pt-[10vh]",children:[(0,b.jsx)("button",{type:"button",className:"absolute inset-0 cursor-default","aria-label":"Close search",onClick:d}),(0,b.jsx)(H,{onClose:d},"search-panel")]}):null}let J={name:"arrow-up",size:24,node:[["path",{d:"m5 12 7-7 7 7",key:"hav0vg"}],["path",{d:"M12 19V5",key:"x0mq9r"}]]};J.node;let K=(0,i.f)(J);function L(){let[a,d]=(0,c.useState)(!1);return((0,c.useEffect)(()=>{function a(){d(window.scrollY>400)}return a(),window.addEventListener("scroll",a,{passive:!0}),()=>window.removeEventListener("scroll",a)},[]),a)?(0,b.jsx)("button",{type:"button",onClick:()=>window.scrollTo({top:0,behavior:"smooth"}),className:"nb-btn nb-btn-primary fixed bottom-5 right-5 z-30 h-11 w-11","aria-label":"Scroll to top",children:(0,b.jsx)(K,{className:"h-4 w-4"})}):null}a.s(["default",0,function({children:a}){let[d,e]=(0,c.useState)(!1);return(0,c.useEffect)(()=>{function a(){e(!0)}return window.addEventListener("rn-docs:open-search",a),()=>window.removeEventListener("rn-docs:open-search",a)},[]),(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)(t,{onOpenSearch:()=>e(!0)}),(0,b.jsx)("main",{className:"flex-1",children:a}),(0,b.jsx)(I,{open:d,onClose:()=>e(!1)}),(0,b.jsx)(L,{})]})}],39692)},10494,a=>{var b=a.i(43476),c=a.i(71645);let d=(0,c.createContext)({theme:"light",toggleTheme:()=>{},setTheme:()=>{},ready:!1}),e="rn-docs-theme";function f(a){let b=document.documentElement;b.classList.toggle("dark","dark"===a),b.dataset.theme=a,b.style.colorScheme=a;try{window.localStorage.setItem(e,a)}catch{}}a.s(["ThemeProvider",0,function({children:a}){let[g,h]=(0,c.useState)("light"),[i,j]=(0,c.useState)(!1);(0,c.useEffect)(()=>{let a=function(){try{let a=window.localStorage.getItem(e);if("light"===a||"dark"===a)return a;if(document.documentElement.classList.contains("dark"))return"dark";return window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}catch{return"light"}}();h(a),f(a),j(!0)},[]);let k=(0,c.useCallback)(a=>{h(a),f(a)},[]),l=(0,c.useCallback)(()=>{h(a=>{let b="dark"===a?"light":"dark";return f(b),b})},[]),m=(0,c.useMemo)(()=>({theme:g,toggleTheme:l,setTheme:k,ready:i}),[g,l,k,i]);return(0,b.jsx)(d.Provider,{value:m,children:a})},"useTheme",0,function(){return(0,c.useContext)(d)}])}]);})()