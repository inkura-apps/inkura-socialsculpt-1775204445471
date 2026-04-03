import type { SectionProps, Interaction } from '../../types'
import { useInteraction } from '../InteractionHandler'
import Modal from '../Modal'

// Default interaction so cards always respond to clicks even when the
// config doesn't include explicit interaction data.
const DEFAULT_CARD_INTERACTION: Interaction[] = [
  { trigger: 'click', action: 'show_confirmation', message: 'In the live version, this would open more details.' },
]

function GridCard({
  item,
  index,
  interactions,
}: {
  item: string
  index: number
  interactions?: Interaction[]
}) {
  const effectiveInteractions = interactions?.length ? interactions : DEFAULT_CARD_INTERACTION
  const { handleClick, closeModal, state } = useInteraction(effectiveInteractions)
  const { confirmationVisible, confirmationMessage, modalOpen, activeModal } = state
  const isClickable = true

  return (
    <>
      <div
        className="group flex flex-col gap-4 p-6 rounded-2xl transition-all duration-200 hover:-translate-y-1"
        style={{
          backgroundColor: 'var(--color-surface)',
          border: '1px solid var(--color-border)',
          boxShadow: '0 2px 12px rgba(0,0,0,0.05)',
          cursor: isClickable ? 'pointer' : 'default',
          color: '#1e293b',
          ['--color-text' as string]: '#1e293b',
          ['--color-text-muted' as string]: '#64748b',
          ['--color-border' as string]: '#e2e8f0',
        }}
        onClick={isClickable ? handleClick : undefined}
        onMouseEnter={e => {
          const el = e.currentTarget as HTMLElement
          el.style.boxShadow = '0 8px 28px rgba(0,0,0,0.10)'
          el.style.borderColor = 'var(--color-accent)'
        }}
        onMouseLeave={e => {
          const el = e.currentTarget as HTMLElement
          el.style.boxShadow = '0 2px 12px rgba(0,0,0,0.05)'
          el.style.borderColor = 'var(--color-border)'
        }}
        onMouseDown={e => {
          if (isClickable) (e.currentTarget as HTMLElement).style.transform = 'scale(0.98) translateY(0)'
        }}
        onMouseUp={e => {
          if (isClickable) (e.currentTarget as HTMLElement).style.transform = ''
        }}
      >
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center font-bold text-sm"
          style={{ backgroundColor: 'var(--color-accent)', color: 'var(--color-surface)', opacity: 0.85 }}
        >
          {index + 1}
        </div>
        <p className="font-medium leading-snug" style={{ color: 'var(--color-text)', fontSize: '0.9375rem' }}>
          {item}
        </p>
        {confirmationVisible && (
          <p style={{ color: 'var(--color-accent)', fontSize: '0.875rem', fontWeight: 600 }}>
            ✓ {confirmationMessage}
          </p>
        )}
        {isClickable && !confirmationVisible && (
          <p
            className="text-xs font-medium mt-auto"
            style={{ color: 'var(--color-text-muted)', transition: 'color 150ms ease' }}
          >
            Click to learn more →
          </p>
        )}
      </div>

      {modalOpen && activeModal && (
        <Modal config={activeModal} onClose={closeModal} />
      )}
    </>
  )
}

export default function CardGrid({ heading, subtext, items, interactions, item_interactions }: SectionProps) {
  if (!items?.length) return null

  return (
    <section style={{ padding: 'var(--spacing-section) 1.5rem' }}>
      <div className="mx-auto" style={{ maxWidth: 'var(--max-width)' }}>
        {(heading || subtext) && (
          <div className="text-center mb-12">
            {heading && (
              <h2
                className="font-bold mb-3"
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: 'clamp(1.5rem, 3vw, 2.25rem)',
                  color: 'var(--color-text)',
                }}
              >
                {heading}
              </h2>
            )}
            {subtext && (
              <p className="mx-auto" style={{ color: 'var(--color-text-muted)', fontSize: '1.0625rem', maxWidth: '520px' }}>
                {subtext}
              </p>
            )}
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item, i) => (
            <GridCard
              key={i}
              item={item}
              index={i}
              interactions={item_interactions?.[i] ?? interactions}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
