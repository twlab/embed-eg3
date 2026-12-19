import { useState } from "react";
import { GenomeHub, type SessionData } from "@twlab/eg/browser";
import "@twlab/eg/style.css";

const ruler = [{ type: "ruler", name: "Ruler" }];
const panels = [
  { prop: "showNavBar", name: "Menus" },
  { prop: "showGenomeNavigator", name: "Genome navigator" },
  { prop: "showToolBar", name: "Toolbar" },
] as const;

export default function FullBrowser() {
  const [session, setSession] = useState<SessionData | null>(null);
  const [showGenes, setShowGenes] = useState(true);
  const [options, setOptions] = useState({
    showNavBar: true, showGenomeNavigator: true, showToolBar: true,
  });

  return (
    <>
      <div className="example-heading">
        <div>
          <p className="assembly">React · GenomeHub</p>
          <h1>Full browser</h1>
        </div>
        <div role="group" aria-label="Browser options" className="controls">
          {panels.map(({ prop, name }) => (
            <label key={prop}><input type="checkbox" checked={options[prop]}
              onChange={() => setOptions({ ...options, [prop]: !options[prop] })} /> {name}</label>
          ))}
          <label><input type="checkbox" checked={showGenes}
            onChange={() => setShowGenes(!showGenes)} /> GENCODE v50</label>
        </div>
      </div>
      <div className="panel">
        <GenomeHub
          genomeName="hg38"
          viewRegion="chr17:7660000-7690000"
          tracks={ruler}
          dataHub={showGenes ? "./javascript/gencode-v50-hg38.json" : undefined}
          height={550}
          onSessionUpdate={setSession}
          {...options}
        />
      </div>
      <footer className="readout">
        <output aria-label="Browser session">
          {session
            ? [session.genomeName, session.viewRegion, session.tracks.length + (session.tracks.length === 1 ? " track" : " tracks")].join(" · ")
            : "Waiting for a session…"}
        </output>
        <span>Session changes stay in this page.</span>
      </footer>
    </>
  );
}
