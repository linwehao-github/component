export type DropdownTrigger = 'click' | 'hover'

export interface DropdownProps {
  trigger?: DropdownTrigger
  placement?: 'top' | 'top-start' | 'top-end' | 'bottom' | 'bottom-start' | 'bottom-end'
  showPopperArrow?: boolean
  hideAfter?: number
  disabled?: boolean
  menuAlign?: {
    offset?: [number, number]
  }
}

export interface DropdownItemProps {
  command?: any
  disabled?: boolean
  divided?: boolean
}
