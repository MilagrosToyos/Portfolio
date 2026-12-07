<script setup lang="ts">
import { ref } from 'vue'
import GuineaPigs from './GuineaPigs.vue'
import SparkleIcon from './SparkleIcon.vue'
import { useContent } from '@/composables/useContent'
import avatarUrl from '@/assets/images/mili-avatar.jpg'

/**
 * Las cobayas que se transforman en mi personaje.
 * En la tarjeta del inicio, al aparecer mi personaje aparece también el globito "¡Hola! Soy …".
 * Con mouse: al pasar el cursor. En pantallas táctiles (o con teclado): al tocar/activar.
 */
withDefaults(defineProps<{ variant?: 'card' | 'plain' }>(), { variant: 'card' })

const revealed = ref(false)
const { profile, ui } = useContent()
</script>

<template>
  <button
    type="button"
    class="mascot"
    :class="[`mascot--${variant}`, { 'is-on': revealed }]"
    :aria-pressed="revealed"
    :aria-label="ui.mascot.reveal"
    @click="revealed = !revealed"
  >
    <span class="mascot__pets">
      <GuineaPigs class="floaty" :variant="variant === 'card' ? 'laptop' : 'happy'" />
    </span>

    <span class="mascot__me">
      <img :src="avatarUrl" alt="" width="720" height="720" decoding="async" />
    </span>

    <template v-if="variant === 'card'">
      <SparkleIcon class="mascot__burst mascot__burst--1" :size="34" tone="a" />
      <SparkleIcon class="mascot__burst mascot__burst--2" :size="22" tone="b" />
      <SparkleIcon class="mascot__burst mascot__burst--3" :size="18" tone="white" />

      <span class="mascot__hello">{{ ui.mascot.greeting }} {{ profile.nickname }}</span>

      <span class="mascot__chip mascot__chip--1">Python</span>
      <span class="mascot__chip mascot__chip--2">Vue · React</span>
      <span class="mascot__chip mascot__chip--3">SQL · ETL</span>

      <SparkleIcon class="tw mascot__twinkle--1" :size="30" tone="a" />
      <SparkleIcon class="tw mascot__twinkle--2" :size="18" tone="b" />
    </template>

    <template v-else>
      <SparkleIcon class="mascot__burst mascot__burst--4" :size="28" tone="white" />
      <SparkleIcon class="mascot__burst mascot__burst--5" :size="18" tone="white" />
    </template>
  </button>
</template>

<style scoped>
.mascot {
  position: relative;
  display: block;
  flex: none;
  padding: 0;
  border: 0;
  background: transparent;
  color: var(--ink);
  cursor: pointer;
}

.mascot:focus-visible {
  outline-offset: 8px;
}

.mascot--card {
  width: min(100%, 460px);
  aspect-ratio: 1 / 1;
  background-color: var(--lav);
  background-image: radial-gradient(var(--dot) 1.3px, transparent 1.3px);
  background-size: 22px 22px;
  border: 2px solid var(--line);
  border-radius: 40px;
  box-shadow: 10px 10px 0 var(--shadow);
}

.mascot--plain {
  width: 220px;
  height: 220px;
}

/* --- cobayas --- */
.mascot__pets {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  transition:
    transform 0.5s var(--ease-bounce),
    opacity 0.3s ease;
}

.mascot--card .mascot__pets img {
  width: 84%;
}

.mascot--plain .mascot__pets img {
  width: 100%;
}

/* --- mi personaje --- */
.mascot__me {
  position: absolute;
  inset: 12%;
  overflow: hidden;
  background: var(--surface);
  border: 3px solid var(--line);
  border-radius: 50%;
  box-shadow: 6px 6px 0 var(--avatar-shadow);
  opacity: 0;
  transform: scale(0.3) rotate(-15deg);
  transition:
    transform 0.55s var(--ease-bounce),
    opacity 0.3s ease;
}

.mascot--plain .mascot__me {
  inset: 6%;
  box-shadow: 6px 6px 0 var(--c-shadow);
}

.mascot__me img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

/* --- brillitos que aparecen con la transformación --- */
.mascot__burst {
  position: absolute;
  opacity: 0;
  transform: scale(0.3);
  transition:
    transform 0.5s var(--ease-bounce) 0.1s,
    opacity 0.3s ease 0.1s;
}

.mascot__burst--1 {
  top: 30%;
  right: 5%;
}

.mascot__burst--2 {
  right: 8%;
  bottom: 12%;
}

.mascot__burst--3 {
  top: 46%;
  left: 4%;
}

.mascot__burst--4 {
  top: 0;
  right: 4px;
}

.mascot__burst--5 {
  bottom: 10px;
  left: 0;
}

/* --- globito de diálogo: solo se ve cuando aparece mi personaje --- */
/* arriba a la derecha, saliendo de la tarjeta: espejo del sticker "Vue · React" */
.mascot__hello {
  position: absolute;
  top: -20px;
  right: -14px;
  z-index: 1;
  padding: 8px 16px;
  background: var(--surface);
  border: 2px solid var(--line);
  border-radius: 18px;
  box-shadow: 3px 3px 0 var(--shadow);
  font-family: var(--font-display);
  font-weight: 800;
  font-size: clamp(15px, 4vw, 17px);
  white-space: nowrap;
  opacity: 0;
  transform: rotate(5deg) scale(0.4);
  transform-origin: 20% 100%;
  transition:
    transform 0.5s var(--ease-bounce) 0.15s,
    opacity 0.25s ease 0.15s;
  pointer-events: none;
}

/* colita del globito, apuntando hacia mi personaje */
.mascot__hello::after {
  content: '';
  position: absolute;
  bottom: -8px;
  left: 24px;
  width: 12px;
  height: 12px;
  background: var(--surface);
  border-right: 2px solid var(--line);
  border-bottom: 2px solid var(--line);
  transform: rotate(45deg);
}

/* --- stickers --- */
.mascot__chip {
  position: absolute;
  padding: 7px 14px;
  border: 2px solid var(--line);
  border-radius: var(--radius-sm);
  font-weight: 800;
  font-size: 15px;
}

.mascot__chip--1 {
  bottom: 64px;
  left: -22px;
  background: var(--pink);
  transform: rotate(-8deg);
}

/* arriba a la izquierda, para no taparles la cara a las cobayas */
.mascot__chip--2 {
  top: 22px;
  left: -14px;
  background: var(--surface);
  transform: rotate(-6deg);
}

.mascot__chip--3 {
  right: 36px;
  bottom: -16px;
  background: var(--lilac);
  transform: rotate(-4deg);
}

.mascot__twinkle--1 {
  position: absolute;
  top: 26px;
  right: 34px;
}

.mascot__twinkle--2 {
  position: absolute;
  top: 74px;
  right: 22px;
  animation-delay: 0.8s;
}

/* --- estado "transformada": por clic/toque, o por hover si hay mouse --- */
.is-on .mascot__pets {
  opacity: 0;
  transform: scale(0.2) rotate(40deg);
}

.is-on .mascot__me,
.is-on .mascot__burst {
  opacity: 1;
  transform: none;
}

.is-on .mascot__hello {
  opacity: 1;
  transform: rotate(5deg);
}

@media (hover: hover) {
  .mascot:hover .mascot__pets {
    opacity: 0;
    transform: scale(0.2) rotate(40deg);
  }

  .mascot:hover .mascot__me,
  .mascot:hover .mascot__burst {
    opacity: 1;
    transform: none;
  }

  .mascot:hover .mascot__hello {
    opacity: 1;
    transform: rotate(5deg);
  }
}
</style>
