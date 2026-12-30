'use client'
import { usePathname } from 'next/navigation'

// every demo in order, ending on the conversion. A variant page (/hero-b) is the same stop as its control
const tour = [
  { href: '/hero',          label: 'Layout' },
  { href: '/demo-edge',     label: 'Edge' },
  { href: '/demo-sdk',      label: 'SDK' },
  { href: '/demo-combined', label: 'Combined' },
  { href: '/thank-you',     label: 'Conversion' },
]

export default function Tour() {
  const here = tour.findIndex(t => t.href === usePathname().replace(/\/$/, '').replace(/-b$/, ''))
  const prev = tour[here - 1]
  const next = tour[here + 1]
  return (
    <nav className="tour" aria-label="Demo tour">
      <span className="tour__label">Tour</span>
      <ol className="tour__steps">
        {tour.map((t, i) => (
          <li key={t.href}>
            <a href={t.href} className={`tour__step${i < here ? ' is-done' : ''}`} aria-current={i === here ? 'step' : undefined}>
              <b>{String(i + 1).padStart(2, '0')}</b>{t.label}
            </a>
          </li>
        ))}
      </ol>
      <span className="tour__go">
        {prev && <a href={prev.href} className="tour__prev">← {prev.label}</a>}
        {next
          ? <a href={next.href} className="tour__next">{here < 0 ? 'Start the tour' : `Next: ${next.label}`} →</a>
          : <a href={tour[0].href} className="tour__prev">Start again ↺</a>}
      </span>
    </nav>
  )
}
