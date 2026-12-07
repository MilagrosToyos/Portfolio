<script setup lang="ts">
import RichText from '@/components/ui/RichText.vue'
import SectionHeading from '@/components/ui/SectionHeading.vue'
import StickerCard from '@/components/ui/StickerCard.vue'
import TagChip from '@/components/ui/TagChip.vue'
import { useContent } from '@/composables/useContent'

const { experience, ui } = useContent()
</script>

<template>
  <section id="experiencia" class="section container" aria-labelledby="experiencia-title">
    <SectionHeading
      index="02"
      :kicker="ui.sections.experience.kicker"
      :title="ui.sections.experience.title"
      heading-id="experiencia-title"
    />

    <ol class="jobs">
      <li v-for="job in experience" :key="job.id">
        <StickerCard as="article" class="job">
          <div class="job__meta">
            <p v-if="job.current" class="job__now">
              <span class="job__dot" />{{ ui.experience.current }}
            </p>
            <p class="job__period">{{ job.period }}</p>
            <h3 class="job__company">{{ job.company }}</h3>
            <p class="job__desc">{{ job.description }}</p>
          </div>

          <div class="job__body">
            <p class="job__role">{{ job.role }}</p>
            <ul class="job__bullets">
              <li v-for="(bullet, i) in job.bullets" :key="i">
                <span
                  class="job__bullet"
                  :class="`job__bullet--${job.accent}`"
                  aria-hidden="true"
                />
                <RichText :text="bullet" />
              </li>
            </ul>
            <ul class="chip-list" :aria-label="ui.experience.technologies">
              <li v-for="tag in job.tags" :key="tag.label">
                <TagChip :tone="tag.tone">{{ tag.label }}</TagChip>
              </li>
            </ul>
          </div>
        </StickerCard>
      </li>
    </ol>
  </section>
</template>

<style scoped>
.jobs {
  display: flex;
  flex-direction: column;
  gap: 28px;
}

.job {
  display: flex;
  flex-wrap: wrap;
  gap: 28px;
}

.job__meta {
  display: flex;
  flex: 0 1 260px;
  flex-direction: column;
  gap: 10px;
  min-width: 0;
}

.job__now {
  display: inline-flex;
  align-self: flex-start;
  align-items: center;
  gap: 8px;
  padding: 5px 12px;
  background: var(--primary);
  color: var(--on-primary);
  border-radius: var(--radius-pill);
  font-weight: 800;
  font-size: 14px;
}

.job__dot {
  width: 8px;
  height: 8px;
  background: #ffd9ec;
  border-radius: 50%;
}

.job__period {
  color: var(--accent-text);
  font-weight: 800;
  font-size: 15px;
}

.job__company {
  font-family: var(--font-display);
  font-weight: 800;
  font-size: 30px;
  line-height: 1.1;
}

.job__desc {
  color: var(--muted);
  font-size: 15px;
  font-style: italic;
}

.job__body {
  display: flex;
  flex: 1 1 520px;
  flex-direction: column;
  gap: 16px;
  min-width: 0;
}

.job__role {
  font-family: var(--font-display);
  font-weight: 800;
  font-size: 24px;
}

.job__bullets {
  display: flex;
  flex-direction: column;
  gap: 10px;
  font-size: 16px;
  line-height: 1.6;
}

.job__bullets li {
  display: flex;
  gap: 12px;
}

.job__bullet {
  flex: none;
  width: 9px;
  height: 9px;
  margin-top: 9px;
  border-radius: 2px;
  transform: rotate(45deg);
}

.job__bullet--pink {
  background: var(--bullet-a);
}

.job__bullet--violet {
  background: var(--bullet-b);
}
</style>
