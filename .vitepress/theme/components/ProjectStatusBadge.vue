<script setup lang="ts">
/**
 * Status pill for a project.
 *
 * Used on the project cards and, registered globally as `<ProjectStatus />`,
 * behind the heading of every project page. Without a `status` prop it reads
 * the status from the page frontmatter, so a project page states its status
 * in exactly one place.
 */
import { useData } from "vitepress";
import { computed } from "vue";

import type { ProjectStatus } from "../data/projects";

import { isProjectStatus, PROJECT_STATUS } from "../data/projects";
import ProjectStatusMarker from "./ProjectStatusMarker.vue";

const props = defineProps<{ status?: ProjectStatus }>();

const { frontmatter } = useData();

const resolved = computed<ProjectStatus | null>(() => {
  const value = props.status ?? frontmatter.value.status;
  return isProjectStatus(value) ? value : null;
});
</script>

<template>
  <span
    v-if="resolved"
    class="project-status"
    :data-status="resolved"
  >
    <ProjectStatusMarker :status="resolved" />
    {{ PROJECT_STATUS[resolved] }}
  </span>
</template>

<style scoped>
.project-status {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 4px 12px 4px 9px;
  border-radius: 999px;
  background-color: var(--vp-c-bg-elv);
  font-size: 13px;
  font-weight: 600;
  letter-spacing: normal;
  line-height: 20px;
  white-space: nowrap;
  color: var(--vp-c-text-1);
}
</style>
