import { copyFileSync } from "node:fs";

// Keep the plain HTML example portable, including its distribution license.
for (const file of ["embed.js", "LICENSE.txt"]) {
  copyFileSync("node_modules/wuepgg/" + file, "public/javascript/" + file);
}
