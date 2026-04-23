<template>
    <button class="vk-button" :class="{
        [`vk-button--${props.type}`]: props.type,
        [`vk-button--${props.size}`]: props.size,
        'is-disabled': props.disabled,
        'is-plain': props.plain,
        'is-round': props.round,
        'is-circle': props.circle,
    }" :disabled="props.disabled" :type="props.nativeType" :autofocus="props.autofocus"><span><slot></slot></span></button>
</template>
  
<script lang="ts">
import { defineComponent } from 'vue'

export default defineComponent({
    name: 'VKButton',
})
</script>
<script setup lang="ts">
    import type { ButtonProps } from './types'
    const props = withDefaults(defineProps<ButtonProps>(), {
        type: 'primary',
        size: 'medium',
        disabled: false,
        plain: false,
        round: false,
        circle: false,
        nativeType: 'button',
        autofocus: false
    })
</script>

<style scoped>
.vk-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-family: var(--sans);
  font-size: 16px;
  font-weight: 500;
  line-height: 1;
  padding: 10px 20px;
  border: 1px solid var(--border);
  border-radius: 6px;
  background: var(--bg);
  color: var(--text-h);
  cursor: pointer;
  transition: all 0.3s ease;
  outline: none;
}

.vk-button:hover {
  border-color: var(--accent);
  box-shadow: var(--shadow);
}

.vk-button:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}

.vk-button:active {
  transform: translateY(1px);
}

/* Type styles */
.vk-button--primary {
  background: var(--accent);
  border-color: var(--accent);
  color: #fff;
}

.vk-button--primary:hover {
  background: #9333ea;
  border-color: #9333ea;
}

.vk-button--success {
  background: #10b981;
  border-color: #10b981;
  color: #fff;
}

.vk-button--success:hover {
  background: #059669;
  border-color: #059669;
}

.vk-button--danger {
  background: #ef4444;
  border-color: #ef4444;
  color: #fff;
}

.vk-button--danger:hover {
  background: #dc2626;
  border-color: #dc2626;
}

.vk-button--info {
  background: #3b82f6;
  border-color: #3b82f6;
  color: #fff;
}

.vk-button--info:hover {
  background: #2563eb;
  border-color: #2563eb;
}

.vk-button--warning {
  background: #f59e0b;
  border-color: #f59e0b;
  color: #fff;
}

.vk-button--warning:hover {
  background: #d97706;
  border-color: #d97706;
}

/* Size styles */
.vk-button--small {
  font-size: 14px;
  padding: 6px 12px;
}

.vk-button--medium {
  font-size: 16px;
  padding: 10px 20px;
}

.vk-button--large {
  font-size: 18px;
  padding: 14px 28px;
}

/* Disabled state */
.vk-button.is-disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.vk-button.is-disabled:hover {
  border-color: var(--border);
  box-shadow: none;
}

/* Plain style */
.vk-button.is-plain {
  background: transparent;
  color: var(--text-h);
}

.vk-button.is-plain:hover {
  background: var(--accent-bg);
  border-color: var(--accent);
}

/* Round style */
.vk-button.is-round {
  border-radius: 9999px;
}

/* Circle style */
.vk-button.is-circle {
  border-radius: 50%;
  width: 40px;
  height: 40px;
  padding: 0;
}

.vk-button--small.is-circle {
  width: 32px;
  height: 32px;
}

.vk-button--large.is-circle {
  width: 48px;
  height: 48px;
}

/* Native button styles */
.vk-button[type="submit"] {

  /* Additional styles for submit buttons if needed */
  background: var(--accent);
  border-color: var(--accent);
  color: #fff;
}

.vk-button[type="reset"] {
    
  /* Additional styles for reset buttons if needed */
  background: transparent;
  color: var(--text-h);
  border-color: var(--border);
  border-radius: 6px;
  padding: 10px 20px;
}
</style>
