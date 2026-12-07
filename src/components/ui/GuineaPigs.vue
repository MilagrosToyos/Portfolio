<script setup lang="ts">
import happyUrl from '@/assets/images/cobayas-happy.svg'
import laptopUrl from '@/assets/images/cobayas-laptop.svg'
import miniUrl from '@/assets/images/cobayas-mini.svg'

/**
 * Las cobayas, en estilo chibi (SVG original).
 * - mini: las dos caritas juntas, para el logo.
 * - laptop: asomadas detrás de la laptop, una guiña y la otra muerde la pantalla (hero).
 * - happy: la chiquita sentada sobre la cabeza de la grande, con corazones (contacto).
 * Los colores son fijos a propósito: quedan igual de lindas en claro y en oscuro.
 * Son decorativas: el texto alternativo va vacío.
 */
const props = withDefaults(defineProps<{ variant?: 'mini' | 'laptop' | 'happy' }>(), {
  variant: 'laptop',
})

const sources = { mini: miniUrl, laptop: laptopUrl, happy: happyUrl }
</script>

<template>
  <img :src="sources[props.variant]" alt="" decoding="async" draggable="false" />
</template>
