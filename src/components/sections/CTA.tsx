import type { SectionProps } from '../../types'
import { useInteraction } from '../InteractionHandler'
import Modal from '../Modal'

export default function CTA({ heading, subtext, button_text, interactions }: SectionProps) {
  const { handleClick, closeModal, state } = useInteraction(interactions)
  const { confirmationVisible, confirmationMessage, modalOpen, activeModal } = state

  if (!heading && !button_text) return null

  const onClick = interactions?.length
    ? handleClick
    : () => window.scrollTo({ top: 0, behavior: 'smooth' })

  return (
    <section style={{ padding: 'var(--spacing-section) 1.5rem' }}>
      <div className="mx-auto text-center" style={{ maxWidth: '680px' }}>
        {heading && (
          <h2
            className="font-bold mb-4"
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: 'clamp(1.75rem, 4vw, 2.75rem)',
              color: 'var(--color-text)',
              lineHeight: 1.15,
            }}
          >
            {heading}
          </h2>
        )}
        {subtext && (
          <p className="mb-8 leading-relaxed" style={{ color: 'var(--color-text-muted)', fontSize: '1.0625rem' }}>
            {subtext}
          </p>
        )}
        {button_text && (
          confirmationVisible ? (
            <div style={{ color: 'var(--color-accent)', fontWeight: 600, fontSize: '1rem' }}>
              ✓ {confirmationMessage}
            </div>
          ) : (
            <button
              onClick={onClick}
              className="inline-flex items-center font-semibold"
              style={{
                backgroundColor: 'var(--color-accent)',
                color: 'var(--color-text-on-accent)',
                padding: '0.9375rem 2.75rem',
                borderRadius: 'var(--radius)',
                fontSize: '1rem',
                border: 'none',
                cursor: 'pointer',
                fontFamily: 'var(--font-body)',
                boxShadow: '0 4px 20px rgba(0,0,0,0.2)',
                transition: 'transform 150ms ease, opacity 150ms ease',
              }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.transform = 'scale(1.05)' }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.transform = 'none' }}
              onMouseDown={e => { (e.currentTarget as HTMLElement).style.transform = 'scale(0.98)' }}
              onMouseUp={e => { (e.currentTarget as HTMLElement).style.transform = 'scale(1.05)' }}
            >
              {button_text}
            </button>
          )
        )}
      </div>

      {modalOpen && activeModal && (
        <Modal config={activeModal} onClose={closeModal} />
      )}
    </section>
  )
}
