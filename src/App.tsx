import { lazy, Suspense } from "react";

// A gene detail page should never have to download the full application.
const GenePanel = lazy(() => import("./GenePanel"));
const FullBrowser = lazy(() => import("./FullBrowser"));
const full = new URLSearchParams(location.search).get("example") === "full";

export default function App() {
  return (
    <>
      <header className="masthead">
        <div className="wrap">
          <a className="brand" href="./">
            <svg width="34" height="32" viewBox="0 0 34 32" fill="currentColor" aria-hidden="true">
              <path d="M0 7h34v2H0zM0 15h34v2H0zM0 23h34v2H0z" />
              <path d="M4 4h6v8H4zM19 4h11v8H19zM8 12h8v8H8zM1 20h5v8H1zM15 20h5v8h-5zM25 20h7v8h-7z" />
            </svg>
            WashU Epigenome Browser
          </a>
          <a href="https://github.com/twlab/eg3/blob/main/docs/docs/embedding.md">Embedding guide ↗</a>
        </div>
        <nav className="wrap" aria-label="Embed examples">
          <a href="./" aria-current={!full ? "page" : undefined}>React panel</a>
          <a href="?example=full" aria-current={full ? "page" : undefined}>Full React browser</a>
          <a href="./javascript/index.html">JavaScript</a>
          <a href="./javascript/project.html">Local project ZIP</a>
          <a href="./iframe.html">HTML iframe</a>
        </nav>
      </header>
      <main className="wrap">
        <Suspense fallback={<p role="status">Loading example…</p>}>
          {full ? <FullBrowser /> : <GenePanel />}
        </Suspense>
      </main>
    </>
  );
}
