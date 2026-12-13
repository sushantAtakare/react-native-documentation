import { section } from "../src/content/docs/react-native.js";

const page = section.pages.find((x) => x.slug === "image");
const codes = page.content.filter(
  (b) => b.type === "code" && String(b.fileName || "").includes("Screen"),
);

for (const block of codes) {
  console.log(block.fileName, block.code.length);
}

console.log("UserService import:", codes[0].code.includes("UserService"));
console.log(
  "Create default export:",
  codes[1].code.includes("export default CreateUserScreen"),
);
console.log("Home default export:", codes[0].code.includes("export default HomeScreen"));
