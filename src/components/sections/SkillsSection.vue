<script setup lang="ts">
import RoleSwitch from '@/components/ui/RoleSwitch.vue'
import SectionHeading from '@/components/ui/SectionHeading.vue'
import StickerCard from '@/components/ui/StickerCard.vue'
import TagChip from '@/components/ui/TagChip.vue'
import { useRole } from '@/composables/useRole'
import { skills } from '@/data/skills'

const { role } = useRole()
</script>

<template>
  <section id="skills" class="section container" aria-labelledby="skills-title">
    <SectionHeading index="04" kicker="Herramientas" title="Hard skills" heading-id="skills-title">
      <RoleSwitch size="sm" label="Perfil de skills" />
    </SectionHeading>

    <Transition name="fade" mode="out-in">
      <ul :key="role" class="skills">
        <li v-for="group in skills[role]" :key="group.name" class="skills__item">
          <StickerCard :tone="group.tone" pad="sm" class="skill">
            <h3 class="skill__name">{{ group.name }}</h3>
            <ul class="chip-list">
              <li v-for="item in group.items" :key="item">
                <TagChip tone="outline">{{ item }}</TagChip>
              </li>
            </ul>
          </StickerCard>
        </li>
      </ul>
    </Transition>
  </section>
</template>

<style scoped>
.skills {
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
}

.skills__item {
  display: flex;
  flex: 1 1 300px;
  min-width: 0;
}

.skill {
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 12px;
}

.skill__name {
  font-family: var(--font-display);
  font-weight: 800;
  font-size: 18px;
}
</style>
