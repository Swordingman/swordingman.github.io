<script setup lang="ts">
/**
 * Selected Work — Slay the Spire 1 & 2 published character Mods.
 *
 * The two STS2 works take full-width feature rows; the two STS1 works share
 * a compact two-column row below.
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
    title="角色 Mod 作品"
    intro="四款已公开发布的《杀戮尖塔》系列独立角色 Mod，累计超过 30,000+ 订阅与 88%–94% 好评。涵盖战斗机制设计、数值与多流派构筑、自定义 UI、联机同步与跨版本工程架构。"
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

.work__feature + .work__feature {
  padding-top: var(--space-7);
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
