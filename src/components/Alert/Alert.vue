<template>
  <div class="vk-alert" :class="[
    `vk-alert--${props.type}`,
    `vk-alert--${props.effect}`,
    { 'is-center': props.center }
  ]" :style="{ marginTop: `${props.offset}px` }">
    <i v-if="props.showIcon" class="vk-alert__icon"></i>
    <div class="vk-alert__content">
      <h4 v-if="props.title" class="vk-alert__title">{{ props.title }}</h4>
      <p v-if="props.description" class="vk-alert__description">{{ props.description }}</p>
    </div>
    <div v-if="props.closable" class="vk-alert__close" @click="close">
      <i v-if="!props.closeText" class="vk-alert__close-icon">&times;</i>
      <span v-else>{{ props.closeText }}</span>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue'

export default defineComponent({
  name: 'VKAlert'
})
</script>

<script setup lang="ts">
import type { AlertProps } from './types'


const props = withDefaults(defineProps<AlertProps>(), {
  type: 'info',
  title: '',
  description: '',
  closable: true,
  closeText: '',
  showIcon: false,
  effect: 'light',
  center: false,
  offset: 0
})

const emit = defineEmits<{
  (e: 'close'): void
}>()

const close = () => {
  emit('close')
}
</script>

<style scoped>
.vk-alert {
  position: relative;
  padding: 12px 20px;
  margin-bottom: 16px;
  border-radius: 4px;
  box-sizing: border-box;
  display: flex;
  align-items: center;
  transition: opacity 0.3s, transform 0.3s;
}

.vk-alert--light {
  background-color: #f5f7fa;
  border: 1px solid #ebeef5;
}

.vk-alert--dark {
  color: #fff;
}

.vk-alert--primary {
  background-color: rgba(170, 59, 255, 0.1);
  border-color: rgba(170, 59, 255, 0.2);
  color: var(--accent);
}

.vk-alert--primary.vk-alert--dark {
  background-color: var(--accent);
  border-color: var(--accent);
}

.vk-alert--success {
  background-color: rgba(16, 185, 129, 0.1);
  border-color: rgba(16, 185, 129, 0.2);
  color: #10b981;
}

.vk-alert--success.vk-alert--dark {
  background-color: #10b981;
  border-color: #10b981;
}

.vk-alert--warning {
  background-color: rgba(245, 158, 11, 0.1);
  border-color: rgba(245, 158, 11, 0.2);
  color: #f59e0b;
}

.vk-alert--warning.vk-alert--dark {
  background-color: #f59e0b;
  border-color: #f59e0b;
}

.vk-alert--danger {
  background-color: rgba(239, 68, 68, 0.1);
  border-color: rgba(239, 68, 68, 0.2);
  color: #ef4444;
}

.vk-alert--danger.vk-alert--dark {
  background-color: #ef4444;
  border-color: #ef4444;
}

.vk-alert__icon {
  font-size: 16px;
  margin-right: 12px;
  flex-shrink: 0;
}

.vk-alert__content {
  flex: 1;
  min-width: 0;
}

.vk-alert__title {
  font-size: 16px;
  font-weight: 500;
  margin: 0 0 4px;
  line-height: 24px;
}

.vk-alert__description {
  font-size: 14px;
  line-height: 20px;
  margin: 0;
  color: var(--text);
}

.vk-alert--dark .vk-alert__description {
  color: rgba(255, 255, 255, 0.8);
}

.vk-alert__close {
  font-size: 14px;
  line-height: 1;
  cursor: pointer;
  color: var(--text);
  margin-left: 16px;
  flex-shrink: 0;
  transition: color 0.3s;
}

.vk-alert__close:hover {
  color: var(--text-h);
}

.vk-alert--dark .vk-alert__close {
  color: rgba(255, 255, 255, 0.7);
}

.vk-alert--dark .vk-alert__close:hover {
  color: #fff;
}

.vk-alert__close-icon {
  display: inline-block;
  font-size: 16px;
}

.vk-alert.is-center {
  text-align: center;
  justify-content: center;
}

.vk-alert.is-center .vk-alert__icon {
  margin-right: 12px;
}

.vk-alert.is-center .vk-alert__close {
  position: absolute;
  right: 20px;
  top: 12px;
}

/* Icon styles */
.vk-alert--primary .vk-alert__icon::before {
  content: 'i';
  font-style: italic;
  font-weight: bold;
}

.vk-alert--success .vk-alert__icon::before {
  content: '✓';
  font-weight: bold;
}

.vk-alert--warning .vk-alert__icon::before {
  content: '!';
  font-weight: bold;
}

.vk-alert--danger .vk-alert__icon::before {
  content: '✕';
  font-weight: bold;
}
</style>