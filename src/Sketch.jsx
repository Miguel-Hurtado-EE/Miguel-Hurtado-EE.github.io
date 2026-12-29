// Small line drawings for each stop, drawn stroke by stroke when the trail
// reaches it. Every line has a length of 1, so they all finish together.
const line = (d, props) => <path key={d} d={d} pathLength="1" {...props} />
const box = (x, y, w, h, r = 4) =>
  line(
    `M${x + r} ${y}h${w - 2 * r}q${r} 0 ${r} ${r}v${h - 2 * r}q0 ${r}-${r} ${r}h-${w - 2 * r}q-${r} 0-${r}-${r}v-${h - 2 * r}q0-${r} ${r}-${r}Z`,
  )
const accent = { className: 'sketch-accent' }

const sketches = {
  chip: (
    <>
      {box(68, 14, 64, 64, 6)}
      {line('M84 30h32v32h-32Z', accent)}
      {[26, 38, 54, 66].map((y) =>
        line(`M68 ${y}H${y % 4 ? 34 : 46}M132 ${y}H${y % 4 ? 166 : 154}`),
      )}
      {[84, 100, 116].map((x) => line(`M${x} 14V4M${x} 78V88`))}
    </>
  ),
  security: (
    <>
      {box(14, 14, 72, 20, 4)}
      {box(14, 40, 72, 20, 4)}
      {box(14, 66, 72, 20, 4)}
      {line('M26 24h26M26 50h18M26 76h30')}
      {line('M86 50H116')}
      {line('M150 14l28 11v24c0 17-12 28-28 34-16-6-28-17-28-34V25l28-11Z', accent)}
      {line('M139 48l7 7 15-16')}
    </>
  ),
  gates: (
    <>
      {line('M18 28h28M18 64h28')}
      {line('M46 18h18a28 28 0 0 1 0 56H46Z')}
      {line('M92 46h28')}
      {line('M120 26l34 20-34 20Z', accent)}
      {line('M154 46a4 4 0 1 0 8 0 4 4 0 1 0-8 0')}
      {line('M162 46h22')}
    </>
  ),
}

export default function Sketch({ name }) {
  return (
    <svg className="sketch" viewBox="0 0 200 92" aria-hidden="true" focusable="false">
      {sketches[name]}
    </svg>
  )
}
