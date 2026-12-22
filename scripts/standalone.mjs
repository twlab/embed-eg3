import { copyFileSync } from "node:fs";

// Keep the same relative import as the standalone HTML in the npm package.
copyFileSync("node_modules/@twlab/eg/embed-basic.js", "public/javascript/embed.js");
// The separate project page imports its ZIP reader only when a visitor opens a file.
for (const file of [
  "project.html", "project.js", "demo-genes.eg3.zip",
  "LICENSE.txt", "THIRD_PARTY_NOTICES.txt",
]) {
  copyFileSync("node_modules/@twlab/eg/" + file, "public/javascript/" + file);
}
