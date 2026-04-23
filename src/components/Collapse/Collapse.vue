<template>
  <div class="vk-collapse">
    <slot></slot>
  </div>
</template>

<script lang="ts">
export default {
  name: 'VKCollapse'
}
</script>

<script setup lang="ts">
import type { CollapseProps } from './types'
import { provide, reactive, watch } from 'vue'

const props = withDefaults(defineProps<CollapseProps>(), {
  accordion: false
})

const emit = defineEmits<{
  (e: 'update:modelValue', value: string | string[]): void
  (e: 'change', value: string | string[]): void
}>()

const collapseContext = reactive({
  modelValue: props.modelValue,
  accordion: props.accordion,
  handleItemClick: (name: string) => {
    let newValue: string | string[]
    if (props.accordion) {
      // 手风琴模式
      newValue = props.modelValue === name ? '' : name
    } else {
      // 非手风琴模式
      if (Array.isArray(props.modelValue)) {
        const index = props.modelValue.indexOf(name)
        if (index > -1) {
          // 移除
          newValue = [...props.modelValue.slice(0, index), ...props.modelValue.slice(index + 1)]
        } else {
          // 添加
          newValue = [...props.modelValue, name]
        }
      } else {
        // 确保是数组
        newValue = [name]
      }
    }
    emit('update:modelValue', newValue)
    emit('change', newValue)
  }
})

// 提供上下文给子组件
provide('collapseContext', collapseContext)

// 监听modelValue变化
watch(() => props.modelValue, (newValue) => {
  collapseContext.modelValue = newValue
}, { deep: true })

// 监听accordion变化
watch(() => props.accordion, (newValue) => {
  collapseContext.accordion = newValue
})
</script>

<style scoped>
.vk-collapse {
  border: 1px solid var(--border);
  border-radius: 4px;
  overflow: hidden;
  background: var(--bg);
}
</style>
