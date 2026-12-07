<script setup lang="ts">
import { useContent } from '@/composables/useContent'
import { useLocale } from '@/composables/useLocale'

const { locale, locales, setLocale } = useLocale()
const { ui } = useContent()

/** Cada idioma se nombra en su propio idioma, como se acostumbra en los selectores. */
const names = { es: 'Español', en: 'English' } as const
</script>

<template>
  <div class="lang-switch" role="group" :aria-label="ui.language.label">
    <button
      v-for="option in locales"
      :key="option"
      type="button"
      class="lang-switch__btn"
      :class="{ 'is-active': locale === option }"
      :aria-pressed="locale === option"
      :aria-label="names[option]"
      :title="names[option]"
      :lang="option"
      @click="setLocale(option)"
    >
      {{ option.toUpperCase() }}
    </button>
  </div>
</template>

<style scoped>
/* Mismo alto, borde y sombra que el botón del tema, partido en dos */
.lang-switch {
  display: inline-flex;
  flex: none;
  align-items: stretch;
  gap: 2px;
  height: 48px;
  padding: 4px;
  background: var(--surface);
  border: 2px solid var(--line);
  border-radius: 14px;
  box-shadow: 3px 3px 0 var(--shadow);
}

.lang-switch__btn {
  min-width: 38px;
  padding: 0 8px;
  border: 0;
  border-radius: 10px;
  background: transparent;
  color: var(--ink);
  font-family: var(--font-display);
  font-weight: 800;
  font-size: 14px;
  cursor: pointer;
  transition:
    background-color 0.2s ease,
    color 0.2s ease;
}

.lang-switch__btn:hover:not(.is-active) {
  background: var(--lav);
}

.lang-switch__btn.is-active {
  background: var(--primary);
  color: var(--on-primary);
}
</style>
