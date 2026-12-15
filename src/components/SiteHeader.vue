<script setup lang="ts">
/**
 * Site header (spec §2.1).
 *
 * Sticky, 56px desktop / 52px mobile. On mobile the navigation collapses into
 * a full-screen drawer; the external profile links stay reachable inside it.
 *
 * Sections are addressed as `/#id` rather than `#id` so the same header works
 * on the case-study route: from there, a nav click returns to the home page
 * and scrolls to the section in one action.
 */
import { ref, onMounted, onBeforeUnmount, watch, computed } from "vue";
import { RouterLink, useRoute } from "vue-router";
import ExternalLink from "./ExternalLink.vue";
import { identity, links } from "../data/about";

interface NavItem {
  id: string;
  label: string;
}

const NAV_ITEMS: NavItem[] = [
  { id: "selected-work", label: "角色 Mod" },
  { id: "evolution", label: "演进与工具" },
  { id: "in-development", label: "开发中" },
  { id: "engineering", label: "工程与全栈" },
  { id: "earlier-work", label: "其他原型" },
  { id: "about", label: "关于" },
];

const route = useRoute();
const isHome = computed(() => route.path === "/");

const menuOpen = ref(false);
const activeId = ref<string>("");

function toggleMenu() {
  menuOpen.value = !menuOpen.value;
}

function closeMenu() {
  menuOpen.value = false;
}

function onKeydown(event: KeyboardEvent) {
  if (event.key === "Escape") closeMenu();
}

// Close the drawer whenever the route changes.
watch(() => route.fullPath, closeMenu);

// Lock body scroll while the drawer is open.
watch(menuOpen, (open) => {
  document.body.style.overflow = open ? "hidden" : "";
});

let observer: IntersectionObserver | undefined;

function observeSections() {
  observer?.disconnect();
  activeId.value = "";

  if (!isHome.value) return;

  // Wait for the home page to render before looking the sections up.
  requestAnimationFrame(() => {
    const targets = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => el !== null,
    );
    if (targets.length === 0) return;

    observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) activeId.value = visible.target.id;
      },
      { rootMargin: "-30% 0px -60% 0px", threshold: [0, 0.25, 0.5, 1] },
    );

    targets.forEach((el) => observer?.observe(el));
  });
}

onMounted(() => {
  window.addEventListener("keydown", onKeydown);
  observeSections();
});

watch(isHome, observeSections);

onBeforeUnmount(() => {
  window.removeEventListener("keydown", onKeydown);
  observer?.disconnect();
  document.body.style.overflow = "";
});
</script>

<template>
  <header class="header">
    <a class="skip" href="#main">跳到主内容</a>

    <div class="header__inner">
      <RouterLink class="brand" to="/" @click="closeMenu">
        <span class="brand__name">{{ identity.realName }} · {{ identity.name }}</span>
        <span class="brand__handle">{{ identity.handle }}</span>
      </RouterLink>

      <nav class="nav" aria-label="主导航">
        <ul class="nav__list" role="list">
          <li v-for="item in NAV_ITEMS" :key="item.id">
            <RouterLink
              class="nav__link"
              :class="{ 'nav__link--active': activeId === item.id }"
              :to="`/#${item.id}`"
            >
              {{ item.label }}
            </RouterLink>
          </li>
          <li class="nav__ext">
            <ExternalLink :href="links.github" label="GitHub" />
          </li>
          <li class="nav__ext">
            <ExternalLink :href="links.bilibili" label="Bilibili" />
          </li>
        </ul>
      </nav>

      <button
        class="menu"
        type="button"
        :aria-expanded="menuOpen"
        aria-controls="mobile-drawer"
        @click="toggleMenu"
      >
        <span class="u-visually-hidden">
          {{ menuOpen ? "关闭菜单" : "打开菜单" }}
        </span>
        <span class="menu__bars" :class="{ 'menu__bars--open': menuOpen }" aria-hidden="true">
          <span></span><span></span>
        </span>
      </button>
    </div>

    <!-- Mobile drawer -->
    <div v-show="menuOpen" id="mobile-drawer" class="drawer">
      <ul class="drawer__list" role="list">
        <li v-for="item in NAV_ITEMS" :key="item.id">
          <RouterLink class="drawer__link" :to="`/#${item.id}`" @click="closeMenu">
            {{ item.label }}
          </RouterLink>
        </li>
      </ul>
      <div class="drawer__ext">
        <ExternalLink :href="links.github" label="GitHub" />
        <ExternalLink :href="links.bilibili" label="Bilibili" />
      </div>
    </div>
  </header>
