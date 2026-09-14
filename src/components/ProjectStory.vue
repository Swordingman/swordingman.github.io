<script setup lang="ts">
/**
 * Project story block (spec §2.3).
 *
 * Two layouts, one component:
 *   feature — full-width: meta rail beside the narrative column
 *   compact — half-width: meta information above the narrative, no card frame
 *
 * Deliberately no card border and no shadow. Compact blocks are separated by
 * a single top rule, so the three projects never read as an equal-weight
 * wall of tiles.
 *
 * The "完整案例" call-to-action targets /work/sts2-penance, which is not part
 * of this slice. Rather than emitting a link that 404s, it renders as a
 * disabled control until the route exists (spec §8.2).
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

/** Only STS2 Penance has a deep page; others have no link to give. */
const hasCaseStudy = props.project.id === "sts2-penance";
const caseStudyHref = `/work/${props.project.id}`;
</script>

<template>
  <article class="story" :class="`story--${variant}`">
    <div class="story__aside">
      <MetaRail :project="project" />
    </div>

    <div class="story__main">
      <h3 class="story__title">
        {{ project.character }}
        <span class="story__sep" aria-hidden="true">·</span>
        <span class="story__game">{{ project.game }}</span>
      </h3>

      <p class="story__summary">{{ project.summary }}</p>

      <FactList :facts="project.facts" />

      <ul class="story__highlights" role="list">
        <li v-for="item in project.highlights" :key="item.lead" class="story__item">
          <span class="story__lead">{{ item.lead }}</span>
          <span class="story__body">{{ item.body }}</span>
        </li>
      </ul>

      <div v-if="project.figures?.length" class="story__figures">
        <AppFigure
          v-for="fig in project.figures"
          :key="fig.src"
          :figure="fig"
        />
      </div>

      <div v-if="variant === 'feature' && hasCaseStudy" class="story__cta">
        <RouterLink class="cta" :to="caseStudyHref">
          完整案例<span aria-hidden="true"> →</span>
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

.story__title {
  font-family: var(--font-serif);
  font-size: var(--fs-h3);
  font-weight: 600;
  line-height: 1.4;
  color: var(--ink);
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

.story__highlights {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
  margin-top: var(--space-4);
  padding: 0;
  max-width: var(--measure);
}

.story__item {
  display: flex;
  flex-wrap: wrap;
  gap: 0 0.5em;
  font-size: var(--fs-small);
}

.story__lead {
  color: var(--ink);
  font-weight: 600;
}

.story__body {
  color: var(--ink-muted);
}

/* --- Feature variant: rail beside narrative, divided by a hairline ------- */
@media (min-width: 1024px) {
  .story--feature {
    grid-template-columns: 200px minmax(0, 1fr);
    gap: 0;
  }

  .story--feature .story__aside {
    padding-right: var(--space-6);
    border-right: 1px solid var(--rule);
  }

  .story--feature .story__main {
    padding-left: var(--space-6);
    max-width: 720px;
  }
}

/* --- Compact variant ---------------------------------------------------- */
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

/* --- CTA ---------------------------------------------------------------- */
.story__cta {
  margin-top: var(--space-6);
}

/* Minimal outline with a faint pressed edge; on hover it takes ink, like a
   stamp coming down on the page. */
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
