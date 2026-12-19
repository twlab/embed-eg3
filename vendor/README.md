# EG3 embedding preview

This folder contains the unmodified `wuepgg@63.0.0-preview.3` tarball built from [twlab/eg3 at 403a731a0](https://github.com/twlab/eg3/tree/403a731a0ada18d83935c5910c1a4735d384aa84). The package includes its [WashU license](LICENSE.txt). Both lockfiles reference the same local archive. No registry credentials are needed.

The SHA-256 of the included tarball is `4f3d3db180e97de6e2175ddfd41c1ccc3d36f438a3ba4cf271e4051af359b8a6`.

## Refresh the preview

1. From the EG3 source repository, run `yarn install --frozen-lockfile`, `yarn package:embed` and `yarn test:embed` with Node.js 22 and Chrome.
2. Copy the new versioned archive from `docs/static/downloads/embed/` into this directory. Run `npm install ./vendor/<new-package>.tgz` in the example repository and refresh both lockfiles. Check the examples and license against the packaged files. Update the source revision, checksum and README commands.
3. Run `npm ci`, `npm run lint`, `npm run build` and `npm run preview`. Also test `npm run dev` with React Strict Mode enabled. Select EGFR, search for TP53, choose a transcript and check that the host position changes. In the full browser, toggle GENCODE and check that the track count changes. Test JavaScript navigation and the iframe button.

Once the same entry points are available on npm, install that exact published version of `wuepgg`, refresh the lockfiles, update the standalone download instructions and remove the temporary archive. Keep the license with the examples.
