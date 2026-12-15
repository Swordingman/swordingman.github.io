<script setup lang="ts">
/**
 * Site footer.
 *
 * Carries the build-info statement and keeps the copyright disclosure
 * reachable from every route.
 */
import { RouterLink } from "vue-router";
import ExternalLink from "./ExternalLink.vue";
import { buildInfo, identity, links } from "../data/about";
</script>

<template>
  <footer class="footer">
    <div class="footer__inner">
      <div class="footer__top">
        <p class="footer__brand">
          <span class="footer__name">{{ identity.realName }} · {{ identity.name }}</span>
          <span class="footer__handle u-mono">{{ identity.handle }}</span>
        </p>

        <ul class="footer__links" role="list">
          <li><ExternalLink :href="links.github" label="GitHub" /></li>
          <li><ExternalLink :href="links.workshop" label="Steam 创意工坊" /></li>
          <li><ExternalLink :href="links.bilibili" label="Bilibili" /></li>
          <li class="footer__qq u-mono">{{ links.email }}</li>
        </ul>
      </div>

      <div class="footer__bottom">
        <p v-for="(line, i) in buildInfo" :key="i" class="footer__note">
          {{ line }}
        </p>
        <p class="footer__note">
          <RouterLink class="footer__legal" to="/#about">
            版权与第三方素材声明 →
          </RouterLink>
        </p>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  background: var(--paper);
  border-top: 1px solid var(--rule-strong);
  box-shadow: inset 0 1px 0 rgba(44, 34, 25, 0.02);
}

.footer__inner {
  max-width: var(--container-max);
  margin-inline: auto;
  padding: var(--space-6) var(--gutter);
}

.footer__top {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: var(--space-4);
  padding-bottom: var(--space-5);
}

.footer__brand {
  display: flex;
  align-items: baseline;
  gap: var(--space-2);
}

.footer__name {
  color: var(--ink);
  font-size: var(--fs-small);
}

.footer__handle {
  color: var(--ink-faint);
  font-size: var(--fs-tiny);
}

.footer__links {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: var(--space-5);
  margin: 0;
  padding: 0;
}

.footer__qq {
  color: var(--ink-faint);
  font-size: var(--fs-tiny);
  letter-spacing: 0.03em;
}

.footer__bottom {
  padding-top: var(--space-4);
  border-top: 1px solid var(--rule);
}

.footer__note {
  color: var(--ink-faint);
  font-family: var(--font-mono);
  font-size: var(--fs-tiny);
  line-height: 1.7;
}

.footer__legal {
  color: var(--seal);
  text-decoration: underline;
  text-underline-offset: 3px;
  text-decoration-color: color-mix(in srgb, var(--seal) 35%, transparent);
}

.footer__legal:hover {
  color: var(--seal-deep);
}
</style>
