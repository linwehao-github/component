<template>
  <button class="source-code-button" @click="toggleCode">
    <span class="code-icon" v-if="!isShowing">&lt;&gt;</span>
    <span class="code-icon" v-else>&lt;/&gt;</span>
  </button>
</template>

<script setup lang="ts">


const props = defineProps<{
  isShowing?: boolean
}>()

const emit = defineEmits<{
  (e: 'toggle'): void
}>()

const toggleCode = () => {
  emit('toggle')
}
</script>

<style scoped>
.source-code-button {
  position: fixed;
  bottom: 20px;
  right: 20px;
  width: 50px;
  height: 50px;
  border-radius: 50%;
  background: var(--accent);
  border: none;
  color: #fff;
  font-size: 20px;
  font-weight: bold;
  cursor: pointer;
  box-shadow: var(--shadow);
  transition: all 0.3s ease;
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
}

.source-code-button:hover {
  background: #9333ea;
  transform: translateY(-2px);
  box-shadow: 0 10px 20px rgba(170, 59, 255, 0.3);
}

.source-code-button:active {
  transform: translateY(0);
}

.code-icon {
  font-family: var(--mono);
}
</style>