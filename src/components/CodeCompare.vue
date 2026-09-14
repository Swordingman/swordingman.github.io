<script setup lang="ts">
/**
 * CodeCompare (spec §2.4, §3.4, §4.3).
 *
 * The Evolution section's signature interaction: switch between the STS1 and
 * STS2 implementation of the same mechanic and read both side by side.
 *
 * Deliberately a segmented control, not a drag gesture — it is operable by
 * keyboard (arrow keys, Home/End), announced as a tablist, and loses its
 * movement under prefers-reduced-motion.
 */
import { computed, ref, useId } from "vue";
import type { Comparison } from "../data/evolution";
import CodeBlock from "./CodeBlock.vue";

const props = defineProps<{ items: Comparison[] }>();

const active = ref(0);
const baseId = useId();

const current = computed(() => props.items[active.value]);

const tabs = computed(() =>
  props.items.map((item, i) => ({
    id: `${baseId}-tab-${i}`,
    panelId: `${baseId}-panel-${i}`,
    label: item.label,
  })),
);

function select(index: number) {
  active.value = index;
}

/** Roving focus across the tablist. */
function onKeydown(event: KeyboardEvent) {
  const last = props.items.length - 1;
  let next: number | null = null;

  if (event.key === "ArrowRight") next = active.value === last ? 0 : active.value + 1;
  else if (event.key === "ArrowLeft") next = active.value === 0 ? last : active.value - 1;
  else if (event.key === "Home") next = 0;
  else if (event.key === "End") next = last;

  if (next === null) return;
  event.preventDefault();
  active.value = next;
  const el = document.getElementById(`${baseId}-tab-${next}`);
  el?.focus();
}
</script>

<template>
  <div class="compare">
    <!-- Pair selector -->
    <div
      class="compare__tabs"
      role="tablist"
      aria-label="选择要对比的机制"
      @keydown="onKeydown"
    >
      <button
        v-for="(tab, i) in tabs"
        :id="tab.id"
        :key="tab.id"
        class="compare__tab"
        :class="{ 'compare__tab--active': i === active }"
        type="button"
        role="tab"
        :aria-selected="i === active"
        :aria-controls="tab.panelId"
        :tabindex="i === active ? 0 : -1"
        @click="select(i)"
      >
        {{ tab.label }}
      </button>
    </div>

    <div
      :id="tabs[active].panelId"
      class="compare__panel"
      role="tabpanel"
      :aria-labelledby="tabs[active].id"
      tabindex="0"
    >
      <p class="compare__question">{{ current.question }}</p>

      <!-- The two eras, side by side on desktop, stacked on mobile -->
      <div :key="current.id" class="compare__grid">
        <div class="compare__side">
          <p class="u-label compare__era">杀戮尖塔 1</p>
          <CodeBlock
            :file="current.sts1.file"
            :path="current.sts1.path"
            :code="current.sts1.code"
          />
          <p class="compare__note">{{ current.sts1.note }}</p>
        </div>

        <div class="compare__side">
          <p class="u-label compare__era">杀戮尖塔 2</p>
          <CodeBlock
            :file="current.sts2.file"
            :path="current.sts2.path"
            :code="current.sts2.code"
          />
          <p class="compare__note">{{ current.sts2.note }}</p>
        </div>
      </div>

      <p class="compare__takeaway">{{ current.takeaway }}</p>
    </div>
  </div>
</template>

<style scoped>
.compare {
  margin-top: var(--space-7);
}

.compare__tabs {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
  padding-bottom: var(--space-4);
  border-bottom: 1px solid var(--rule);
}

.compare__tab {
  padding: var(--space-2) var(--space-4);
  min-height: 40px;
  border: 1px solid var(--rule-strong);
  border-radius: var(--radius-1);
  background: transparent;
  color: var(--ink-muted);
  font-family: var(--font-mono);
  font-size: var(--fs-tiny);
  transition: background-color 140ms ease, color 140ms ease,
    border-color 140ms ease;
}

.compare__tab:hover {
  color: var(--ink);
  border-color: var(--ink-faint);
}

.compare__tab--active {
  background: var(--paper-inset);
  color: var(--ink);
  border-color: var(--bronze);
}

.compare__panel {
  padding-top: var(--space-5);
}

.compare__question {
  max-width: var(--measure);
  color: var(--ink-muted);
  font-size: var(--fs-small);
  margin-bottom: var(--space-5);
}

.compare__grid {
  display: grid;
  /* minmax(0,1fr), never `auto`: a grid track sized by `auto` refuses to
     shrink below its widest unbreakable token (a long file path or a code
     line), which pushes the whole page sideways on narrow screens. */
  grid-template-columns: minmax(0, 1fr);
  gap: var(--space-5);
  /* Crossfade only; no movement when motion is reduced (below). */
  animation: compare-in 200ms ease-out both;
}

.compare__era {
  margin-bottom: var(--space-2);
}

.compare__note {
  margin-top: var(--space-3);
  max-width: var(--measure);
  color: var(--ink-faint);
  font-size: var(--fs-tiny);
  line-height: 1.7;
}

.compare__takeaway {
  margin-top: var(--space-6);
  padding-left: var(--space-4);
  border-left: 2px solid var(--bronze);
  max-width: var(--measure);
  color: var(--ink);
  font-size: var(--fs-small);
}

@keyframes compare-in {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

@media (min-width: 1024px) {
  .compare__grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: var(--space-6);
  }
}

@media (prefers-reduced-motion: reduce) {
  /* The global duration override cannot disable an animation declared with a
     shorthand, so the name is dropped explicitly here. */
  .compare__grid {
    animation: none;
  }
}
</style>
