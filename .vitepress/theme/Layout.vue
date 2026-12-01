<script setup lang="ts">
import DefaultTheme from "vitepress/theme";
import { ref } from "vue";

import AnimatedLogo from "./components/AnimatedLogo.vue";
import HomeProjects from "./components/HomeProjects.vue";
import NotFound from "./components/NotFound.vue";
import SiteLayer from "./components/SiteLayer.vue";

const { Layout } = DefaultTheme;

// Clicking the hero logo plays the build-up animation again. The logo is
// decorative, so this is not needed to use the page.
const logo = ref<InstanceType<typeof AnimatedLogo> | null>(null);
</script>

<template>
  <Layout>
    <template #home-hero-image>
      <div
        class="home-logo"
        @click="logo?.play()"
      >
        <AnimatedLogo
          ref="logo"
          :duration="0.8"
        />
      </div>
    </template>

    <template #home-features-after>
      <HomeProjects />
    </template>

    <template #not-found>
      <NotFound />
    </template>

    <template #layout-bottom>
      <SiteLayer />
    </template>
  </Layout>
</template>
