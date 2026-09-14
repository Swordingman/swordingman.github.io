<script setup lang="ts">
/**
 * STS2 Penance case study — the site's only deep page (spec §2.9, §5).
 *
 * Route: /work/sts2-penance
 */
import { RouterLink } from "vue-router";
import StudyChapter from "../components/StudyChapter.vue";
import AppFigure from "../components/AppFigure.vue";
import StatusStamp from "../components/StatusStamp.vue";
import ExternalLink from "../components/ExternalLink.vue";
import { comparisons, evolutionRows } from "../data/evolution";
import {
  contentOrg,
  dualApi,
  mechanicSpecs,
  mechanics,
  multiplayer,
  study,
  studyCurrent,
  studyFacts,
} from "../data/study";
</script>

<template>
  <article class="study">
    <!-- A. Overview -->
    <header class="overview">
      <div class="overview__inner">
        <nav class="crumbs" aria-label="面包屑">
          <RouterLink class="crumbs__link" to="/">食草兽</RouterLink>
          <span class="crumbs__sep" aria-hidden="true">/</span>
          <RouterLink class="crumbs__link" to="/#selected-work">作品</RouterLink>
          <span class="crumbs__sep" aria-hidden="true">/</span>
          <span class="crumbs__current" aria-current="page">
            {{ study.character }} · {{ study.game }}
          </span>
        </nav>

        <div class="overview__status">
          <StatusStamp :status="study.status" />
          <span class="overview__year u-mono">{{ study.year }}</span>
        </div>

        <h1 class="overview__title">{{ study.title }}</h1>
        <p class="overview__subtitle">{{ study.subtitle }}</p>

        <div class="overview__body">
          <p v-for="(para, i) in study.intro" :key="i" class="overview__para">
            {{ para }}
          </p>
        </div>

        <dl class="facttable">
          <div v-for="fact in studyFacts" :key="fact.label" class="facttable__row">
            <dt class="facttable__label">{{ fact.label }}</dt>
            <dd class="facttable__value">{{ fact.value }}</dd>
          </div>
        </dl>

        <div class="overview__plates">
          <AppFigure
            :figure="{
              src: '/media/sts2-penance-gameplay.jpg',
              alt: '《杀戮尖塔 2》斥罪 Mod 的实机战斗画面。',
              width: 1440,
              height: 807,
              caption: '实机画面',
            }"
            priority
          />
          <AppFigure
            :figure="{
              src: '/media/sts2-penance-cover.jpg',
              alt: '斥罪 Mod 的竖构封面图。',
              width: 132,
              height: 195,
              maxWidth: 132,
            }"
            shape="portrait"
          />
        </div>

        <p class="overview__link">
          <ExternalLink :href="study.repo.href" :label="study.repo.label" />
        </p>
      </div>
    </header>

    <!-- B. What it is -->
    <section id="overview-mechanics" class="mechanics">
      <div class="mechanics__inner">
        <h2 class="mechanics__title">这个 Mod 是什么</h2>
        <p class="mechanics__intro">
          一个把《明日方舟》的叙拉古法官斥罪带进尖塔的自定义角色模组。它的玩法围绕四套相互联动的机制展开。
        </p>

        <dl class="specs">
          <div
            v-for="m in mechanics"
            :key="m.key"
            class="spec"
            :class="{ 'spec--barrier': m.barrier }"
          >
            <dt class="spec__name">{{ m.name }}</dt>
            <dd class="spec__body">{{ m.body }}</dd>
          </div>
        </dl>
      </div>
    </section>

    <!-- C, D, E. The three engineering problems -->
    <StudyChapter :section="dualApi" tone="alt" />
    <StudyChapter :section="multiplayer" />
    <StudyChapter :section="contentOrg" tone="alt" />

    <!-- F. Mechanics specification -->
    <section id="mechanics-spec" class="spec-section">
      <div class="spec-section__inner">
        <h2 class="spec-section__title">机制规格</h2>
        <p class="spec-section__intro">
          四套核心机制的触发时机、数值来源、联动关系与实现位置。
        </p>

        <div class="spec-section__table-wrap">
          <table class="mtable">
            <caption class="u-visually-hidden">
              四套核心机制的规格对照
            </caption>
            <thead>
              <tr>
                <th scope="col">机制</th>
                <th scope="col">触发时机</th>
                <th scope="col">数值来源</th>
                <th scope="col">联动</th>
                <th scope="col">实现位置</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="spec in mechanicSpecs" :key="spec.key">
                <th scope="row" class="mtable__name">
                  {{ spec.name }}
                </th>
                <td>{{ spec.trigger }}</td>
                <td>{{ spec.source }}</td>
                <td>{{ spec.interaction }}</td>
                <td class="mtable__impl">{{ spec.impl }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>

    <!-- G. From STS1 to here -->
    <section id="from-sts1" class="from">
      <div class="from__inner">
        <h2 class="from__title">从杀戮尖塔 1 到这里</h2>
        <p class="from__intro">
          这个模组不是凭空开始的。同一套角色设计在两代引擎里各实现过一次，第二代要解决的
          问题有很大一部分来自第一代踩过的坑。
        </p>

        <div class="spec-section__table-wrap">
          <table class="ftable">
            <caption class="u-visually-hidden">杀戮尖塔 1 与 2 的实现方式对照</caption>
            <thead>
              <tr>
                <th scope="col">维度</th>
                <th scope="col">杀戮尖塔 1</th>
                <th scope="col">杀戮尖塔 2</th>
              </tr>
            </thead>
          <tbody>
              <tr v-for="row in evolutionRows" :key="row.dimension">
                <th scope="row">{{ row.dimension }}</th>
                <td>{{ row.sts1 }}</td>
                <td>{{ row.sts2 }}</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div class="from__pairs">
          <div v-for="pair in comparisons" :key="pair.id" class="from__pair">
            <h3 class="from__pair-title">{{ pair.label }}</h3>
            <p class="from__pair-q">{{ pair.question }}</p>
            <p class="from__pair-take">{{ pair.takeaway }}</p>
          </div>
        </div>

        <p class="from__link">
          <RouterLink class="inlinelink" to="/#evolution">
            在主页看完整的代码对照<span aria-hidden="true"> →</span>
          </RouterLink>
        </p>
      </div>
    </section>

    <!-- H. Now and later -->
    <section id="current" class="current">
      <div class="current__inner">
        <h2 class="current__title">现在与以后</h2>
        <p v-for="(para, i) in studyCurrent.body" :key="i" class="current__para">
          {{ para }}
        </p>

        <h3 class="current__subtitle">反馈渠道</h3>
        <dl class="channels">
          <div v-for="ch in studyCurrent.channels" :key="ch.label" class="channels__row">
            <dt class="channels__label">{{ ch.label }}</dt>
            <dd class="channels__value">
              <ExternalLink v-if="ch.kind === 'link'" :href="ch.href" :label="ch.value" />
              <span v-else class="channels__text">{{ ch.value }}</span>
            </dd>
          </div>
        </dl>
      </div>
    </section>

    <div class="back">
      <div class="back__inner">
        <RouterLink class="inlinelink" to="/">
          <span aria-hidden="true">← </span>返回主页
        </RouterLink>
      </div>
    </div>
  </article>
</template>

<style scoped>
/* --- A. Overview -------------------------------------------------------- */
.overview {
  padding-block: var(--space-7) var(--space-8);
  border-bottom: 1px solid var(--rule);
}

.overview__inner,
.mechanics__inner,
.spec-section__inner,
.from__inner,
.current__inner,
.back__inner {
  width: 100%;
  max-width: var(--container-max);
  margin-inline: auto;
  padding-inline: var(--gutter);
}

.crumbs {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: var(--space-2);
  font-family: var(--font-mono);
  font-size: var(--fs-tiny);
  margin-bottom: var(--space-6);
}

.crumbs__link {
  color: var(--ink-faint);
  text-decoration: underline;
  text-decoration-color: var(--rule-strong);
  text-underline-offset: 3px;
}

.crumbs__link:hover {
  color: var(--seal-deep);
}

.crumbs__sep {
  color: var(--rule-strong);
}

.crumbs__current {
  color: var(--ink-muted);
}

.overview__status {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  margin-bottom: var(--space-4);
}

.overview__year {
  color: var(--ink-faint);
  font-size: var(--fs-tiny);
}

.overview__title {
  max-width: 22em;
  font-family: var(--font-serif);
  font-size: var(--fs-h1);
  font-weight: 600;
  line-height: 1.3;
  color: var(--ink);
}

.overview__subtitle {
  max-width: 30em;
  margin-top: var(--space-4);
  font-size: var(--fs-h3);
  line-height: 1.5;
  color: var(--ink-muted);
}

.overview__body {
  margin-top: var(--space-6);
}

.overview__para {
  max-width: var(--measure);
  color: var(--ink-muted);
  font-size: var(--fs-small);
}

.facttable {
  margin: var(--space-7) 0 0;
}

.facttable__row {
  display: grid;
  grid-template-columns: 9em minmax(0, 1fr);
  gap: var(--space-4);
  align-items: baseline;
  padding-block: var(--space-2);
  border-bottom: 1px solid var(--rule);
}

.facttable__row:first-child {
  border-top: 1px solid var(--rule-strong);
}

.facttable__label {
  font-family: var(--font-mono);
  font-size: var(--fs-tiny);
  color: var(--ink-faint);
}

.facttable__value {
  margin: 0;
  font-family: var(--font-mono);
  font-size: var(--fs-mono);
  color: var(--ink);
}

.overview__plates {
  display: grid;
  gap: var(--space-5);
  margin-top: var(--space-7);
  align-items: start;
}

@media (min-width: 768px) {
  .overview__plates {
    grid-template-columns: minmax(0, 1fr) auto;
    gap: var(--space-6);
  }
}

.overview__link {
  margin-top: var(--space-5);
}

/* --- B. Mechanics ------------------------------------------------------- */
.mechanics {
  padding-block: var(--space-7);
  border-bottom: 1px solid var(--rule);
}

.mechanics__title,
.spec-section__title,
.from__title,
.current__title {
  font-family: var(--font-serif);
  font-size: var(--fs-h2);
  font-weight: 600;
  color: var(--ink);
}

.mechanics__intro,
.spec-section__intro,
.from__intro {
  max-width: var(--measure);
  margin-top: var(--space-3);
  color: var(--ink-muted);
  font-size: var(--fs-small);
}

.specs {
  margin: var(--space-6) 0 0;
  border-top: 1px solid var(--rule-strong);
}

.spec {
  padding: var(--space-4) 0 var(--space-4) var(--space-4);
  border-bottom: 1px solid var(--rule);
  border-left: 2px solid transparent;
}

/* Barrier keeps its own local colour — never part of the global palette. */
.spec--barrier {
  border-left-color: var(--barrier);
}

.spec__name {
  font-family: var(--font-mono);
  font-size: var(--fs-mono);
  color: var(--ink);
  margin-bottom: var(--space-2);
}

.spec__body {
  margin: 0;
  max-width: var(--measure);
  color: var(--ink-muted);
  font-size: var(--fs-small);
}

/* --- F. Specification table --------------------------------------------- */
.spec-section {
  padding-block: var(--space-7);
  background: var(--paper-band);
  border-bottom: 1px solid var(--rule);
}

.spec-section__table-wrap {
  margin-top: var(--space-6);
  overflow-x: auto;
}

.mtable,
.ftable {
  width: 100%;
  border-collapse: collapse;
  text-align: left;
  min-width: 720px;
}

.mtable th,
.mtable td,
.ftable th,
.ftable td {
  padding: var(--space-3) var(--space-4) var(--space-3) 0;
  border-bottom: 1px solid var(--rule);
  vertical-align: top;
  font-size: var(--fs-small);
  color: var(--ink-muted);
}

.mtable thead th,
.ftable thead th {
  border-bottom: 1px solid var(--rule-strong);
  font-family: var(--font-mono);
  font-size: var(--fs-tiny);
  font-weight: 400;
  color: var(--ink-faint);
}

.mtable tbody th,
.ftable tbody th {
  font-weight: 600;
  color: var(--ink);
  white-space: nowrap;
}

/* One uniform leading rule per mechanism. Marking only Barrier implied it was
   somehow set apart, which it is not. The rule sits at the table's left edge,
   with a gutter between it and the text. */
.mtable tbody th.mtable__name {
  border-left: 2px solid var(--rule-strong);
  padding-left: var(--space-4);
}

.mtable__impl {
  font-family: var(--font-mono);
  font-size: var(--fs-tiny);
  color: var(--ink-faint);
}

/* --- G. From STS1 ------------------------------------------------------- */
.from {
  padding-block: var(--space-7);
  border-bottom: 1px solid var(--rule);
}

.from .spec-section__table-wrap {
  margin-top: var(--space-6);
}

.from__pairs {
  margin-top: var(--space-7);
  display: grid;
  gap: var(--space-6);
}

.from__pair-title {
  font-family: var(--font-mono);
  font-size: var(--fs-mono);
  font-weight: 400;
  color: var(--seal);
  margin-bottom: var(--space-2);
}

.from__pair-q {
  max-width: var(--measure);
  color: var(--ink-muted);
  font-size: var(--fs-small);
}

.from__pair-take {
  max-width: var(--measure);
  margin-top: var(--space-3);
  padding-left: var(--space-4);
  border-left: 2px solid var(--bronze);
  color: var(--ink);
  font-size: var(--fs-small);
}

.from__link {
  margin-top: var(--space-6);
}

/* --- H. Current --------------------------------------------------------- */
.current {
  padding-block: var(--space-7);
  background: var(--paper-band);
  border-bottom: 1px solid var(--rule);
}

.current__para {
  max-width: var(--measure);
  margin-top: var(--space-3);
  color: var(--ink-muted);
  font-size: var(--fs-small);
}

.current__subtitle {
  margin-top: var(--space-6);
  font-family: var(--font-serif);
  font-size: var(--fs-h3);
  font-weight: 600;
  color: var(--ink);
}

.channels {
  margin: var(--space-4) 0 0;
  max-width: 46em;
}

.channels__row {
  display: grid;
  grid-template-columns: minmax(0, 11em) minmax(0, 1fr);
  gap: var(--space-2) var(--space-4);
  align-items: baseline;
  padding-block: var(--space-3);
  border-bottom: 1px solid var(--rule);
}

.channels__row:first-child {
  border-top: 1px solid var(--rule-strong);
}

.channels__label {
  font-family: var(--font-mono);
  font-size: var(--fs-tiny);
  color: var(--ink-faint);
}

.channels__value {
  margin: 0;
  min-width: 0;
}

.channels__text {
  font-family: var(--font-mono);
  font-size: var(--fs-mono);
  color: var(--ink-soft);
  letter-spacing: 0.05em;
}

/* Stack the label above the value on narrow screens. */
@media (max-width: 639px) {
  .channels__row {
    grid-template-columns: minmax(0, 1fr);
    gap: var(--space-1);
  }
}

/* --- Back --------------------------------------------------------------- */
.back {
  padding-block: var(--space-6);
}

.inlinelink {
  display: inline-block;
  min-height: 44px;
  padding-block: var(--space-2);
  color: var(--seal);
  font-family: var(--font-mono);
  font-size: var(--fs-mono);
  text-decoration: underline;
  text-decoration-color: transparent;
  text-underline-offset: 4px;
  transition: color 120ms ease, text-decoration-color 120ms ease;
}

.inlinelink:hover {
  color: var(--seal-deep);
  text-decoration-color: var(--seal);
}

@media (min-width: 1024px) {
  .overview {
    padding-block: var(--space-8) var(--space-9);
  }

  .mechanics,
  .spec-section,
  .from,
  .current {
    padding-block: var(--space-9);
  }

  .from__pairs {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: var(--space-6);
  }
}
</style>
