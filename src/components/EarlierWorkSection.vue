<script setup lang="ts">
/**
 * Earlier Work & Prototypes — Monster Hunter Wilds audio mods & Terraria Mod.
 */
import SectionShell from "./SectionShell.vue";
import ExternalLink from "./ExternalLink.vue";
import AppFigure from "./AppFigure.vue";
import {
  earlierFootnote,
  earlierIntro,
  earlierWork,
  terrariaPrototype,
} from "../data/earlier";
</script>

<template>
  <SectionShell
    id="earlier-work"
    index="05"
    label="Earlier Work"
    title="更早的作品与原型"
    :intro="earlierIntro"
  >
    <ul class="earlier" role="list">
      <li v-for="work in earlierWork" :key="work.id" class="earlier__item">
        <AppFigure
          class="earlier__thumb"
          :figure="{
            src: work.cover,
            alt: `${work.title} 的 B 站视频封面。`,
            width: work.coverWidth,
            height: work.coverHeight,
          }"
        />
        <div class="earlier__body">
          <p class="earlier__date u-mono">{{ work.date }}</p>
          <h3 class="earlier__title">{{ work.title }}</h3>
          <p class="earlier__weapon u-mono">{{ work.weapon }}</p>

          <p class="earlier__plays">
            <span class="earlier__plays-label u-mono">播放</span>
            <span class="earlier__plays-value">
              {{ work.playsApproximate ? "约 " : "" }}{{ work.plays }}
            </span>
          </p>

          <p class="earlier__link">
            <ExternalLink :href="work.href" label="B 站演示" />
          </p>
        </div>
      </li>
    </ul>

    <p class="earlier__footnote">{{ earlierFootnote }}</p>

    <article class="proto">
      <div class="proto__meta">
        <span class="proto__date u-mono">{{ terrariaPrototype.date }}</span>
        <span class="proto__game u-mono">{{ terrariaPrototype.game }}</span>
        <span class="proto__stack u-mono">{{ terrariaPrototype.stack }}</span>
      </div>
      <h3 class="proto__title">{{ terrariaPrototype.title }}</h3>
      <p class="proto__summary">{{ terrariaPrototype.summary }}</p>
    </article>
  </SectionShell>
</template>

<style scoped>
.earlier {
  display: grid;
  gap: var(--space-5);
  margin: 0;
  padding: 0;
}

.earlier__item {
  display: flex;
  flex-direction: column;
  background: var(--paper-raised);
  border: 1px solid var(--rule-strong);
  border-radius: var(--radius-2);
  box-shadow: var(--shadow-leaf);
  overflow: hidden;
}

.earlier__thumb {
  margin: 0;
  padding: var(--space-3);
  border-bottom: 1px solid var(--rule);
  background: var(--paper-band);
}

.earlier__body {
  display: flex;
  flex-direction: column;
  flex: 1;
  padding: var(--space-5);
}

.earlier__date {
  color: var(--ink-faint);
  font-size: var(--fs-tiny);
  margin-bottom: var(--space-2);
}

.earlier__title {
  font-family: var(--font-serif);
  font-size: var(--fs-h3);
  font-weight: 600;
  color: var(--ink);
}

.earlier__weapon {
  margin-top: var(--space-2);
  color: var(--ink-faint);
  font-size: var(--fs-tiny);
}

.earlier__plays {
  display: flex;
  align-items: baseline;
  gap: var(--space-2);
  margin-top: var(--space-4);
  padding-top: var(--space-4);
  border-top: 1px solid var(--rule);
}

.earlier__plays-label {
  color: var(--ink-faint);
  font-size: var(--fs-tiny);
}

.earlier__plays-value {
  font-family: var(--font-serif);
  font-size: var(--fs-h3);
  font-weight: 600;
  color: var(--seal);
  font-variant-numeric: lining-nums tabular-nums;
}

.earlier__link {
  margin-top: auto;
  padding-top: var(--space-4);
}

.earlier__link :deep(.ext) {
  color: var(--seal);
  text-decoration-color: color-mix(in srgb, var(--seal) 35%, transparent);
}

.earlier__footnote {
  margin-top: var(--space-5);
  color: var(--ink-faint);
  font-size: var(--fs-tiny);
}

/* --- Terraria prototype callout ----------------------------------------- */
.proto {
  margin-top: var(--space-7);
  padding: var(--space-5);
  background: var(--paper-raised);
  border: 1px solid var(--rule-strong);
  border-left: 3px solid var(--bronze);
  border-radius: var(--radius-2);
  box-shadow: var(--shadow-leaf);
}

.proto__meta {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2) var(--space-4);
  font-size: var(--fs-tiny);
  color: var(--ink-faint);
}

.proto__stack {
  color: var(--bronze);
}

.proto__title {
  margin-top: var(--space-2);
  font-family: var(--font-serif);
  font-size: var(--fs-h3);
  font-weight: 600;
  color: var(--ink);
}

.proto__summary {
  margin-top: var(--space-2);
  max-width: 44em;
  color: var(--ink-muted);
  font-size: var(--fs-small);
}

@media (min-width: 768px) {
  .earlier {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: var(--space-5);
    border-top: 0;
  }
}
</style>
