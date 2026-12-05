<script setup lang="ts">
import { profile } from '@/data/profile'

const year = new Date().getFullYear()
</script>

<template>
  <footer class="footer container">
    <p>Hecho con ♡ por {{ profile.firstName }} {{ profile.lastName }}</p>
    <p>Mimi productions © {{ year }}</p>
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
