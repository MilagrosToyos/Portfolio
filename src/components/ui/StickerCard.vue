<script setup lang="ts">
import type { Tone } from '@/types/content'

/** Base visual de casi todo el sitio: tarjeta con borde grueso y sombra sólida. */
withDefaults(
  defineProps<{
    as?: string
    tone?: Tone
    pad?: 'lg' | 'md' | 'sm'
    /** Si se levanta un poquito al pasar el mouse. */
    interactive?: boolean
  }>(),
  { as: 'div', tone: 'surface', pad: 'lg', interactive: true },
)
</script>

<template>
  <component
    :is="as"
    class="sticker"
    :class="[`sticker--${tone}`, `sticker--pad-${pad}`, { 'sticker--interactive': interactive }]"
  >
    <slot />
  </component>
</template>

<style scoped>
.sticker {
  min-width: 0;
  background: var(--surface);
  border: 2px solid var(--line);
  border-radius: var(--radius-lg);
  box-shadow: 6px 6px 0 var(--shadow);
  transition:
    transform 0.2s ease,
    box-shadow 0.2s ease;
}

.sticker--lav {
  background: var(--lav);
}

.sticker--pink {
  background: var(--pink);
}

.sticker--pad-lg {
  padding: clamp(20px, 3vw, 32px);
}

.sticker--pad-md {
  padding: clamp(20px, 2.6vw, 28px);
}

.sticker--pad-sm {
  padding: clamp(18px, 2vw, 22px);
  border-radius: 24px;
  box-shadow: 5px 5px 0 var(--shadow);
}

.sticker--interactive:hover {
  transform: translate(-3px, -3px) rotate(-0.4deg);
  box-shadow:
    9px 9px 0 var(--shadow),
    var(--card-glow);
}
</style>
