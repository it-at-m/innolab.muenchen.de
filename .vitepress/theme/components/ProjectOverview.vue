<script setup lang="ts">
/**
 * Filterable project overview.
 *
 * Projects come from the frontmatter of the pages in `projekte/` (see
 * `projects.data.ts`). Filters only appear when they can actually narrow
 * the list, and the selection is mirrored in the URL so a filtered view
 * can be shared as a link.
 */
import { withBase } from "vitepress";
import { computed, onMounted, ref, watch } from "vue";

import type { Project, ProjectStatus } from "../data/projects";

import { isProjectStatus, PROJECT_STATUS } from "../data/projects";
import { data as projects } from "../data/projects.data";
import ProjectCover from "./ProjectCover.vue";
import ProjectStatusBadge from "./ProjectStatusBadge.vue";
import ProjectStatusMarker from "./ProjectStatusMarker.vue";

const status = ref<ProjectStatus | null>(null);
const theme = ref<string | null>(null);

const matchesStatus = (project: Project) =>
  status.value === null || project.status === status.value;
const matchesTheme = (project: Project) =>
  theme.value === null || project.themen.includes(theme.value);

const visibleProjects = computed(() =>
  projects.filter((p) => matchesStatus(p) && matchesTheme(p))
);

// Each filter counts against the selection of the other one, so the
// numbers always say how many projects a click would show.
const statusOptions = computed(() => {
  const pool = projects.filter(matchesTheme);
  return (Object.keys(PROJECT_STATUS) as ProjectStatus[])
    .map((value) => ({
      value,
      label: PROJECT_STATUS[value],
      count: pool.filter((p) => p.status === value).length,
    }))
    .filter((option) => projects.some((p) => p.status === option.value));
});

const themeOptions = computed(() => {
  const pool = projects.filter(matchesStatus);
  const all = [...new Set(projects.flatMap((p) => p.themen))].sort((a, b) =>
    a.localeCompare(b, "de")
  );
  return all.map((value) => ({
    value,
    count: pool.filter((p) => p.themen.includes(value)).length,
  }));
});

const showStatusFilter = computed(() => statusOptions.value.length > 1);
const showThemeFilter = computed(() => themeOptions.value.length > 1);
const isFiltered = computed(
  () => status.value !== null || theme.value !== null
);

const resultLabel = computed(() => {
  const n = visibleProjects.value.length;
  return n === 1 ? "1 Projekt" : `${n} Projekte`;
});

function toggleTheme(value: string) {
  theme.value = theme.value === value ? null : value;
}

function resetFilters() {
  status.value = null;
  theme.value = null;
}

function metaLine(project: Project): string {
  return [project.partner, project.zeitraum].filter(Boolean).join(" · ");
}

onMounted(() => {
  const params = new URLSearchParams(window.location.search);
  const fromUrl = params.get("status");
  if (isProjectStatus(fromUrl) && projects.some((p) => p.status === fromUrl)) {
    status.value = fromUrl;
  }
  const themeFromUrl = params.get("thema");
  if (themeFromUrl && projects.some((p) => p.themen.includes(themeFromUrl))) {
    theme.value = themeFromUrl;
  }
});

watch([status, theme], ([newStatus, newTheme]) => {
  const url = new URL(window.location.href);
  if (newStatus) url.searchParams.set("status", newStatus);
  else url.searchParams.delete("status");
  if (newTheme) url.searchParams.set("thema", newTheme);
  else url.searchParams.delete("thema");
  window.history.replaceState(window.history.state, "", url);
});
</script>

