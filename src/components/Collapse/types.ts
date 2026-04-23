export interface CollapseProps {
  modelValue: string | string[]
  accordion?: boolean
  name?: string
}

export interface CollapseItemProps {
  title: string
  name: string
  disabled?: boolean
}
