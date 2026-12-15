<script setup lang="ts">
/**
 * A screenshot presented as a plate tipped into the page.
 *
 * Reserves its box from intrinsic dimensions to prevent layout shift.
 * Wide screenshots support click-to-inspect lightbox zoom.
 */
import { computed, onBeforeUnmount, onMounted, ref } from "vue";
import type { Figure } from "../data/types";

const props = withDefaults(
  defineProps<{
    figure: Figure;
    /** "wide" fills the column; "portrait" suits a narrow source. */
    shape?: "wide" | "portrait";
    /** First image on a page loads eagerly so LCP is not delayed. */
    priority?: boolean;
    /** Allow clicking to inspect full resolution in a lightbox. */
    zoomable?: boolean;
  }>(),
  { shape: "wide", priority: false, zoomable: true },
);

const ratio = computed(() => `${props.figure.width} / ${props.figure.height}`);
const resolvedShape = computed(() => props.figure.shape ?? props.shape);
const canZoom = computed(
  () => props.zoomable && resolvedShape.value !== "portrait" && props.figure.width >= 600,
);

const zoomed = ref(false);

function openZoom() {
  if (!canZoom.value) return;
  zoomed.value = true;
}

function closeZoom() {
  zoomed.value = false;
}

function onKeydown(e: KeyboardEvent) {
  if (e.key === "Escape" && zoomed.value) {
    closeZoom();
  }
}

onMounted(() => window.addEventListener("keydown", onKeydown));
onBeforeUnmount(() => window.removeEventListener("keydown", onKeydown));
</script>

<template>
  <figure
    class="plate"
    :class="`plate--${resolvedShape}`"
    :style="{ maxWidth: figure.maxWidth ? `${figure.maxWidth}px` : undefined }"
  >
    <div
      class="plate__frame"
      :class="{ 'plate__frame--zoomable': canZoom }"
      :style="{ aspectRatio: ratio }"
      :role="canZoom ? 'button' : undefined"
      :tabindex="canZoom ? 0 : undefined"
      :aria-label="canZoom ? `放大查看：${figure.caption ?? figure.alt}` : undefined"
      @click="openZoom"
      @keydown.enter.prevent="openZoom"
      @keydown.space.prevent="openZoom"
    >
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
      <span v-if="canZoom" class="plate__zoom-hint u-mono" aria-hidden="true">查看大图</span>
    </div>
    <figcaption v-if="figure.caption" class="plate__caption">
      {{ figure.caption }}
    </figcaption>

    <Teleport to="body">
      <div
        v-if="zoomed"
        class="lightbox"
        role="dialog"
        aria-modal="true"
        :aria-label="figure.caption ?? figure.alt"
        @click.self="closeZoom"
      >
        <div class="lightbox__stage">
          <button
            class="lightbox__close u-mono"
            type="button"
            aria-label="关闭大图"
            @click="closeZoom"
          >
            关闭 ×
          </button>
          <img
            class="lightbox__img"
            :src="figure.src"
            :alt="figure.alt"
            :width="figure.width"
            :height="figure.height"
          />
          <p v-if="figure.caption" class="lightbox__caption u-mono">
            {{ figure.caption }}
          </p>
        </div>
      </div>
    </Teleport>
  </figure>
</template>

<style scoped>
.plate {
  margin: 0;
}

.plate__frame {
  position: relative;
  overflow: hidden;
  background: var(--paper-inset);
  border: 1px solid var(--rule-strong);
  border-radius: var(--radius-2);
  box-shadow: var(--shadow-lift);
}

.plate__frame--zoomable {
  cursor: zoom-in;
  transition: border-color 160ms var(--ease), box-shadow 160ms var(--ease);
}

.plate__frame--zoomable:hover {
  border-color: var(--bronze);
}

.plate__img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
  transition: transform 240ms var(--ease);
}

.plate__frame--zoomable:hover .plate__img {
  transform: scale(1.015);
}

.plate__zoom-hint {
  position: absolute;
  right: var(--space-2);
  bottom: var(--space-2);
  padding: 2px var(--space-2);
  background: rgba(28, 25, 23, 0.72);
  color: var(--paper-raised);
  border-radius: var(--radius-1);
  font-size: 11px;
  opacity: 0;
  pointer-events: none;
  transition: opacity 160ms var(--ease);
}

.plate__frame--zoomable:hover .plate__zoom-hint,
.plate__frame--zoomable:focus-visible .plate__zoom-hint {
  opacity: 1;
}

.plate--portrait {
  display: inline-block;
  width: auto;
  margin-inline: auto;
}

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

.lightbox {
  position: fixed;
  inset: 0;
  z-index: 100;
  display: grid;
  place-items: center;
  padding: var(--space-5);
  background: rgba(24, 21, 18, 0.86);
  backdrop-filter: blur(4px);
}

.lightbox__stage {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: var(--space-3);
  max-width: min(1440px, 94vw);
  max-height: 92vh;
}

.lightbox__close {
  padding: var(--space-1) var(--space-3);
  border: 1px solid rgba(245, 242, 235, 0.35);
  border-radius: var(--radius-1);
  background: rgba(28, 25, 23, 0.7);
  color: var(--paper-raised);
  font-size: var(--fs-tiny);
  cursor: pointer;
}

.lightbox__close:hover {
  border-color: var(--paper-raised);
  background: var(--seal);
}

.lightbox__img {
  display: block;
  max-width: 100%;
  max-height: calc(92vh - 76px);
  width: auto;
  height: auto;
  border: 1px solid rgba(245, 242, 235, 0.2);
  border-radius: var(--radius-2);
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5);
}

.lightbox__caption {
  align-self: flex-start;
  color: rgba(245, 242, 235, 0.82);
  font-size: var(--fs-tiny);
}
</style>
