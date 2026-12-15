<script setup lang="ts">
/**
 * Engineering & Commercial Experience.
 *
 * Bridges the game-Mod showcase with the author's full-stack software
 * engineering experience and standalone Web/desktop systems (EasyChat,
 * ChirpchumpBlog, MusicPlayer), presented in the same manuscript aesthetic.
 */
import SectionShell from "./SectionShell.vue";
import ExternalLink from "./ExternalLink.vue";
import { engineeringProjects, workExperience } from "../data/engineering";

const primaryProject = engineeringProjects[0];
const secondaryProjects = engineeringProjects.slice(1);
</script>

<template>
  <SectionShell
    id="engineering"
    index="04"
    label="Engineering & Experience"
    title="全栈工程与工作经历"
    intro="除了游戏模组与玩法原型，我也具备 1 年真实商业全栈交付经验，习惯从 UI 实现、前后端研发到 Linux / Nginx 线上部署运维独立走完端到端闭环。"
    tone="alt"
  >
    <!-- Commercial Work Experience -->
    <div class="exp">
      <h3 class="u-label exp__heading">商业工作经历</h3>
      <ol class="exp__list" role="list">
        <li v-for="job in workExperience" :key="job.id" class="exp__row">
          <div class="exp__rail">
            <p class="exp__period u-mono">{{ job.period }}</p>
            <p class="exp__role">{{ job.role }}</p>
            <ul class="tags" role="list">
              <li v-for="t in job.stack" :key="t" class="tag u-mono">{{ t }}</li>
            </ul>
          </div>

          <div class="exp__body">
            <h4 class="exp__company">{{ job.company }}</h4>
            <p class="exp__summary">{{ job.summary }}</p>
            <ul class="exp__bullets" role="list">
              <li v-for="b in job.bullets" :key="b" class="exp__bullet">{{ b }}</li>
            </ul>
          </div>
        </li>
      </ol>
    </div>

    <!-- Representative Full-Stack Projects -->
    <div class="eng">
      <h3 class="u-label eng__heading">代表性全栈与跨端项目</h3>

      <!-- Primary project (EasyChat) -->
      <article class="eng__lead">
        <div class="eng__lead-rail">
          <p class="eng__year u-mono">{{ primaryProject.year }}</p>
          <ul class="tags" role="list">
            <li v-for="t in primaryProject.stack" :key="t" class="tag u-mono">{{ t }}</li>
          </ul>
          <div class="eng__links">
            <ExternalLink
              v-for="lnk in primaryProject.links"
              :key="lnk.href"
              :href="lnk.href"
              :label="lnk.label"
            />
          </div>
        </div>

        <div class="eng__lead-main">
          <h4 class="eng__title">
            {{ primaryProject.name }}
            <span class="eng__sep" aria-hidden="true">—</span>
            <span class="eng__sub">{{ primaryProject.subtitle }}</span>
          </h4>
          <p class="eng__summary">{{ primaryProject.summary }}</p>
          <ul class="eng__highlights" role="list">
            <li v-for="item in primaryProject.highlights" :key="item.lead" class="eng__item">
              <span class="eng__item-lead">{{ item.lead }}</span>
              <span class="eng__item-body">{{ item.body }}</span>
            </li>
          </ul>
        </div>
      </article>

      <!-- Secondary projects pair -->
      <div class="eng__pair">
        <article v-for="proj in secondaryProjects" :key="proj.id" class="eng__card">
          <div class="eng__card-top">
            <span class="eng__year u-mono">{{ proj.year }}</span>
            <div class="eng__card-links">
              <ExternalLink
                v-for="lnk in proj.links"
                :key="lnk.href"
                :href="lnk.href"
                :label="lnk.label"
              />
            </div>
          </div>

          <h4 class="eng__title">{{ proj.name }}</h4>
          <p class="eng__sub-line">{{ proj.subtitle }}</p>

          <ul class="tags eng__card-tags" role="list">
            <li v-for="t in proj.stack" :key="t" class="tag u-mono">{{ t }}</li>
          </ul>

          <p class="eng__summary">{{ proj.summary }}</p>

          <ul class="eng__highlights" role="list">
            <li v-for="item in proj.highlights" :key="item.lead" class="eng__item">
              <span class="eng__item-lead">{{ item.lead }}</span>
              <span class="eng__item-body">{{ item.body }}</span>
            </li>
          </ul>
        </article>
      </div>
    </div>
  </SectionShell>
</template>

<style scoped>
.exp__heading,
.eng__heading {
  margin-bottom: var(--space-5);
}

