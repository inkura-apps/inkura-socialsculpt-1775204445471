import { useState, useCallback, useRef } from 'react'
import type { Interaction, ModalConfig } from '../types'

export interface InteractionState {
  confirmationVisible: boolean
  confirmationMessage: string
  modalOpen: boolean
  activeModal: ModalConfig | null
  counter: number
}

export interface InteractionHandlers {
  handleClick: () => void
  handleSubmit: () => void
  closeModal: () => void
  state: InteractionState
}

export function useInteraction(interactions?: Interaction[]): InteractionHandlers {
  const [confirmationVisible, setConfirmationVisible] = useState(false)
  const [confirmationMessage, setConfirmationMessage] = useState('')
  const [modalOpen, setModalOpen] = useState(false)
  const [activeModal, setActiveModal] = useState<ModalConfig | null>(null)
  const [counter, setCounter] = useState(0)
  const timerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)

  const showConfirmation = (message: string) => {
    setConfirmationMessage(message)
    setConfirmationVisible(true)
    clearTimeout(timerRef.current)
    timerRef.current = setTimeout(() => setConfirmationVisible(false), 4000)
  }

  const processInteraction = useCallback((trigger: 'click' | 'submit') => {
    const interaction = interactions?.find(i => i.trigger === trigger)
    if (!interaction) return

    switch (interaction.action) {
      case 'show_confirmation':
        showConfirmation(interaction.message ?? 'Done!')
        break
      case 'show_modal':
        setActiveModal(interaction.modal ?? null)
        setModalOpen(true)
        break
      case 'navigate':
        if (interaction.section_id) {
          const el = document.getElementById(interaction.section_id)
            ?? document.querySelector(`[data-section="${interaction.section_id}"]`)
          if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' })
          } else {
            window.scrollBy({ top: window.innerHeight * 0.8, behavior: 'smooth' })
          }
        } else if (interaction.href) {
          window.location.href = interaction.href
        } else {
          window.scrollBy({ top: window.innerHeight * 0.8, behavior: 'smooth' })
        }
        break
      case 'add_to_list':
        setCounter(c => c + 1)
        break
    }
  }, [interactions]) // eslint-disable-line react-hooks/exhaustive-deps

  return {
    handleClick: () => processInteraction('click'),
    handleSubmit: () => processInteraction('submit'),
    closeModal: () => setModalOpen(false),
    state: { confirmationVisible, confirmationMessage, modalOpen, activeModal, counter },
  }
}
