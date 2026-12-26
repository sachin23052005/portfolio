import { useCallback, useEffect, useId, useState } from "react";
import { Pause, Play, RotateCw } from "lucide-react";
import Project3DCanvas from "./Project3DCanvas";

const sceneCopy = {
  graph: {
    title: "Code relationship graph",
    description: "A layered graph connecting repository files, code symbols, and call paths.",
    caption: "Files · symbols · call paths",
  },
  transactions: {
    title: "Transaction data pipeline",
    description: "Transaction records move through ingestion, validation, deduplication, and storage.",
    caption: "Ingest · validate · deduplicate · query",
  },
  memory: {
    title: "Paged memory model",
    description: "Virtual pages map through a page table to physical memory frames.",
    caption: "Virtual address → page table → RAM",
  },
  audio: {
    title: "Biomedical audio spectrogram",
    description: "A stylized time-frequency view of mixed audio separated into component signals.",
    caption: "Mixed signal → separated sources",
  },
};

function GraphScene() {
  const nodes = [
    [210, 48, "repo"],
    [120, 112, "imports"],
    [210, 112, "classes"],
    [300, 112, "calls"],
    [76, 182, "file.py"],
    [166, 182, "Parser"],
    [254, 182, "index()"],
    [344, 182, "query()"],
  ];
  const edges = [
    [210, 48, 120, 112],
    [210, 48, 210, 112],
    [210, 48, 300, 112],
    [120, 112, 76, 182],
    [210, 112, 166, 182],
    [300, 112, 254, 182],
    [300, 112, 344, 182],
  ];

  return (
    <svg viewBox="0 0 420 220" role="img" aria-label={sceneCopy.graph.description}>
      <path className="sim-floor" d="M52 183 208 101 366 183 210 215Z" />
      {edges.map(([x1, y1, x2, y2], index) => (
        <line
          key={index}
          className="sim-edge"
          x1={x1}
          y1={y1}
          x2={x2}
          y2={y2}
        />
      ))}
      {nodes.map(([x, y, label], index) => (
        <g key={label} className="sim-node" style={{ "--node-order": index }}>
          <circle cx={x} cy={y} r={index === 0 ? 17 : 13} />
          <circle className="sim-node-core" cx={x} cy={y} r={index === 0 ? 5 : 4} />
          <text x={x} y={y + 31} textAnchor="middle">{label}</text>
        </g>
      ))}
      <text className="sim-label" x="26" y="28">DEPENDENCY MAP</text>
    </svg>
  );
}

function TransactionScene() {
  const blocks = [
    { x: 55, label: "INGEST", amount: "1.0M" },
    { x: 145, label: "VALIDATE", amount: "CHECK" },
    { x: 235, label: "DEDUP", amount: "994K" },
    { x: 325, label: "POSTGRES", amount: "SQL" },
  ];

  return (
    <svg viewBox="0 0 420 220" role="img" aria-label={sceneCopy.transactions.description}>
      <path className="sim-floor" d="M24 158 205 64 396 158 212 205Z" />
      <path className="sim-flow" d="M55 116H365" />
      {blocks.map(({ x, label, amount }, index) => (
        <g key={label} className="sim-block" transform={`translate(${x} ${94 - (index % 2) * 12})`}>
          <path className="sim-block-top" d="m0 12 34-18 34 18-34 18Z" />
          <path className="sim-block-side" d="M68 12v43L34 74V30Z" />
          <path className="sim-block-front" d="M0 12v43l34 19V30Z" />
          <text x="34" y="25" textAnchor="middle">{amount}</text>
          <text className="sim-small-label" x="34" y="92" textAnchor="middle">{label}</text>
        </g>
      ))}
      <text className="sim-label" x="26" y="28">TRANSACTION FLOW</text>
    </svg>
  );
}

