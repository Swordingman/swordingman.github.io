<script setup lang="ts">
/**
 * In Development (spec §2.5).
 *
 * STS2 Ho'olheyak is unfinished, and the page must say so at every viewport.
 * The "开发中" stamp is rendered outside the collapsible content so no
 * accordion state or mobile fold can ever hide it.
 *
 * The three groups are strictly separated. There is no progress bar: a
 * percentage cannot be evidenced, and three honest buckets say more than a
 * number would.
 */
import { ref } from "vue";
import SectionShell from "./SectionShell.vue";
import StatusStamp from "./StatusStamp.vue";
import ExternalLink from "./ExternalLink.vue";
import AppFigure from "./AppFigure.vue";
import { authorQuote, commits, developmentGroups, devFigures, devRepo } from "../data/development";

/** Mobile accordion: only "已完成" starts open. */
const open = ref<Record<string, boolean>>({ done: true, wip: false, planned: false });

function toggle(id: string) {
  open.value[id] = !open.value[id];
}
</script>

<template>
  <SectionShell
    id="in-development"
    index="03"
    label="In Development"
    title="现在在做"
    intro="这是一个进行中的工程快照，不是成品。下面区分了已经做完的、正在做的，和计划要做的。"
  >
    <article class="dev">
      <!-- Status is always visible, never inside the collapsible body. -->
      <div class="dev__status">
        <StatusStamp status="in-development" />
        <span class="dev__updated u-mono">最近提交 2026-09-09</span>
      </div>

      <h3 class="dev__title">
        霍尔海雅 <span class="dev__sep" aria-hidden="true">·</span>
        <span class="dev__game">杀戮尖塔 2</span>
      </h3>

      <p class="dev__summary u-measure">
        把六个占星相位从旧引擎的隐式约定，重建成显式状态机。
      </p>

      <!-- Three groups: columns on desktop, accordions on mobile -->
      <div class="dev__groups">
        <section
          v-for="group in developmentGroups"
          :key="group.id"
          class="dev__group"
          :class="`dev__group--${group.id}`"
        >
          <h4 class="dev__group-head">
            <button
              class="dev__group-toggle"
              type="button"
              :aria-expanded="open[group.id]"
              :aria-controls="`dev-panel-${group.id}`"
              @click="toggle(group.id)"
            >
              <span class="dev__group-title">{{ group.title }}</span>
              <span class="dev__chevron" :class="{ 'dev__chevron--open': open[group.id] }" aria-hidden="true">+</span>
            </button>
          </h4>

          <div
            :id="`dev-panel-${group.id}`"
            class="dev__group-body"
            :class="{ 'dev__group-body--closed': !open[group.id] }"
          >
            <p class="dev__group-caption">{{ group.caption }}</p>
            <ul class="dev__list" role="list">
              <li v-for="item in group.items" :key="item" class="dev__item">{{ item }}</li>
            </ul>
          </div>
        </section>
      </div>

      <div v-if="devFigures.length" class="dev__figures">
        <AppFigure v-for="fig in devFigures" :key="fig.src" :figure="fig" />
      </div>

      <!-- Real commit history -->
      <div class="dev__timeline">
        <h4 class="u-label dev__timeline-title">提交记录</h4>
        <ol class="timeline" role="list">
          <li v-for="commit in commits" :key="commit.hash" class="timeline__item">
            <span class="timeline__dot" aria-hidden="true"></span>
            <span class="timeline__date">{{ commit.date }}</span>
            <span class="timeline__subject">{{ commit.subject }}</span>
            <span class="timeline__hash">{{ commit.hash }}</span>
          </li>
        </ol>
      </div>

      <!-- Quoted as a development record, not as a slogan (Q-7). -->
      <blockquote class="quote">
        <p class="quote__text">{{ authorQuote.text }}</p>
        <footer class="quote__meta u-mono">
          commit {{ authorQuote.hash }} · {{ authorQuote.note }}
        </footer>
      </blockquote>

      <p class="dev__link">
        <ExternalLink :href="devRepo.href" :label="devRepo.label" />
      </p>
    </article>
  </SectionShell>
</template>

<style scoped>
.dev__status {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-3) var(--space-4);
  margin-bottom: var(--space-5);
}

.dev__updated {
  color: var(--ink-faint);
  font-size: var(--fs-tiny);
}

.dev__title {
  font-family: var(--font-serif);
  font-size: var(--fs-h3);
  font-weight: 600;
  color: var(--ink);
}

.dev__sep {
  color: var(--rule-strong);
  margin-inline: 0.2em;
}

.dev__game {
  color: var(--ink-muted);
  font-weight: 400;
}

.dev__summary {
  margin-top: var(--space-3);
  color: var(--ink-muted);
  font-size: var(--fs-small);
}

/* --- Groups ------------------------------------------------------------- */
.dev__groups {
  display: grid;
  gap: 0;
  margin-top: var(--space-6);
  border-top: 1px solid var(--rule-strong);
}

