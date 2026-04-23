export type MessageType = 'success' | 'warning' | 'info' | 'error'

export interface MessageOptions {
  message: string
  type?: MessageType
  duration?: number
  showClose?: boolean
  center?: boolean
  offset?: number
  onClose?: () => void
  grouping?: boolean
  appendTo?: string
}