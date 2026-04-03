import { useState, useRef } from 'react'
import type { SectionProps } from '../../types'
import Modal from '../Modal'

type FieldType = 'text' | 'email' | 'tel' | 'textarea'

function inferFieldType(label: string): FieldType {
  const l = label.toLowerCase()
  if (l.includes('email')) return 'email'
  if (l.includes('phone') || l.includes('tel') || l.includes('mobile')) return 'tel'
  if (l.includes('message') || l.includes('note') || l.includes('comment') || l.includes('description')) return 'textarea'
  return 'text'
}

function inferRequired(label: string): boolean {
  const l = label.toLowerCase()
  return !l.includes('note') && !l.includes('comment') && !l.includes('optional')
}

// All colours hardcoded — no CSS variable inheritance anywhere in this component.
// Heading and subtext are moved INSIDE the white card so there is exactly one
// container background to reason about. Section background behind the card is
// irrelevant because the card's own background overrides everything.
const C = {
  bg: '#ffffff',
  border: '#e2e8f0',
  text: '#1e293b',
  muted: '#475569',
  inputBg: '#f8fafc',
  inputBorder: '#e2e8f0',
  error: '#ef4444',
  headerBg: '#f8fafc',
}

export default function Form({ heading, subtext, button_text, fields, interactions }: SectionProps) {
  const [values, setValues] = useState<Record<string, string>>({})
  const [errors, setErrors] = useState<Record<string, boolean>>({})
  const [submitted, setSubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [modalOpen, setModalOpen] = useState(false)
  const timerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)

  if (!fields?.length && !heading) return null

  const submitInteraction = interactions?.find(i => i.trigger === 'submit')
  const confirmationMessage =
    submitInteraction?.action === 'show_confirmation'
      ? (submitInteraction.message ?? 'Form submitted successfully!')
      : 'Form submitted successfully!'
  const clearOnSubmit = submitInteraction?.clear_form !== false
  const showModal = submitInteraction?.action === 'show_modal'
  const modalConfig = submitInteraction?.modal ?? null

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const newErrors: Record<string, boolean> = {}
    let hasErrors = false
    for (const field of fields ?? []) {
      if (inferRequired(field) && !values[field]?.trim()) {
        newErrors[field] = true
        hasErrors = true
      }
    }
    setErrors(newErrors)
    if (hasErrors) return

    setSubmitting(true)
    if (showModal && modalConfig) {
      setModalOpen(true)
      setSubmitting(false)
      return
    }
    if (clearOnSubmit) setValues({})
    setSubmitted(true)
    setSubmitting(false)
    clearTimeout(timerRef.current)
    timerRef.current = setTimeout(() => setSubmitted(false), 4000)
  }

  return (
    <section style={{ padding: 'var(--spacing-section) 1.5rem' }}>
      <div className="mx-auto" style={{ maxWidth: '560px' }}>
        {/* Single white card — heading, subtext, AND form are all inside.
            No text sits on the raw section background, so section bg colour
            is irrelevant. All colours are hardcoded; no CSS vars for text. */}
        <div
          className="rounded-2xl overflow-hidden"
          style={{
            backgroundColor: C.bg,
            border: `1px solid ${C.border}`,
            boxShadow: '0 4px 24px rgba(0,0,0,0.08)',
          }}
        >
          {/* Card header — heading + subtext on a slightly tinted background */}
          {(heading || subtext) && (
            <div
              className="px-8 pt-7 pb-6"
              style={{ backgroundColor: C.headerBg, borderBottom: `1px solid ${C.border}` }}
            >
              {heading && (
                <h2
                  style={{
                    fontFamily: 'var(--font-heading)',
                    fontSize: '1.625rem',
                    fontWeight: 700,
                    color: C.text,
                    marginBottom: subtext ? '0.5rem' : 0,
                    lineHeight: 1.25,
                  }}
                >
                  {heading}
                </h2>
              )}
              {subtext && (
                <p style={{ color: C.muted, fontSize: '0.9375rem', lineHeight: 1.6 }}>
                  {subtext}
                </p>
              )}
            </div>
          )}

          {/* Card body — form fields */}
          <div className="px-8 py-7">
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              {fields?.map((field, i) => {
                const fieldType = inferFieldType(field)
                const required = inferRequired(field)
                const hasError = errors[field] ?? false

                const inputStyle: React.CSSProperties = {
                  width: '100%',
                  border: `1px solid ${hasError ? C.error : C.inputBorder}`,
                  borderRadius: 'calc(var(--radius) * 0.6)',
                  backgroundColor: C.inputBg,
                  color: C.text,
                  fontFamily: 'var(--font-body)',
                  fontSize: '0.9375rem',
                  outline: 'none',
                  padding: '0.625rem 1rem',
                  transition: 'border-color 150ms ease, box-shadow 150ms ease',
                  boxSizing: 'border-box',
                }

                const onFocus = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
                  e.target.style.borderColor = 'var(--color-primary)'
                  e.target.style.boxShadow = '0 0 0 3px rgba(30,58,95,0.08)'
                  setErrors(p => ({ ...p, [field]: false }))
                }
                const onBlur = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
                  e.target.style.borderColor = (errors[field] ?? false) ? C.error : C.inputBorder
                  e.target.style.boxShadow = 'none'
                }

                return (
                  <div key={i} className="flex flex-col gap-1.5">
                    <label style={{ fontSize: '0.875rem', fontWeight: 500, color: C.text }}>
                      {field}
                      {required && (
                        <span style={{ color: C.error, marginLeft: '0.2em' }}>*</span>
                      )}
                    </label>
                    {fieldType === 'textarea' ? (
                      <textarea
                        value={values[field] ?? ''}
                        onChange={e => setValues(p => ({ ...p, [field]: e.target.value }))}
                        onFocus={onFocus}
                        onBlur={onBlur}
                        placeholder={`Enter ${field.toLowerCase()}`}
                        rows={4}
                        style={{ ...inputStyle, resize: 'vertical' }}
                      />
                    ) : (
                      <input
                        type={fieldType}
                        value={values[field] ?? ''}
                        onChange={e => setValues(p => ({ ...p, [field]: e.target.value }))}
                        onFocus={onFocus}
                        onBlur={onBlur}
                        placeholder={`Enter ${field.toLowerCase()}`}
                        style={inputStyle}
                      />
                    )}
                    {hasError && (
                      <p style={{ color: C.error, fontSize: '0.8125rem' }}>Required</p>
                    )}
                  </div>
                )
              })}

              {submitted ? (
                <div
                  className="text-center py-3 rounded-xl"
                  style={{
                    backgroundColor: 'rgba(45,212,191,0.12)',
                    color: '#0f766e',
                    fontWeight: 600,
                    fontSize: '0.9375rem',
                  }}
                >
                  ✓ {confirmationMessage}
                </div>
              ) : button_text && (
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full font-semibold py-3 mt-1"
                  style={{
                    backgroundColor: 'var(--color-primary)',
                    color: '#ffffff',
                    borderRadius: 'calc(var(--radius) * 0.6)',
                    border: 'none',
                    cursor: submitting ? 'not-allowed' : 'pointer',
                    fontSize: '0.9375rem',
                    fontFamily: 'var(--font-body)',
                    opacity: submitting ? 0.7 : 1,
                    transition: 'opacity 150ms ease, transform 150ms ease',
                  }}
                  onMouseEnter={e => { if (!submitting) (e.currentTarget as HTMLElement).style.opacity = '0.88' }}
                  onMouseLeave={e => { if (!submitting) (e.currentTarget as HTMLElement).style.opacity = '1' }}
                  onMouseDown={e => { (e.currentTarget as HTMLElement).style.transform = 'scale(0.98)' }}
                  onMouseUp={e => { (e.currentTarget as HTMLElement).style.transform = 'none' }}
                >
                  {button_text}
                </button>
              )}
            </form>
          </div>
        </div>
      </div>

      {modalOpen && modalConfig && (
        <Modal config={modalConfig} onClose={() => setModalOpen(false)} />
      )}
    </section>
  )
}
