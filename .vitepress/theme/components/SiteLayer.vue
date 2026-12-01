<script setup lang="ts">
/**
 * Page-wide layer above the content: console greeting and a short
 * hexagon animation with a status message, triggered by a key sequence.
 * Nothing here changes content or navigation. With reduced motion only
 * the message is shown.
 */
import { onMounted, onUnmounted, ref } from "vue";

const SEQUENCE = [
  "ArrowUp",
  "ArrowUp",
  "ArrowDown",
  "ArrowDown",
  "ArrowLeft",
  "ArrowRight",
  "ArrowLeft",
  "ArrowRight",
  "b",
  "a",
];

const COLORS = ["#003ceb", "#1e6cff", "#69fff5", "#f2a900"];
const COUNT = 48;

interface Hex {
  id: number;
  left: number;
  size: number;
  delay: number;
  duration: number;
  drift: number;
  spin: number;
  color: string;
}

const hexes = ref<Hex[]>([]);
const message = ref("");
let position = 0;
let timer = 0;
let runId = 0;

function greet() {
  const hex = [
    "    ____",
    "   /    \\      Servus!",
    "  /      \\     Sie lesen gern Quellcode? Wir auch.",
    "  \\      /     github.com/it-at-m/innolab.muenchen.de",
    "   \\____/",
  ].join("\n");
  console.log(
    `%c${hex}`,
    "color:#1e6cff;font-family:monospace;font-size:12px;line-height:1.4"
  );
}

function showHexagons() {
  window.clearTimeout(timer);
  message.value = "Innovationsmodus aktiviert. Servus!";

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reduced) {
    const base = ++runId * COUNT;
    hexes.value = Array.from({ length: COUNT }, (_, i) => ({
      id: base + i,
      left: Math.random() * 100,
      size: 12 + Math.random() * 26,
      delay: Math.random() * 1.2,
      duration: 2.6 + Math.random() * 1.8,
      drift: (Math.random() - 0.5) * 160,
      spin: (Math.random() - 0.5) * 720,
      color: COLORS[i % COLORS.length],
    }));
  }

  timer = window.setTimeout(() => {
    hexes.value = [];
    message.value = "";
  }, 5000);
}

function onKey(event: KeyboardEvent) {
  const key = event.key.length === 1 ? event.key.toLowerCase() : event.key;
  if (key === SEQUENCE[position]) {
    position++;
    if (position === SEQUENCE.length) {
      position = 0;
      showHexagons();
    }
  } else {
    position = key === SEQUENCE[0] ? 1 : 0;
  }
}

onMounted(() => {
  greet();
  window.addEventListener("keydown", onKey);
});

onUnmounted(() => {
  window.removeEventListener("keydown", onKey);
  window.clearTimeout(timer);
});
</script>

<template>
  <div
    class="site-layer"
    aria-hidden="true"
  >
    <svg
      v-for="hex in hexes"
      :key="hex.id"
      class="sl-hex"
      viewBox="0 0 100 100"
      :style="{
        left: `${hex.left}vw`,
        width: `${hex.size}px`,
        animationDelay: `${hex.delay}s`,
        animationDuration: `${hex.duration}s`,
        '--drift': `${hex.drift}px`,
        '--spin': `${hex.spin}deg`,
        color: hex.color,
      }"
    >
      <polygon
        points="50,3 93,27 93,73 50,97 7,73 7,27"
        fill="currentColor"
      />
    </svg>
  </div>

  <div
    class="sl-toast"
    :class="{ visible: message }"
    role="status"
  >
    {{ message }}
  </div>
</template>

<style scoped>
.site-layer {
  position: fixed;
  inset: 0;
  z-index: 200;
  overflow: hidden;
  pointer-events: none;
}

.sl-hex {
  position: absolute;
  top: -48px;
  height: auto;
  opacity: 0;
  animation-name: sl-fall;
  animation-timing-function: cubic-bezier(0.3, 0.1, 0.6, 1);
  animation-fill-mode: forwards;
}

@keyframes sl-fall {
  0% {
    opacity: 0;
    transform: translate(0, 0) rotate(0);
  }
  10% {
    opacity: 0.95;
  }
  85% {
    opacity: 0.95;
  }
  100% {
    opacity: 0;
    transform: translate(var(--drift), 110vh) rotate(var(--spin));
  }
}

.sl-toast {
  position: fixed;
  left: 50%;
  bottom: 24px;
  z-index: 201;
  border: 1px solid var(--vp-c-divider);
  border-radius: 999px;
  padding: 10px 20px;
  font-size: 14px;
  font-weight: 600;
  color: var(--vp-c-text-1);
  background-color: var(--vp-c-bg-elv);
  box-shadow: var(--vp-shadow-3);
  opacity: 0;
  transform: translate(-50%, 12px);
  transition:
    opacity 0.3s,
    transform 0.3s;
  pointer-events: none;
}

.sl-toast.visible {
  opacity: 1;
  transform: translate(-50%, 0);
}

@media (prefers-reduced-motion: reduce) {
  .sl-toast {
    transition: none;
  }
}
</style>
