# EG3 embedding package

The examples use [`@twlab/eg` on npm](https://www.npmjs.com/package/@twlab/eg), built from [twlab/eg3](https://github.com/twlab/eg3/tree/main/eg-browser/embed). Both lockfiles record the version and integrity of the published package. Run `npm ls @twlab/eg` to check the local installation.

The [WashU license](LICENSE.txt) is kept here for reference. The [standalone script](../scripts/standalone.mjs) copies `embed-basic.js` to `public/javascript/embed.js` alongside the project explorer, ZIP reader, demo ZIP, license and third-party notices for both development and production builds. These generated files stay out of Git.

## Update the examples

1. Replace 64.2.0 in `npm install --save-exact @twlab/eg@64.2.0` with the new release number and run it. Run `yarn install` with Yarn Classic to refresh the second lockfile. Check both diffs for the same version and integrity.
2. Update the version and archive link in the main README. Check that `vendor/LICENSE.txt` still matches the installed license.
3. Run `npm ci`, `npm run lint`, `npm run build` and `npm run preview`. Also test `npm run dev` with React Strict Mode enabled.
4. Select EGFR, search for TP53, choose a transcript and check that the host position changes. In the full browser, toggle GENCODE and check that the track count changes. Test JavaScript navigation and the iframe button.
5. Open **Local project ZIP** and choose **Try example**. Check the DNA readout and both **DEMO1** transcripts. Verify that `project.js` loads only after starting a project.
