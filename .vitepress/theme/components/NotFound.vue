<script setup lang="ts">
/**
 * 404 page.
 *
 * A segment runs endlessly along the outline of the München.Digital.
 * hexagon, like a search that keeps going. With reduced motion the
 * outline is simply drawn once.
 */
import { withBase } from "vitepress";

// Outline of the hexagon mark, same corner points as AnimatedLogo.vue.
const HEX =
  "M217.73,491.66 L4.27,370.56 L4.25,123.99 L217.78,3.28 L427.93,124.52 " +
  "L427.67,281.09 L359.27,281.43 L359.38,165.07 L218,82.9 L72.39,164.75 " +
  "L72.23,330.22 L217.81,412 Z";
</script>

<template>
  <div class="not-found">
    <svg
      class="nf-hex"
      viewBox="-10 -10 452 512"
      aria-hidden="true"
    >
      <path
        class="nf-hex-ghost"
        :d="HEX"
      />
      <path
        class="nf-hex-trace"
        :d="HEX"
        pathLength="100"
      />
    </svg>

    <p class="nf-code">404</p>
    <h1 class="nf-title">Seite nicht gefunden</h1>
    <p class="nf-text">
      Vielleicht ist der Link veraltet oder hat einen Tippfehler.
    </p>

    <div class="nf-actions">
      <a
        class="nf-button nf-button--brand"
        :href="withBase('/')"
        >Zur Startseite</a
      >
      <a
        class="nf-button nf-button--alt"
        :href="withBase('/projekte/')"
        >Zu den Projekten</a
      >
    </div>
  </div>
</template>

<style scoped>
.not-found {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 64px 24px 96px;
  text-align: center;
}

@media (min-width: 768px) {
  .not-found {
    padding: 96px 32px 128px;
  }
}

.nf-hex {
  width: 112px;
  height: auto;
  overflow: visible;
}

.nf-hex path {
  fill: none;
  stroke-linejoin: round;
}

.nf-hex-ghost {
  stroke: var(--vp-c-divider);
  stroke-width: 10;
}

.nf-hex-trace {
  stroke: var(--vp-c-brand-1);
  stroke-width: 14;
  stroke-linecap: round;
  stroke-dasharray: 18 82;
  animation: nf-search 2.4s linear infinite;
}

@keyframes nf-search {
  to {
    stroke-dashoffset: -100;
  }
}

.nf-code {
  margin-top: 24px;
  font-size: 14px;
  font-weight: 600;
  letter-spacing: 0.12em;
  color: var(--vp-c-brand-1);
}

.nf-title {
  max-width: 28rem;
  margin-top: 8px;
  font-size: 28px;
  font-weight: 700;
  line-height: 36px;
  letter-spacing: -0.01em;
  color: var(--vp-c-text-1);
}

.nf-text {
  max-width: 26rem;
  margin-top: 12px;
  font-size: 16px;
  line-height: 26px;
  color: var(--vp-c-text-2);
}

.nf-actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 12px;
  margin-top: 32px;
}

/* Mirrors VPButton (medium) so the page uses the theme's own buttons. */
.nf-button {
  display: inline-block;
  border: 1px solid transparent;
  border-radius: 20px;
  padding: 0 20px;
  font-size: 14px;
  font-weight: 600;
  line-height: 38px;
  text-decoration: none;
  transition:
    color 0.25s,
    border-color 0.25s,
    background-color 0.25s;
}

.nf-button--brand {
  border-color: var(--vp-button-brand-border);
  color: var(--vp-button-brand-text);
  background-color: var(--vp-button-brand-bg);
}

.nf-button--brand:hover {
  color: var(--vp-button-brand-hover-text);
  background-color: var(--vp-button-brand-hover-bg);
}

.nf-button--alt {
  border-color: var(--vp-button-alt-border);
  color: var(--vp-button-alt-text);
  background-color: var(--vp-button-alt-bg);
}

.nf-button--alt:hover {
  color: var(--vp-button-alt-hover-text);
  background-color: var(--vp-button-alt-hover-bg);
}

.nf-button:focus-visible {
  outline: 2px solid var(--vp-c-brand-1);
  outline-offset: 3px;
}

@media (prefers-reduced-motion: reduce) {
  .nf-hex-trace {
    stroke-dasharray: none;
    animation: none;
  }
}
</style>
