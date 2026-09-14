<script setup lang="ts">
/**
 * Home page (spec §5 IA).
 *
 * Six sections in browse order: identity, Selected Work, Evolution,
 * In Development, Earlier Work, About.
 */
import HeroSection from "../components/HeroSection.vue";
import SelectedWork from "../components/SelectedWork.vue";
import EvolutionSection from "../components/EvolutionSection.vue";
import DevelopmentSection from "../components/DevelopmentSection.vue";
import EarlierWorkSection from "../components/EarlierWorkSection.vue";
import AboutSection from "../components/AboutSection.vue";
</script>

<template>
  <HeroSection />
  <SelectedWork />
  <EvolutionSection />
  <DevelopmentSection />
  <EarlierWorkSection />
  <AboutSection />
</template>
