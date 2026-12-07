<script setup lang="ts">
import BaseIcon from '@/components/ui/BaseIcon.vue'
import { useContent } from '@/composables/useContent'

defineProps<{ visible: boolean }>()

const { ui } = useContent()

function scrollToTop() {
  const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
  window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' })
  // El botón desaparece al llegar arriba: llevamos el foco al inicio para quien navega con teclado.
  document.getElementById('top')?.focus({ preventScroll: true })
}
</script>

<template>
  <Transition name="pop">
    <button
      v-if="visible"
      type="button"
      class="to-top"
      :aria-label="ui.backToTop"
      @click="scrollToTop"
    >
      <BaseIcon name="arrowUp" :size="26" :stroke-width="2.6" />
    </button>
  </Transition>
</template>

<style scoped>
.to-top {
  position: fixed;
  right: 20px;
  bottom: 20px;
  z-index: 50;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 56px;
  height: 56px;
  padding: 0;
  background: var(--totop-bg);
  color: var(--totop-fg);
  border: 2px solid var(--line);
  border-radius: 18px;
  box-shadow: 4px 4px 0 var(--shadow);
  cursor: pointer;
  transition: transform 0.15s ease;
}

.to-top:hover {
  transform: translateY(-3px);
}

/* La transición de entrada/salida tiene prioridad sobre la del hover */
.to-top.pop-enter-active,
.to-top.pop-leave-active {
  transition:
    opacity 0.25s ease,
    transform 0.35s var(--ease-bounce);
}
</style>
