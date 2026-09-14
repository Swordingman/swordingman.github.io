<script setup lang="ts">
/**
 * Case-study chapter (spec §2.9, sections C/D/E).
 *
 * One narrative problem per chapter: a meta rail (chapter number, files
 * touched, key mechanism) beside a sequence of heading + prose + code blocks.
 * Same rail device as the home page, so the deep page reads as part of the
 * same archive rather than a different site.
 */
import CodeBlock from "./CodeBlock.vue";
import AppFigure from "./AppFigure.vue";
import type { StudySection } from "../data/study";

defineProps<{ section: StudySection; tone?: "base" | "alt" }>();
</script>

<template>
  <section
    :id="section.id"
    class="chapter"
    :class="tone === 'alt' ? 'chapter--alt' : 'chapter--base'"
  >
    <div class="chapter__inner">
      <div class="chapter__aside">
        <p class="u-label">难点 {{ section.index }}</p>
        <dl class="chapter__meta">
          <div class="chapter__row">
            <dt>涉及文件</dt>
            <dd>
              <span v-for="file in section.files" :key="file" class="chapter__file u-break">
                {{ file }}
              </span>
            </dd>
          </div>
          <div class="chapter__row">
            <dt>关键机制</dt>
            <dd>{{ section.mechanism }}</dd>
          </div>
        </dl>
      </div>

      <div class="chapter__main">
        <h2 class="chapter__title">{{ section.title }}</h2>

        <div v-for="block in section.blocks" :key="block.heading" class="block">
          <h3 class="block__heading">{{ block.heading }}</h3>
          <p v-for="(para, i) in block.body" :key="i" class="block__para">
            {{ para }}
          </p>
          <div v-if="block.figures?.length" class="block__figures">
            <AppFigure v-for="fig in block.figures" :key="fig.src" :figure="fig" />
          </div>
          <CodeBlock
            v-if="block.code"
            class="block__code"
            :file="block.code.file"
            :path="block.code.path"
            :code="block.code.code"
          />
          <p v-if="block.code?.caption" class="block__caption">
            {{ block.code.caption }}
          </p>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.chapter {
  padding-block: var(--space-7);
  border-bottom: 1px solid var(--rule);
}

.chapter--base {
  background: var(--paper);
}

.chapter--alt {
  background: var(--paper-band);
}

.chapter__inner {
  display: grid;
  /* See CodeCompare: an `auto` track would be widened by long file names. */
  grid-template-columns: minmax(0, 1fr);
  gap: var(--space-5);
  width: 100%;
  max-width: var(--container-max);
  margin-inline: auto;
  padding-inline: var(--gutter);
}

.chapter__meta {
  margin: var(--space-3) 0 0;
}

.chapter__row {
  margin-bottom: var(--space-3);
}

.chapter__row dt {
  font-family: var(--font-mono);
  font-size: var(--fs-tiny);
  color: var(--ink-faint);
  margin-bottom: 2px;
}

.chapter__row dd {
  margin: 0;
  font-family: var(--font-mono);
  font-size: var(--fs-tiny);
  line-height: 1.8;
  color: var(--ink-muted);
}

.chapter__file {
  display: block;
}

.chapter__title {
  font-family: var(--font-serif);
  font-size: var(--fs-h2);
  font-weight: 600;
  line-height: 1.35;
  color: var(--ink);
  margin-bottom: var(--space-5);
}

.block + .block {
  margin-top: var(--space-6);
}

.block__heading {
  font-family: var(--font-serif);
  font-size: var(--fs-h3);
  font-weight: 600;
  color: var(--ink);
  margin-bottom: var(--space-3);
}

.block__para {
  max-width: var(--measure);
  color: var(--ink-muted);
  font-size: var(--fs-small);
}

.block__para + .block__para {
  margin-top: var(--space-3);
}

.block__code {
  margin-top: var(--space-4);
}

.block__figures {
  display: grid;
  gap: var(--space-5);
  margin-top: var(--space-4);
}

/* Two-up where a chapter has a pair of related captures. */
@media (min-width: 768px) {
  .block__figures--pair {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

.block__caption {
  margin-top: var(--space-3);
  max-width: var(--measure);
  color: var(--ink-faint);
  font-size: var(--fs-tiny);
  line-height: 1.7;
}

@media (min-width: 1024px) {
  .chapter {
    padding-block: var(--space-9);
  }

  .chapter__inner {
    grid-template-columns: 200px minmax(0, 1fr);
    gap: 0;
  }

  .chapter__aside {
    padding-right: var(--space-6);
    border-right: 1px solid var(--rule);
  }

  .chapter__main {
    padding-left: var(--space-6);
    max-width: 720px;
  }
}
</style>
