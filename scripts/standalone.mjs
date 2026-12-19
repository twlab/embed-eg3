import { copyFileSync } from "node:fs";

// Keep the plain HTML example portable, including the license and dependency notices.
for (const file of ["embed.js", "LICENSE.txt", "THIRD_PARTY_NOTICES.txt"]) {
  copyFileSync("node_modules/@twlab/eg/" + file, "public/javascript/" + file);
}
