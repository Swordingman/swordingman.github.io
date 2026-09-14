<script setup lang="ts">
/**
 * Grid container. Max width 1200px, responsive gutters (spec §5.1).
 */
</script>

<template>
  <div class="container">
    <slot />
  </div>
</template>

<style scoped>
.container {
  width: 100%;
  max-width: var(--container-max);
  margin-inline: auto;
  padding-inline: var(--gutter);
}
</style>
