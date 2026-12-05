<script setup lang="ts">
import { computed } from 'vue'
import { parseBold } from '@/utils/richText'

/** Muestra un texto convirtiendo **así** en negrita. */
const props = defineProps<{ text: string }>()
const segments = computed(() => parseBold(props.text))
</script>

<template>
  <span>
    <template v-for="(segment, i) in segments" :key="i">
      <strong v-if="segment.bold">{{ segment.text }}</strong>
      <template v-else>{{ segment.text }}</template>
    </template>
  </span>
</template>
