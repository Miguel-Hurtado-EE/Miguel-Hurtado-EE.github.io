export const slugOf = (title) =>
  title.toLowerCase().replace(/[^a-z0-9]+/g, '-')

export const projects = [
  {
    title: 'Pipelined 2D Convolution Accelerator',
    description:
      'A fixed-point 2D convolution accelerator designed in SystemVerilog across four incremental stages, from a multiply-accumulate unit to an AXI-Stream, double-buffered, pipelined datapath.',
    tags: ['SystemVerilog', 'RTL Design', 'AXI-Stream', 'Pipelining', 'Fixed-Point'],
    date: '2026',
    status: 'Complete',
    tone: 'systems',
    diagram: 'conv',
    feature: {
      line: 'Student project built in SystemVerilog across four stages: fixed-point MAC, AXI-Stream input interface, control logic with output FIFO, and pipelined retiming.',
      results: [
        ['4 stages', 'MAC → AXI-Stream → Control → Pipelining'],
        ['AXI-Stream', 'weight (W), input (X), and bias data'],
        ['Double-buffered', 'memories with retiming registers in MAC'],
      ],
    },
    plan: [
      'Stage 1: Designed a multiply-accumulate (MAC) unit with a right-shift operation to scale fixed-point results.',
      'Stage 2: Added an AXI-Stream input interface for data, including weight (W) and input (X) matrices and bias variables.',
      'Stage 3: Developed control logic to connect the MAC unit with input memory and route MAC results into the output FIFO.',
      'Stage 4: Pipelined the design with multiple retiming registers in the MAC datapath and double-buffered memories.',
    ],
    tools: [
      'Design fixed-point MAC with right-shift scaling',
      'Integrate AXI-Stream input for W, X, and bias',
      'Build control logic linking memory, MAC, and output FIFO',
      'Add retiming registers and double-buffered memories',
    ],
  },
  {
    title: 'CMOS Circuit Design & Layout',
    description:
      'Full-custom schematics, pre-layout simulation, physical layout, DRC/LVS verification, and post-layout PEX analysis for a CMOS inverter, XOR gate, and D flip-flop.',
    tags: ['Cadence Virtuoso/ADE', 'Calibre DRC/LVS', 'PEX', 'HSPICE'],
    date: '2026',
    status: 'Complete',
    tone: 'data',
    diagram: 'cmos',
    plan: [
      'Designed schematics and simulated a CMOS inverter, XOR gate, and D flip-flop in Cadence ADE.',
      'Created layouts for all three circuits and verified each design by passing design rule checking (DRC) and layout-versus-schematic (LVS).',
      'Generated PEX netlists for post-layout HSPICE simulation and analysis of the inverter and D flip-flop.',
    ],
    tools: [
      'Schematic capture in Cadence Virtuoso',
      'Pre-layout simulation in Cadence ADE',
      'Physical layout for inverter, XOR, and DFF',
      'DRC and LVS sign-off in Calibre',
      'PEX netlist extraction',
      'Post-layout HSPICE simulation and analysis',
    ],
  },
  {
    title: 'Pipelined 8-bit Carry-Select Adder',
    description:
      'Transistor-level simulation and verification of a pipelined 8-bit carry-select adder in Cadence Virtuoso/ADE, using transient analysis and analog-to-digital conversions.',
    tags: ['Cadence Virtuoso/ADE', 'Transient Analysis', 'Mixed-Signal Eval'],
    date: '2026',
    status: 'Complete',
    tone: 'systems',
    diagram: 'adder',
    plan: [
      'Tested adder functionality through transient analysis in Cadence ADE, using analog-to-digital conversions to evaluate outputs.',
    ],
    tools: [
      'Configure transient analysis in Cadence ADE',
      'Apply analog-to-digital conversions on outputs',
      'Evaluate pipelined 8-bit carry-select adder behavior',
    ],
  },
]

export const upcoming = []
