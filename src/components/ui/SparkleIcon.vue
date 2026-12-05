<script setup lang="ts">
withDefaults(
  defineProps<{
    size?: number
    /** a = rosa, b = violeta, white = blanco, kicker = color de los títulos chicos */
    tone?: 'a' | 'b' | 'white' | 'kicker'
  }>(),
  { size: 24, tone: 'a' },
)
</script>

<template>
  <svg
    class="sparkle"
    :class="`sparkle--${tone}`"
    :width="size"
    :height="size"
    viewBox="0 0 24 24"
    aria-hidden="true"
    focusable="false"
  >
    <path
      d="M12 0C13 7 17 11 24 12C17 13 13 17 12 24C11 17 7 13 0 12C7 11 11 7 12 0Z"
      fill="currentColor"
    />
  </svg>
</template>

<style scoped>
.sparkle--a {
  color: var(--sparkle-a);
}

.sparkle--b {
  color: var(--sparkle-b);
}

.sparkle--white {
  color: #ffffff;
}

.sparkle--kicker {
  color: var(--kicker);
}
</style>
