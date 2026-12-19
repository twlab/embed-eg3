# Embed the WashU Epigenome Browser

Add an interactive genome view to a gene page. Start with TP53 on human hg38, switch to EGFR or BRCA1, or search GENCODE v50 and jump to a specific transcript.

| I want to… | Start with |
| --- | --- |
| Show the hosted WashU site at a public locus | [HTML iframe](public/iframe.html) |
| Control the region from my own page without React | [JavaScript and `createBrowser`](public/javascript/index.html) |
| Add a lightweight React panel to a gene page | [React and `GenomeViewer`](src/GenePanel.tsx) |
| Include the full track menus, tools and session callbacks | [React and `GenomeHub`](src/FullBrowser.tsx) |

## Run the examples

Use Node.js 22 and npm. The examples install [`@twlab/eg`](https://www.npmjs.com/package/@twlab/eg) 64.0.0 from the public npm registry. You can run them without an npm account or a separate EG3 checkout.

```sh
git clone https://github.com/twlab/embed-eg3.git
cd embed-eg3
npm ci
npm run dev
```

Open the local URL printed by Vite. Choose **EGFR**, select **Find gene**, search for **TP53**, then choose a transcript. The position and **Open region in WashU** link follow the viewer. The full React browser loads only when you open its example.

![React gene panel showing TP53 transcripts in GENCODE v50 on hg38](docs/gene-panel.png)

## HTML iframe

Paste this into a public page. The hosted Browser handles its own navigation. Use JavaScript or React below if your page needs to read the current position.

```html
<iframe title="TP53 on hg38" loading="lazy" referrerpolicy="no-referrer"
  src="https://epigenomegateway.wustl.edu/browser/?genome=hg38&amp;position=chr17:7660000-7690000"
  style="width:100%;height:650px;border:0"></iframe>
```

The [click-to-load example](public/iframe.html) waits for a visitor to click **Explore TP53** before contacting WashU. It also works as a single HTML file.

## JavaScript without a build step

Download the [standalone package](https://registry.npmjs.org/@twlab/eg/-/eg-64.0.0.tgz) and extract just the demo files. This example runs without Node.js, npm or a bundler.

```sh
mkdir -p gene-demo
tar -xzf eg-64.0.0.tgz -C gene-demo --strip-components=1 \
  package/index.html package/embed.js package/gencode-v50-hg38.json package/LICENSE.txt package/THIRD_PARTY_NOTICES.txt
python3 -m http.server 8000 --bind 127.0.0.1 --directory gene-demo
```

Visit [the local gene explorer](http://127.0.0.1:8000/). For your own site, copy `embed.js`, the [hub JSON](public/javascript/gencode-v50-hg38.json), `LICENSE.txt` and `THIRD_PARTY_NOTICES.txt` next to your page. Serve the files over HTTPS or localhost.

```html
<button id="egfr" disabled>Show EGFR</button>
<div id="viewer"></div>
<script type="module">
  import { createBrowser } from "./embed.js";

  const viewer = await createBrowser(document.querySelector("#viewer"), {
    genomeName: "hg38",
    viewRegion: "chr17:7660000-7690000",
    dataHub: "./gencode-v50-hg38.json",
  });
  const button = document.querySelector("#egfr");
  button.onclick = () => viewer.setRegion("chr7:55000000-55220000");
  button.disabled = false;
</script>
```

If your site uses a bundler, run `npm install @twlab/eg` and use `import { createBrowser } from "@twlab/eg/embed"`. For a single-page application, subscribe with `viewer.on("regionChange", callback)` and call the returned function to unsubscribe. Call `viewer.destroy()` when removing the viewer.

## React 18 or 19

In an existing React app, run `npm install @twlab/eg`. Copy [the hub](public/javascript/gencode-v50-hg38.json) into your site's public directory. The example below assumes that directory is served at the site root.

```jsx
import { GenomeViewer } from "@twlab/eg/viewer";

export function GenePanel({ position = "chr17:7660000-7690000" }) {
  return (
    <GenomeViewer
      genomeName="hg38"
      viewRegion={position}
      dataHub="/gencode-v50-hg38.json"
      onRegionChange={view => console.log(view.viewRegion)}
    />
  );
}
```

Change `position` when someone selects a row in your database. The [working panel](src/GenePanel.tsx) also updates the host page after a pan, zoom or transcript selection.

For the [full browser](src/FullBrowser.tsx), import `GenomeHub` from `@twlab/eg/browser` and add `import "@twlab/eg/style.css"`. Use `onSessionUpdate` to read the assembly, position and track list. The callback can receive `null` before a session opens. Each embed has its own in-memory state by default.

## Use your own data

- Change the assembly, coordinates and tracks together. The included GENCODE v50 hub is for hg38. Coordinates use a one-based inclusive interval. For a BED interval, add one to the start and leave the end unchanged.
- Edit [the hub JSON](public/javascript/gencode-v50-hg38.json). Set `showOnHubLoad` on the tracks you want to display. The refBed track uses a Tabix index for region queries and `options.searchIndex` for name search.
- The examples fetch public assembly and track data over the network. Your data host must allow [cross-origin requests and byte ranges](https://github.com/twlab/eg3/blob/main/docs/docs/tracks/file-tracks.md#configure-your-web-server-to-enable-cors). Keep private URLs out of public hubs and iframe query strings.

See the [EG3 embedding guide](https://github.com/twlab/eg3/blob/main/docs/docs/embedding.md) for custom assemblies, API options and store sharing.

## Build a static site

```sh
npm run lint
npm run build
npm run preview
```

Serve the contents of `dist/` together, including the JavaScript example, license and third-party notices. Relative paths support hosting under a subdirectory. For Yarn Classic, use `yarn install --frozen-lockfile` and `yarn dev` instead of the npm setup.

## Package and license

Keep the [WashU license](vendor/LICENSE.txt) and `THIRD_PARTY_NOTICES.txt` with redistributed copies. See [package provenance and update instructions](vendor/README.md) for the source and how to check the installed version.
