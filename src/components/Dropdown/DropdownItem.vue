<template>
  <div 
    class="vk-dropdown__item"
    :class="{ 'is-disabled': props.disabled, 'is-divided': props.divided }"
    @click="handleClick"
  >
    <slot></slot>
  </div>
</template>

<script lang="ts">
export default {
  name: 'VKDropdownItem'
}
</script>

<script setup lang="ts">
import type { DropdownItemProps } from './types'
import { inject } from 'vue'

const props = withDefaults(defineProps<DropdownItemProps>(), {
  disabled: false,
  divided: false
})

interface DropdownContext {
  handleItemClick: (command: any) => void
}

const dropdownContext = inject<DropdownContext | null>('dropdownContext', null)

const handleClick = () => {
  if (props.disabled || !dropdownContext) return
  dropdownContext.handleItemClick(props.command)
}
</script>

<style scoped>
.vk-dropdown__item {
  padding: 10px 16px;
  cursor: pointer;
  transition: all 0.3s ease;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  color: var(--text);
}

.vk-dropdown__item:hover {
  background-color: var(--accent-bg);
  color: var(--accent);
}

.vk-dropdown__item.is-disabled {
  cursor: not-allowed;
  opacity: 0.6;
  color: var(--text);
}

.vk-dropdown__item.is-disabled:hover {
  background-color: transparent;
  color: var(--text);
}

.vk-dropdown__item.is-divided {
  border-top: 1px solid var(--border);
  margin-top: 6px;
  padding-top: 10px;
}

.vk-dropdown__item:first-child.is-divided {
  margin-top: 0;
  padding-top: 10px;
}
</style>
