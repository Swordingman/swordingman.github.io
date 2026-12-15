<script setup lang="ts">
/**
 * About / Profile, Skills, Contact & Copyright statement.
 *
 * Keeps the author's verbatim self-introduction and name-origin notes,
 * paired with structured background & skills from the three resumes.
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
  skillGroups,
} from "../data/about";
</script>

<template>
  <SectionShell id="about" index="06" label="About" title="关于" tone="alt">
    <div class="about">
      <div class="about__meta">
        <AppFigure
          class="about__avatar"
          shape="portrait"
          :figure="{ ...avatar, maxWidth: 180 }"
          :zoomable="false"
        />
        <p class="about__real">{{ identity.realName }}</p>
        <p class="about__full">{{ identity.fullName }}</p>
        <p class="about__handle u-mono">{{ identity.handle }}</p>
        <p class="about__edu">{{ identity.education }}</p>
      </div>

      <div class="about__main">
        <div class="about__intro">
          <p v-for="(para, i) in intro" :key="i" class="about__para">{{ para }}</p>
        </div>

        <!-- Skill matrix consolidated from the three resumes -->
        <section class="skills" aria-labelledby="skills-heading">
          <h3 id="skills-heading" class="skills__heading">技术栈与能力方向</h3>
          <div class="skills__grid">
            <div v-for="group in skillGroups" :key="group.title" class="skills__card">
              <h4 class="skills__title">{{ group.title }}</h4>
              <ul class="skills__list" role="list">
                <li v-for="item in group.items" :key="item" class="skills__item">{{ item }}</li>
              </ul>
            </div>
          </div>
        </section>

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
            <dt class="u-mono">Steam 创意工坊</dt>
            <dd><ExternalLink :href="links.workshop" label="全部 Mod 发布页" /></dd>
          </div>
          <div class="contact__row">
            <dt class="u-mono">Bilibili</dt>
            <dd><ExternalLink :href="links.bilibili" label="个人空间" /></dd>
          </div>
          <div class="contact__row">
            <dt class="u-mono">邮箱</dt>
            <dd>
              <a class="contact__mail" :href="`mailto:${links.email}`">{{ links.email }}</a>
            </dd>
          </div>
          <div class="contact__row">
            <dt class="u-mono">QQ</dt>
            <dd class="contact__value">{{ links.qq }}</dd>
          </div>
        </dl>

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

.about__real {
  font-family: var(--font-serif);
  font-size: var(--fs-h2);
  font-weight: 600;
  color: var(--ink);
  margin-bottom: var(--space-1);
}

.about__full {
  font-family: var(--font-serif);
  font-size: var(--fs-small);
  font-weight: 600;
  line-height: 1.5;
  color: var(--ink-muted);
}

.about__handle {
  margin-top: var(--space-1);
  color: var(--ink-faint);
}

.about__edu {
  margin-top: var(--space-4);
  padding-top: var(--space-4);
  border-top: 1px solid var(--rule);
  color: var(--ink-muted);
  font-size: var(--fs-tiny);
  line-height: 1.7;
}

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

/* --- Skills ------------------------------------------------------------- */
.skills {
  margin-top: var(--space-7);
  padding-top: var(--space-5);
  border-top: 1px solid var(--rule);
}

.skills__heading {
  font-family: var(--font-serif);
  font-size: var(--fs-h3);
  font-weight: 600;
  margin-bottom: var(--space-4);
}

.skills__grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: var(--space-4);
}

.skills__card {
  padding: var(--space-4);
  background: var(--paper-raised);
  border: 1px solid var(--rule);
  border-radius: var(--radius-2);
}

.skills__title {
  font-family: var(--font-serif);
  font-size: var(--fs-small);
  font-weight: 600;
  color: var(--bronze);
  margin-bottom: var(--space-2);
}

.skills__list {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
  margin: 0;
  padding: 0;
}

.skills__item {
  position: relative;
  padding-left: var(--space-3);
  color: var(--ink-muted);
  font-size: var(--fs-tiny);
  line-height: 1.7;
}

.skills__item::before {
  content: "";
  position: absolute;
  left: 0;
  top: 0.78em;
  width: 5px;
  height: 1px;
  background: var(--rule-ink);
}

@media (min-width: 768px) {
  .skills__grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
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
  grid-template-columns: 8.5em minmax(0, 1fr);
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

.contact__value,
.contact__mail {
  font-family: var(--font-mono);
  font-size: var(--fs-mono);
  color: var(--ink-muted);
  letter-spacing: 0.03em;
}

.contact__mail {
  color: var(--seal);
  text-decoration: underline;
  text-underline-offset: 3px;
  text-decoration-color: color-mix(in srgb, var(--seal) 35%, transparent);
}

.contact__mail:hover {
  color: var(--seal-deep);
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
    grid-template-columns: 220px minmax(0, 1fr);
    gap: 0;
  }

  .about__meta {
    padding-right: var(--space-6);
    border-right: 1px solid var(--rule);
  }

  .about__main {
    padding-left: var(--space-6);
    max-width: 820px;
  }
}
</style>