function MemoryScene() {
  const pages = [
    { x: 56, y: 82, label: "PAGE 0", value: "0x04" },
    { x: 151, y: 116, label: "PAGE 1", value: "0x09" },
    { x: 246, y: 82, label: "PAGE 2", value: "0x02" },
    { x: 341, y: 116, label: "PAGE 3", value: "0x0B" },
  ];

  return (
    <svg viewBox="0 0 420 220" role="img" aria-label={sceneCopy.memory.description}>
      <path className="sim-floor" d="M25 161 207 67 396 161 212 207Z" />
      <path className="sim-flow" d="M62 113 355 145" />
      {pages.map(({ x, y, label, value }, index) => (
        <g key={label} className="sim-memory-page" transform={`translate(${x} ${y})`}>
          <path className="sim-block-top" d="m0 0 32-17 32 17-32 18Z" />
          <path className="sim-block-side" d="M64 0v34L32 52V18Z" />
          <path className="sim-block-front" d="M0 0v34l32 18V18Z" />
          <text x="32" y="14" textAnchor="middle">{value}</text>
          <text className="sim-small-label" x="32" y="70" textAnchor="middle">{label}</text>
          {index === 1 && <path className="sim-memory-highlight" d="m0 0 32-17 32 17-32 18Z" />}
        </g>
      ))}
      <text className="sim-label" x="26" y="28">VIRTUAL → PHYSICAL</text>
    </svg>
  );
}

function AudioScene() {
  const bars = Array.from({ length: 13 }, (_, column) =>
    Array.from({ length: 5 }, (_, row) => {
      const height = 8 + ((column * 17 + row * 13 + column * row * 3) % 27);
      return { column, row, height };
    }),
  ).flat();

  return (
    <svg viewBox="0 0 420 220" role="img" aria-label={sceneCopy.audio.description}>
      <path className="sim-floor" d="M38 171 206 83 382 171 212 214Z" />
      <path className="sim-wave" d="M48 95c18-22 24 22 41 0s24-22 41 0 24 22 41 0 24-22 41 0 24 22 41 0 24-22 41 0 24 22 41 0 24-22 41 0" />
      <g transform="translate(76 118) skewY(-25)">
        {bars.map(({ column, row, height }) => (
          <rect
            key={`${column}-${row}`}
            className={`sim-spectrum sim-spectrum-${row}`}
            x={column * 20}
            y={row * 10 - height}
            width="11"
            height={height}
            rx="2"
          />
        ))}
      </g>
      <text className="sim-label" x="26" y="28">TIME · FREQUENCY · ENERGY</text>
      <text className="sim-small-label" x="78" y="190">MIXED AUDIO</text>
      <text className="sim-small-label" x="288" y="190">SEPARATED SOURCES</text>
    </svg>
  );
}

const scenes = {
  graph: GraphScene,
  transactions: TransactionScene,
  memory: MemoryScene,
  audio: AudioScene,
};

