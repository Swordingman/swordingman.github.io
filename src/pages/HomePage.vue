<script setup lang="ts">
/**
 * Home page.
 *
 * Seven bands in browse order:
 *   Hero -> 01 Selected Work -> 02 Evolution & Tooling ->
 *   03 In Development -> 04 Engineering & Experience ->
 *   05 Earlier Work -> 06 About.
 */
import HeroSection from "../components/HeroSection.vue";
import SelectedWork from "../components/SelectedWork.vue";
import EvolutionSection from "../components/EvolutionSection.vue";
import DevelopmentSection from "../components/DevelopmentSection.vue";
import EngineeringSection from "../components/EngineeringSection.vue";
import EarlierWorkSection from "../components/EarlierWorkSection.vue";
import AboutSection from "../components/AboutSection.vue";
</script>

<template>
  <HeroSection />
  <SelectedWork />
  <EvolutionSection />
  <DevelopmentSection />
  <EngineeringSection />
  <EarlierWorkSection />
  <AboutSection />
</template>
