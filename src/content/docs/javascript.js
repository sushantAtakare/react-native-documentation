export const section = {
  slug: "javascript",
  title: "JavaScript",
  description:
    "Language fundamentals for React Native: values, functions, async flow, and patterns you use in every screen.",
  pages: [
    {
      slug: "index",
      title: "JavaScript overview",
      description: "What JavaScript is and which topics matter most in React Native apps.",
      keywords: ["javascript", "es6", "overview"],
      content: [
        {
          type: "heading",
          text: "Introduction",
        },
        {
          type: "paragraph",
          text: "JavaScript is the programming language behind React Native. Your components, hooks, API clients, and business logic all run in a JavaScript runtime (Hermes on most modern RN projects). Understanding the language—not just React APIs—makes debugging, performance work, and state updates far easier.",
        },
        {
          type: "paragraph",
          text: "This section walks from values and functions through async patterns and modules. Everything here applies in Metro bundler targets; there is no separate “React Native JavaScript.”",
        },
        {
          type: "heading",
          text: "What you will learn",
        },
        {
          type: "ordered-list",
          items: [
            "Declare and update data with variables, types, and operators.",
            "Structure logic with functions, scope, and closures.",
            "Work with collections: arrays, objects, destructuring, and spread.",
            "Handle network and timers with promises, async/await, and the event loop.",
            "Organize code with classes, modules, and debounce/throttle utilities.",
          ],
        },
        {
          type: "diagram",
          kind: "flow",
          title: "Typical data flow in a React Native screen",
          steps: [
            "User action (tap, type) fires an event handler.",
            "Handler updates state or calls an async function.",
            "fetch resolves JSON; you map it into component state.",
            "React re-renders; native views update on the UI thread.",
          ],
        },
        {
          type: "related",
          links: [
            { label: "Variables", href: "/docs/javascript/variables" },
            { label: "Promises", href: "/docs/javascript/promises" },
            { label: "React overview", href: "/docs/react-fundamentals/index" },
            { label: "API overview", href: "/docs/api-reference/index" },
          ],
        },
      ],
    },
    {
      slug: "variables",
      title: "Variables",
      description: "var, let, and const—when to use each in app code.",
      keywords: ["var", "let", "const", "declaration"],
      content: [
        {
          type: "heading",
          text: "Introduction",
        },
        {
          type: "paragraph",
          text: "Variables are named bindings to values. In modern JavaScript you choose among three keywords. React Native codebases should default to const and let; avoid var in new code because its scope rules cause hard-to-spot bugs in callbacks and loops.",
        },
        {
          type: "subheading",
          text: "const, let, and var compared",
        },
        {
          type: "table",
          headers: ["Keyword", "Reassign?", "Scope", "Typical use"],
          rows: [
            ["const", "No (binding)", "Block", "Default choice: state holders, imports, config"],
            ["let", "Yes", "Block", "Counters, loop indices, values that change"],
            ["var", "Yes", "Function (legacy)", "Avoid in new RN code"],
          ],
        },
        {
          type: "paragraph",
          text: "const prevents rebinding the variable name; it does not freeze objects. You can still mutate object properties or array contents—React state updates usually replace the whole value instead of mutating in place.",
        },
        {
          type: "heading",
          text: "Examples",
        },
        {
          type: "code",
          fileName: "variables.js",
          language: "javascript",
          code: `const API_VERSION = "v1"; // never reassign the name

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
}`,
        },
        {
          type: "callout",
          tone: "warning",
          text: "Using var in a loop with setTimeout logs the same final index every time. That pattern still appears in old snippets—prefer let.",
        },
        {
          type: "related",
          links: [
            { label: "Data types", href: "/docs/javascript/data-types" },
            { label: "Scope", href: "/docs/javascript/scope" },
          ],
        },
      ],
    },
    {
      slug: "data-types",
      title: "Data types",
      description: "Primitives, objects, typeof, and checking values safely.",
      keywords: ["string", "number", "boolean", "null", "undefined"],
      content: [
        {
          type: "heading",
          text: "Introduction",
        },
        {
          type: "paragraph",
          text: "JavaScript values belong to a small set of primitive types or to objects (including arrays and functions). API JSON maps cleanly to these types; knowing how equality and typeof behave prevents subtle UI bugs.",
        },
        {
          type: "list",
          items: [
            "Primitives: string, number, bigint, boolean, undefined, symbol.",
            "null is a special primitive (typeof quirk: typeof null === \"object\").",
            "Objects: plain objects, arrays, Date, Map, Set, functions.",
            "All function components and hooks are values—functions are first-class.",
          ],
        },
        {
          type: "heading",
          text: "Checking and converting values",
        },
        {
          type: "code",
          fileName: "data-types.js",
          language: "javascript",
          code: `const title = "Hello";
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
0 == false; // true — avoid == in app code`,
        },
        {
          type: "callout",
          tone: "info",
          text: "React Native Text children must be strings or numbers. Coerce explicitly: String(value) or value?.toString() when rendering unknown API fields.",
        },
        {
          type: "related",
          links: [
            { label: "Operators", href: "/docs/javascript/operators" },
            { label: "Objects", href: "/docs/javascript/objects" },
          ],
        },
      ],
    },
    {
      slug: "operators",
      title: "Operators",
      description: "Arithmetic, comparison, logic, and optional chaining for app logic.",
      keywords: ["operators", "===", "&&", "??", "optional chaining"],
      content: [
        {
          type: "heading",
          text: "Introduction",
        },
        {
          type: "paragraph",
          text: "Operators combine values into expressions. In React Native you use them in event handlers, dependency arrays, and render conditions. Prefer predictable operators: === for equality, ?? for defaults, && for conditional rendering.",
        },
        {
          type: "subheading",
          text: "Operators you reach for daily",
        },
        {
          type: "list",
          items: [
            "Arithmetic: +, -, *, /, %, ** — watch string concatenation with +.",
            "Comparison: ===, !==, >, <, >=, <=.",
            "Logical: &&, ||, ! — short-circuit; && hides UI when left side is falsy.",
            "Nullish coalescing: ?? — default only for null/undefined.",
            "Optional chaining: ?. and ?.() — safe deep reads from API objects.",
          ],
        },
        {
          type: "heading",
          text: "Examples",
        },
        {
          type: "code",
          fileName: "operators.js",
          language: "javascript",
          code: `const price = 19.99;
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
// {items?.length > 0 ? <List data={items} /> : <EmptyState />}`,
        },
        {
          type: "callout",
          tone: "tip",
          text: "Use Number.isNaN(x) instead of x === NaN. NaN is the only value not equal to itself.",
        },
        {
          type: "related",
          links: [
            { label: "Conditional rendering", href: "/docs/react-fundamentals/conditional-rendering" },
          ],
        },
      ],
    },
    {
      slug: "functions",
      title: "Functions",
      description: "Declarations, expressions, arrow functions, and parameters.",
      keywords: ["function", "arrow", "callback"],
      content: [
        {
          type: "heading",
          text: "Introduction",
        },
        {
          type: "paragraph",
          text: "Functions package reusable logic. React components are functions. Event handlers, fetch helpers, and custom hooks are functions too. Arrow functions are common because they are concise; they also lexically bind this (important for class methods vs callbacks).",
        },
        {
          type: "subheading",
          text: "Declaration styles",
        },
        {
          type: "list",
          items: [
            "Function declaration: hoisted, good for top-level utilities.",
            "Function expression: assigned to a const.",
            "Arrow function: (args) => expression or block body.",
            "Default parameters and rest: (...args) => {}.",
          ],
        },
        {
          type: "heading",
          text: "Examples",
        },
        {
          type: "code",
          fileName: "functions.js",
          language: "javascript",
          code: `function formatCurrency(amount, currency = "USD") {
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
    const res = await fetch(\`\${baseUrl}\${path}\`);
    if (!res.ok) throw new Error(\`HTTP \${res.status}\`);
    return res.json();
  };
}`,
        },
        {
          type: "related",
          links: [
            { label: "Closures", href: "/docs/javascript/closures" },
            { label: "this keyword", href: "/docs/javascript/this-keyword" },
          ],
        },
      ],
    },
    {
      slug: "scope",
      title: "Scope",
      description: "Global, function, and block scope—and why it matters in hooks.",
      keywords: ["scope", "block", "lexical"],
      content: [
        {
          type: "heading",
          text: "Introduction",
        },
        {
          type: "paragraph",
          text: "Scope determines where a variable name is visible. JavaScript uses lexical scoping: inner functions see outer bindings. React hooks rely on stable closures over scope from the render where they were created—misunderstanding scope leads to stale state in effects and callbacks.",
        },
        {
          type: "diagram",
          kind: "tree",
          title: "Lexical scope nesting",
          nodes: [
            { kind: "module", label: "Module scope (imports, top-level const)", level: 0 },
            { kind: "function", label: "Function component scope (props, hooks)", level: 1 },
            { kind: "block", label: "Block scope (if, for, { } inside handler)", level: 2 },
            { kind: "inner", label: "Inner arrow callback sees outer bindings", level: 3 },
          ],
        },
        {
          type: "heading",
          text: "Examples",
        },
        {
          type: "code",
          fileName: "scope.js",
          language: "javascript",
          code: `const theme = "dark"; // module scope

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
}`,
        },
        {
          type: "callout",
          tone: "info",
          text: "Each render of a function component creates a fresh scope. Hooks always read variables from the render that created them unless you use refs or functional updates.",
        },
        {
          type: "related",
          links: [
            { label: "Closures", href: "/docs/javascript/closures" },
            { label: "useState", href: "/docs/hooks/usestate" },
          ],
        },
      ],
    },
    {
      slug: "closures",
      title: "Closures",
      description: "Functions that remember their outer variables.",
      keywords: ["closure", "factory", "stale closure"],
      content: [
        {
          type: "heading",
          text: "Introduction",
        },
        {
          type: "paragraph",
          text: "A closure is created when a function is defined inside another function and references variables from the outer function. The inner function keeps access to those variables even after the outer function returns. Closures power custom hooks, debounce helpers, and private module state.",
        },
        {
          type: "paragraph",
          text: "In React Native, stale closures happen when an event handler or timer still references old state from a previous render. Fix with updated dependencies, functional setState, or refs for mutable latest values.",
        },
        {
          type: "heading",
          text: "Examples",
        },
        {
          type: "code",
          fileName: "closures.js",
          language: "javascript",
          code: `function createLimiter(max) {
  let calls = 0;
  return function allowed() {
    if (calls >= max) return false;
    calls += 1;
    return true;
  };
}

const canRetry = createLimiter(3);

function makeGreeter(prefix) {
  return (name) => \`\${prefix}, \${name}\`;
}

const hi = makeGreeter("Hi");
hi("Asha"); // "Hi, Asha"

// Stale closure sketch (React)
// useEffect(() => {
//   const id = setInterval(() => {
//     setCount(count + 1); // always uses count from effect creation — stale
//   }, 1000);
//   return () => clearInterval(id);
// }, []); // fix: [count] or setCount(c => c + 1)`,
        },
        {
          type: "related",
          links: [
            { label: "useEffect", href: "/docs/hooks/useeffect" },
            { label: "Debounce & throttle", href: "/docs/javascript/debounce-throttle" },
          ],
        },
      ],
    },
    {
      slug: "arrays",
      title: "Arrays",
      description: "Create, iterate, and update arrays immutably for React state.",
      keywords: ["array", "map", "filter", "immutable"],
      content: [
        {
          type: "heading",
          text: "Introduction",
        },
        {
          type: "paragraph",
          text: "Arrays model ordered lists: API rows, chat messages, onboarding steps. React state should be updated immutably—copy the array, change the copy, call setState—so React can detect changes and reconcile lists correctly.",
        },
        {
          type: "list",
          items: [
            "Read by index; length gives size.",
            "map, filter, find, some, every, reduce transform without mutating originals.",
            "Spread and concat add items; filter removes; map replaces one element.",
            "sort reverses order in place—copy first if the array lives in state.",
          ],
        },
        {
          type: "heading",
          text: "Examples",
        },
        {
          type: "code",
          fileName: "arrays.js",
          language: "javascript",
          code: `const todos = [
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

const sorted = [...todos].sort((a, b) => a.text.localeCompare(b.text));`,
        },
        {
          type: "callout",
          tone: "warning",
          text: "For long lists in React Native, pass arrays to FlatList instead of mapping huge arrays inside ScrollView.",
        },
        {
          type: "related",
          links: [
            { label: "Lists and keys", href: "/docs/react-fundamentals/lists-keys" },
            { label: "Spread", href: "/docs/javascript/spread" },
          ],
        },
      ],
    },
    {
      slug: "objects",
      title: "Objects",
      description: "Records, nested JSON, and immutable updates.",
      keywords: ["object", "property", "immutable"],
      content: [
        {
          type: "heading",
          text: "Introduction",
        },
        {
          type: "paragraph",
          text: "Objects store keyed fields—user profiles, navigation params, StyleSheet bundles. API responses deserialize to plain objects. When objects sit in React state, shallow-copy each level you change so references update and components re-render.",
        },
        {
          type: "heading",
          text: "Examples",
        },
        {
          type: "code",
          fileName: "objects.js",
          language: "javascript",
          code: `const profile = {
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
profile[field]; // dynamic access`,
        },
        {
          type: "related",
          links: [
            { label: "Destructuring", href: "/docs/javascript/destructuring" },
            { label: "JSON", href: "/docs/api-reference/json" },
          ],
        },
      ],
    },
    {
      slug: "destructuring",
      title: "Destructuring",
      description: "Unpack arrays and objects into local bindings.",
      keywords: ["destructuring", "rest", "default"],
      content: [
        {
          type: "heading",
          text: "Introduction",
        },
        {
          type: "paragraph",
          text: "Destructuring pulls fields out of objects or elements out of arrays in one expression. It keeps React components readable: destructure props, hook return values, and API payloads at the top of your function.",
        },
        {
          type: "heading",
          text: "Examples",
        },
        {
          type: "code",
          fileName: "destructuring.js",
          language: "javascript",
          code: `const user = { id: 1, name: "Asha", role: "admin" };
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
[a, b] = [b, a];`,
        },
        {
          type: "related",
          links: [
            { label: "Props", href: "/docs/react-fundamentals/props" },
            { label: "Spread", href: "/docs/javascript/spread" },
          ],
        },
      ],
    },
    {
      slug: "spread",
      title: "Spread and rest",
      description: "Copy arrays and objects; collect remaining arguments.",
      keywords: ["spread", "rest", "immutable"],
      content: [
        {
          type: "heading",
          text: "Introduction",
        },
        {
          type: "paragraph",
          text: "The ... syntax has two roles: spread expands iterables into literals or call arguments; rest collects remaining items into an array. Spread is the standard way to clone shallow structures and merge props in JSX.",
        },
        {
          type: "heading",
          text: "Examples",
        },
        {
          type: "code",
          fileName: "spread.js",
          language: "javascript",
          code: `const defaults = { fontSize: 16, color: "#111" };
const titleStyle = { ...defaults, fontSize: 20, fontWeight: "700" };

const a = [1, 2];
const merged = [...a, 3, 4];

function logAll(level, ...messages) {
  messages.forEach((m) => console.log(level, m));
}

// React Native: pass style arrays — later entries win
// <Text style={[styles.base, isError && styles.error]} />

const extraProps = { accessibilityLabel: "Submit order" };
// <Pressable {...extraProps} onPress={submit} />`,
        },
        {
          type: "callout",
          tone: "info",
          text: "Spread is shallow. Nested objects still share inner references unless you copy each nested level you mutate.",
        },
        {
          type: "related",
          links: [
            { label: "Objects", href: "/docs/javascript/objects" },
            { label: "Composition", href: "/docs/react-fundamentals/composition" },
          ],
        },
      ],
    },
    {
      slug: "promises",
      title: "Promises",
      description: "Represent async results and chain network work.",
      keywords: ["promise", "then", "catch", "fetch"],
      content: [
        {
          type: "heading",
          text: "Introduction",
        },
        {
          type: "paragraph",
          text: "A Promise is an object representing a value that may arrive later—success (fulfilled) or failure (rejected). fetch returns a Promise; so do many React Native APIs. Promises let you chain .then handlers or await them inside async functions.",
        },
        {
          type: "diagram",
          kind: "lifecycle",
          title: "Promise states",
          items: ["Pending", "Fulfilled", "Rejected"],
          caption: "A promise settles once—either with a value or an error reason.",
        },
        {
          type: "heading",
          text: "Examples",
        },
        {
          type: "code",
          fileName: "promises.js",
          language: "javascript",
          code: `function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

fetch("https://jsonplaceholder.typicode.com/posts/1")
  .then((res) => {
    if (!res.ok) throw new Error(\`HTTP \${res.status}\`);
    return res.json();
  })
  .then((post) => console.log(post.title))
  .catch((err) => console.error(err))
  .finally(() => console.log("done"));

async function loadPost(id) {
  const res = await fetch(
    \`https://jsonplaceholder.typicode.com/posts/\${id}\`
  );
  if (!res.ok) throw new Error(\`HTTP \${res.status}\`);
  return res.json();
}

const results = await Promise.all([
  loadPost(1),
  loadPost(2),
]);`,
        },
        {
          type: "related",
          links: [
            { label: "async/await", href: "/docs/javascript/async-await" },
            { label: "fetch", href: "/docs/api-reference/fetch" },
          ],
        },
      ],
    },
    {
      slug: "async-await",
      title: "async / await",
      description: "Write asynchronous code with synchronous style.",
      keywords: ["async", "await", "try catch"],
      content: [
        {
          type: "heading",
          text: "Introduction",
        },
        {
          type: "paragraph",
          text: "async functions always return a Promise. await pauses within an async function until a Promise settles, then yields the fulfilled value or throws on rejection. Use try/catch around await for readable error handling in screens and services.",
        },
        {
          type: "heading",
          text: "Examples",
        },
        {
          type: "code",
          fileName: "async-await.js",
          language: "javascript",
          code: `async function fetchProfile(token) {
  try {
    const response = await fetch("https://api.example.com/me", {
      headers: {
        Accept: "application/json",
        Authorization: \`Bearer \${token}\`,
      },
    });

    if (!response.ok) {
      throw new Error(\`HTTP \${response.status}\`);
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
// }, [token]);`,
        },
        {
          type: "callout",
          tone: "warning",
          text: "Do not mark a React component function async—render must stay synchronous. Keep async work in effects or handlers.",
        },
        {
          type: "related",
          links: [
            { label: "Event loop", href: "/docs/javascript/event-loop" },
            { label: "Error handling", href: "/docs/api-reference/error-handling" },
          ],
        },
      ],
    },
    {
      slug: "event-loop",
      title: "Event loop",
      description: "How JavaScript schedules work on a single thread.",
      keywords: ["event loop", "microtask", "macrotask"],
      content: [
        {
          type: "heading",
          text: "Introduction",
        },
        {
          type: "paragraph",
          text: "JavaScript on React Native runs on one thread for your app logic (Hermes). The event loop takes tasks from queues: run synchronous code first, drain microtasks (promise callbacks), then take the next macrotask (timeouts, I/O callbacks). Long synchronous loops block touches, animations, and re-renders.",
        },
        {
          type: "diagram",
          kind: "flow",
          title: "Simplified tick order",
          steps: [
            "Execute the current synchronous call stack until empty.",
            "Run all pending microtasks (Promise .then, queueMicrotask).",
            "Render updates may be scheduled (React batching).",
            "Take one macrotask (setTimeout, network callback) and repeat.",
          ],
        },
        {
          type: "heading",
          text: "Examples",
        },
        {
          type: "code",
          fileName: "event-loop.js",
          language: "javascript",
          code: `console.log("1 sync");

setTimeout(() => console.log("4 timeout"), 0);

Promise.resolve().then(() => console.log("3 microtask"));

console.log("2 sync");

// Output order: 1, 2, 3, 4

function heavySyncWork(rows) {
  // Bad: blocks UI — chunk work or move to native/worker if huge
  let sum = 0;
  for (let i = 0; i < rows; i++) sum += i;
  return sum;
}`,
        },
        {
          type: "callout",
          tone: "info",
          text: "React 18 batches state updates inside events and promises. You still should not perform massive synchronous work on the JS thread during scroll or animation.",
        },
        {
          type: "related",
          links: [
            { label: "Performance", href: "/docs/react-fundamentals/performance" },
            { label: "Promises", href: "/docs/javascript/promises" },
          ],
        },
      ],
    },
    {
      slug: "this-keyword",
      title: "this keyword",
      description: "How this is bound in functions, methods, and classes.",
      keywords: ["this", "bind", "arrow function"],
      content: [
        {
          type: "heading",
          text: "Introduction",
        },
        {
          type: "paragraph",
          text: "this is a runtime binding—not a closure variable. Its value depends on how a function is called. Modern React Native apps rely on function components where this rarely matters; it still appears in class components, some native module callbacks, and event emitters.",
        },
        {
          type: "list",
          items: [
            "Method call: obj.method() — this is obj.",
            "Plain function call: fn() — this is undefined in strict mode (modules are strict).",
            "Arrow functions: no own this; inherit lexical this from surrounding scope.",
            "class fields with arrow methods: stable this for passing callbacks.",
          ],
        },
        {
          type: "heading",
          text: "Examples",
        },
        {
          type: "code",
          fileName: "this-keyword.js",
          language: "javascript",
          code: `"use strict";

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
}`,
        },
        {
          type: "related",
          links: [
            { label: "Classes", href: "/docs/javascript/classes" },
            { label: "Functions", href: "/docs/javascript/functions" },
          ],
        },
      ],
    },
    {
      slug: "classes",
      title: "Classes",
      description: "Constructor syntax for objects and rare class components.",
      keywords: ["class", "extends", "constructor"],
      content: [
        {
          type: "heading",
          text: "Introduction",
        },
        {
          type: "paragraph",
          text: "Classes are syntactic sugar over prototypes. New React Native UI should use function components, but you still see classes in older code, error types, and some third-party libraries. Know extends, super, and instance fields.",
        },
        {
          type: "heading",
          text: "Examples",
        },
        {
          type: "code",
          fileName: "classes.js",
          language: "javascript",
          code: `class ApiError extends Error {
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
    return this.#token ? { Authorization: \`Bearer \${this.#token}\` } : {};
  }
}

const store = new SessionStore();
store.setToken("abc");
store.authHeader;`,
        },
        {
          type: "callout",
          tone: "tip",
          text: "Prefer plain functions and hooks for UI. Use classes when extending built-ins like Error is clearest.",
        },
        {
          type: "related",
          links: [
            { label: "Modules", href: "/docs/javascript/modules" },
            { label: "Error handling", href: "/docs/api-reference/error-handling" },
          ],
        },
      ],
    },
    {
      slug: "modules",
      title: "Modules",
      description: "import, export, and file boundaries in Metro projects.",
      keywords: ["import", "export", "esm"],
      content: [
        {
          type: "heading",
          text: "Introduction",
        },
        {
          type: "paragraph",
          text: "ES modules split code into files with explicit dependencies. Metro bundles import graphs for React Native. Default exports work but named exports scale better for tree shaking clarity and refactoring.",
        },
        {
          type: "list",
          items: [
            "export const / export function — named exports.",
            "export default — one primary export per file (screens often default-export).",
            "import { X } from \"./file\" — static, hoisted; circular imports need care.",
            "Side-effect imports: import \"./polyfill\".",
          ],
        },
        {
          type: "heading",
          text: "Examples",
        },
        {
          type: "code",
          fileName: "modules",
          language: "javascript",
          code: `// api/client.js
export async function getJson(path) {
  const res = await fetch(path);
  if (!res.ok) throw new Error(\`HTTP \${res.status}\`);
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
    getJson(\`\${API_BASE}/feed\`)
      .then((data) => setTitle(data.title))
      .catch(() => setTitle("Failed to load"));
  }, []);

  return (
    <View>
      <Text>{title}</Text>
    </View>
  );
}`,
        },
        {
          type: "related",
          links: [
            { label: "Service architecture", href: "/docs/api-reference/service-architecture" },
          ],
        },
      ],
    },
    {
      slug: "debounce-throttle",
      title: "Debounce and throttle",
      description: "Limit how often handlers run for search, scroll, and resize.",
      keywords: ["debounce", "throttle", "performance"],
      content: [
        {
          type: "heading",
          text: "Introduction",
        },
        {
          type: "paragraph",
          text: "Debounce waits until input pauses, then runs once—ideal for search-as-you-type. Throttle runs at most once per interval—ideal for scroll position listeners. Both use closures over timers; wire them in TextInput onChangeText or Animated event callbacks.",
        },
        {
          type: "diagram",
          kind: "compare-labels",
          title: "Debounce vs throttle",
          items: [
            {
              label: "Debounce",
              text: "Fire after the user stops typing for N ms. Only the last burst runs.",
            },
            {
              label: "Throttle",
              text: "Fire at most every N ms while events keep arriving. Keeps sampling steady.",
            },
          ],
        },
        {
          type: "heading",
          text: "Examples",
        },
        {
          type: "code",
          fileName: "debounce-throttle.js",
          language: "javascript",
          code: `function debounce(fn, waitMs) {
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

// const onQueryChange = debounce((text) => fetchResults(text), 300);`,
        },
        {
          type: "callout",
          tone: "warning",
          text: "Clear timers on unmount. In useEffect cleanups, call debounced.cancel if you add one, or store the timeout id in a ref.",
        },
        {
          type: "related",
          links: [
            { label: "Closures", href: "/docs/javascript/closures" },
            { label: "Performance", href: "/docs/react-fundamentals/performance" },
          ],
        },
      ],
    },
  ],
};