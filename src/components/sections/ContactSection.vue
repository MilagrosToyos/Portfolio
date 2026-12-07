<script setup lang="ts">
import BaseIcon from '@/components/ui/BaseIcon.vue'
import MascotReveal from '@/components/ui/MascotReveal.vue'
import { useContent } from '@/composables/useContent'

const { profile, ui } = useContent()
</script>

<template>
  <section id="contacto" class="section container" aria-labelledby="contacto-title">
    <div class="contact">
      <div class="contact__text">
        <p class="contact__kicker">
          05 <span aria-hidden="true">✦</span> {{ ui.sections.contact.kicker }}
        </p>
        <h2 id="contacto-title" class="contact__title">{{ ui.sections.contact.title }}</h2>
        <p class="contact__blurb">{{ profile.contactBlurb }}</p>

        <div class="contact__buttons">
          <a :href="`mailto:${profile.email}`" class="btn btn--surface contact__email">
            <BaseIcon name="mail" :size="20" :stroke-width="2.2" class="contact__mail-icon" />
            {{ profile.email }}
          </a>
          <a :href="profile.linkedin" class="btn btn--pink" target="_blank" rel="noopener">
            <BaseIcon name="idCard" :size="20" :stroke-width="2.2" />
            LinkedIn
          </a>
          <a :href="profile.github" class="btn btn--lav" target="_blank" rel="noopener">
            <BaseIcon name="code" :size="20" :stroke-width="2.4" />
            GitHub
          </a>
        </div>

        <ul class="contact__cvs">
          <li>
            <a :href="profile.roles.fullstack.cv" download>
              <BaseIcon name="download" :size="18" :stroke-width="2.4" />
              {{ ui.contact.cvFullstack }}
            </a>
          </li>
          <li>
            <a :href="profile.roles.data.cv" download>
              <BaseIcon name="download" :size="18" :stroke-width="2.4" />
              {{ ui.contact.cvData }}
            </a>
          </li>
        </ul>
      </div>

      <div class="contact__mascot">
        <MascotReveal variant="plain" />
      </div>
    </div>
  </section>
</template>

<style scoped>
.section {
  padding-bottom: 56px;
}

.contact {
  /* Los botones de esta tarjeta violeta usan su propia sombra para que se lean bien */
  --btn-shadow: var(--c-shadow);

  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 36px;
  padding: clamp(24px, 5vw, 56px);
  background: var(--contact);
  color: #ffffff;
  border: 2px solid var(--line);
  border-radius: clamp(24px, 3vw, 36px);
  box-shadow: 10px 10px 0 var(--shadow);
}

.contact__text {
  display: flex;
  flex: 1 1 520px;
  flex-direction: column;
  gap: 16px;
  min-width: 0;
}

.contact__kicker {
  font-family: var(--font-display);
  font-weight: 700;
  font-size: 15px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--contact-kicker);
}

.contact__title {
  font-family: var(--font-display);
  font-weight: 800;
  font-size: clamp(34px, 5vw, 56px);
  line-height: 1.05;
}

.contact__blurb {
  max-width: 560px;
  font-size: clamp(16px, 1.4vw, 18px);
  line-height: 1.6;
}

.contact__buttons {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 8px;
}

.contact__buttons .btn {
  font-size: 16px;
}

.contact__email {
  overflow-wrap: anywhere;
}

.contact__mail-icon {
  flex: none;
  color: var(--accent-text);
}

.contact__cvs {
  display: flex;
  flex-wrap: wrap;
  gap: 6px 18px;
  margin-top: 6px;
  font-size: 15px;
  font-weight: 700;
}

.contact__cvs a {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-height: 44px;
  color: #ffffff;
}

.contact__cvs a:hover {
  color: var(--contact-kicker);
}

.contact__mascot {
  display: flex;
  flex: 1 1 220px;
  justify-content: center;
  min-width: 0;
}
</style>
