<script setup lang="ts">
import { computed } from 'vue'
import BaseIcon from './BaseIcon.vue'
import { useContent } from '@/composables/useContent'
import { useTheme } from '@/composables/useTheme'

const { isDark, toggleTheme } = useTheme()
const { ui } = useContent()
const label = computed(() => (isDark.value ? ui.value.theme.toLight : ui.value.theme.toDark))
</script>

<template>
  <button
    type="button"
    class="icon-btn theme-toggle"
    :aria-label="label"
    :title="label"
    @click="toggleTheme"
  >
    <Transition name="swap" mode="out-in">
      <BaseIcon
        :key="isDark ? 'sun' : 'moon'"
        :name="isDark ? 'sun' : 'moon'"
        :size="24"
        :stroke-width="2.2"
      />
    </Transition>
  </button>
</template>

<style scoped>
.theme-toggle {
  color: var(--accent-text);
}

.swap-enter-active,
.swap-leave-active {
  transition:
    transform 0.25s var(--ease-bounce),
    opacity 0.2s ease;
}

.swap-enter-from {
  opacity: 0;
  transform: rotate(-90deg) scale(0.5);
}

.swap-leave-to {
  opacity: 0;
  transform: rotate(90deg) scale(0.5);
}
</style>
