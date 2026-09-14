<script setup lang="ts">
/**
 * Hero.
 *
 * Copy sits beside an in-game capture; on tablet and below the capture moves
 * above the copy. Layout is validated at 375 / 768 / 1440.
 */
import Container from "./Container.vue";
import FactBar from "./FactBar.vue";
import AppFigure from "./AppFigure.vue";
import { RouterLink } from "vue-router";
import { heroCopy, heroStats } from "../data/site";
import type { Figure } from "../data/types";

/** The entry image: the mod running in-game. */
const heroFigure: Figure = {
  src: "/media/sts2-penance-gameplay.jpg",
  alt: "《杀戮尖塔 2》斥罪 Mod 的实机战斗画面，屏幕右侧可见角色与屏障条。",
  width: 1440,
  height: 807,
  caption: "杀戮尖塔 2 · 斥罪，实机画面",
};
</script>

<template>
  <section id="top" class="hero">
    <Container>
      <div class="hero__grid">
        <div class="hero__inner">
          <p class="hero__eyebrow u-mono">食草兽 · Chirpchump</p>

        <h1 class="hero__title">
          <span class="hero__line hero__line--lead">{{ heroCopy.lead }}</span>
          <span class="hero__line">{{ heroCopy.method }}</span>
          <span class="hero__line hero__line--span">{{ heroCopy.span }}</span>
        </h1>

        <FactBar class="hero__facts" :facts="heroStats" />

          <div class="hero__actions">
            <a class="btn btn--primary" href="#selected-work">
              查看作品<span aria-hidden="true"> ↓</span>
            </a>
            <RouterLink class="btn btn--quiet" to="/work/sts2-penance">
              斥罪 · 案例<span aria-hidden="true"> →</span>
            </RouterLink>
          </div>
        </div>

        <div class="hero__plate">
          <AppFigure :figure="heroFigure" priority />
        </div>
      </div>
    </Container>
  </section>
</template>

<style scoped>
.hero {
  padding-block: var(--space-8) var(--space-7);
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

/* The copy stays at a comfortable reading measure; the fact bar spans the
   full container (spec §2.2 variant B, "col 1–12") so it carries the visual
   weight the missing screenshot would have had. */
.hero__eyebrow,
.hero__title,
.hero__actions {
  max-width: 760px;
}

.hero__eyebrow {
  color: var(--ink-faint);
  margin-bottom: var(--space-5);
}

.hero__title {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
  font-family: var(--font-serif);
  font-size: var(--fs-display);
  font-weight: 600;
  line-height: 1.35;
  letter-spacing: 0.01em;
  color: var(--ink);
}

.hero__line--lead {
  color: var(--ink);
}

.hero__line--span {
  color: var(--ink-muted);
  font-size: 0.78em;
}

.hero__facts {
  margin-top: var(--space-7);
}

.hero__actions {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-4);
  margin-top: var(--space-6);
}

.btn {
  display: inline-flex;
  align-items: center;
  gap: 0.4em;
  /* 44px minimum touch target. */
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

/* Secondary action: bronze, quieter than the seal. */
.btn--quiet {
  border: 1px solid var(--rule-strong);
  color: var(--ink-muted);
}

.btn--quiet:hover {
  border-color: var(--bronze);
  color: var(--bronze);
  background: var(--bronze-wash);
}

@media (min-width: 1024px) {
  .hero {
    /* Vertical centring only where there is room for it; never on short
       viewports, so content cannot be squashed. */
    min-height: 62vh;
    display: flex;
    align-items: center;
    padding-block: var(--space-9);
  }

  .hero > * {
    width: 100%;
  }

  .hero__grid {
    grid-template-columns: minmax(0, 1fr) minmax(0, 0.85fr);
    gap: var(--space-8);
    align-items: center;
  }

  .hero__plate {
    align-self: center;
  }
}

/* Tablet and below: image under the copy, full width. */
@media (max-width: 1023px) {
  .hero__plate {
    order: -1;
  }
}
</style>
