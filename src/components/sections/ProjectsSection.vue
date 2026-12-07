<script setup lang="ts">
import BaseIcon from '@/components/ui/BaseIcon.vue'
import SectionHeading from '@/components/ui/SectionHeading.vue'
import StickerCard from '@/components/ui/StickerCard.vue'
import { useContent } from '@/composables/useContent'

const { profile, projects, ui } = useContent()
</script>

<template>
  <section id="destacados" class="section container" aria-labelledby="destacados-title">
    <SectionHeading
      index="03"
      :kicker="ui.sections.projects.kicker"
      :title="ui.sections.projects.title"
      heading-id="destacados-title"
    />

    <ul class="projects">
      <li v-for="project in projects" :key="project.id" class="projects__item">
        <StickerCard :tone="project.tone" pad="md" class="project">
          <div class="project__top">
            <span class="project__icon" :class="`project__icon--${project.tone}`">
              <BaseIcon :name="project.icon" :size="26" />
            </span>
            <span class="project__company" :class="`project__company--${project.tone}`">
              {{ project.company }}
            </span>
          </div>
          <h3 class="project__title">{{ project.title }}</h3>
          <p class="project__desc">{{ project.description }}</p>
        </StickerCard>
      </li>
    </ul>

    <a
      :href="profile.github"
      class="btn btn--surface projects__more"
      target="_blank"
      rel="noopener"
    >
      <BaseIcon name="code" :size="20" :stroke-width="2.5" class="projects__more-icon" />
      {{ ui.projects.more }}
    </a>
  </section>
</template>

<style scoped>
.projects {
  display: flex;
  flex-wrap: wrap;
  gap: 24px;
}

.projects__item {
  display: flex;
  flex: 1 1 460px;
  min-width: 0;
}

.project {
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 12px;
}

.project__top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
}

.project__icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 52px;
  height: 52px;
  background: var(--surface);
  border: 2px solid var(--line);
  border-radius: var(--radius-md);
}

.project__icon--pink {
  color: var(--kicker);
}

.project__icon--lav {
  color: var(--accent-text);
}

.project__company {
  font-weight: 800;
  font-size: 14px;
}

.project__company--pink {
  color: var(--pink-text);
}

.project__company--lav {
  color: var(--lav-text);
}

.project__title {
  font-family: var(--font-display);
  font-weight: 800;
  font-size: 22px;
}

.project__desc {
  font-size: 16px;
  line-height: 1.6;
}

.projects__more {
  margin-top: 28px;
  font-size: 16px;
}

.projects__more-icon {
  color: var(--accent-text);
}
</style>