function SceneControls({
  type,
  graphMode,
  setGraphMode,
  playing,
  setPlaying,
  progress,
  setProgress,
  selectedPage,
  setSelectedPage,
  separation,
  setSeparation,
}) {
  if (type === "graph") {
    const modes = [
      ["all", "All edges"],
      ["calls", "Call paths"],
      ["imports", "Imports"],
    ];
    return (
      <div className="project-visual__controls">
        <span className="project-visual__control-label">Highlight</span>
        <div className="project-visual__options" role="group" aria-label="Filter graph relationships">
          {modes.map(([value, label]) => (
            <button
              key={value}
              type="button"
              className="project-visual__option"
              aria-pressed={graphMode === value}
              onClick={() => setGraphMode(value)}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
    );
  }

  if (type === "transactions") {
    return (
      <div className="project-visual__controls project-visual__controls--pipeline">
        <button
          type="button"
          className="project-visual__option project-visual__play"
          aria-pressed={playing}
          onClick={() => setPlaying((current) => !current)}
        >
          {playing ? <Pause size={13} aria-hidden="true" /> : <Play size={13} aria-hidden="true" />}
          {playing ? "Pause pipeline" : "Run pipeline"}
        </button>
        <label className="project-visual__range-wrap">
          <span>Batch progress</span>
          <input
            type="range"
            min="0"
            max="100"
            step="1"
            value={progress}
            aria-label="Pipeline batch progress"
            aria-valuetext={`${progress}% through the pipeline`}
            onChange={(event) => {
              setProgress(Number(event.target.value));
              setPlaying(false);
            }}
          />
          <output>{progress}%</output>
        </label>
      </div>
    );
  }

  if (type === "memory") {
    const mapping = [1, 2, 0];
    const frameValue = ["0x04", "0x09", "0x02"][mapping[selectedPage]];
    return (
      <div className="project-visual__controls">
        <span className="project-visual__control-label">Trace sample page</span>
        <div className="project-visual__options" role="group" aria-label="Select virtual page">
          {mapping.map((_, page) => (
            <button
              key={page}
              type="button"
              className="project-visual__option"
              aria-pressed={selectedPage === page}
              onClick={() => setSelectedPage(page)}
            >
              Page {page}
            </button>
          ))}
        </div>
        <output className="project-visual__readout" aria-live="polite">
          Page {selectedPage} → frame {mapping[selectedPage]} ({frameValue})
        </output>
      </div>
    );
  }

  if (type === "audio") {
    return (
      <div className="project-visual__controls project-visual__controls--audio">
        <label className="project-visual__range-wrap">
          <span>Heart / lung separation preview</span>
          <input
            type="range"
            min="0"
            max="100"
            step="1"
            value={separation}
            aria-label="Illustrative heart and lung separation"
            aria-valuetext={`${separation}% visual separation`}
            onChange={(event) => setSeparation(Number(event.target.value))}
          />
          <output>{separation}%</output>
        </label>
        <span className="project-visual__disclaimer">Visual only · not audio processing</span>
      </div>
    );
  }

  return null;
}

export default function ProjectSimulation({ type }) {
  const [alternateAngle, setAlternateAngle] = useState(false);
  const [renderStatus, setRenderStatus] = useState("loading");
  const [graphMode, setGraphMode] = useState("all");
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [selectedPage, setSelectedPage] = useState(0);
  const [separation, setSeparation] = useState(42);
  const titleId = useId();
  const Scene = scenes[type];
  const copy = sceneCopy[type];
  const handleReady = useCallback(() => setRenderStatus("ready"), []);
  const handleFallback = useCallback(() => setRenderStatus("fallback"), []);

  useEffect(() => {
    if (!playing) return undefined;
    if (progress >= 100) {
      setPlaying(false);
      return undefined;
    }
    const timer = window.setTimeout(() => {
      setProgress((current) => Math.min(100, current + 1));
    }, 90);
    return () => window.clearTimeout(timer);
  }, [playing, progress]);

  if (!Scene || !copy) return null;

  const controls = { graphMode, progress, selectedPage, separation };

  return (
    <figure className="project-visual" aria-labelledby={titleId}>
      <div className="project-visual__canvas">
        <span aria-hidden="true" className="project-visual__badge">
          {renderStatus === "ready" ? "REAL-TIME 3D" : "3D MODEL"}
        </span>
        {renderStatus === "ready" && (
          <span aria-hidden="true" className="project-visual__hint">
            DRAG TO ORBIT
          </span>
        )}
        <Project3DCanvas
          type={type}
          angle={Number(alternateAngle)}
          controls={controls}
          ready={renderStatus === "ready"}
          onReady={handleReady}
          onFallback={handleFallback}
        />
        <div
          className="project-visual__depth"
          data-angle={alternateAngle ? "alternate" : "default"}
          hidden={renderStatus === "ready"}
          aria-hidden={renderStatus === "ready"}
        >
          <Scene />
        </div>
      </div>
      <figcaption className="project-visual__caption">
        <span id={titleId}>{copy.caption}</span>
        {renderStatus === "fallback" && (
          <span className="project-visual__status" role="status">
            3D unavailable · illustrated view
          </span>
        )}
        <button
          type="button"
          onClick={() => setAlternateAngle((angle) => !angle)}
          aria-label={`Change ${copy.title} viewing angle`}
          aria-pressed={alternateAngle}
          className="project-visual__control"
        >
          <RotateCw size={14} aria-hidden="true" />
          Rotate
        </button>
      </figcaption>
      {renderStatus === "ready" && (
        <SceneControls
          type={type}
          graphMode={graphMode}
          setGraphMode={setGraphMode}
          playing={playing}
          setPlaying={setPlaying}
          progress={progress}
          setProgress={setProgress}
          selectedPage={selectedPage}
          setSelectedPage={setSelectedPage}
          separation={separation}
          setSeparation={setSeparation}
        />
      )}
    </figure>
  );
}
