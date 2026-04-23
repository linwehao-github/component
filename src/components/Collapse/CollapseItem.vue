<template>
  <div 
    class="vk-collapse-item"
    :class="{ 'is-disabled': props.disabled, 'is-active': isActive }"
  >
    <div 
      class="vk-collapse-item__header"
      @click="handleClick"
      :class="{ 'is-disabled': props.disabled }"
    >
      <span class="vk-collapse-item__title">{{ props.title }}</span>
      <i class="vk-collapse-item__arrow" :class="{ 'is-active': isActive }"></i>
    </div>
    <div 
      class="vk-collapse-item__content"
      :class="{ 'is-active': isActive }"
    >
      <slot></slot>
    </div>
  </div>
</template>

<script lang="ts">
export default {
  name: 'VKCollapseItem'
}
</script>

<script setup lang="ts">
import type { CollapseItemProps } from './types'
import { computed, inject } from 'vue'

const props = withDefaults(defineProps<CollapseItemProps>(), {
  disabled: false
})

interface CollapseContext {
  modelValue: string | string[]
  accordion: boolean
  handleItemClick: (name: string) => void
}

const collapseContext = inject<CollapseContext | null>('collapseContext', null)

const isActive = computed(() => {
  if (!collapseContext) return false
  const { modelValue } = collapseContext
  if (Array.isArray(modelValue)) {
    return modelValue.includes(props.name)
  } else {
    return modelValue === props.name
  }
})

const handleClick = () => {
  if (props.disabled || !collapseContext) return
  collapseContext.handleItemClick(props.name)
}
</script>

<style scoped>
.vk-collapse-item {
  border-bottom: 1px solid var(--border);
  overflow: hidden;
}

.vk-collapse-item__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px;
  cursor: pointer;
  transition: all 0.3s ease;
  background: var(--bg);
  user-select: none;
}

.vk-collapse-item__header:hover {
  background: var(--accent-bg);
}

.vk-collapse-item__header.is-disabled {
  cursor: not-allowed;
  opacity: 0.6;
}

.vk-collapse-item__title {
  font-size: 14px;
  color: var(--text);
  flex: 1;
}

.vk-collapse-item__arrow {
  font-size: 12px;
  color: var(--text);
  transition: transform 0.3s ease;
  display: inline-block;
}

.vk-collapse-item__arrow::before {
  content: '▼';
  display: block;
}

.vk-collapse-item__arrow.is-active {
  transform: rotate(180deg);
}

.vk-collapse-item__content {
  padding: 0 16px;
  height: 0;
  overflow: hidden;
  transition: all 0.3s ease;
  background: var(--bg);
}

.vk-collapse-item__content.is-active {
  padding: 16px;
  height: auto;
}

.vk-collapse-item.is-active .vk-collapse-item__header {
  border-bottom: 1px solid var(--border);
}
</style>