.dev__group {
  border-bottom: 1px solid var(--rule);
  padding-block: var(--space-4);
}

.dev__group-head {
  margin: 0;
  font-size: inherit;
  font-weight: inherit;
}

.dev__group-toggle {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-4);
  width: 100%;
  min-height: 44px;
  padding: 0;
  text-align: left;
}

.dev__group-title {
  font-family: var(--font-serif);
  font-size: var(--fs-h3);
  font-weight: 600;
  color: var(--ink);
}

.dev__group--wip .dev__group-title {
  color: var(--state-wip);
}

.dev__chevron {
  font-family: var(--font-mono);
  color: var(--ink-faint);
  transition: transform 160ms ease;
}

@media (min-width: 640px) {
  /* No accordion above this width, so no affordance for one. */
  .dev__chevron {
    display: none;
  }
}

.dev__chevron--open {
  transform: rotate(45deg);
}

.dev__group-caption {
  margin-bottom: var(--space-3);
  color: var(--ink-faint);
  font-size: var(--fs-tiny);
}

/* Collapsing is a small-screen affordance. Above 640px the groups are always
   expanded, so a panel can never be hidden by a stale accordion state. */
@media (max-width: 639px) {
  .dev__group-body--closed {
    display: none;
  }
}

.dev__list {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
  margin: 0;
  padding: 0;
}

.dev__item {
  position: relative;
  padding-left: var(--space-4);
  color: var(--ink-muted);
  font-size: var(--fs-small);
}

.dev__item::before {
  content: "";
  position: absolute;
  left: 0;
  top: 0.72em;
  width: 6px;
  height: 1px;
  background: var(--rule-strong);
}

.dev__figures {
  display: grid;
  gap: var(--space-5);
  margin-top: var(--space-6);
}

@media (min-width: 768px) {
  .dev__figures {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

/* --- Timeline ----------------------------------------------------------- */
.dev__timeline {
  margin-top: var(--space-7);
}

.dev__timeline-title {
  margin-bottom: var(--space-4);
}

.timeline {
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
  margin: 0;
  padding: 0;
}

.timeline__item {
  display: grid;
  grid-template-columns: 10px minmax(0, 1fr);
  gap: var(--space-1) var(--space-3);
  align-items: baseline;
}

.timeline__dot {
  grid-row: 1 / 3;
  align-self: start;
  margin-top: 0.55em;
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--paper);
  border: 1.5px solid var(--bronze);
}

.timeline__date {
  font-family: var(--font-mono);
  font-size: var(--fs-tiny);
  color: var(--ink-faint);
}

.timeline__subject {
  color: var(--ink-muted);
  font-size: var(--fs-small);
}

.timeline__hash {
  grid-column: 2;
  font-family: var(--font-mono);
  font-size: var(--fs-tiny);
  color: var(--rule-strong);
}

/* --- Quote as a record -------------------------------------------------- */
/* A quoted line from the development log, set as a marginal note. */
.quote {
  margin: var(--space-7) 0 0;
  padding: var(--space-4) var(--space-5);
  background: var(--paper-raised);
  border: 1px solid var(--rule);
  border-left: 3px solid var(--bronze);
  border-radius: var(--radius-2);
  box-shadow: var(--shadow-leaf);
}

.quote__text {
  font-family: var(--font-serif);
  font-size: var(--fs-h3);
  font-weight: 400;
  line-height: 1.7;
  color: var(--ink);
}

.quote__meta {
  margin-top: var(--space-2);
  color: var(--ink-faint);
}

.dev__link {
  margin-top: var(--space-6);
}

/* --- Desktop: three columns, always expanded ---------------------------- */
@media (min-width: 1024px) {
  .dev__groups {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: var(--space-6);
    border-top: 0;
  }

  .dev__group {
    padding: var(--space-5) 0 0;
    border-top: 1px solid var(--rule-strong);
    border-bottom: 0;
  }

  /* The toggle stops being a control on desktop. */
  .dev__group-toggle {
    cursor: default;
    min-height: 0;
  }

  .dev__chevron {
    display: none;
  }

  /* Force-open regardless of accordion state. */
  .dev__group-body--closed {
    display: block;
  }

  .timeline {
    flex-direction: row;
    justify-content: space-between;
    gap: var(--space-4);
    position: relative;
  }

  /* Connecting rule behind the dots. */
  .timeline::before {
    content: "";
    position: absolute;
    left: 3px;
    right: 3px;
    top: 0.55em;
    height: 1px;
    background: var(--rule);
  }

  .timeline__item {
    position: relative;
    grid-template-columns: minmax(0, 1fr);
    flex: 1;
  }

  .timeline__dot {
    grid-row: auto;
    margin-bottom: var(--space-2);
    background: var(--paper);
    border: 1px solid var(--ink-faint);
    width: 7px;
    height: 7px;
  }

  .timeline__hash {
    grid-column: auto;
  }
}
</style>
