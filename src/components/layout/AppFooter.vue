<script setup lang="ts">
import { useContent } from '@/composables/useContent'

const { profile, ui } = useContent()

const year = new Date().getFullYear()
</script>

<template>
  <footer class="footer container">
    <p>{{ ui.footer.madeWith }} {{ profile.firstName }} {{ profile.lastName }}</p>
    <p>Mimit productions © {{ year }}</p>
  </footer>
</template>

<style scoped>
.footer {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 12px;
  padding-block: 8px 40px;
  color: var(--muted);
  font-size: 14px;
  font-weight: 700;
}
</style>
