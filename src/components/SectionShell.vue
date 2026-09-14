<script setup lang="ts">
/**
 * Section shell: label + rule + heading + optional intro, then content.
 *
 * `tone` selects the alternating band (spec §1.1). It changes the background
 * of the whole section — this is how the page reads as a sequence of
 * chapters without ever wrapping content in a card.
 */
defineProps<{
  /** e.g. "02" */
  index: string;
  /** e.g. "SELECTED WORK" */
  label: string;
  title?: string;
  intro?: string;
  tone?: "base" | "alt";
}>();
</script>

<template>
  <section
    class="section"
    :class="tone === 'alt' ? 'section--alt' : 'section--base'"
  >
    <div class="section__inner">
      <header class="section__head">
        <p class="u-label section__label">
          <span class="section__index">{{ index }}</span>
          <span class="section__sep" aria-hidden="true">/</span>
          <span>{{ label }}</span>
        </p>
        <hr class="section__rule" />
        <h2 v-if="title" class="section__title">{{ title }}</h2>
        <p v-if="intro" class="section__intro u-measure">{{ intro }}</p>
      </header>

      <slot />
    </div>
  </section>
</template>

<style scoped>
.section {
  padding-block: var(--space-7);
  border-bottom: 1px solid var(--rule);
}

/* The alternating band is a slightly deeper sheet, not a colour block. */
.section--alt {
  background-image: linear-gradient(
    180deg,
    rgba(44, 34, 25, 0.018) 0%,
    rgba(44, 34, 25, 0) 100%
  );
}

.section--base {
  background: var(--paper);
}

.section--alt {
  background: var(--paper-band);
}

.section__inner {
  width: 100%;
  max-width: var(--container-max);
  margin-inline: auto;
  padding-inline: var(--gutter);
}

.section__head {
  margin-bottom: var(--space-6);
}

.section__label {
  display: flex;
  gap: var(--space-2);
  margin-bottom: var(--space-3);
}

.section__index {
  color: var(--bronze);
}

.section__sep {
  color: var(--rule-strong);
}

.section__rule {
  height: 1px;
  border: 0;
  /* A printed rule: two hairlines read as one inked line on paper. */
  background: linear-gradient(
    90deg,
    var(--rule-ink) 0%,
    var(--rule-strong) 45%,
    var(--rule) 100%
  );
  margin: 0 0 var(--space-5);
}

.section__title {
  font-family: var(--font-serif);
  font-size: var(--fs-h2);
  font-weight: 600;
  line-height: 1.35;
  color: var(--ink);
}

.section__intro {
  margin-top: var(--space-3);
  color: var(--ink-muted);
  font-size: var(--fs-small);
}

@media (min-width: 1024px) {
  .section {
    padding-block: var(--space-9);
  }
}
</style>
