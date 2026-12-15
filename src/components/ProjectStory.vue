<script setup lang="ts">
/**
 * Project story block.
 *
 * Two layouts, one component:
 *   feature — full-width: meta rail beside the narrative column + multi-figure grid
 *   compact — half-width: meta information above the narrative, no card frame
 */
import MetaRail from "./MetaRail.vue";
import FactList from "./FactList.vue";
import AppFigure from "./AppFigure.vue";
import { RouterLink } from "vue-router";
import type { Project } from "../data/types";

const props = withDefaults(
  defineProps<{ project: Project; variant?: "feature" | "compact" }>(),
  { variant: "compact" },
);

const hasCaseStudy = props.project.id === "sts2-penance";
const caseStudyHref = `/work/${props.project.id}`;
</script>

<template>
  <article class="story" :class="`story--${variant}`">
    <div class="story__aside">
      <MetaRail :project="project" />
    </div>

    <div class="story__main">
      <div class="story__header">
        <h3 class="story__title">
          {{ project.character }}
          <span class="story__sep" aria-hidden="true">·</span>
          <span class="story__game">{{ project.game }}</span>
        </h3>
        <p v-if="project.traction" class="story__traction u-mono">
          {{ project.traction }}
        </p>
      </div>

      <p class="story__summary">{{ project.summary }}</p>

      <FactList class="story__facts" :facts="project.facts" />

      <ul class="story__highlights" role="list">
        <li v-for="item in project.highlights" :key="item.lead" class="story__item">
          <span class="story__lead">{{ item.lead }}</span>
          <span class="story__body">{{ item.body }}</span>
        </li>
      </ul>

      <div
        v-if="project.figures?.length"
        class="story__figures"
        :class="{ 'story__figures--multi': project.figures.length > 1 }"
      >
        <AppFigure
          v-for="fig in project.figures"
          :key="fig.src"
          :figure="fig"
        />
      </div>

      <div v-if="variant === 'feature' && hasCaseStudy" class="story__cta">
        <RouterLink class="cta" :to="caseStudyHref">
          完整架构案例<span aria-hidden="true"> →</span>
        </RouterLink>
      </div>
    </div>
  </article>
</template>

<style scoped>
.story {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: var(--space-5);
}

.story__header {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: var(--space-2) var(--space-4);
}

.story__title {
  font-family: var(--font-serif);
  font-size: var(--fs-h3);
  font-weight: 600;
  line-height: 1.4;
  color: var(--ink);
}

.story__traction {
  display: inline-block;
  padding: 2px var(--space-3);
  border: 1px solid color-mix(in srgb, var(--bronze) 40%, transparent);
  border-radius: var(--radius-1);
  background: var(--bronze-wash);
  color: var(--bronze);
  font-size: var(--fs-tiny);
}

.story__sep {
  color: var(--rule-strong);
  margin-inline: 0.2em;
}

.story__game {
  color: var(--ink-muted);
  font-weight: 400;
}

.story__summary {
  margin-top: var(--space-3);
  max-width: var(--measure);
  color: var(--ink-muted);
  font-size: var(--fs-small);
}

.story__facts {
  margin-top: var(--space-4);
}

.story__highlights {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
  margin-top: var(--space-4);
  padding: 0;
  max-width: 42em;
}

.story__item {
  display: block;
  font-size: var(--fs-small);
  line-height: 1.7;
}

.story__lead {
  color: var(--ink);
  font-weight: 600;
  margin-right: 0.55em;
}

.story__body {
  color: var(--ink-muted);
}

@media (min-width: 1024px) {
  .story--feature {
    grid-template-columns: 220px minmax(0, 1fr);
    gap: 0;
  }

  .story--feature .story__aside {
    padding-right: var(--space-6);
    border-right: 1px solid var(--rule);
  }

  .story--feature .story__main {
    padding-left: var(--space-6);
  }
}

.story--compact {
  padding-top: var(--space-5);
  border-top: 1px solid var(--rule-strong);
}

@media (max-width: 1023px) {
  .story--compact + .story--compact {
    margin-top: var(--space-6);
  }
}

.story__figures {
  display: grid;
  gap: var(--space-5);
  margin-top: var(--space-6);
}

@media (min-width: 768px) {
  .story__figures--multi {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

.story__cta {
  margin-top: var(--space-6);
}

.cta {
  display: inline-block;
  padding: var(--space-2) var(--space-5);
  border: 1px solid var(--seal);
  border-radius: var(--radius-1);
  color: var(--seal);
  font-family: var(--font-mono);
  font-size: var(--fs-mono);
  box-shadow: var(--shadow-press);
  transition: background-color 160ms var(--ease), color 160ms var(--ease),
    border-color 160ms var(--ease), box-shadow 160ms var(--ease);
}

.cta:hover {
  background: var(--seal);
  border-color: var(--seal-deep);
  color: var(--paper-raised);
  box-shadow: 0 1px 3px rgba(143, 22, 22, 0.28);
}
</style>
