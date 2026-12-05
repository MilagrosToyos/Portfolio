<script setup lang="ts">
defineProps<{
  /** Número de sección, p. ej. "01". */
  index: string
  kicker: string
  title: string
  headingId: string
}>()
</script>

<template>
  <div class="heading">
    <div class="heading__text">
      <p class="heading__kicker">{{ index }} <span aria-hidden="true">✦</span> {{ kicker }}</p>
      <h2 :id="headingId" class="heading__title">{{ title }}</h2>
    </div>
    <slot />
  </div>
</template>

<style scoped>
.heading {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: flex-end;
  gap: 20px;
  margin-bottom: 32px;
}

.heading__text {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.heading__kicker {
  font-family: var(--font-display);
  font-weight: 700;
  font-size: 15px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--kicker);
}

.heading__title {
  font-family: var(--font-display);
  font-weight: 800;
  font-size: clamp(30px, 4.5vw, 48px);
  line-height: 1.1;
}
</style>
