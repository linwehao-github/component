export type ButtonType = 'primary' | 'success' | 'danger' | 'info' | 'warning'
export type ButtonSize = 'small' | 'medium' | 'large'
export type NativeType = 'button' | 'submit' | 'reset'


export interface ButtonProps {
  type?: ButtonType
  size?: ButtonSize
  disabled?: boolean
  plain?: boolean
  round?: boolean
  circle?: boolean
  nativeType?: NativeType
  autofocus?: boolean 
}
