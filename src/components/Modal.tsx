import { useState, useEffect, useRef } from 'react'
import type { ModalField, ModalConfig } from '../types'

interface ModalProps {
  config: ModalConfig
  onClose: () => void
}

export default function Modal({ config, onClose }: ModalProps) {
  const [formValues, setFormValues] = useState<Record<string, string>>({})
  const [errors, setErrors] = useState<Record<string, boolean>>({})
  const [submitted, setSubmitted] = useState(false)
  const overlayRef = useRef<HTMLDivElement>(null)

  const handleOverlayClick = (e: React.MouseEvent) => {
    if (e.target === overlayRef.current) onClose()
  }

  useEffect(() => {
    if (submitted) {
      const t = setTimeout(onClose, 3000)
      return () => clearTimeout(t)
    }
  }, [submitted, onClose])

  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [onClose])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const fields = config.fields ?? []
    const newErrors: Record<string, boolean> = {}
    let hasErrors = false
    for (const field of fields) {
      if (field.required && !formValues[field.name]?.trim()) {
        newErrors[field.name] = true
        hasErrors = true
      }
    }
    setErrors(newErrors)
    if (!hasErrors) setSubmitted(true)
  }

  return (
    <div
      ref={overlayRef}
      onClick={handleOverlayClick}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 1000,
        backgroundColor: 'rgba(0,0,0,0.5)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '1.5rem',
        animation: 'modalFadeIn 150ms ease',
      }}
    >
      <div
        style={{
          backgroundColor: '#ffffff',
          color: '#1e293b',
          borderRadius: 'var(--radius)',
          padding: '2rem',
          width: '100%',
          maxWidth: '480px',
          boxShadow: '0 24px 64px rgba(0,0,0,0.25)',
          position: 'relative',
          animation: 'modalSlideUp 150ms ease',
        }}
      >
        <button
          onClick={onClose}
          aria-label="Close"
          style={{
            position: 'absolute',
            top: '1rem',
            right: '1rem',
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            color: '#64748b',
            fontSize: '1.5rem',
            lineHeight: 1,
            padding: '0.25rem 0.5rem',
            borderRadius: '0.25rem',
            transition: 'color 150ms ease',
          }}
          onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = '#1e293b' }}
          onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = '#64748b' }}
        >
          ×
        </button>

        {submitted ? (
          <div style={{ textAlign: 'center', padding: '1.5rem 0' }}>
            <div
              style={{
                width: '3rem',
                height: '3rem',
                borderRadius: '50%',
                backgroundColor: 'var(--color-accent)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 1rem',
                fontSize: '1.25rem',
                color: 'var(--color-surface)',
                fontWeight: 700,
              }}
            >
              ✓
            </div>
            <p style={{ color: '#1e293b', fontWeight: 600, fontSize: '1.0625rem', lineHeight: 1.5 }}>
              {config.success_message ?? 'Done!'}
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate>
            {config.heading && (
              <h3
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: '1.375rem',
                  fontWeight: 700,
                  color: '#1e293b',
                  marginBottom: config.body ? '0.5rem' : '1.5rem',
                  paddingRight: '2rem',
                }}
              >
                {config.heading}
              </h3>
            )}
            {config.body && (
              <p style={{ color: '#475569', fontSize: '0.9375rem', marginBottom: '1.5rem', lineHeight: 1.6 }}>
                {config.body}
              </p>
            )}

            {(config.fields ?? []).map((field, i) => (
              <ModalFieldInput
                key={i}
                field={field}
                value={formValues[field.name] ?? ''}
                error={errors[field.name] ?? false}
                onChange={v => setFormValues(p => ({ ...p, [field.name]: v }))}
                onFocus={() => setErrors(p => ({ ...p, [field.name]: false }))}
              />
            ))}

            <button
              type="submit"
              style={{
                width: '100%',
                backgroundColor: 'var(--color-primary)',
                color: '#fff',
                border: 'none',
                borderRadius: 'calc(var(--radius) * 0.6)',
                padding: '0.875rem',
                fontSize: '0.9375rem',
                fontWeight: 600,
                cursor: 'pointer',
                fontFamily: 'var(--font-body)',
                marginTop: '0.5rem',
                transition: 'opacity 150ms ease',
              }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.opacity = '0.9' }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.opacity = '1' }}
              onMouseDown={e => { (e.currentTarget as HTMLElement).style.transform = 'scale(0.98)' }}
              onMouseUp={e => { (e.currentTarget as HTMLElement).style.transform = 'none' }}
            >
              {config.submit_label ?? 'Submit'}
            </button>
          </form>
        )}
      </div>

      <style>{`
        @keyframes modalFadeIn {
          from { opacity: 0 }
          to { opacity: 1 }
        }
        @keyframes modalSlideUp {
          from { transform: translateY(16px); opacity: 0 }
          to { transform: translateY(0); opacity: 1 }
        }
      `}</style>
    </div>
  )
}

function ModalFieldInput({
  field,
  value,
  error,
  onChange,
  onFocus,
}: {
  field: ModalField
  value: string
  error: boolean
  onChange: (v: string) => void
  onFocus: () => void
}) {
  const baseStyle: React.CSSProperties = {
    width: '100%',
    border: `1px solid ${error ? '#ef4444' : '#e2e8f0'}`,
    borderRadius: 'calc(var(--radius) * 0.5)',
    backgroundColor: '#f8fafc',
    color: '#1e293b',
    fontFamily: 'var(--font-body)',
    fontSize: '0.9375rem',
    outline: 'none',
    padding: '0.625rem 0.875rem',
    transition: 'border-color 150ms ease, box-shadow 150ms ease',
    boxSizing: 'border-box',
  }

  const handleFocus = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    e.target.style.borderColor = 'var(--color-primary)'
    e.target.style.boxShadow = '0 0 0 3px rgba(30,58,95,0.08)'
    onFocus()
  }

  const handleBlur = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    e.target.style.borderColor = error ? '#ef4444' : 'var(--color-border)'
    e.target.style.boxShadow = 'none'
  }

  return (
    <div style={{ marginBottom: '1rem' }}>
      <label
        style={{
          display: 'block',
          fontSize: '0.875rem',
          fontWeight: 500,
          color: '#1e293b',
          marginBottom: '0.375rem',
        }}
      >
        {field.label}
        {field.required && <span style={{ color: '#ef4444', marginLeft: '0.2em' }}>*</span>}
      </label>
      {field.type === 'textarea' ? (
        <textarea
          value={value}
          onChange={e => onChange(e.target.value)}
          onFocus={handleFocus}
          onBlur={handleBlur}
          placeholder={field.placeholder ?? `Enter ${field.label.toLowerCase()}`}
          rows={3}
          style={{ ...baseStyle, resize: 'vertical' }}
        />
      ) : (
        <input
          type={field.type ?? 'text'}
          value={value}
          onChange={e => onChange(e.target.value)}
          onFocus={handleFocus}
          onBlur={handleBlur}
          placeholder={field.placeholder ?? `Enter ${field.label.toLowerCase()}`}
          style={baseStyle}
        />
      )}
      {error && (
        <p style={{ color: '#ef4444', fontSize: '0.8125rem', marginTop: '0.25rem' }}>Required</p>
      )}
    </div>
  )
}
