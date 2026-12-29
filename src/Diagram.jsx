function ConvDiagram() {
  return (
    <svg
      className="diagram"
      viewBox="0 0 320 128"
      role="img"
      aria-label="Block diagram: AXI-Stream input carrying weights, inputs, and bias feeds double-buffered memory, then a retimed pipelined MAC with right-shift scaling, into an output FIFO, coordinated by control logic"
    >
      <defs>
        <marker id="arrow-conv" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M0 0 8 4 0 8z" />
        </marker>
      </defs>
      <rect x="108" y="6" width="104" height="24" rx="5" />
      <text x="160" y="18">Control logic</text>
      <path className="wire ctl" d="M126 30V54M196 30V54" />
      <text x="34" y="62" className="small">AXI-Stream</text>
      <text x="34" y="75" className="small">W, X, bias</text>
      <path className="wire" d="M8 88H74" markerEnd="url(#arrow-conv)" />
      <rect x="76" y="54" width="66" height="24" rx="4" />
      <text x="109" y="66">In Mem A</text>
      <rect x="76" y="84" width="66" height="24" rx="4" />
      <text x="109" y="96">In Mem B</text>
      <path className="wire" d="M142 82H160" markerEnd="url(#arrow-conv)" />
      <rect x="162" y="54" width="76" height="54" rx="5" className="hot" />
      <text x="200" y="70">Retimed</text>
      <text x="200" y="83">MAC</text>
      <text x="200" y="96" className="small">&gt;&gt; scale</text>
      <path className="wire" d="M238 82H256" markerEnd="url(#arrow-conv)" />
      <rect x="258" y="64" width="54" height="36" rx="5" />
      <text x="285" y="76">Output</text>
      <text x="285" y="89">FIFO</text>
    </svg>
  )
}

function CmosDiagram() {
  return (
    <svg
      className="diagram"
      viewBox="0 0 320 128"
      role="img"
      aria-label="Flow diagram: CMOS inverter, XOR gate, and D flip-flop move from Cadence schematic and ADE simulation to layout with Calibre DRC and LVS, then PEX netlist extraction and post-layout HSPICE analysis"
    >
      <defs>
        <marker id="arrow-cmos" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M0 0 8 4 0 8z" />
        </marker>
      </defs>
      <rect x="10" y="20" width="82" height="36" rx="5" />
      <text x="51" y="32">Schematic</text>
      <text x="51" y="45" className="small">INV · XOR · DFF</text>
      <path className="wire" d="M92 38H116" markerEnd="url(#arrow-cmos)" />
      <rect x="118" y="20" width="84" height="36" rx="5" />
      <text x="160" y="32">Layout</text>
      <text x="160" y="45" className="small">Calibre DRC/LVS</text>
      <path className="wire" d="M202 38H226" markerEnd="url(#arrow-cmos)" />
      <rect x="228" y="20" width="82" height="36" rx="5" className="hot" />
      <text x="269" y="32">PEX Netlist</text>
      <text x="269" y="45" className="small">INV · DFF</text>
      <path className="wire ctl" d="M51 56V90H116" markerEnd="url(#arrow-cmos)" />
      <path className="wire" d="M269 56V90H204" markerEnd="url(#arrow-cmos)" />
      <rect x="118" y="72" width="84" height="36" rx="5" />
      <text x="160" y="84">Simulation</text>
      <text x="160" y="97" className="small">ADE · HSPICE</text>
    </svg>
  )
}

function AdderDiagram() {
  return (
    <svg
      className="diagram"
      viewBox="0 0 320 128"
      role="img"
      aria-label="Block diagram: 8-bit pipelined carry-select adder with lower and upper carry-select stages, pipeline register, and ADE transient analog-to-digital output evaluation"
    >
      <defs>
        <marker id="arrow-adder" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M0 0 8 4 0 8z" />
        </marker>
      </defs>
      <rect x="12" y="18" width="76" height="28" rx="4" />
      <text x="50" y="32">Adder [3:0]</text>
      <rect x="12" y="54" width="76" height="26" rx="4" />
      <text x="50" y="67" className="small">Add [7:4] Cin=0</text>
      <rect x="12" y="86" width="76" height="26" rx="4" />
      <text x="50" y="99" className="small">Add [7:4] Cin=1</text>
      <path className="wire" d="M88 67H114" markerEnd="url(#arrow-adder)" />
      <path className="wire" d="M88 99H114" markerEnd="url(#arrow-adder)" />
      <path className="wire ctl" d="M88 32H134V54" markerEnd="url(#arrow-adder)" />
      <rect x="116" y="56" width="36" height="54" rx="5" className="hot" />
      <text x="134" y="83">MUX</text>
      <path className="wire" d="M88 32H172" markerEnd="url(#arrow-adder)" />
      <path className="wire" d="M152 83H172" markerEnd="url(#arrow-adder)" />
      <rect x="174" y="20" width="44" height="86" rx="4" className="stage" />
      <text x="196" y="58" className="small">Pipe</text>
      <text x="196" y="72" className="small">Reg</text>
      <path className="wire" d="M218 63H238" markerEnd="url(#arrow-adder)" />
      <rect x="240" y="39" width="68" height="48" rx="5" />
      <text x="274" y="56">ADE A/D</text>
      <text x="274" y="70" className="small">Transient</text>
    </svg>
  )
}

const DIAGRAMS = { conv: ConvDiagram, cmos: CmosDiagram, adder: AdderDiagram }

export default function Diagram({ name }) {
  const Drawing = DIAGRAMS[name]
  return <Drawing />
}
