<template>
  <div class="code-block">
    <div class="code-header">
      <span class="code-title">{{ title }}</span>
      <button class="copy-button" @click="copyCode" :class="{ 'copied': copied }">
        {{ copied ? '已复制' : '复制代码' }}
      </button>
    </div>
    <pre><code>{{ codeWithNewlines }}</code></pre>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{
  title: string
  code: string
}>()

import { ref } from 'vue'

const copied = ref(false)

const codeWithNewlines = computed(() => {
  return props.code.replace(/\\n/g, '\n')
})

const copyCode = () => {
  const codeElement = document.querySelector('.code-block code') as HTMLElement
  if (codeElement) {
    navigator.clipboard.writeText(codeElement.textContent || '')
    copied.value = true
    setTimeout(() => {
      copied.value = false
    }, 2000)
  }
}
</script>

<style scoped>
.code-block {
  margin-top: 10px;
  border-radius: 6px;
  overflow: hidden;
  background: var(--code-bg);
  border: 1px solid var(--border);
}

.code-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 8px 12px;
  background: rgba(0, 0, 0, 0.05);
  border-bottom: 1px solid var(--border);
}

.code-title {
  font-size: 14px;
  font-weight: 500;
  color: var(--text-h);
}

.copy-button {
  font-size: 12px;
  padding: 4px 8px;
  border: 1px solid var(--border);
  border-radius: 4px;
  background: var(--bg);
  color: var(--text);
  cursor: pointer;
  transition: all 0.3s ease;
}

.copy-button:hover {
  border-color: var(--accent);
  color: var(--accent);
}

.copy-button.copied {
  background: var(--accent);
  border-color: var(--accent);
  color: #fff;
}

pre {
  margin: 0;
  padding: 16px;
  overflow-x: auto;
  font-family: var(--mono);
  font-size: 14px;
  line-height: 1.5;
  color: var(--text-h);
}

code {
  font-family: inherit;
}
</style>