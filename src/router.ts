import { createRouter, createWebHistory, type RouteRecordRaw } from "vue-router";

/**
 * Routes (spec §1.2).
 *
 * The home page carries identity, Selected Work, Evolution, In Development,
 * Earlier Work and About. Exactly one deep page exists: the STS2 Penance
 * case study. Sections inside the home page are plain anchors, so the header
 * must use `<a href="#id">` there and `<RouterLink>` to the case study.
 */
const routes: RouteRecordRaw[] = [
  {
    path: "/",
    name: "home",
    component: () => import("./pages/HomePage.vue"),
  },
  {
    path: "/work/sts2-penance",
    name: "case-sts2-penance",
    component: () => import("./pages/CaseStudyPenance.vue"),
  },
  {
    // Anything else returns to the home page rather than showing a dead end.
    path: "/:pathMatch(.*)*",
    redirect: "/",
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, _from, savedPosition) {
    if (savedPosition) return savedPosition;
    if (to.hash) {
      return { el: to.hash, top: 72, behavior: "smooth" };
    }
    return { top: 0, behavior: "instant" };
  },
});

export default router;
