<script setup lang="ts">
/**
 * Selected Work (spec §2.3, §1.5).
 *
 * Deliberately unequal weight: the flagship project takes a full-width row,
 * the two earlier ones share a row as compact blocks. The three must never
 * read as identical cards — that is the layout decision the whole brief
 * argued against.
 */
import SectionShell from "./SectionShell.vue";
import ProjectStory from "./ProjectStory.vue";
import { projects } from "../data/projects";

const featured = projects.filter((p) => p.featured);
const rest = projects.filter((p) => !p.featured);
</script>

<template>
  <SectionShell
    id="selected-work"
    index="01"
    label="Selected Work"
    title="作品"
  >
    <div class="work">
      <ProjectStory
        v-for="project in featured"
        :key="project.id"
        :project="project"
        variant="feature"
        class="work__feature"
      />

      <div class="work__pair">
        <ProjectStory
          v-for="project in rest"
          :key="project.id"
          :project="project"
          variant="compact"
        />
      </div>
    </div>
  </SectionShell>
</template>

<style scoped>
.work {
  display: flex;
  flex-direction: column;
}

.work__feature {
  padding-bottom: var(--space-7);
  border-bottom: 1px solid var(--rule);
}

.work__pair {
  display: grid;
  gap: var(--space-6);
  padding-top: var(--space-7);
}

@media (min-width: 1024px) {
  .work__pair {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: var(--space-8);
  }
}
</style>
