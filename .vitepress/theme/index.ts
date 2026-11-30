import type { Theme } from "vitepress";

import DefaultTheme from "vitepress/theme";

import ProjectStatusBadge from "./components/ProjectStatusBadge.vue";
import Layout from "./Layout.vue";

import "./custom.css";

export default {
  extends: DefaultTheme,
  Layout,
  enhanceApp({ app }) {
    // Project pages put `<ProjectStatus />` behind their heading; it reads
    // the status from the page frontmatter.
    app.component("ProjectStatus", ProjectStatusBadge);
  },
} satisfies Theme;
