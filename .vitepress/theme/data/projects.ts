/**
 * Shared project types and constants.
 *
 * They live outside `projects.data.ts` because VitePress replaces a data
 * loader module with its `data` export in the browser, so nothing else can
 * be imported from it at runtime.
 */

export const PROJECT_STATUS = {
  "in-arbeit": "In Arbeit",
  abgeschlossen: "Abgeschlossen",
  eingestellt: "Eingestellt",
} as const;

export type ProjectStatus = keyof typeof PROJECT_STATUS;

export interface Project {
  url: string;
  title: string;
  description: string;
  status: ProjectStatus;
  partner?: string;
  zeitraum?: string;
  themen: string[];
  bild?: string;
  /** Position in the "Aktuelle Projekte" teaser on the home page. */
  startseite?: number;
}

export function isProjectStatus(value: unknown): value is ProjectStatus {
  return typeof value === "string" && Object.hasOwn(PROJECT_STATUS, value);
}
