<script setup lang="ts">
import SectionHeading from '@/components/ui/SectionHeading.vue'
import StickerCard from '@/components/ui/StickerCard.vue'
import TagChip from '@/components/ui/TagChip.vue'
import { useContent } from '@/composables/useContent'
import { useRole } from '@/composables/useRole'

const { role } = useRole()
const { profile, ui } = useContent()
</script>

<template>
  <section id="sobre-mi" class="section container" aria-labelledby="sobre-mi-title">
    <SectionHeading
      index="01"
      :kicker="ui.sections.about.kicker"
      :title="ui.sections.about.title"
      heading-id="sobre-mi-title"
    />

    <div class="about">
      <StickerCard class="about__main">
        <Transition name="fade" mode="out-in">
          <p :key="role" class="about__text">{{ profile.roles[role].about }}</p>
        </Transition>

        <div class="about__soft">
          <h3 class="about__soft-title">{{ ui.about.softSkills }}</h3>
          <ul class="chip-list">
            <li v-for="(skill, i) in profile.softSkills" :key="skill">
              <TagChip shape="pill" :tone="i % 2 === 0 ? 'pink' : 'lav'">{{ skill }}</TagChip>
            </li>
          </ul>
        </div>
      </StickerCard>

      <div class="about__side">
        <StickerCard tone="pink" pad="md" class="about__card">
          <h3 class="about__label about__label--pink">{{ ui.about.education }}</h3>
          <p class="about__degree">{{ profile.education.degree }}</p>
          <p>{{ profile.education.institution }}</p>
          <p class="about__badge">{{ profile.education.period }}</p>
        </StickerCard>

        <StickerCard tone="lav" pad="md" class="about__card">
          <h3 class="about__label about__label--lav">{{ ui.about.languages }}</h3>
          <dl class="about__langs">
            <div v-for="lang in profile.languages" :key="lang.name" class="about__lang">
              <dt>{{ lang.name }}</dt>
              <dd>{{ lang.level }}</dd>
            </div>
          </dl>
          <p class="about__note">{{ profile.languageNote }}</p>
        </StickerCard>
      </div>
    </div>
  </section>
</template>

<style scoped>
.about {
  display: flex;
  flex-wrap: wrap;
  align-items: stretch;
  gap: 24px;
}

.about__main {
  display: flex;
  flex: 1 1 560px;
  flex-direction: column;
  gap: 22px;
}

.about__text {
  font-size: clamp(16px, 1.4vw, 18px);
  line-height: 1.7;
}

.about__soft {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.about__soft-title {
  font-family: var(--font-display);
  font-weight: 800;
  font-size: 16px;
  color: var(--accent-text);
}

.about__side {
  display: flex;
  flex: 1 1 320px;
  flex-direction: column;
  gap: 24px;
  min-width: 0;
}

.about__card {
  display: flex;
  flex-direction: column;
  gap: 8px;
  font-size: 16px;
  line-height: 1.5;
}

.about__label {
  font-family: var(--font-display);
  font-weight: 800;
  font-size: 14px;
  letter-spacing: 0.06em;
  text-transform: uppercase;
}

.about__label--pink {
  color: var(--pink-text);
}

.about__label--lav {
  color: var(--lav-text);
}

.about__degree {
  font-family: var(--font-display);
  font-weight: 800;
  font-size: 20px;
  line-height: 1.3;
}

.about__badge {
  align-self: flex-start;
  margin-top: 4px;
  padding: 4px 12px;
  background: var(--surface);
  border: 2px solid var(--line);
  border-radius: var(--radius-pill);
  font-weight: 800;
  font-size: 14px;
}

.about__langs {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.about__lang {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  font-size: 17px;
}

.about__lang dt {
  font-weight: 800;
}

.about__note {
  color: var(--cert);
  font-size: 14px;
}
</style>
