import { copyFileSync } from "node:fs";

// Keep the same relative import as the standalone HTML in the npm package.
copyFileSync("node_modules/@twlab/eg/embed-basic.js", "public/javascript/embed.js");
for (const file of ["LICENSE.txt", "THIRD_PARTY_NOTICES.txt"]) {
  copyFileSync("node_modules/@twlab/eg/" + file, "public/javascript/" + file);
}
