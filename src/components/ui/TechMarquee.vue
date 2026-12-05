<script setup lang="ts">
defineProps<{ items: string[] }>()
</script>

<template>
  <!-- Decorativa: la información ya está en Skills, así que se oculta a lectores de pantalla -->
  <div class="marquee" aria-hidden="true">
    <div class="marquee__track">
      <span v-for="copy in 2" :key="copy" class="marquee__group">
        <template v-for="item in items" :key="`${copy}-${item}`">
          <span>{{ item }}</span>
          <span>✦</span>
        </template>
      </span>
    </div>
  </div>
</template>

<style scoped>
.marquee {
  margin-inline: -20px;
  overflow: hidden;
  background: var(--band);
  border-block: 2px solid var(--line);
  transform: rotate(-1.2deg);
}

.marquee__track {
  display: flex;
  width: max-content;
  padding-block: 14px;
  color: #ffffff;
  font-family: var(--font-display);
  font-weight: 800;
  font-size: clamp(16px, 1.5vw, 20px);
  white-space: nowrap;
  animation: marquee 30s linear infinite;
}

.marquee__group {
  display: flex;
  gap: 14px;
  padding-right: 14px;
}
</style>
