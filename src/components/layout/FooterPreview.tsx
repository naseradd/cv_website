'use client'

import { useEffect, useState } from 'react'
import styles from './FooterPreview.module.css'

function Wave() {
  return (
    <svg viewBox="0 0 200 32" preserveAspectRatio="none" aria-hidden="true">
      <path d="M0 16 C17 5 33 5 50 16 S83 27 100 16 S133 5 150 16 S183 27 200 16" vectorEffect="non-scaling-stroke" />
    </svg>
  )
}

const lines = {
  houle: <span className={styles.swell}><Wave /></span>,
  reflet: <span className={styles.glint} />,
  soie: <span className={styles.silk}><Wave /><Wave /></span>,
  echo: <span className={styles.echo} />,
}
const designs = {
  sourire: (
    <g className={styles.smile}>
      <path d="M-6 -6v5 M6 -6v5" />
      <path d="M-10 4 Q0 15 10 4" />
    </g>
  ),
  onde: (
    <g className={styles.wave}>
      <path d="M-31 0 C-15 0 -14 -12 0 0 S15 0 31 0" />
      <path d="M-31 0 C-15 0 -14 12 0 0 S15 0 31 0" />
    </g>
  ),
  orbite: (
    <g transform="rotate(-19)">
      <ellipse rx="19" ry="7.4" opacity=".34" strokeWidth="1.3" />
      <circle r="2.3" fill="currentColor" stroke="none" />
      <circle r="3" className={styles.orbit} fill="currentColor" stroke="none" />
    </g>
  ),
  code: (
    <g className={styles.code}>
      <path d="M-10 -6 -17 0 -10 6" />
      <path d="M3 -9 -3 9" />
      <path d="M10 -6 17 0 10 6" />
    </g>
  ),
}

export function FooterPreview({ french }: { french: boolean }) {
  const [design, setDesign] = useState<keyof typeof designs | keyof typeof lines>('echo')
  const [paused, setPaused] = useState(false)
  useEffect(() => {
    if (process.env.NODE_ENV !== 'development') return
    const value = new URLSearchParams(location.search).get('signature')
    if (value && (Object.hasOwn(designs, value) || Object.hasOwn(lines, value))) {
      setDesign(value as keyof typeof designs | keyof typeof lines)
    }
  }, [])
  const fullWidth = design in lines
  return (
    <div className={`shell ${fullWidth ? styles.dock : styles.anchor}`}>
    <button
      type="button"
      className={fullWidth ? styles.divider : styles.signature}
      aria-label={french ? 'Pause de l’animation' : 'Pause animation'}
      aria-pressed={paused}
      onClick={() => setPaused(!paused)}
    >
      {design in lines && lines[design as keyof typeof lines]}
      <svg viewBox="-34 -21 68 42" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        {design in lines ? designs.code : designs[design as keyof typeof designs]}
      </svg>
    </button>
    </div>
  )
}
