export interface InputProps {
  modelValue?: string
  type?: string
  placeholder?: string
  disabled?: boolean
  size?: 'large' | 'default' | 'small'
  clearable?: boolean
  prefixIcon?: string
  suffixIcon?: string
  readonly?: boolean
  maxLength?: number
  showWordLimit?: boolean
  autofocus?: boolean
  autocomplete?: string
  name?: string
  id?: string
}