</template>

<style scoped>
.header {
  position: sticky;
  top: 0;
  z-index: 20;
  /* A sheet of paper laid over the page: warm, slightly translucent, with a
     printed rule beneath rather than a shadow. */
  background: color-mix(in srgb, var(--paper) 92%, transparent);
  backdrop-filter: blur(6px);
  border-bottom: 1px solid var(--rule-strong);
  box-shadow: 0 1px 0 rgba(44, 34, 25, 0.02);
}

.header__inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-4);
  height: var(--header-h);
  max-width: var(--container-max);
  margin-inline: auto;
  padding-inline: var(--gutter);
}

.brand {
  display: flex;
  align-items: baseline;
  gap: var(--space-2);
  min-width: 0;
}

.brand__name {
  font-family: var(--font-serif);
  font-size: var(--fs-small);
  color: var(--ink);
}

.brand__handle {
  font-family: var(--font-mono);
  font-size: var(--fs-tiny);
  color: var(--ink-faint);
}

.nav__list {
  display: flex;
  align-items: center;
  gap: var(--space-5);
  margin: 0;
  padding: 0;
}

.nav__link {
  display: inline-block;
  font-family: var(--font-mono);
  font-size: var(--fs-mono);
  color: var(--ink-muted);
  padding-block: var(--space-1);
  border-bottom: 2px solid transparent;
  transition: color 120ms ease, border-color 120ms ease;
}

.nav__link:hover {
  color: var(--ink);
}

.nav__link--active {
  color: var(--seal);
  border-bottom-color: var(--seal);
}

/* --- Mobile: hide inline nav, show menu button -------------------------- */
.menu {
  display: flex;
  align-items: center;
  justify-content: center;
  /* 44px minimum touch target, visual size stays small. */
  min-width: 44px;
  min-height: 44px;
  margin-right: calc(var(--space-3) * -1);
}

.menu__bars {
  display: block;
  position: relative;
  width: 18px;
  height: 12px;
}

.menu__bars span {
  position: absolute;
  left: 0;
  width: 100%;
  height: 1.5px;
  background: var(--ink-muted);
  transition: transform 160ms ease, opacity 160ms ease;
}

.menu__bars span:first-child {
  top: 0;
}

.menu__bars span:last-child {
  bottom: 0;
}

.menu__bars--open span:first-child {
  transform: translateY(5.5px) rotate(45deg);
}

.menu__bars--open span:last-child {
  transform: translateY(-5.5px) rotate(-45deg);
}

.drawer {
  position: fixed;
  inset: var(--header-h) 0 0 0;
  background: var(--paper);
  border-top: 1px solid var(--rule);
  padding: var(--space-6) var(--gutter);
  overflow-y: auto;
}

.drawer__list {
  display: flex;
  flex-direction: column;
  margin: 0;
  padding: 0;
  border-bottom: 1px solid var(--rule);
}

.drawer__link {
  display: block;
  padding: var(--space-4) 0;
  border-top: 1px solid var(--rule);
  font-family: var(--font-serif);
  font-size: var(--fs-h3);
  color: var(--ink);
}

.drawer__ext {
  display: flex;
  gap: var(--space-6);
  padding-top: var(--space-5);
}

@media (min-width: 1024px) {
  .menu,
  .drawer {
    display: none;
  }
}

@media (max-width: 1023px) {
  .nav {
    display: none;
  }
}

/* Keyboard users reach this first. */
.skip {
  position: absolute;
  left: var(--space-4);
  top: -100px;
  z-index: 30;
  padding: var(--space-2) var(--space-4);
  background: var(--paper-inset);
  border: 1px solid var(--seal);
  border-radius: var(--radius-1);
  font-family: var(--font-mono);
  font-size: var(--fs-mono);
  color: var(--ink);
  transition: top 120ms ease;
}

.skip:focus {
  top: var(--space-2);
}
</style>
