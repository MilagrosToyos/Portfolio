<script setup lang="ts">
import { useContent } from '@/composables/useContent'
import { useRole } from '@/composables/useRole'

withDefaults(
  defineProps<{
    /** lg = nombres largos (hero); sm = nombres cortos (Skills). */
    size?: 'lg' | 'sm'
    label: string
  }>(),
  { size: 'lg' },
)

const { role, roles, setRole } = useRole()
const { profile } = useContent()
</script>

<template>
  <div class="role-switch" :class="`role-switch--${size}`" role="group" :aria-label="label">
    <button
      v-for="option in roles"
      :key="option"
      type="button"
      class="role-switch__btn"
      :class="{ 'is-active': role === option }"
      :aria-pressed="role === option"
      @click="setRole(option)"
    >
      {{ size === 'lg' ? profile.roles[option].title : profile.roles[option].short }}
    </button>
  </div>
</template>

<style scoped>
.role-switch {
  display: inline-flex;
  flex-wrap: wrap;
  gap: 4px;
  align-self: flex-start;
  background: var(--surface);
  border: 2px solid var(--line);
}

.role-switch--lg {
  padding: 5px;
  border-radius: 28px;
  box-shadow: 4px 4px 0 var(--shadow);
}

.role-switch--sm {
  padding: 4px;
  border-radius: 24px;
}

.role-switch__btn {
  min-height: 44px;
  padding: 10px 20px;
  border: 0;
  border-radius: var(--radius-pill);
  background: transparent;
  color: var(--ink);
  font-weight: 800;
  font-size: 16px;
  cursor: pointer;
  transition:
    background-color 0.2s ease,
    color 0.2s ease;
}

.role-switch--sm .role-switch__btn {
  padding: 8px 16px;
  font-size: 15px;
}

.role-switch__btn:hover:not(.is-active) {
  background: var(--lav);
}

.role-switch__btn.is-active {
  background: var(--primary);
  color: var(--on-primary);
}

@media (max-width: 520px) {
  .role-switch--lg {
    display: flex;
    align-self: stretch;
  }

  .role-switch--lg .role-switch__btn {
    flex: 1 1 auto;
  }
}
</style>
