import { useState } from 'react'
import type { SectionProps } from '../../types'

// All list items are always interactive — no dependency on `interactions` toggle flag.
// Items with a " | " separator render as accordion (question | answer).
// Flat items render as clickable rows that show a brief confirmation on click.
// The section-level button_text (e.g. "View More Categories") renders at the bottom.

// Hardcoded light-card colours — same pattern as Form and CardGrid.
const C = {
  bg: '#ffffff',
  border: '#e2e8f0',
  text: '#1e293b',
  muted: '#475569',
  accentColor: 'var(--color-accent)',
}

function AccordionItem({ label, detail }: { label: string; detail: string }) {
  const [open, setOpen] = useState(false)

  return (
    <li
      className="rounded-xl overflow-hidden"
      style={{ backgroundColor: C.bg, border: `1px solid ${C.border}`, transition: 'border-color 150ms ease' }}
    >
      <button
        onClick={() => setOpen(o => !o)}
        className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left"
        style={{ background: 'none', border: 'none', cursor: 'pointer', fontFamily: 'var(--font-body)' }}
      >
        <span style={{ fontSize: '0.9375rem', fontWeight: 500, color: C.text, lineHeight: 1.5 }}>
          {label}
        </span>
        <span
          style={{
            color: C.accentColor,
            fontSize: '1.375rem',
            fontWeight: 700,
            flexShrink: 0,
            display: 'inline-block',
            transform: open ? 'rotate(45deg)' : 'none',
            transition: 'transform 200ms ease',
          }}
        >
          +
        </span>
      </button>
      {open && (
        <div
          className="px-5 pb-5"
          style={{
            color: C.muted,
            fontSize: '0.9375rem',
            lineHeight: 1.7,
            borderTop: `1px solid ${C.border}`,
            paddingTop: '1rem',
          }}
        >
          {detail}
        </div>
      )}
    </li>
  )
}

function ClickableItem({ label }: { label: string }) {
  const [clicked, setClicked] = useState(false)

  const handleClick = () => {
    setClicked(true)
    setTimeout(() => setClicked(false), 2500)
  }

  return (
    <li
      onClick={handleClick}
      className="flex items-center gap-4 p-4 rounded-xl"
      style={{
        backgroundColor: C.bg,
        border: `1px solid ${clicked ? 'var(--color-accent)' : C.border}`,
        cursor: 'pointer',
        transition: 'border-color 150ms ease, transform 100ms ease',
        color: C.text,
      }}
      onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = 'var(--color-accent)' }}
      onMouseLeave={e => { if (!clicked) (e.currentTarget as HTMLElement).style.borderColor = C.border }}
      onMouseDown={e => { (e.currentTarget as HTMLElement).style.transform = 'scale(0.99)' }}
      onMouseUp={e => { (e.currentTarget as HTMLElement).style.transform = 'none' }}
    >
      <span
        className="flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold"
        style={{ backgroundColor: clicked ? 'var(--color-accent)' : C.border, color: clicked ? '#fff' : C.muted, transition: 'background-color 150ms ease' }}
      >
        {clicked ? '✓' : '→'}
      </span>
      <span style={{ fontSize: '0.9375rem', color: C.text, flex: 1 }}>{label}</span>
      {clicked && (
        <span style={{ fontSize: '0.8125rem', color: C.muted, fontStyle: 'italic' }}>
          Available in the live app
        </span>
      )}
    </li>
  )
}

export default function List({ heading, subtext, button_text, items }: SectionProps) {
  if (!items?.length) return null

  return (
    <section style={{ padding: 'var(--spacing-section) 1.5rem' }}>
      <div className="mx-auto" style={{ maxWidth: '720px' }}>
        {heading && (
          <h2
            className="font-bold mb-3"
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: 'clamp(1.375rem, 2.5vw, 1.875rem)',
              color: 'var(--color-text)',
            }}
          >
            {heading}
          </h2>
        )}
        {subtext && (
          <p className="mb-8 leading-relaxed" style={{ color: 'var(--color-text-muted)', fontSize: '1rem' }}>
            {subtext}
          </p>
        )}

        <ul className="space-y-3" style={{ listStyle: 'none', padding: 0, margin: 0 }}>
          {items.map((item, i) => {
            const sepIdx = item.indexOf(' | ')
            if (sepIdx > -1) {
              return (
                <AccordionItem
                  key={i}
                  label={item.slice(0, sepIdx)}
                  detail={item.slice(sepIdx + 3)}
                />
              )
            }
            return <ClickableItem key={i} label={item} />
          })}
        </ul>

        {button_text && (
          <div className="mt-8 text-center">
            <button
              onClick={() => undefined}
              style={{
                backgroundColor: 'var(--color-primary)',
                color: '#ffffff',
                border: 'none',
                borderRadius: 'var(--radius)',
                padding: '0.75rem 2rem',
                fontSize: '0.9375rem',
                fontWeight: 600,
                fontFamily: 'var(--font-body)',
                cursor: 'pointer',
                transition: 'opacity 150ms ease',
              }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.opacity = '0.88' }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.opacity = '1' }}
            >
              {button_text}
            </button>
          </div>
        )}
      </div>
    </section>
  )
}
