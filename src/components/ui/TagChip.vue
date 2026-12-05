<script setup lang="ts">
withDefaults(
  defineProps<{
    tone?: 'lav' | 'pink' | 'outline'
    /** tag = esquinas redondeadas; pill = cápsula. */
    shape?: 'tag' | 'pill'
  }>(),
  { tone: 'lav', shape: 'tag' },
)
</script>

<template>
  <span class="chip" :class="[`chip--${tone}`, `chip--${shape}`]"><slot /></span>
</template>

<style scoped>
.chip {
  display: inline-block;
  font-weight: 700;
  font-size: 14px;
  line-height: 1.4;
  color: var(--ink);
}

.chip--tag {
  padding: 5px 11px;
  border-radius: 10px;
}

.chip--pill {
  padding: 6px 12px;
  border-radius: var(--radius-pill);
  font-size: 15px;
}

.chip--lav {
  background: var(--lav);
}

.chip--pink {
  background: var(--pink);
}

.chip--outline {
  padding: 6px 12px;
  background: var(--surface);
  border: 2px solid var(--line);
  border-radius: var(--radius-pill);
  font-size: 14px;
}
</style>
