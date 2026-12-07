<script setup lang="ts">
import { computed, ref } from 'vue'
import BaseIcon from '@/components/ui/BaseIcon.vue'
import GuineaPigs from '@/components/ui/GuineaPigs.vue'
import LangSwitch from '@/components/ui/LangSwitch.vue'
import ThemeToggle from '@/components/ui/ThemeToggle.vue'
import { useContent } from '@/composables/useContent'

const { profile, ui } = useContent()

const links = computed(() => [
  { href: '#sobre-mi', label: ui.value.nav.about },
  { href: '#experiencia', label: ui.value.nav.experience },
  { href: '#destacados', label: ui.value.nav.projects },
  { href: '#skills', label: ui.value.nav.skills },
])

const menuOpen = ref(false)
const toggleMenu = () => (menuOpen.value = !menuOpen.value)
const closeMenu = () => (menuOpen.value = false)
</script>

<template>
  <header id="top" class="header" tabindex="-1" @keydown.esc="closeMenu">
    <a href="#top" class="header__logo">
      <GuineaPigs class="header__pets" variant="mini" />
      <span><span class="header__path">./</span>{{ profile.nickname }}</span>
    </a>

    <nav
      id="menu-principal"
      class="header__nav"
      :class="{ 'is-open': menuOpen }"
      :aria-label="ui.nav.label"
    >
      <a
        v-for="link in links"
        :key="link.href"
        :href="link.href"
        class="header__link"
        @click="closeMenu"
      >
        {{ link.label }}
      </a>
      <a href="#contacto" class="btn btn--primary btn--sm header__cta" @click="closeMenu">
        {{ ui.nav.contact }}
      </a>
      <!-- En celulares chicos el selector de idioma va adentro del menú, porque arriba no entra -->
      <LangSwitch class="header__lang header__lang--menu" />
    </nav>

    <div class="header__controls">
      <LangSwitch class="header__lang header__lang--bar" />
      <ThemeToggle />
      <button
        type="button"
        class="icon-btn header__burger"
        :aria-expanded="menuOpen"
        aria-controls="menu-principal"
        :aria-label="menuOpen ? ui.nav.close : ui.nav.open"
        @click="toggleMenu"
      >
        <BaseIcon :name="menuOpen ? 'close' : 'menu'" :size="24" :stroke-width="2.5" />
      </button>
    </div>
  </header>
</template>

<style scoped>
/* El menú va de borde a borde (con margen) y el contenido de abajo queda centrado, para que se lea cómodo. */
.header {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
  padding-block: 16px;
  padding-inline: var(--gutter-wide);
}

.header:focus {
  outline: none;
}

.header__logo {
  display: flex;
  align-items: center;
  gap: 10px;
  min-height: 48px;
  color: var(--ink);
  text-decoration: none;
  font-family: var(--font-display);
  font-weight: 800;
  font-size: 22px;
}

.header__logo:hover {
  color: var(--ink);
}

.header__pets {
  width: 62px;
  transition: transform 0.3s var(--ease-bounce);
}

.header__logo:hover .header__pets {
  transform: rotate(-8deg) scale(1.08);
}

/* el "./" de ruta de terminal, en el violeta de acento */
.header__path {
  color: var(--accent-text);
}

.header__nav {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 4px;
  margin-left: auto;
  font-size: 15px;
}

.header__link {
  padding: 10px 12px;
  border-radius: var(--radius-pill);
  color: var(--ink);
  font-weight: 700;
  text-decoration: none;
}

.header__link:hover {
  background: var(--lav);
  color: var(--ink);
}

.header__cta {
  margin-left: 6px;
}

.header__controls {
  display: flex;
  align-items: center;
  gap: 10px;
}

.header__burger {
  display: none;
}

.header .header__lang--menu {
  display: none;
}

/* Con el selector de idioma, los links ya no entran en una fila por debajo de ~900px */
@media (max-width: 900px) {
  .header__burger {
    display: inline-flex;
  }

  .header__controls {
    margin-left: auto;
  }

  .header__nav {
    display: none;
    order: 3;
    flex-direction: column;
    align-items: stretch;
    width: 100%;
    margin-left: 0;
    padding: 10px;
    background: var(--surface);
    border: 2px solid var(--line);
    border-radius: 20px;
    box-shadow: 4px 4px 0 var(--shadow);
  }

  .header__nav.is-open {
    display: flex;
  }

  .header__link {
    padding: 12px 14px;
    border-radius: var(--radius-sm);
  }

  .header__cta {
    justify-content: center;
    margin-left: 0;
  }
}

@media (max-width: 560px) {
  .header .header__lang--bar {
    display: none;
  }

  .header .header__lang--menu {
    display: inline-flex;
    align-self: center;
    margin-top: 6px;
  }
}

/* Celulares muy angostos (320px): logo un poco más chico para que todo entre en una fila */
@media (max-width: 340px) {
  .header__pets {
    width: 50px;
  }
}
</style>
