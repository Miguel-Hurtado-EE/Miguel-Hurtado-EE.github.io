import { useEffect, useRef, useState } from 'react'
import { blow } from './greetingDust.js'

const variants = [
  { label: 'Introduction', text: "Hello — I'm Miguel." },
  { label: 'Focus', text: 'Digital Design & VLSI.' },
]

const HOLD_MS = 6000

export default function Greeting({ paused }) {
  const [index, setIndex] = useState(0)
  const [hovered, setHovered] = useState(false)
  const [manual, setManual] = useState(false)
  const slot = useRef(null)
  const canvas = useRef(null)
  const shown = useRef(0)

  useEffect(() => {
    if (paused || hovered || manual) return undefined
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return undefined
    }

    const id = setInterval(() => {
      if (!document.hidden) setIndex((current) => (current + 1) % variants.length)
    }, HOLD_MS)

    return () => clearInterval(id)
  }, [paused, hovered, manual])

  useEffect(() => {
    const last = shown.current
    shown.current = index
    if (
      last === index ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return undefined
    }

    const el = slot.current
    const phrases = el.querySelectorAll('.greeting')
    el.classList.add('is-dust')
    const stop = blow(canvas.current, phrases[last], phrases[index], () =>
      el.classList.remove('is-dust'),
    )
    return () => {
      stop()
      el.classList.remove('is-dust')
    }
  }, [index])

  return (
    <button
      type="button"
      className="greeting-button"
      title="Switch greeting"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={() => {
        setManual(true)
        setIndex((current) => (current + 1) % variants.length)
      }}
    >
      <span className="greeting-slot" aria-hidden="true" ref={slot}>
        {variants.map((variant, i) => (
          <span
            key={variant.label}
            className={i === index ? 'greeting is-active' : 'greeting'}
          >
            {variant.text}
          </span>
        ))}
        <canvas className="greeting-dust" ref={canvas} />
      </span>
      <span className="sr-only">
        Hello — I&apos;m Miguel Hurtado. Digital Design and VLSI.
      </span>
    </button>
  )
}
