<script setup lang="ts">
/**
 * Fact list — definition-list rendering of a project's verified numbers.
 * Two columns on desktop, stacked on mobile (spec §5.2).
 */
import type { Fact } from "../data/types";

defineProps<{ facts: Fact[] }>();
</script>

<template>
  <dl class="facts">
    <div v-for="fact in facts" :key="fact.label" class="facts__row">
      <dt class="facts__value">{{ fact.value }}</dt>
      <dd class="facts__label">{{ fact.label }}</dd>
    </div>
  </dl>
</template>

<style scoped>
.facts {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-3) var(--space-5);
  margin: 0;
}

.facts__row {
  display: flex;
  align-items: baseline;
  gap: 0.4em;
}

.facts__value {
  font-family: var(--font-serif);
  font-size: var(--fs-h3);
  font-weight: 600;
  color: var(--seal);
  font-variant-numeric: lining-nums tabular-nums;
}

.facts__label {
  margin: 0;
  font-family: var(--font-body);
  font-size: var(--fs-small);
  color: var(--ink-muted);
}
</style>
