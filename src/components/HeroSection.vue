<script setup lang="ts">
/**
 * Hero.
 *
 * Editorial statement beside an interactive in-game capture plate switching
 * across the author's three STS2 characters (Penance, Ho'olheyak, SilverAsh).
 */
import { computed, ref } from "vue";
import Container from "./Container.vue";
import FactBar from "./FactBar.vue";
import AppFigure from "./AppFigure.vue";
import { RouterLink } from "vue-router";
import { heroCopy, heroSlides, heroStats, identity } from "../data/site";

const activeSlide = ref(0);
const currentSlide = computed(() => heroSlides[activeSlide.value]);
</script>

<template>
  <section id="top" class="hero">
    <Container>
      <div class="hero__grid">
        <div class="hero__inner">
          <p class="hero__eyebrow u-mono">
            {{ identity.realName }} · {{ identity.name }} · {{ identity.handle }}
          </p>
          <p class="hero__roles">{{ heroCopy.roles }}</p>

          <h1 class="hero__title">
            <span class="hero__line hero__line--lead">{{ heroCopy.lead }}</span>
            <span class="hero__line">{{ heroCopy.method }}</span>
            <span class="hero__line hero__line--span">{{ heroCopy.span }}</span>
          </h1>

          <FactBar class="hero__facts" :facts="heroStats" />

          <div class="hero__actions">
            <a class="btn btn--primary" href="#selected-work">
              查看角色作品<span aria-hidden="true"> ↓</span>
            </a>
            <RouterLink class="btn btn--quiet" to="/work/sts2-penance">
              斥罪 · 架构案例<span aria-hidden="true"> →</span>
            </RouterLink>
            <a class="btn btn--quiet" href="#engineering">
              全栈与工程<span aria-hidden="true"> ↓</span>
            </a>
          </div>
        </div>

        <div class="hero__plate">
          <div class="plate-tabs" role="tablist" aria-label="切换实机画面">
            <button
              v-for="(slide, idx) in heroSlides"
              :key="slide.id"
              type="button"
              role="tab"
              class="plate-tabs__btn u-mono"
              :class="{ 'plate-tabs__btn--active': idx === activeSlide }"
              :aria-selected="idx === activeSlide"
              @click="activeSlide = idx"
            >
              {{ slide.tab }}
            </button>
          </div>
          <AppFigure :key="currentSlide.id" :figure="currentSlide.figure" priority />
        </div>
      </div>
    </Container>
  </section>
</template>

<style scoped>
.hero {
  padding-block: var(--space-7) var(--space-7);
  border-bottom: 1px solid var(--rule);
}

.hero__grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: var(--space-6);
}

.hero__inner {
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.hero__eyebrow,
.hero__roles,
.hero__title,
.hero__actions {
  max-width: 760px;
}

.hero__eyebrow {
  color: var(--ink-faint);
  margin-bottom: var(--space-2);
}

.hero__roles {
  font-family: var(--font-mono);
  font-size: var(--fs-tiny);
  color: var(--bronze);
  letter-spacing: 0.03em;
  margin-bottom: var(--space-5);
}

.hero__title {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
  font-family: var(--font-serif);
  font-size: var(--fs-display);
  font-weight: 600;
  line-height: 1.32;
  letter-spacing: 0.01em;
  color: var(--ink);
}

.hero__line--lead {
  color: var(--ink);
}

.hero__line--span {
  color: var(--ink-muted);
  font-size: 0.72em;
  line-height: 1.5;
}

.hero__facts {
  margin-top: var(--space-6);
}

.hero__actions {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-3);
  margin-top: var(--space-6);
}

.btn {
  display: inline-flex;
  align-items: center;
  gap: 0.4em;
  min-height: 44px;
  padding: var(--space-2) var(--space-5);
  border-radius: var(--radius-1);
  font-family: var(--font-mono);
  font-size: var(--fs-mono);
  transition: background-color 120ms ease, color 120ms ease,
    border-color 120ms ease;
}

.btn--primary {
  border: 1px solid var(--seal);
  color: var(--seal);
  box-shadow: var(--shadow-press);
}

.btn--primary:hover {
  background: var(--seal);
  border-color: var(--seal-deep);
  color: var(--paper-raised);
  box-shadow: 0 1px 3px rgba(143, 22, 22, 0.28);
}

.btn--quiet {
  border: 1px solid var(--rule-strong);
  color: var(--ink-muted);
}

.btn--quiet:hover {
  border-color: var(--bronze);
  color: var(--bronze);
  background: var(--bronze-wash);
}

.plate-tabs {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
  margin-bottom: var(--space-3);
}

.plate-tabs__btn {
  padding: 4px var(--space-3);
  border: 1px solid var(--rule-strong);
  border-radius: var(--radius-1);
  background: transparent;
  color: var(--ink-faint);
  font-size: var(--fs-tiny);
  cursor: pointer;
  transition: border-color 140ms ease, color 140ms ease, background-color 140ms ease;
}

.plate-tabs__btn:hover {
  color: var(--ink);
  border-color: var(--ink-faint);
}

.plate-tabs__btn--active {
  background: var(--paper-inset);
  color: var(--ink);
  border-color: var(--bronze);
}

@media (min-width: 1024px) {
  .hero {
    padding-block: var(--space-8) var(--space-8);
  }

  .hero__grid {
    grid-template-columns: minmax(0, 1.08fr) minmax(0, 0.92fr);
    gap: var(--space-7);
    align-items: center;
  }

  .hero__plate {
    align-self: center;
  }
}

@media (max-width: 1023px) {
  .hero__plate {
    order: -1;
  }
}
</style>
