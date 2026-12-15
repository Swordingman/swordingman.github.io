<script setup lang="ts">
/**
 * Meta rail (spec §1.2) — the site's signature layout device.
 *
 * A narrow column of index-card facts beside the narrative column. It is
 * what makes a project read as an archive entry rather than a card. On
 * mobile the vertical rule disappears and the rail folds into a wrapped row
 * of labels; no information is dropped.
 */
import StatusStamp from "./StatusStamp.vue";
import ExternalLink from "./ExternalLink.vue";
import type { Project } from "../data/types";

defineProps<{ project: Project }>();
</script>

<template>
  <div class="rail">
    <div class="rail__status">
      <StatusStamp :status="project.status" />
      <span class="rail__year">{{ project.year }}</span>
    </div>

    <dl class="rail__meta">
      <div v-for="row in project.meta" :key="row.label" class="rail__row">
        <dt class="rail__label">{{ row.label }}</dt>
        <dd class="rail__value">{{ row.value }}</dd>
      </div>
    </dl>

    <div class="rail__links">
      <ExternalLink :href="project.repo.href" :label="project.repo.label" />
      <ExternalLink
        v-for="ext in project.extraLinks"
        :key="ext.href"
        :href="ext.href"
        :label="ext.label"
      />
    </div>
  </div>
</template>

<style scoped>
.rail {
  display: flex;
  flex-direction: column;
  gap: var(--space-5);
}

.rail__status {
  display: flex;
  align-items: center;
  gap: var(--space-3);
}

.rail__year {
  font-family: var(--font-mono);
  font-size: var(--fs-tiny);
  color: var(--ink-faint);
}

.rail__meta {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
  margin: 0;
}

.rail__label {
  font-family: var(--font-mono);
  font-size: var(--fs-tiny);
  color: var(--ink-faint);
  margin-bottom: 2px;
}

.rail__value {
  margin: 0;
  font-family: var(--font-mono);
  font-size: var(--fs-mono);
  color: var(--ink-muted);
}

.rail__links {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
}

/* Mobile: fold the rail into a wrapped row of labels. */
@media (max-width: 1023px) {
  .rail {
    flex-direction: row;
    flex-wrap: wrap;
    align-items: flex-start;
    gap: var(--space-4) var(--space-6);
    padding-bottom: var(--space-4);
  }

  .rail__meta {
    flex-direction: row;
    flex-wrap: wrap;
    gap: var(--space-4) var(--space-6);
  }

  .rail__row {
    min-width: 0;
  }
}
</style>