.exp__list {
  margin: 0;
  padding: 0;
  border-top: 1px solid var(--rule-strong);
}

.exp__row {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: var(--space-4);
  padding-block: var(--space-5);
  border-bottom: 1px solid var(--rule);
}

.exp__period {
  color: var(--seal);
  font-size: var(--fs-tiny);
}

.exp__role {
  margin-top: var(--space-1);
  font-weight: 600;
  color: var(--ink);
  font-size: var(--fs-small);
}

.exp__company {
  font-family: var(--font-serif);
  font-size: var(--fs-h3);
  font-weight: 600;
  color: var(--ink);
}

.exp__summary {
  margin-top: var(--space-2);
  color: var(--ink-soft);
  font-size: var(--fs-small);
  max-width: 44em;
}

.exp__bullets {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
  margin: var(--space-3) 0 0;
  padding: 0;
  max-width: 44em;
}

.exp__bullet {
  position: relative;
  padding-left: var(--space-4);
  color: var(--ink-muted);
  font-size: var(--fs-small);
}

.exp__bullet::before {
  content: "";
  position: absolute;
  left: 0;
  top: 0.72em;
  width: 6px;
  height: 1px;
  background: var(--bronze);
}

/* --- Tech tags ---------------------------------------------------------- */
.tags {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
  margin: var(--space-3) 0 0;
  padding: 0;
}

.tag {
  padding: 2px var(--space-2);
  border: 1px solid var(--rule-strong);
  border-radius: var(--radius-1);
  background: var(--paper-raised);
  color: var(--ink-muted);
  font-size: 11px;
  line-height: 1.5;
}

/* --- Engineering projects ----------------------------------------------- */
.eng {
  margin-top: var(--space-8);
}

.eng__lead {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: var(--space-5);
  padding: var(--space-6);
  background: var(--paper-raised);
  border: 1px solid var(--rule-strong);
  border-radius: var(--radius-2);
  box-shadow: var(--shadow-leaf);
}

.eng__year {
  color: var(--ink-faint);
  font-size: var(--fs-tiny);
}

.eng__links {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-3) var(--space-4);
  margin-top: var(--space-4);
}

.eng__title {
  font-family: var(--font-serif);
  font-size: var(--fs-h3);
  font-weight: 600;
  color: var(--ink);
  line-height: 1.4;
}

.eng__sep {
  color: var(--rule-strong);
  margin-inline: 0.25em;
}

.eng__sub {
  font-family: var(--font-body);
  font-size: var(--fs-small);
  font-weight: 400;
  color: var(--ink-muted);
}

.eng__sub-line {
  margin-top: var(--space-1);
  font-size: var(--fs-tiny);
  color: var(--ink-faint);
}

.eng__summary {
  margin-top: var(--space-3);
  color: var(--ink-muted);
  font-size: var(--fs-small);
  max-width: 44em;
}

.eng__highlights {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
  margin: var(--space-4) 0 0;
  padding: 0;
  max-width: 44em;
}

.eng__item {
  font-size: var(--fs-small);
  line-height: 1.7;
}

.eng__item-lead {
  color: var(--ink);
  font-weight: 600;
  margin-right: 0.55em;
}

.eng__item-body {
  color: var(--ink-muted);
}

.eng__pair {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: var(--space-5);
  margin-top: var(--space-5);
}

.eng__card {
  display: flex;
  flex-direction: column;
  padding: var(--space-5);
  background: var(--paper-raised);
  border: 1px solid var(--rule-strong);
  border-radius: var(--radius-2);
  box-shadow: var(--shadow-leaf);
}

.eng__card-top {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: var(--space-3);
  margin-bottom: var(--space-3);
}

.eng__card-links {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-4);
}

.eng__card-tags {
  margin-top: var(--space-3);
}

@media (min-width: 1024px) {
  .exp__row {
    grid-template-columns: 240px minmax(0, 1fr);
    gap: 0;
  }

  .exp__rail {
    padding-right: var(--space-6);
    border-right: 1px solid var(--rule);
  }

  .exp__body {
    padding-left: var(--space-6);
  }

  .eng__lead {
    grid-template-columns: 240px minmax(0, 1fr);
    gap: 0;
  }

  .eng__lead-rail {
    padding-right: var(--space-6);
    border-right: 1px solid var(--rule);
  }

  .eng__lead-main {
    padding-left: var(--space-6);
  }

  .eng__links {
    flex-direction: column;
    gap: var(--space-2);
  }

  .eng__pair {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
</style>
