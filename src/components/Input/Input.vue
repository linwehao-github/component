<template>
  <div 
    class="vk-input" 
    :class="[
      `vk-input--${size}`,
      { 'is-disabled': props.disabled },
      { 'is-focus': isFocus },
      { 'is-clearable': props.clearable }
    ]"
  >
    <!-- 前缀图标 -->
    <div v-if="props.prefixIcon" class="vk-input__prefix">
      <span class="vk-input__icon">{{ props.prefixIcon }}</span>
    </div>
    
    <!-- 输入框 -->
    <input
      :type="props.type"
      :placeholder="props.placeholder"
      :disabled="props.disabled"
      :readonly="props.readonly"
      :maxlength="props.maxLength"
      :autofocus="props.autofocus"
      :autocomplete="props.autocomplete"
      :name="props.name"
      :id="props.id"
      :value="inputValue"
      @input="handleInput"
      @focus="handleFocus"
      @blur="handleBlur"
      class="vk-input__inner"
    />
    
    <!-- 后缀图标 -->
    <div v-if="props.suffixIcon || (props.clearable && inputValue && !props.disabled)" class="vk-input__suffix">
      <!-- 清除按钮 -->
      <span 
        v-if="props.clearable && inputValue && !props.disabled" 
        class="vk-input__clear" 
        @click="handleClear"
      >
        ×
      </span>
      <!-- 自定义后缀图标 -->
      <span v-else-if="props.suffixIcon" class="vk-input__icon">{{ props.suffixIcon }}</span>
    </div>
    
    <!-- 字数统计 -->
    <div v-if="props.showWordLimit && props.maxLength" class="vk-input__word-limit">
      {{ inputValue.length }}/{{ props.maxLength }}
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import type { InputProps } from './types'

const props = withDefaults(defineProps<InputProps>(), {
  modelValue: '',
  type: 'text',
  placeholder: '',
  disabled: false,
  size: 'default',
  clearable: false,
  prefixIcon: '',
  suffixIcon: '',
  readonly: false,
  maxLength: undefined,
  showWordLimit: false,
  autofocus: false,
  autocomplete: 'off',
  name: '',
  id: ''
})

const emit = defineEmits<{
  'update:modelValue': [value: string]
  'input': [value: string]
  'focus': [event: FocusEvent]
  'blur': [event: FocusEvent]
  'clear': []
}>()

const inputValue = ref(props.modelValue)
const isFocus = ref(false)

// 监听外部modelValue变化
watch(() => props.modelValue, (newValue) => {
  inputValue.value = newValue
})

// 处理输入事件
const handleInput = (event: Event) => {
  const target = event.target as HTMLInputElement
  const value = target.value
  inputValue.value = value
  emit('update:modelValue', value)
  emit('input', value)
}

// 处理聚焦事件
const handleFocus = (event: FocusEvent) => {
  isFocus.value = true
  emit('focus', event)
}

// 处理失焦事件
const handleBlur = (event: FocusEvent) => {
  isFocus.value = false
  emit('blur', event)
}

// 处理清除按钮点击
const handleClear = () => {
  inputValue.value = ''
  emit('update:modelValue', '')
  emit('input', '')
  emit('clear')
}
</script>

<style scoped>
.vk-input {
  position: relative;
  display: inline-flex;
  align-items: center;
  width: 100%;
  font-size: 14px;
  line-height: 1;
  color: var(--text);
  background-color: var(--bg);
  background-image: none;
  border: 1px solid var(--border);
  border-radius: 4px;
  transition: all 0.3s;
}

.vk-input:hover {
  border-color: var(--accent);
}

.vk-input.is-focus {
  border-color: var(--accent);
  box-shadow: 0 0 0 2px rgba(45, 140, 240, 0.2);
}

.vk-input.is-disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.vk-input.is-disabled:hover {
  border-color: var(--border);
}

.vk-input__inner {
  flex: 1;
  padding: 12px 15px;
  background: transparent;
  border: none;
  outline: none;
  font-size: inherit;
  color: inherit;
  line-height: inherit;
}

.vk-input__inner::placeholder {
  color: var(--text-l);
}

.vk-input__prefix,
.vk-input__suffix {
  display: flex;
  align-items: center;
  padding: 0 10px;
  color: var(--text-l);
}

.vk-input__icon {
  font-size: 14px;
}

.vk-input__clear {
  font-size: 16px;
  cursor: pointer;
  color: var(--text-l);
  transition: color 0.3s;
}

.vk-input__clear:hover {
  color: var(--text);
}

.vk-input__word-limit {
  position: absolute;
  right: 15px;
  bottom: -20px;
  font-size: 12px;
  color: var(--text-l);
}

/* 尺寸 */
.vk-input--large .vk-input__inner {
  padding: 14px 15px;
  font-size: 16px;
}

.vk-input--small .vk-input__inner {
  padding: 8px 15px;
  font-size: 12px;
}
</style>
