<script setup lang="ts">
/**
 * La gatita (SVG original).
 * - mini: solo la cabecita, para el logo.
 * - laptop: ojos abiertos y laptop con corazón (hero).
 * - happy: ojitos cerrados felices y un corazón (contacto).
 * Los colores son fijos a propósito: queda igual de linda en claro y en oscuro.
 */
withDefaults(defineProps<{ variant?: 'mini' | 'laptop' | 'happy' }>(), { variant: 'laptop' })
</script>

<template>
  <svg v-if="variant === 'mini'" viewBox="0 0 240 200" aria-hidden="true" focusable="false">
    <path
      d="M52 92 L66 26 Q70 18 78 24 L112 60 Z"
      fill="#FFFFFF"
      stroke="#2B1748"
      stroke-width="10"
      stroke-linejoin="round"
    />
    <path
      d="M188 92 L174 26 Q170 18 162 24 L128 60 Z"
      fill="#FFFFFF"
      stroke="#2B1748"
      stroke-width="10"
      stroke-linejoin="round"
    />
    <ellipse cx="120" cy="122" rx="92" ry="70" fill="#FFFFFF" stroke="#2B1748" stroke-width="10" />
    <ellipse cx="86" cy="118" rx="12" ry="15" fill="#2B1748" />
    <ellipse cx="154" cy="118" rx="12" ry="15" fill="#2B1748" />
    <ellipse cx="64" cy="146" rx="15" ry="9" fill="#FFB8D9" />
    <ellipse cx="176" cy="146" rx="15" ry="9" fill="#FFB8D9" />
  </svg>

  <svg v-else viewBox="0 0 240 220" aria-hidden="true" focusable="false">
    <!-- orejas -->
    <path
      d="M52 92 L66 26 Q70 18 78 24 L112 60 Z"
      fill="#FFFFFF"
      stroke="#2B1748"
      stroke-width="5"
      stroke-linejoin="round"
    />
    <path
      d="M188 92 L174 26 Q170 18 162 24 L128 60 Z"
      fill="#FFFFFF"
      stroke="#2B1748"
      stroke-width="5"
      stroke-linejoin="round"
    />
    <path d="M66 72 L71 40 L94 62 Z" fill="#FFB8D9" />
    <path d="M174 72 L169 40 L146 62 Z" fill="#FFB8D9" />
    <!-- cara -->
    <ellipse cx="120" cy="122" rx="92" ry="72" fill="#FFFFFF" stroke="#2B1748" stroke-width="5" />

    <template v-if="variant === 'laptop'">
      <ellipse cx="86" cy="116" rx="11" ry="14" fill="#2B1748" />
      <circle cx="90" cy="110" r="4" fill="#FFFFFF" />
      <ellipse cx="154" cy="116" rx="11" ry="14" fill="#2B1748" />
      <circle cx="158" cy="110" r="4" fill="#FFFFFF" />
      <ellipse cx="64" cy="142" rx="14" ry="8" fill="#FFB8D9" />
      <ellipse cx="176" cy="142" rx="14" ry="8" fill="#FFB8D9" />
      <path
        d="M108 136 q6 8 12 0 q6 8 12 0"
        fill="none"
        stroke="#2B1748"
        stroke-width="4"
        stroke-linecap="round"
      />
      <!-- laptop -->
      <rect
        x="70"
        y="166"
        width="100"
        height="46"
        rx="8"
        fill="#7A3FD1"
        stroke="#2B1748"
        stroke-width="5"
      />
      <path d="M120 199 l-9 -9 a5.5 5.5 0 0 1 9 -6 a5.5 5.5 0 0 1 9 6 z" fill="#FFD9EC" />
      <ellipse cx="76" cy="172" rx="14" ry="10" fill="#FFFFFF" stroke="#2B1748" stroke-width="4" />
      <ellipse cx="164" cy="172" rx="14" ry="10" fill="#FFFFFF" stroke="#2B1748" stroke-width="4" />
    </template>

    <template v-else>
      <path
        d="M76 118 q10 -12 20 0"
        fill="none"
        stroke="#2B1748"
        stroke-width="5"
        stroke-linecap="round"
      />
      <path
        d="M144 118 q10 -12 20 0"
        fill="none"
        stroke="#2B1748"
        stroke-width="5"
        stroke-linecap="round"
      />
      <ellipse cx="64" cy="140" rx="14" ry="8" fill="#FFB8D9" />
      <ellipse cx="176" cy="140" rx="14" ry="8" fill="#FFB8D9" />
      <path
        d="M108 134 q6 8 12 0 q6 8 12 0"
        fill="none"
        stroke="#2B1748"
        stroke-width="4"
        stroke-linecap="round"
      />
      <path
        d="M210 60 l-8 -8 a5 5 0 0 1 8 -5 a5 5 0 0 1 8 5 z"
        fill="#FFD9EC"
        stroke="#2B1748"
        stroke-width="2.5"
      />
    </template>
  </svg>
</template>