<template>
  <div class="project-overview">
    <header class="po-header">
      <h1 class="po-heading">Projekte</h1>
      <p class="po-lead">
        Vorhaben, Prototypen und Erkenntnisse aus der gemeinsamen Arbeit mit der
        Münchner Stadtverwaltung. Wir zeigen, was wir ausprobiert haben, was
        funktioniert hat und was wir dabei gelernt haben.
      </p>
    </header>

    <div
      v-if="showStatusFilter || showThemeFilter"
      class="po-filters"
    >
      <div
        v-if="showStatusFilter"
        class="po-filter-row po-filter-row--status"
        role="group"
        aria-labelledby="po-filter-status"
      >
        <span
          id="po-filter-status"
          class="po-filter-label"
          >Status</span
        >
        <div
          class="po-segmented"
          :data-count="statusOptions.length + 1"
        >
          <button
            type="button"
            class="po-segment"
            :aria-pressed="status === null"
            @click="status = null"
          >
            Alle
          </button>
          <button
            v-for="option in statusOptions"
            :key="option.value"
            type="button"
            class="po-segment"
            :aria-pressed="status === option.value"
            :disabled="option.count === 0 && status !== option.value"
            @click="status = option.value"
          >
            <ProjectStatusMarker :status="option.value" />
            {{ option.label }}
            <span class="po-count">{{ option.count }}</span>
          </button>
        </div>
      </div>

      <div
        v-if="showThemeFilter"
        class="po-filter-row"
        role="group"
        aria-labelledby="po-filter-theme"
      >
        <span
          id="po-filter-theme"
          class="po-filter-label"
          >Thema</span
        >
        <div class="po-chips">
          <button
            v-for="option in themeOptions"
            :key="option.value"
            type="button"
            class="po-chip"
            :aria-pressed="theme === option.value"
            :disabled="option.count === 0 && theme !== option.value"
            @click="toggleTheme(option.value)"
          >
            {{ option.value }}
            <span class="po-count">{{ option.count }}</span>
          </button>
        </div>
      </div>
    </div>

    <div class="po-result-bar">
      <p
        class="po-result"
        aria-live="polite"
      >
        {{ resultLabel }}
      </p>
      <button
        v-if="isFiltered"
        type="button"
        class="po-reset"
        @click="resetFilters"
      >
        Filter zurücksetzen
      </button>
    </div>

    <ul
      v-if="visibleProjects.length"
      class="po-grid"
    >
      <li
        v-for="project in visibleProjects"
        :key="project.url"
      >
        <article class="po-card">
          <div class="po-cover">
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
              class="po-status"
              :status="project.status"
            />
          </div>

          <div class="po-body">
            <p
              v-if="metaLine(project)"
              class="po-meta"
            >
              {{ metaLine(project) }}
            </p>
            <h2 class="po-title">
              <a
                class="po-link"
                :href="withBase(project.url)"
                >{{ project.title }}</a
              >
            </h2>
            <p class="po-description">{{ project.description }}</p>

            <ul
              v-if="project.themen.length"
              class="po-tags"
              aria-label="Themen"
            >
              <li
                v-for="thema in project.themen"
                :key="thema"
              >
                <button
                  type="button"
                  class="po-tag"
                  :aria-pressed="theme === thema"
                  :aria-label="`Nach Thema ${thema} filtern`"
                  @click="toggleTheme(thema)"
                >
                  {{ thema }}
                </button>
              </li>
            </ul>
          </div>
        </article>
      </li>
    </ul>

    <div
      v-else
      class="po-empty"
    >
      <p>Für diese Auswahl gibt es noch keine Projekte.</p>
      <button
        type="button"
        class="po-reset"
        @click="resetFilters"
      >
        Alle Projekte anzeigen
      </button>
    </div>
  </div>
</template>

<style scoped>
.project-overview {
  margin: 0 auto;
  max-width: 1152px;
  padding: 48px 24px 96px;
}

@media (min-width: 640px) {
  .project-overview {
    padding: 64px 48px 112px;
  }
}

@media (min-width: 960px) {
  .project-overview {
    padding: 80px 64px 128px;
  }
}

/* Header */

.po-header {
  max-width: 720px;
}

.po-heading {
  font-size: 40px;
  font-weight: 700;
  letter-spacing: -0.02em;
  line-height: 1.1;
  color: var(--vp-c-text-1);
}

@media (min-width: 640px) {
  .po-heading {
    font-size: 56px;
  }
}

.po-lead {
  margin-top: 20px;
  font-size: 18px;
  line-height: 1.6;
  color: var(--vp-c-text-2);
}

/* Filters */

.po-filters {
  display: flex;
  flex-direction: column;
  gap: 16px;
  margin-top: 48px;
  padding: 20px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 16px;
  background-color: var(--vp-c-bg-elv);
}

