import type { SectionProps } from '../../types'
import { useInteraction } from '../InteractionHandler'
import Modal from '../Modal'

export default function Hero({ heading, subtext, button_text, image_url, interactions }: SectionProps) {
  const { handleClick, closeModal, state } = useInteraction(interactions)
  const { confirmationVisible, confirmationMessage, modalOpen, activeModal } = state

  const onClick = interactions?.length
    ? handleClick
    : () => window.scrollBy({ top: window.innerHeight * 0.8, behavior: 'smooth' })

  return (
    <section
      className="flex flex-col items-center justify-center"
      style={{ padding: 'var(--spacing-section) 1.5rem', minHeight: button_text ? '60vh' : undefined }}
    >
      <div className="mx-auto w-full text-center" style={{ maxWidth: 'var(--max-width)' }}>
        {heading && (
          <h1
            className="font-extrabold leading-tight tracking-tight"
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: 'clamp(2.25rem, 5vw, 4rem)',
              color: 'var(--color-text)',
              marginBottom: '1.5rem',
            }}
          >
            {heading}
          </h1>
        )}
        {subtext && (
          <p
            className="mx-auto leading-relaxed"
            style={{
              fontSize: 'clamp(1rem, 2vw, 1.25rem)',
              color: 'var(--color-text-muted)',
              maxWidth: '620px',
              marginBottom: button_text ? '2.5rem' : 0,
            }}
          >
            {subtext}
          </p>
        )}
        {button_text && (
          confirmationVisible ? (
            <div style={{ fontWeight: 600, color: 'var(--color-primary)', fontSize: '1rem' }}>
              ✓ {confirmationMessage}
            </div>
          ) : (
            <button
              onClick={onClick}
              className="inline-flex items-center font-semibold"
              style={{
                backgroundColor: 'var(--color-primary)',
                color: '#fff',
                padding: '0.875rem 2.5rem',
                borderRadius: 'var(--radius)',
                fontSize: '1rem',
                border: 'none',
                cursor: 'pointer',
                fontFamily: 'var(--font-body)',
                boxShadow: '0 4px 14px rgba(0,0,0,0.15)',
                transition: 'opacity 150ms ease, transform 150ms ease',
              }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.opacity = '0.9' }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.opacity = '1' }}
              onMouseDown={e => { (e.currentTarget as HTMLElement).style.transform = 'scale(0.97)' }}
              onMouseUp={e => { (e.currentTarget as HTMLElement).style.transform = 'none' }}
            >
              {button_text}
            </button>
          )
        )}
        {image_url && (
          <div style={{ marginTop: '4rem' }}>
            <img
              src={image_url}
              alt={heading ?? ''}
              className="mx-auto w-full"
              style={{
                maxWidth: '800px',
                borderRadius: 'var(--radius)',
                boxShadow: '0 24px 64px rgba(0,0,0,0.12)',
              }}
            />
          </div>
        )}
      </div>

      {modalOpen && activeModal && (
        <Modal config={activeModal} onClose={closeModal} />
      )}
    </section>
  )
}
