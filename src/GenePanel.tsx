import { useState } from "react";
import { GenomeViewer } from "@twlab/eg/viewer/basic";

const genes = [
  { symbol: "TP53", name: "Tumor protein p53", region: "chr17:7660000-7690000" },
  { symbol: "EGFR", name: "Epidermal growth factor receptor", region: "chr7:55000000-55220000" },
  { symbol: "BRCA1", name: "BRCA1 DNA repair associated", region: "chr17:43040000-43130000" },
];

export default function GenePanel() {
  const [position, setPosition] = useState(genes[0].region);
  const selected = genes.find(gene => gene.region === position);
  const query = new URLSearchParams({ genome: "hg38", position });

  return (
    <>
      <div className="example-heading">
        <div>
          <p className="assembly">Human · hg38 · GENCODE v50</p>
          <h1>{selected?.symbol ?? "Custom region"}</h1>
          <p>{selected?.name ?? position}</p>
        </div>
        <div className="gene-buttons" role="group" aria-label="Example genes">
          {genes.map(gene => (
            <button key={gene.symbol} aria-pressed={gene === selected}
              onClick={() => setPosition(gene.region)}>
              {gene.symbol}
            </button>
          ))}
        </div>
      </div>

      <section className="panel" aria-label="Gene viewer">
        <GenomeViewer
          genomeName="hg38"
          viewRegion={position}
          dataHub="./javascript/gencode-v50-hg38.json"
          onRegionChange={view => setPosition(view.viewRegion)}
        />
      </section>

      <footer className="readout">
        <output aria-label="Current position">{position}</output>
        <a href={"https://epigenomegateway.wustl.edu/browser/?" + query}
          target="_blank" rel="noopener noreferrer">Open region in WashU ↗</a>
      </footer>
      <p className="tip">Select a gene above or use <b>Find gene</b> to search GENCODE and choose a transcript.</p>
    </>
  );
}
