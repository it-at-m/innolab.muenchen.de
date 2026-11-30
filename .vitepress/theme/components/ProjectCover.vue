<script setup lang="ts">
/**
 * Generated cover for projects without their own image.
 *
 * Draws a few hexagon outlines (the München.Digital. motif) on a brand
 * gradient. The layout is derived from a seed, so every project gets its
 * own, stable composition instead of an identical placeholder.
 */
import { computed } from "vue";

const props = defineProps<{ seed: string }>();

const WIDTH = 400;
// Color variants, defined as CSS variables in custom.css for both themes.
const VARIANTS = ["blue", "navy", "teal"] as const;
const HEIGHT = 225;

// FNV-1a: small, stable string hash. Good enough to vary a composition.
function hash(value: string): number {
  let h = 0x811c9dc5;
  for (const char of value) {
    h ^= char.codePointAt(0)!;
    h = Math.imul(h, 0x01000193);
  }
  return h >>> 0;
}

function random(seed: number): () => number {
  let state = seed || 1;
  return () => {
    state ^= state << 13;
    state ^= state >>> 17;
    state ^= state << 5;
    return (state >>> 0) / 0xffffffff;
  };
}

function hexagon(cx: number, cy: number, r: number): string {
  return Array.from({ length: 6 }, (_, i) => {
    const angle = (Math.PI / 3) * i - Math.PI / 2;
    return `${(cx + r * Math.cos(angle)).toFixed(1)},${(cy + r * Math.sin(angle)).toFixed(1)}`;
  }).join(" ");
}

const shapes = computed(() => {
  const rand = random(hash(props.seed));
  const big = {
    points: hexagon(
      WIDTH * (0.55 + rand() * 0.3),
      HEIGHT * (0.35 + rand() * 0.4),
      110 + rand() * 50
    ),
  };
  const outlines = Array.from({ length: 3 }, () => ({
    points: hexagon(WIDTH * rand(), HEIGHT * rand(), 24 + rand() * 46),
    opacity: 0.25 + rand() * 0.35,
  }));
  const accent = {
    points: hexagon(
      WIDTH * (0.12 + rand() * 0.3),
      // Kept below the status label in the top left corner.
      HEIGHT * (0.45 + rand() * 0.4),
      10 + rand() * 10
    ),
  };
  const angle = Math.round(rand() * 90 + 100);
  const variant = VARIANTS[Math.floor(rand() * VARIANTS.length)];
  return { big, outlines, accent, angle, variant };
});

const gradientId = computed(() => `cover-${hash(props.seed).toString(36)}`);
</script>

<template>
  <svg
    class="project-cover"
    :viewBox="`0 0 ${WIDTH} ${HEIGHT}`"
    preserveAspectRatio="xMidYMid slice"
    :data-variant="shapes.variant"
    aria-hidden="true"
  >
    <defs>
      <linearGradient
        :id="gradientId"
        :gradientTransform="`rotate(${shapes.angle - 90} 0.5 0.5)`"
      >
        <stop
          offset="0"
          class="stop-start"
        />
        <stop
          offset="1"
          class="stop-end"
        />
      </linearGradient>
    </defs>
    <rect
      :width="WIDTH"
      :height="HEIGHT"
      :fill="`url(#${gradientId})`"
    />
    <polygon
      :points="shapes.big.points"
      class="shape-fill"
    />
    <polygon
      v-for="(shape, index) in shapes.outlines"
      :key="index"
      :points="shape.points"
      class="shape-outline"
      :style="{ opacity: shape.opacity }"
    />
    <polygon
      :points="shapes.accent.points"
      class="shape-accent"
    />
  </svg>
</template>

<style scoped>
.project-cover {
  display: block;
  width: 100%;
  height: 100%;
}

.project-cover[data-variant="blue"] {
  --cover-start: var(--innolab-cover-blue-start);
  --cover-end: var(--innolab-cover-blue-end);
}

.project-cover[data-variant="navy"] {
  --cover-start: var(--innolab-cover-navy-start);
  --cover-end: var(--innolab-cover-navy-end);
}

.project-cover[data-variant="teal"] {
  --cover-start: var(--innolab-cover-teal-start);
  --cover-end: var(--innolab-cover-teal-end);
}

.stop-start {
  stop-color: var(--cover-start);
}

.stop-end {
  stop-color: var(--cover-end);
}

.shape-fill {
  fill: rgba(255, 255, 255, 0.08);
  stroke: rgba(255, 255, 255, 0.35);
  stroke-width: 1.5;
}

.shape-outline {
  fill: none;
  stroke: #ffffff;
  stroke-width: 1.5;
}

.shape-accent {
  fill: #69fff5;
}
</style>
