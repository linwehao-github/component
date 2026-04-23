export type AlertType = 'primary' | 'success' | 'warning' | 'danger' | 'info'
export type AlertEffect = 'light' | 'dark'

export interface AlertProps {
  type?: AlertType
  title?: string
  description?: string
  closable?: boolean
  closeText?: string
  showIcon?: boolean
  effect?: AlertEffect
  center?: boolean
  offset?: number
}