<script setup lang="ts">
import { computed, useTemplateRef } from 'vue'
import AppFooter from '@/components/layout/AppFooter.vue'
import AppHeader from '@/components/layout/AppHeader.vue'
import BackToTop from '@/components/layout/BackToTop.vue'
import AboutSection from '@/components/sections/AboutSection.vue'
import ContactSection from '@/components/sections/ContactSection.vue'
import ExperienceSection from '@/components/sections/ExperienceSection.vue'
import HeroSection from '@/components/sections/HeroSection.vue'
import ProjectsSection from '@/components/sections/ProjectsSection.vue'
import SkillsSection from '@/components/sections/SkillsSection.vue'
import TechMarquee from '@/components/ui/TechMarquee.vue'
import { useScrolledPast } from '@/composables/useScrolledPast'
import { marquee } from '@/data/skills'

// El botón "volver arriba" aparece cuando el hero ya quedó atrás.
const hero = useTemplateRef<InstanceType<typeof HeroSection>>('hero')
const heroEl = computed(() => (hero.value?.$el as Element | undefined) ?? null)
const showBackToTop = useScrolledPast(heroEl)
</script>

<template>
  <div class="app">
    <a class="skip-link" href="#contenido">Saltar al contenido</a>
    <AppHeader />
    <main id="contenido" tabindex="-1">
      <HeroSection ref="hero" />
      <TechMarquee :items="marquee" />
      <AboutSection />
      <ExperienceSection />
      <ProjectsSection />
      <SkillsSection />
      <ContactSection />
    </main>
    <AppFooter />
    <BackToTop :visible="showBackToTop" />
  </div>
</template>

<style scoped>
.app {
  /* la cinta inclinada y los stickers sobresalen: que no generen scroll horizontal */
  overflow-x: clip;
}

main:focus {
  outline: none;
}
</style>
