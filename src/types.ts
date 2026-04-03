export interface ModalField {
  name: string
  label: string
  type?: string // text | email | textarea | tel | select | checkbox
  required?: boolean
  placeholder?: string
  options?: string[]
}

export interface ModalConfig {
  heading?: string
  body?: string
  fields?: ModalField[]
  submit_label?: string
  success_message?: string
}

export interface Interaction {
  trigger: 'click' | 'submit'
  target?: string
  action: 'show_confirmation' | 'show_modal' | 'navigate' | 'toggle' | 'add_to_list'
  message?: string
  clear_form?: boolean
  modal?: ModalConfig
  href?: string
  section_id?: string
}

export interface SectionProps {
  type?: string
  heading?: string
  subtext?: string
  button_text?: string
  fields?: string[]
  items?: string[]
  image_url?: string
  interactions?: Interaction[]
  item_interactions?: Interaction[][] // per-item interactions for CardGrid, Pricing, etc.
  styles?: {
    background?: string
    text_color?: string
    accent?: string
  }
}

export interface PageConfig {
  id: string
  name: string
  path: string
  children?: PageConfig[]
}
