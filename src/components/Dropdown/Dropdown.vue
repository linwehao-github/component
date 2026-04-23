<template>
  <div 
    class="vk-dropdown"
    :class="{ 'is-disabled': props.disabled }"
    ref="dropdownRef"
  >
    <div 
      class="vk-dropdown__trigger"
      @click="handleTriggerClick"
      @mouseenter="handleTriggerMouseEnter"
      @mouseleave="handleTriggerMouseLeave"
    >
      <slot></slot>
    </div>
    <div 
      v-if="visible"
      class="vk-dropdown__menu"
      :class="[`vk-dropdown__menu--${props.placement}`]"
      @click.stop
      @mouseenter="handleMenuMouseEnter"
      @mouseleave="handleMenuMouseLeave"
    >
      <slot name="dropdown"></slot>
    </div>
  </div>
</template>

<script lang="ts">
export default {
  name: 'VKDropdown'
}
</script>

<script setup lang="ts">
import type { DropdownProps } from './types'
import { ref, onMounted, onBeforeUnmount, provide } from 'vue'

const props = withDefaults(defineProps<DropdownProps>(), {
  trigger: 'click',
  placement: 'bottom',
  showPopperArrow: false,
  hideAfter: 200,
  disabled: false,
  menuAlign: () => ({})
})

const emit = defineEmits<{
  (e: 'visible-change', visible: boolean): void
  (e: 'click', command: any): void
}>()

const dropdownRef = ref<HTMLElement | null>(null)
const visible = ref(false)
let hideTimer: number | null = null

// 处理点击触发
const handleTriggerClick = () => {
  if (props.disabled) return
  if (props.trigger === 'click') {
    visible.value = !visible.value
    emit('visible-change', visible.value)
  }
}

// 处理鼠标进入触发
const handleTriggerMouseEnter = () => {
  if (props.disabled) return
  if (props.trigger === 'hover') {
    if (hideTimer) {
      clearTimeout(hideTimer)
      hideTimer = null
    }
    visible.value = true
    emit('visible-change', true)
  }
}

// 处理鼠标离开触发
const handleTriggerMouseLeave = () => {
  if (props.disabled) return
  if (props.trigger === 'hover') {
    startHideTimer()
  }
}

// 处理菜单鼠标进入
const handleMenuMouseEnter = () => {
  if (props.disabled) return
  if (props.trigger === 'hover') {
    if (hideTimer) {
      clearTimeout(hideTimer)
      hideTimer = null
    }
  }
}

// 处理菜单鼠标离开
const handleMenuMouseLeave = () => {
  if (props.disabled) return
  if (props.trigger === 'hover') {
    startHideTimer()
  }
}

// 开始隐藏定时器
const startHideTimer = () => {
  if (hideTimer) {
    clearTimeout(hideTimer)
  }
  hideTimer = window.setTimeout(() => {
    visible.value = false
    emit('visible-change', false)
    hideTimer = null
  }, props.hideAfter)
}

// 点击外部区域关闭菜单
const handleClickOutside = (event: MouseEvent) => {
  if (dropdownRef.value && !dropdownRef.value.contains(event.target as Node)) {
    visible.value = false
    emit('visible-change', false)
  }
}

// 处理ESC键关闭菜单
const handleKeyDown = (event: KeyboardEvent) => {
  if (event.key === 'Escape' && visible.value) {
    visible.value = false
    emit('visible-change', false)
  }
}

// 暴露方法给子组件
const handleItemClick = (command: any) => {
  emit('click', command)
  if (props.trigger === 'click') {
    visible.value = false
    emit('visible-change', false)
  }
}

// 提供上下文给子组件
provide('dropdownContext', {
  handleItemClick
})

onMounted(() => {
  document.addEventListener('click', handleClickOutside)
  document.addEventListener('keydown', handleKeyDown)
})

onBeforeUnmount(() => {
  document.removeEventListener('click', handleClickOutside)
  document.removeEventListener('keydown', handleKeyDown)
  if (hideTimer) {
    clearTimeout(hideTimer)
  }
})
</script>

<style scoped>
.vk-dropdown {
  position: relative;
  display: inline-block;
}

.vk-dropdown__trigger {
  cursor: pointer;
  user-select: none;
}

.vk-dropdown.is-disabled .vk-dropdown__trigger {
  cursor: not-allowed;
  opacity: 0.6;
}

.vk-dropdown__menu {
  position: absolute;
  top: 100%;
  left: 0;
  margin-top: 4px;
  padding: 6px 0;
  background-color: var(--bg);
  border: 1px solid var(--border);
  border-radius: 4px;
  box-shadow: var(--shadow);
  z-index: 2000;
  min-width: 100px;
  max-width: 200px;
  overflow: hidden;
  transition: opacity 0.3s, transform 0.3s;
  opacity: 1;
  transform: translateY(0);
}

.vk-dropdown__menu--top {
  top: auto;
  bottom: 100%;
  margin-top: 0;
  margin-bottom: 4px;
}

.vk-dropdown__menu--top-start {
  top: auto;
  bottom: 100%;
  left: 0;
  margin-top: 0;
  margin-bottom: 4px;
}

.vk-dropdown__menu--top-end {
  top: auto;
  bottom: 100%;
  right: 0;
  margin-top: 0;
  margin-bottom: 4px;
}

.vk-dropdown__menu--bottom-start {
  left: 0;
}

.vk-dropdown__menu--bottom-end {
  right: 0;
}

/* 动画效果 */
.vk-dropdown__menu {
  animation: dropdown-fade-in 0.3s ease;
}

@keyframes dropdown-fade-in {
  from {
    opacity: 0;
    transform: translateY(-10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.vk-dropdown__menu--top {
  animation: dropdown-fade-in-top 0.3s ease;
}

@keyframes dropdown-fade-in-top {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>