.po-filter-row {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

@media (min-width: 768px) {
  .po-filter-row {
    flex-direction: row;
    align-items: flex-start;
    gap: 16px;
  }

  /* Line heights match the control heights, so each label lines up with
     the first row of its controls even when the chips wrap. */
  .po-filter-label {
    line-height: 34px;
  }

  .po-filter-row--status .po-filter-label {
    line-height: 40px;
  }
}

.po-filter-label {
  flex-shrink: 0;
  width: 64px;
  font-size: 13px;
  font-weight: 600;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: var(--vp-c-text-2);
}

.po-segmented {
  display: inline-flex;
  align-self: flex-start;
  gap: 4px;
  max-width: 100%;
  padding: 4px;
  overflow-x: auto;
  border-radius: 12px;
  background-color: var(--vp-c-bg-alt);
  scrollbar-width: none;
}

.po-segment {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 6px 14px;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 500;
  white-space: nowrap;
  color: var(--vp-c-text-2);
  transition:
    color 0.2s,
    background-color 0.2s,
    box-shadow 0.2s;
}

.po-segment:hover:not(:disabled) {
  color: var(--vp-c-text-1);
}

.po-segment[aria-pressed="true"] {
  color: #ffffff;
  background-color: var(--vp-c-brand-3);
  box-shadow: 0 1px 3px rgba(0, 20, 80, 0.2);
}

.po-segment[aria-pressed="true"] .po-count {
  background-color: rgba(255, 255, 255, 0.2);
}

/* On the blue active segment the status colors lose contrast, so the
   marker turns white and keeps its shape. */
.po-segment[aria-pressed="true"] :deep(.project-status-marker) {
  --marker-color: #ffffff;
  --marker-glyph-color: var(--vp-c-brand-3);
}

/* On phones up to three segments fit side by side; four become a 2 × 2
   grid instead of hiding the last one in a scroll area. */
@media (max-width: 767px) {
  .po-filters {
    padding: 16px;
  }

  .po-segmented[data-count="4"] {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    align-self: stretch;
  }

  .po-segmented[data-count="4"] .po-segment {
    justify-content: center;
  }

  .po-segment {
    padding: 6px 10px;
  }

  .po-segment .po-count {
    display: none;
  }
}

.po-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

/* On small screens the chips scroll sideways instead of stacking up,
   so the filter panel stays compact however many themes there are. */
@media (max-width: 767px) {
  .po-chips {
    flex-wrap: nowrap;
    margin: -4px -16px;
    padding: 4px 16px;
    overflow-x: auto;
    scroll-padding-inline: 16px;
    scrollbar-width: none;
  }

  .po-chip {
    flex-shrink: 0;
  }
}

.po-chip {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 6px 14px;
  border: 1px solid var(--vp-c-border);
  border-radius: 999px;
  font-size: 14px;
  font-weight: 500;
  white-space: nowrap;
  color: var(--vp-c-text-1);
  transition:
    color 0.2s,
    border-color 0.2s,
    background-color 0.2s;
}

.po-chip:hover:not(:disabled) {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
}

.po-chip[aria-pressed="true"] {
  border-color: var(--vp-c-brand-3);
  background-color: var(--vp-c-brand-3);
  color: #ffffff;
}

.po-segment:disabled,
.po-chip:disabled {
  cursor: not-allowed;
  opacity: 0.45;
}

.po-count {
  min-width: 20px;
  padding: 0 6px;
  border-radius: 999px;
  background-color: var(--vp-c-default-soft);
  font-size: 12px;
  font-variant-numeric: tabular-nums;
  line-height: 20px;
  text-align: center;
}

.po-chip[aria-pressed="true"] .po-count {
  background-color: rgba(255, 255, 255, 0.2);
}

/* Result bar */

.po-result-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  min-height: 32px;
  margin-top: 32px;
}

.po-result {
  font-size: 14px;
  font-weight: 500;
  color: var(--vp-c-text-2);
}

.po-reset {
  font-size: 14px;
  font-weight: 500;
  color: var(--vp-c-brand-1);
  text-decoration: underline;
  text-underline-offset: 3px;
}

.po-reset:hover {
  text-decoration-thickness: 2px;
}

/* Grid

   Cards are subgrids of the list, so cover, meta line, title, description
   and themes line up across a row of cards: the themes always start at the
   same height, however long the title or description is. */

.po-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 320px), 1fr));
  gap: 24px;
  margin-top: 16px;
  padding: 0;
  list-style: none;
}

