<script setup lang="ts">
/**
 * In Development — STS2 SilverAsh (`STS2_SilverAsh`).
 *
 * Keeps the strict status discipline: "开发中" is always visible outside
 * collapsible controls, and the three groups (已完成 / 进行中 / 计划中)
 * stay strictly separated.
 */
import { ref } from "vue";
import SectionShell from "./SectionShell.vue";
import StatusStamp from "./StatusStamp.vue";
import FactList from "./FactList.vue";
import AppFigure from "./AppFigure.vue";
import {
  authorQuote,
  devFacts,
  devFigures,
  developmentGroups,
  developmentProject,
  milestones,
} from "../data/development";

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
    intro="霍尔海雅已正式发布上线；当前正在复用双分支框架与共用 PCK 管线，快速验证第三套角色原型「凛御银灰」。下面如实区分了已完成、进行中与计划中的部分。"
  >
    <article class="dev">
      <div class="dev__status">
        <StatusStamp status="in-development" />
        <span class="dev__updated u-mono">{{ developmentProject.updated }}</span>
        <span class="dev__code u-mono">{{ developmentProject.codeName }}</span>
      </div>

      <h3 class="dev__title">
        {{ developmentProject.character }}
        <span class="dev__sep" aria-hidden="true">·</span>
        <span class="dev__game">{{ developmentProject.game }}</span>
      </h3>

      <p class="dev__summary u-measure">
        {{ developmentProject.summary }}
      </p>

      <FactList class="dev__facts" :facts="devFacts" />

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
              <span
                class="dev__chevron"
                :class="{ 'dev__chevron--open': open[group.id] }"
                aria-hidden="true"
              >+</span>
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

      <div class="dev__timeline">
        <h4 class="u-label dev__timeline-title">近期研发里程碑</h4>
        <ol class="timeline" role="list">
          <li v-for="item in milestones" :key="item.date + item.tag" class="timeline__item">
            <span class="timeline__dot" aria-hidden="true"></span>
            <span class="timeline__date">{{ item.date }}</span>
            <span class="timeline__tag u-mono">{{ item.tag }}</span>
            <span class="timeline__subject">{{ item.subject }}</span>
          </li>
        </ol>
      </div>

      <blockquote class="quote">
        <p class="quote__text">{{ authorQuote.text }}</p>
        <footer class="quote__meta u-mono">
          commit {{ authorQuote.hash }} · {{ authorQuote.note }}
        </footer>
      </blockquote>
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

.dev__code {
  color: var(--bronze);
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

.dev__facts {
  margin-top: var(--space-5);
}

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
  grid-row: 1 / 4;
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

.timeline__tag {
  grid-column: 2;
  color: var(--bronze);
  font-size: var(--fs-tiny);
}

.timeline__subject {
  grid-column: 2;
  color: var(--ink-muted);
  font-size: var(--fs-small);
}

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

  .dev__group-toggle {
    cursor: default;
    min-height: 0;
  }

  .dev__chevron {
    display: none;
  }

  .dev__group-body--closed {
    display: block;
  }

  .timeline {
    flex-direction: row;
    justify-content: space-between;
    gap: var(--space-5);
    position: relative;
  }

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
    border: 1.5px solid var(--bronze);
  }

  .timeline__tag,
  .timeline__subject {
    grid-column: auto;
  }
}
</style>
