<script setup lang="ts">
/**
 * App shell.
 *
 * Header and footer wrap a router view, so the home page and the case study
 * share the same chrome, navigation and legal footer.
 */
import SiteHeader from "./components/SiteHeader.vue";
import SiteFooter from "./components/SiteFooter.vue";
</script>

<template>
  <SiteHeader />
  <main id="main">
    <RouterView />
  </main>
  <SiteFooter />
</template>
