import { section } from "../src/content/docs/react-native.js";

const page = section.pages.find((x) => x.slug === "scrollview");
const codes = page.content.filter(
  (b) =>
    b.type === "code" &&
    (String(b.fileName || "").includes("EditUser") ||
      String(b.fileName || "").includes("PatchUser")),
);

for (const block of codes) {
  console.log(block.fileName, block.code.length);
}

console.log("Edit has updateUser:", codes[0]?.code.includes("updateUser"));
console.log("Patch has patchUser:", codes[1]?.code.includes("patchUser"));
console.log(
  "Edit default export:",
  codes[0]?.code.includes("export default EditUserScreen"),
);
console.log(
  "Patch default export:",
  codes[1]?.code.includes("export default PatchUserScreen"),
);