.po-grid > li {
  display: grid;
  grid-row: span 5;
  grid-template-rows: subgrid;
  row-gap: 0;
}

/* Card */

.po-card {
  position: relative;
  display: grid;
  grid-row: span 5;
  grid-template-rows: subgrid;
  row-gap: 0;
  overflow: hidden;
  border: 1px solid var(--vp-c-divider);
  border-radius: 16px;
  background-color: var(--vp-c-bg-elv);
  transition:
    border-color 0.25s,
    box-shadow 0.25s,
    transform 0.25s;
}

.po-card:hover {
  border-color: var(--vp-c-brand-2);
  box-shadow: 0 12px 32px -12px rgba(0, 40, 140, 0.28);
  transform: translateY(-2px);
}

.po-card:focus-within {
  outline: 2px solid var(--vp-c-brand-1);
  outline-offset: 3px;
}

.po-cover {
  position: relative;
  grid-row: 1;
  aspect-ratio: 16 / 10;
  overflow: hidden;
  border-bottom: 1px solid var(--vp-c-divider);
  background-color: var(--vp-c-bg-soft);
}

.po-cover > img,
.po-cover > :deep(.project-cover) {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: top center;
  transition: transform 0.5s ease;
}

.po-card:hover .po-cover > img,
.po-card:hover .po-cover > :deep(.project-cover) {
  transform: scale(1.03);
}

.po-status {
  position: absolute;
  top: 12px;
  left: 12px;
  box-shadow: 0 1px 4px rgba(0, 20, 80, 0.18);
}

.po-body {
  display: grid;
  grid-row: 2 / span 4;
  grid-template-rows: subgrid;
  row-gap: 0;
  padding: 20px 24px 24px;
}

.po-meta {
  grid-row: 1;
  font-size: 13px;
  font-weight: 600;
  letter-spacing: 0.02em;
  color: var(--vp-c-brand-1);
}

.po-title {
  grid-row: 2;
  margin-top: 6px;
  font-size: 20px;
  font-weight: 700;
  line-height: 1.35;
  letter-spacing: -0.01em;
  color: var(--vp-c-text-1);
}

.po-link {
  color: inherit;
  text-decoration: none;
}

.po-link:focus-visible {
  outline: none;
}

/* The whole card is the link target; the theme tags sit above it. */
.po-link::after {
  content: "";
  position: absolute;
  inset: 0;
  z-index: 1;
}

.po-card:hover .po-link {
  color: var(--vp-c-brand-1);
}

.po-description {
  grid-row: 3;
  display: -webkit-box;
  align-self: start;
  margin-top: 10px;
  overflow: hidden;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 3;
  line-clamp: 3;
  font-size: 15px;
  line-height: 1.6;
  color: var(--vp-c-text-2);
}

.po-tags {
  position: relative;
  z-index: 2;
  grid-row: 4;
  display: flex;
  flex-wrap: wrap;
  /* Only as tall as the tags, so the empty space below stays part of the
     card link. */
  align-self: start;
  gap: 6px;
  padding: 20px 0 0;
  list-style: none;
}

.po-tag {
  padding: 2px 10px;
  border-radius: 6px;
  background-color: var(--vp-c-brand-soft);
  font-size: 12px;
  font-weight: 500;
  line-height: 22px;
  color: var(--vp-c-brand-1);
  transition:
    background-color 0.2s,
    color 0.2s;
}

.po-tag:hover,
.po-tag[aria-pressed="true"] {
  background-color: var(--vp-c-brand-3);
  color: #ffffff;
}

.po-tag:focus-visible,
.po-chip:focus-visible,
.po-segment:focus-visible,
.po-reset:focus-visible {
  outline: 2px solid var(--vp-c-brand-1);
  outline-offset: 2px;
}

/* Empty state */

.po-empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  margin-top: 16px;
  padding: 64px 24px;
  border: 1px dashed var(--vp-c-border);
  border-radius: 16px;
  text-align: center;
  color: var(--vp-c-text-2);
}

@media (prefers-reduced-motion: reduce) {
  .po-card,
  .po-cover > img,
  .po-cover > :deep(.project-cover) {
    transition: none;
  }

  .po-card:hover {
    transform: none;
  }

  .po-card:hover .po-cover > img,
  .po-card:hover .po-cover > :deep(.project-cover) {
    transform: none;
  }
}
</style>
