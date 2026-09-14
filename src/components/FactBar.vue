<script setup lang="ts">
/**
 * Fact bar (spec §2.2).
 *
 * Takes over the visual weight a hero image would normally carry, which is
 * why the no-screenshot hero still reads as a composition rather than a gap.
 * Four columns on desktop, 2×2 on mobile.
 */
import type { Fact } from "../data/types";

defineProps<{ facts: Fact[] }>();
</script>

<template>
  <dl class="factbar" :style="{ '--cols': facts.length }">
    <div v-for="fact in facts" :key="fact.label" class="factbar__cell">
      <dt class="factbar__label">{{ fact.label }}</dt>
      <dd class="factbar__value">{{ fact.value }}</dd>
    </div>
  </dl>
</template>

<style scoped>
.factbar {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  border-top: 1px solid var(--rule-strong);
}

.factbar__cell {
  padding: var(--space-4) 0;
  border-bottom: 1px solid var(--rule);
}

.factbar__label {
  font-family: var(--font-body);
  font-size: var(--fs-small);
  line-height: 1.5;
  color: var(--ink-muted);
}

.factbar__value {
  margin: 0;
  font-family: var(--font-serif);
  font-size: 30px;
  line-height: 1.2;
  font-weight: 600;
  color: var(--seal);
  /* Keep mono-set digits from touching the CJK label beside them. */
  letter-spacing: 0.02em;
  font-variant-numeric: lining-nums tabular-nums;
}

@media (min-width: 640px) {
  .factbar {
    grid-template-columns: repeat(var(--cols), minmax(0, 1fr));
    column-gap: var(--space-5);
  }
}

@media (min-width: 640px) and (max-width: 1023px) {
  .factbar {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
</style>
