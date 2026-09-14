<script setup lang="ts">
/**
 * External link (spec §4.2).
 *
 * Mandatory contract: every off-site link carries a trailing arrow, opens in
 * a new tab, and sets rel="noopener noreferrer". There is no download
 * affordance anywhere on this site — none of these projects has a confirmed
 * public release URL, so no button may imply one.
 */
defineProps<{ href: string; label?: string }>();
</script>

<template>
  <a class="ext" :href="href" target="_blank" rel="noopener noreferrer">
    <span class="ext__label"><slot>{{ label }}</slot></span>
    <span class="ext__arrow" aria-hidden="true">↗</span>
    <span class="u-visually-hidden">（在新标签页打开）</span>
  </a>
</template>

<style scoped>
.ext {
  display: inline-flex;
  align-items: baseline;
  gap: 0.3em;
  font-family: var(--font-mono);
  font-size: var(--fs-mono);
  color: var(--ink-muted);
  text-decoration: underline;
  text-decoration-color: var(--rule-strong);
  text-underline-offset: 3px;
  transition: color 120ms ease, text-decoration-color 120ms ease;
}

.ext:hover {
  color: var(--seal);
  text-decoration-color: var(--seal);
}

.ext__arrow {
  font-size: 0.9em;
}
</style>
