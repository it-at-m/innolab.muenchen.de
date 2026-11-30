<script setup lang="ts">
/**
 * Small status symbol shown next to a status label.
 *
 * The meaning never depends on color alone: running projects get a dot,
 * finished ones a check mark and stopped ones a dash. Colors follow the
 * traffic-light logic people expect (yellow, green, gray) and come from the
 * `--innolab-status-*` tokens in custom.css.
 */
import type { ProjectStatus } from "../data/projects";

defineProps<{ status: ProjectStatus }>();
</script>

<template>
  <svg
    class="project-status-marker"
    :data-status="status"
    viewBox="0 0 12 12"
    aria-hidden="true"
  >
    <template v-if="status === 'in-arbeit'">
      <circle
        cx="6"
        cy="6"
        r="6"
        class="halo"
      />
      <circle
        cx="6"
        cy="6"
        r="3.5"
        class="disc"
      />
    </template>
    <template v-else>
      <circle
        cx="6"
        cy="6"
        r="6"
        class="disc"
      />
      <path
        v-if="status === 'abgeschlossen'"
        d="M3.4 6.2 5.2 8l3.4-3.6"
        class="glyph"
      />
      <path
        v-else
        d="M3.6 6h4.8"
        class="glyph"
      />
    </template>
  </svg>
</template>

<style scoped>
.project-status-marker {
  display: block;
  flex-shrink: 0;
  width: 12px;
  height: 12px;
  overflow: visible;
}

.project-status-marker[data-status="in-arbeit"] {
  --marker-color: var(--innolab-status-in-arbeit);
}

.project-status-marker[data-status="abgeschlossen"] {
  --marker-color: var(--innolab-status-abgeschlossen);
}

.project-status-marker[data-status="eingestellt"] {
  --marker-color: var(--innolab-status-eingestellt);
}

.disc {
  fill: var(--marker-color);
}

.halo {
  fill: var(--marker-color);
  opacity: 0.28;
}

.glyph {
  fill: none;
  stroke: var(--marker-glyph-color, #ffffff);
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: 1.6;
}
</style>
