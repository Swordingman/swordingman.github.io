<script setup lang="ts">
/**
 * About / Links, plus the copyright statement.
 *
 * The self-introduction and the name-origin notes are the author's own words,
 * supplied directly and reproduced verbatim. Nothing in this section is
 * generated.
 */
import SectionShell from "./SectionShell.vue";
import ExternalLink from "./ExternalLink.vue";
import AppFigure from "./AppFigure.vue";
import {
  avatar,
  copyrightParagraphs,
  copyrightSummary,
  identity,
  intro,
  links,
  nameOrigin,
} from "../data/about";
</script>

<template>
  <SectionShell id="about" index="05" label="About" title="关于">
    <div class="about">
      <div class="about__meta">
        <AppFigure
          class="about__avatar"
          shape="portrait"
          :figure="{ ...avatar, maxWidth: 180 }"
        />
        <p class="about__full">{{ identity.fullName }}</p>
        <p class="about__handle u-mono">{{ identity.handle }}</p>
      </div>

      <div class="about__main">
        <div class="about__intro">
          <p v-for="(para, i) in intro" :key="i" class="about__para">{{ para }}</p>
        </div>

        <section class="origin" aria-labelledby="origin-heading">
          <h3 id="origin-heading" class="origin__heading">关于名字</h3>
          <dl class="origin__list">
            <div v-for="item in nameOrigin" :key="item.title" class="origin__item">
              <dt class="origin__term">{{ item.title }}</dt>
              <dd class="origin__body">{{ item.body }}</dd>
            </div>
          </dl>
        </section>

        <dl class="contact">
          <div class="contact__row">
            <dt class="u-mono">GitHub</dt>
            <dd><ExternalLink :href="links.github" label="Swordingman" /></dd>
          </div>
          <div class="contact__row">
            <dt class="u-mono">Bilibili</dt>
            <dd><ExternalLink :href="links.bilibili" label="个人空间" /></dd>
          </div>
          <div class="contact__row">
            <dt class="u-mono">QQ</dt>
            <dd class="contact__value">{{ links.qq }}</dd>
          </div>
        </dl>

        <!-- Copyright: summary always visible, full text on disclosure. -->
        <section class="legal" aria-labelledby="legal-heading">
          <h3 id="legal-heading" class="u-label legal__heading">
            版权与第三方素材声明
          </h3>
          <p class="legal__summary">{{ copyrightSummary }}</p>

          <details class="legal__details">
            <summary class="legal__toggle">展开完整声明</summary>
            <div class="legal__body">
              <p v-for="(para, i) in copyrightParagraphs" :key="i" class="legal__para">
                {{ para }}
              </p>
            </div>
          </details>
        </section>
      </div>
    </div>
  </SectionShell>
</template>

<style scoped>
.about {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: var(--space-6);
}

.about__avatar {
  margin-bottom: var(--space-5);
}

.about__full {
  font-family: var(--font-serif);
  font-size: var(--fs-h3);
  font-weight: 600;
  line-height: 1.5;
  color: var(--ink);
}

.about__handle {
  margin-top: var(--space-2);
  color: var(--ink-faint);
}

/* First paragraph is set slightly larger — the author's own opening line. */
.about__intro {
  max-width: var(--measure);
}

.about__para {
  color: var(--ink-soft);
}

.about__para:first-child {
  font-family: var(--font-serif);
  font-size: var(--fs-h3);
  line-height: 1.75;
  color: var(--ink);
}

.about__para + .about__para {
  margin-top: var(--space-4);
}

/* --- Name origin -------------------------------------------------------- */
.origin {
  margin-top: var(--space-7);
  padding-top: var(--space-5);
  border-top: 1px solid var(--rule);
}

.origin__heading {
  font-family: var(--font-serif);
  font-size: var(--fs-h3);
  font-weight: 600;
  margin-bottom: var(--space-4);
}

.origin__list {
  max-width: var(--measure);
}

.origin__item + .origin__item {
  margin-top: var(--space-5);
}

.origin__term {
  font-family: var(--font-serif);
  font-size: var(--fs-body);
  font-weight: 600;
  color: var(--bronze);
  margin-bottom: var(--space-2);
}

.origin__body {
  margin: 0;
  color: var(--ink-muted);
  font-size: var(--fs-small);
}

/* --- Contact ------------------------------------------------------------ */
.contact {
  margin: var(--space-6) 0 0;
}

.contact__row {
  display: grid;
  grid-template-columns: 6em minmax(0, 1fr);
  gap: var(--space-4);
  align-items: baseline;
  padding-block: var(--space-3);
  border-bottom: 1px solid var(--rule);
}

.contact__row:first-child {
  border-top: 1px solid var(--rule);
}

.contact dt {
  color: var(--ink-faint);
  font-size: var(--fs-tiny);
}

.contact dd {
  margin: 0;
}

.contact__value {
  font-family: var(--font-mono);
  font-size: var(--fs-mono);
  color: var(--ink-muted);
  letter-spacing: 0.05em;
}

/* --- Legal -------------------------------------------------------------- */
.legal {
  margin-top: var(--space-7);
  padding-top: var(--space-5);
  border-top: 1px solid var(--rule-strong);
}

.legal__heading {
  margin-bottom: var(--space-3);
}

.legal__summary {
  max-width: var(--measure);
  color: var(--ink-muted);
  font-size: var(--fs-small);
}

.legal__toggle {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  margin-top: var(--space-3);
  color: var(--seal);
  font-family: var(--font-mono);
  font-size: var(--fs-mono);
  cursor: pointer;
}

.legal__toggle:hover {
  color: var(--seal-deep);
}

.legal__body {
  max-width: var(--measure);
  margin-top: var(--space-3);
}

.legal__para {
  margin-bottom: var(--space-3);
  color: var(--ink-muted);
  font-size: var(--fs-small);
}

@media (min-width: 1024px) {
  .about {
    grid-template-columns: 200px minmax(0, 1fr);
    gap: 0;
  }

  .about__meta {
    padding-right: var(--space-6);
    border-right: 1px solid var(--rule);
  }

  .about__main {
    padding-left: var(--space-6);
    max-width: 720px;
  }
}
</style>
