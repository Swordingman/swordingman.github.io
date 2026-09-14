<script setup lang="ts">
/**
 * A screenshot presented as a plate tipped into the page.
 *
 * The frame reserves its box from the declared intrinsic size so nothing
 * shifts as images arrive. Frames are warm and low-contrast; no glow, no hard
 * modern border.
 */
import type { Figure } from "../data/types";

const props = withDefaults(
  defineProps<{
    figure: Figure;
    /** "wide" fills the column; "portrait" suits a narrow source. */
    shape?: "wide" | "portrait";
    /** First image on a page loads eagerly so LCP is not delayed. */
    priority?: boolean;
  }>(),
  { shape: "wide", priority: false },
);

const ratio = `${props.figure.width} / ${props.figure.height}`;
const shape = props.figure.shape ?? props.shape;
</script>

<template>
  <figure
    class="plate"
    :class="`plate--${shape}`"
    :style="{ maxWidth: figure.maxWidth ? `${figure.maxWidth}px` : undefined }"
  >
    <!-- The aspect box wraps only the image, so the caption (if any) sits
         outside it and is never squeezed or cropped. -->
    <div class="plate__frame" :style="{ aspectRatio: ratio }">
      <img
        class="plate__img"
        :src="figure.src"
        :alt="figure.alt"
        :width="figure.width"
        :height="figure.height"
        :loading="priority ? 'eager' : 'lazy'"
        :fetchpriority="priority ? 'high' : 'auto'"
        decoding="async"
      />
    </div>
    <figcaption v-if="figure.caption" class="plate__caption">
      {{ figure.caption }}
    </figcaption>
  </figure>
</template>

<style scoped>
.plate {
  margin: 0;
}

.plate__frame {
  overflow: hidden;
  background: var(--paper-inset);
  border: 1px solid var(--rule-strong);
  border-radius: var(--radius-2);
  box-shadow: var(--shadow-lift);
}

.plate__img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
}

/* A narrow source is shown at its own size, centred. It must shrink-wrap:
   as a block it would stretch to the column while its aspect-ratio box sized
   itself from the element width, distorting the frame. */
.plate--portrait {
  display: inline-block;
  width: auto;
  margin-inline: auto;
}

/* Centre it without stretching: the parent grid/flex item aligns it. */
.plate--portrait .plate__frame {
  width: auto;
}

.plate--portrait .plate__img {
  height: auto;
}

.plate__caption {
  margin-top: var(--space-3);
  color: var(--ink-faint);
  font-family: var(--font-mono);
  font-size: var(--fs-tiny);
}
</style>
