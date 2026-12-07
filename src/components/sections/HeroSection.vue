<script setup lang="ts">
import { computed } from 'vue'
import BaseIcon from '@/components/ui/BaseIcon.vue'
import MascotReveal from '@/components/ui/MascotReveal.vue'
import RoleSwitch from '@/components/ui/RoleSwitch.vue'
import { useContent } from '@/composables/useContent'
import { useRole } from '@/composables/useRole'

const { role } = useRole()
const { profile, ui } = useContent()
const current = computed(() => profile.value.roles[role.value])
</script>

<template>
  <section class="hero container" aria-labelledby="hero-title">
    <div class="hero__text">
      <h1 id="hero-title" class="hero__title">
        {{ profile.firstName }} <span class="hero__accent">{{ profile.lastName }}</span>
      </h1>

      <RoleSwitch size="lg" :label="ui.hero.chooseProfile" />

      <Transition name="fade" mode="out-in">
        <p :key="role" class="hero__tagline">{{ current.tagline }}</p>
      </Transition>

      <ul class="hero__facts">
        <li><BaseIcon name="pin" :size="18" class="hero__fact-icon" />{{ profile.location }}</li>
        <li>
          <BaseIcon name="briefcase" :size="18" class="hero__fact-icon" />{{ profile.availability }}
        </li>
        <li>
          <BaseIcon name="cap" :size="18" class="hero__fact-icon" />{{ profile.educationShort }}
        </li>
      </ul>

      <div class="hero__ctas">
        <a href="#experiencia" class="btn btn--primary">
          {{ ui.hero.seeExperience }}
          <BaseIcon name="arrowRight" :size="18" :stroke-width="2.5" />
        </a>
        <a :href="current.cv" class="btn btn--surface" download>
          <BaseIcon name="download" :size="18" :stroke-width="2.5" />
          {{ ui.hero.downloadCv }}
        </a>
      </div>
    </div>

    <div class="hero__visual">
      <MascotReveal variant="card" />
      <p class="hero__hint">
        <span class="hint-hover">✦ {{ ui.hero.hintHover }} ✦</span>
        <span class="hint-touch">✦ {{ ui.hero.hintTouch }} ✦</span>
      </p>
    </div>
  </section>
</template>

<style scoped>
.hero {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 56px;
  padding-block: clamp(16px, 4vw, 40px) clamp(48px, 7vw, 80px);
}

.hero__text {
  display: flex;
  flex: 1 1 520px;
  flex-direction: column;
  gap: 22px;
  min-width: 0;
}

.hero__title {
  font-family: var(--font-display);
  font-weight: 800;
  font-size: clamp(44px, 7vw, 86px);
  line-height: 1.02;
  letter-spacing: -0.02em;
}

.hero__accent {
  color: var(--accent-text);
  text-shadow: var(--text-glow);
}

.hero__tagline {
  max-width: 580px;
  color: var(--muted);
  font-size: clamp(17px, 1.5vw, 20px);
  line-height: 1.55;
}

.hero__facts {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  font-size: 15px;
  font-weight: 700;
}

.hero__facts li {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 7px 12px;
  background: var(--surface);
  border: 2px solid var(--chip-line);
  border-radius: var(--radius-sm);
}

.hero__fact-icon {
  flex: none;
  color: var(--accent-text);
}

.hero__ctas {
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
  margin-top: 6px;
}

.hero__visual {
  display: flex;
  flex: 1 1 380px;
  flex-direction: column;
  align-items: center;
  gap: 32px;
  min-width: 0;
  /* margen para que los stickers que sobresalen de la tarjeta no se corten en el celular */
  padding: 24px 28px 8px;
}

.hero__hint {
  color: var(--muted);
  font-size: 14px;
  font-weight: 700;
  text-align: center;
}
</style>
