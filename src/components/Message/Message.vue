<template>
  <div 
    class="vk-message" 
    :class="[
      `vk-message--${props.type}`,
      { 'is-center': props.center }
    ]"
    :style="{
      marginTop: `${props.offset}px`,
      opacity: visible ? 1 : 0,
      transform: visible ? 'translateY(0)' : 'translateY(-100%)'
    }"
  >
    <i v-if="showIcon" class="vk-message__icon"></i>
    <div class="vk-message__content">{{ props.message }}</div>
    <i v-if="props.showClose" class="vk-message__close" @click="close">&times;</i>
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue'

export default defineComponent({
  name: 'VKMessage'
})
</script>

<script setup lang="ts">
import type { MessageOptions } from './types'
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'

const props = withDefaults(defineProps<MessageOptions>(), {
  message: '',
  type: 'info',
  duration: 3000,
  showClose: true,
  center: false,
  offset: 0,
  onClose: undefined,
  grouping: false,
  appendTo: 'body'
})

const emit = defineEmits<{
  (e: 'close'): void
}>()

const visible = ref(false)
let timer: number | null = null

onMounted(() => {
  // 延迟显示，确保动画效果
  setTimeout(() => {
    visible.value = true
  }, 100)
  
  // 设置自动关闭定时器
  if (props.duration > 0) {
    timer = window.setTimeout(() => {
      close()
    }, props.duration)
  }
})

onBeforeUnmount(() => {
  // 清除定时器
  if (timer) {
    clearTimeout(timer)
  }
})

const close = () => {
  visible.value = false
  // 延迟触发关闭事件，确保动画完成
  setTimeout(() => {
    emit('close')
    if (props.onClose) {
      props.onClose()
    }
  }, 300)
}

// 计算是否显示图标
const showIcon = computed(() => {
  return true // 始终显示图标
})
</script>

<style scoped>
.vk-message {
  min-width: 300px;
  box-sizing: border-box;
  border-width: 1px;
  border-style: solid;
  border-radius: 4px;
  position: fixed;
  left: 50%;
  top: 20px;
  transform: translateX(-50%);
  background-color: #fff;
  transition: opacity 0.3s, transform 0.3s;
  padding: 12px 20px;
  display: flex;
  align-items: center;
  z-index: 2001;
  box-shadow: var(--shadow);
}

.vk-message--success {
  background-color: #f0f9eb;
  border-color: #e1f3d8;
  color: #67c23a;
}

.vk-message--warning {
  background-color: #fdf6ec;
  border-color: #faecd8;
  color: #e6a23c;
}

.vk-message--info {
  background-color: #f4f4f5;
  border-color: #ebeef5;
  color: #909399;
}

.vk-message--error {
  background-color: #fef0f0;
  border-color: #fde2e2;
  color: #f56c6c;
}

.vk-message__icon {
  font-size: 16px;
  margin-right: 12px;
  flex-shrink: 0;
}

.vk-message__content {
  flex: 1;
  line-height: 20px;
  font-size: 14px;
  word-break: break-word;
}

.vk-message__close {
  font-size: 16px;
  line-height: 1;
  cursor: pointer;
  margin-left: 12px;
  flex-shrink: 0;
  transition: color 0.3s;
}

.vk-message__close:hover {
  color: #909399;
}

.vk-message.is-center {
  text-align: center;
}

.vk-message.is-center .vk-message__icon {
  margin-right: 0;
}

/* Icon styles */
.vk-message--success .vk-message__icon::before {
  content: '✓';
  font-weight: bold;
}

.vk-message--warning .vk-message__icon::before {
  content: '!';
  font-weight: bold;
}

.vk-message--info .vk-message__icon::before {
  content: 'i';
  font-style: italic;
  font-weight: bold;
}

.vk-message--error .vk-message__icon::before {
  content: '✕';
  font-weight: bold;
}
</style>