<!--
  Backup concept of social.muenchen.de: the nightly mirror into the city's
  data center and the restore onto new hardware. The diagram is inline SVG
  so it follows the theme colors in light and dark mode. Narrow screens get
  a stacked layout because the wide one would shrink its text below a
  readable size.
-->
<template>
  <div class="backup-diagram">
    <svg
      class="wide"
      viewBox="-2 -2 724 262"
      role="img"
      aria-labelledby="backup-diagram-wide-title"
    >
      <title id="backup-diagram-wide-title">{{ summary }}</title>
      <defs>
        <marker
          id="backup-diagram-wide-arrow"
          viewBox="0 0 10 10"
          refX="9"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path
            class="arrow-head"
            d="M0 0L10 5L0 10z"
          />
        </marker>
      </defs>

      <path
        class="connector"
        d="M250 42H468"
        marker-end="url(#backup-diagram-wide-arrow)"
      />
      <path
        class="connector"
        d="M595 84V116H360V146"
        marker-end="url(#backup-diagram-wide-arrow)"
      />
      <text
        class="note"
        x="360"
        y="32"
        text-anchor="middle"
      >
        täglich nachts, vollständig
      </text>
      <text
        class="note"
        x="583"
        y="108"
        text-anchor="end"
      >
        bei Ausfall oder Anbieterwechsel
      </text>

      <rect
        class="box"
        x="0"
        y="0"
        width="250"
        height="84"
        rx="8"
      />
      <text
        class="label"
        x="16"
        y="28"
      >
        Produktivbetrieb
      </text>
      <text
        class="detail"
        x="16"
        y="50"
      >
        Mastodon-Instanz
      </text>
      <text
        class="detail"
        x="16"
        y="70"
      >
        Rechenzentrum Frankfurt
      </text>

      <rect
        class="box main"
        x="470"
        y="0"
        width="250"
        height="84"
        rx="8"
      />
      <text
        class="label"
        x="486"
        y="28"
      >
        Städtisches Rechenzentrum
      </text>
      <text
        class="detail"
        x="486"
        y="50"
      >
        Vollständige Kopie der Instanz
      </text>
      <text
        class="detail"
        x="486"
        y="70"
      >
        in der Hand der Stadt
      </text>

      <rect
        class="box"
        x="135"
        y="148"
        width="450"
        height="108"
        rx="8"
      />
      <text
        class="label"
        x="151"
        y="176"
      >
        Wiederherstellung auf neuer Hardware
      </text>
      <text
        class="detail"
        x="151"
        y="198"
      >
        Inhalte, Profile und Konten
      </text>
      <text
        class="detail"
        x="151"
        y="218"
      >
        Schlüsselmaterial und Follower-Beziehungen
      </text>
      <text
        class="detail"
        x="151"
        y="238"
      >
        Domain social.muenchen.de bleibt bei der Stadt
      </text>
    </svg>

    <svg
      class="narrow"
      viewBox="-2 -2 344 410"
      role="img"
      aria-labelledby="backup-diagram-narrow-title"
    >
      <title id="backup-diagram-narrow-title">{{ summary }}</title>
      <defs>
        <marker
          id="backup-diagram-narrow-arrow"
          viewBox="0 0 10 10"
          refX="9"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path
            class="arrow-head"
            d="M0 0L10 5L0 10z"
          />
        </marker>
      </defs>

      <path
        class="connector"
        d="M40 84V146"
        marker-end="url(#backup-diagram-narrow-arrow)"
      />
      <path
        class="connector"
        d="M40 232V294"
        marker-end="url(#backup-diagram-narrow-arrow)"
      />
      <text
        class="note"
        x="54"
        y="120"
      >
        täglich nachts, vollständig
      </text>
      <text
        class="note"
        x="54"
        y="268"
      >
        bei Ausfall oder Anbieterwechsel
      </text>

      <rect
        class="box"
        x="0"
        y="0"
        width="340"
        height="84"
        rx="8"
      />
      <text
        class="label"
        x="16"
        y="28"
      >
        Produktivbetrieb
      </text>
      <text
        class="detail"
        x="16"
        y="50"
      >
        Mastodon-Instanz
      </text>
      <text
        class="detail"
        x="16"
        y="70"
      >
        Rechenzentrum Frankfurt
      </text>

      <rect
        class="box main"
        x="0"
        y="148"
        width="340"
        height="84"
        rx="8"
      />
      <text
        class="label"
        x="16"
        y="176"
      >
        Städtisches Rechenzentrum
      </text>
      <text
        class="detail"
        x="16"
        y="198"
      >
        Vollständige Kopie der Instanz
      </text>
      <text
        class="detail"
        x="16"
        y="218"
      >
        in der Hand der Stadt
      </text>

      <rect
        class="box"
        x="0"
        y="296"
        width="340"
        height="108"
        rx="8"
      />
      <text
        class="label"
        x="16"
        y="324"
      >
        Wiederherstellung auf neuer Hardware
      </text>
      <text
        class="detail"
        x="16"
        y="346"
      >
        Inhalte, Profile und Konten
      </text>
      <text
        class="detail"
        x="16"
        y="366"
      >
        Schlüsselmaterial und Follower-Beziehungen
      </text>
      <text
        class="detail"
        x="16"
        y="386"
      >
        Domain social.muenchen.de bleibt bei der Stadt
      </text>
    </svg>
  </div>
</template>

<script setup lang="ts">
const summary =
  "Die Mastodon-Instanz in Frankfurt wird jede Nacht vollständig in das städtische Rechenzentrum gespiegelt. Bei Ausfall oder Anbieterwechsel wird sie daraus mit Inhalten, Konten, Schlüsselmaterial und Follower-Beziehungen auf neuer Hardware wiederhergestellt. Die Domain bleibt bei der Stadt.";
</script>

<style scoped>
.backup-diagram {
  margin: 24px 0 8px;
}

.backup-diagram svg {
  display: block;
  width: 100%;
  height: auto;
  font-family: var(--vp-font-family-base);
}

.narrow {
  max-width: 344px;
}

.wide {
  display: none !important;
}

@media (min-width: 640px) {
  .wide {
    display: block !important;
  }

  .narrow {
    display: none !important;
  }
}

.box {
  fill: none;
  stroke: var(--vp-c-brand-2);
  stroke-width: 1.25;
}

.box.main {
  fill: var(--vp-c-brand-soft);
  stroke: var(--vp-c-brand-1);
  stroke-width: 2;
}

.connector {
  fill: none;
  stroke: var(--vp-c-brand-1);
  stroke-width: 1.25;
}

.arrow-head {
  fill: var(--vp-c-brand-1);
}

.label {
  fill: var(--vp-c-text-1);
  font-size: 15px;
  font-weight: 600;
}

.detail,
.note {
  fill: var(--vp-c-text-2);
  font-size: 13.5px;
}
</style>
