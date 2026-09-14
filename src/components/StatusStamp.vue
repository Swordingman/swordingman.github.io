<script setup lang="ts">
/**
 * Status stamp (spec §1.4).
 *
 * Hard rule: the glyph AND the text are always rendered together. Colour
 * alone must never carry the meaning — a half-finished project may not be
 * made to look finished, and that guarantee has to survive greyscale
 * printing and colour-blind viewing.
 */
import type { ProjectStatus } from "../data/types";

const props = defineProps<{ status: ProjectStatus }>();

const TONE: Record<ProjectStatus, { glyph: string; text: string; cls: string }> = {
  done: { glyph: "●", text: "已完成", cls: "stamp--done" },
  "in-development": { glyph: "◐", text: "开发中", cls: "stamp--wip" },
};

const tone = TONE[props.status];
</script>

<template>
  <span class="stamp" :class="tone.cls">
    <span class="stamp__glyph" aria-hidden="true">{{ tone.glyph }}</span>
    <span class="stamp__text">{{ tone.text }}</span>
  </span>
</template>

<style scoped>
.stamp {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  padding: 3px var(--space-3);
  border: 1px solid currentColor;
  border-radius: var(--radius-1);
  font-family: var(--font-mono);
  font-size: var(--fs-tiny);
  line-height: 1.4;
  letter-spacing: 0.04em;
  white-space: nowrap;
  /* Faint tint of its own ink, like a stamp on paper. */
  background: color-mix(in srgb, currentColor 7%, transparent);
}

.stamp--done {
  color: var(--state-done);
}

.stamp--wip {
  color: var(--state-wip);
}

.stamp__glyph {
  font-size: 0.9em;
}
</style>
