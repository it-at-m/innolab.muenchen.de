<script setup lang="ts">
/**
 * "Aktuelle Projekte" teaser on the home page.
 *
 * Projects pick their slot with `startseite: 1`, `2`, ... in their
 * frontmatter. Without any such entry, the teaser falls back to the first
 * projects of the overview (running first, then the most recent), so the
 * home page never shows an empty section.
 */
import { withBase } from "vitepress";

import { data as projects } from "../data/projects.data";
import ProjectCover from "./ProjectCover.vue";
import ProjectStatusBadge from "./ProjectStatusBadge.vue";

const MAX = 3;
const featured = projects
  .filter((p) => p.startseite !== undefined)
  .sort((a, b) => a.startseite! - b.startseite!);
const teaser = (featured.length ? featured : projects).slice(0, MAX);
</script>

<template>
  <section
    v-if="teaser.length"
    class="home-projects"
    aria-labelledby="home-projects-heading"
  >
    <div class="hp-container">
      <div class="hp-header">
        <h2
          id="home-projects-heading"
          class="hp-heading"
        >
          Aktuelle Projekte
        </h2>
        <a
          class="hp-all"
          :href="withBase('/projekte/')"
        >
          Alle Projekte
          <span
            class="vpi-arrow-right"
            aria-hidden="true"
          />
        </a>
      </div>

      <ul class="hp-grid">
        <li
          v-for="project in teaser"
          :key="project.url"
        >
          <a
            class="hp-card"
            :href="withBase(project.url)"
          >
            <div class="hp-cover">
              <img
                v-if="project.bild"
                :src="withBase(project.bild)"
                alt=""
                loading="lazy"
              />
              <ProjectCover
                v-else
                :seed="project.url"
              />
              <ProjectStatusBadge
                class="hp-status"
                :status="project.status"
              />
            </div>
            <div class="hp-body">
              <p
                v-if="project.partner"
                class="hp-meta"
              >
                {{ project.partner }}
              </p>
              <h3 class="hp-title">{{ project.title }}</h3>
            </div>
          </a>
        </li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
/* Same horizontal rhythm as VPFeatures, so the teaser lines up with the
   feature cards above it. */
.home-projects {
  position: relative;
  padding: 48px 24px 0;
}

@media (min-width: 640px) {
  .home-projects {
    padding: 64px 48px 0;
  }
}

@media (min-width: 960px) {
  .home-projects {
    padding: 64px 64px 0;
  }
}

.hp-container {
  margin: 0 auto;
  max-width: 1152px;
}

.hp-header {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: 8px 24px;
  margin-bottom: 20px;
}

.hp-heading {
  margin: 0;
  font-size: 24px;
  font-weight: 700;
  line-height: 32px;
  letter-spacing: -0.01em;
  color: var(--vp-c-text-1);
}

.hp-all {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 14px;
  font-weight: 500;
  color: var(--vp-c-brand-1);
  transition: color 0.25s;
}

.hp-all:hover {
  color: var(--vp-c-brand-2);
}

.hp-all .vpi-arrow-right {
  width: 14px;
  height: 14px;
  transition: transform 0.25s;
}

.hp-all:hover .vpi-arrow-right {
  transform: translateX(3px);
}

.hp-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 16px;
  margin: 0;
  padding: 0;
  list-style: none;
}

@media (min-width: 640px) {
  .hp-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

.hp-grid > li {
  display: flex;
}

.hp-card {
  display: flex;
  flex-direction: column;
  width: 100%;
  overflow: hidden;
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
  background-color: var(--vp-c-bg-elv);
  color: inherit;
  text-decoration: none;
  transition:
    border-color 0.25s,
    box-shadow 0.25s,
    transform 0.25s;
}

.hp-card:hover {
  border-color: var(--vp-c-brand-2);
  box-shadow: 0 12px 32px -12px rgba(0, 40, 140, 0.28);
  transform: translateY(-2px);
}

.hp-card:focus-visible {
  outline: 2px solid var(--vp-c-brand-1);
  outline-offset: 3px;
}

.hp-cover {
  position: relative;
  aspect-ratio: 16 / 9;
  overflow: hidden;
  border-bottom: 1px solid var(--vp-c-divider);
  background-color: var(--vp-c-bg-soft);
}

.hp-cover > img,
.hp-cover > :deep(.project-cover) {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.4s ease;
}

.hp-card:hover .hp-cover > img,
.hp-card:hover .hp-cover > :deep(.project-cover) {
  transform: scale(1.03);
}

.hp-status {
  position: absolute;
  top: 10px;
  left: 10px;
}

.hp-body {
  padding: 16px 20px 20px;
}

.hp-meta {
  margin: 0 0 4px;
  font-size: 13px;
  font-weight: 600;
  color: var(--vp-c-brand-1);
}

.hp-title {
  margin: 0;
  font-size: 17px;
  font-weight: 600;
  line-height: 24px;
  color: var(--vp-c-text-1);
}

@media (prefers-reduced-motion: reduce) {
  .hp-card,
  .hp-cover > img,
  .hp-cover > :deep(.project-cover),
  .hp-all .vpi-arrow-right {
    transition: none;
  }

  .hp-card:hover {
    transform: none;
  }
}
</style>
