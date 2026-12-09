import { createContentLoader } from "vitepress";

import type { Project, ProjectStatus } from "./projects";

import { isProjectStatus, PROJECT_STATUS } from "./projects";

declare const data: Project[];
export { data };

// Running projects first, then finished, then stopped ones. Within a status
// the most recent ones come first, then alphabetically.
const STATUS_ORDER: Record<ProjectStatus, number> = {
  "in-arbeit": 0,
  abgeschlossen: 1,
  eingestellt: 2,
};

function compareProjects(a: Project, b: Project): number {
  const byStatus = STATUS_ORDER[a.status] - STATUS_ORDER[b.status];
  if (byStatus !== 0) return byStatus;
  const byPeriod = (b.zeitraum ?? "").localeCompare(a.zeitraum ?? "");
  if (byPeriod !== 0) return byPeriod;
  return a.title.localeCompare(b.title, "de");
}

function parseHomePosition(url: string, value: unknown): number | undefined {
  if (value === undefined || value === null) return undefined;
  if (!Number.isInteger(value) || (value as number) < 1) {
    throw new Error(`${url}: "startseite" muss eine Zahl ab 1 sein.`);
  }
  return value as number;
}

/**
 * Collects all project pages under `projekte/` for the project overview.
 *
 * Every project describes itself in its frontmatter, so the overview never
 * has to be maintained by hand. Pages with `uebersicht: false` (e.g. the
 * template) are skipped. Missing or invalid metadata fails the build so a
 * project cannot silently disappear from the overview.
 */
export default createContentLoader("projekte/*.md", {
  transform(pages): Project[] {
    const projects = pages
      .filter((page) => page.url !== "/projekte/")
      .filter((page) => page.frontmatter.uebersicht !== false)
      .map(({ url, frontmatter: fm }) => {
        if (!fm.title || !fm.description) {
          throw new Error(`${url}: "title" und "description" sind Pflicht.`);
        }
        if (!isProjectStatus(fm.status)) {
          throw new Error(
            `${url}: "status" muss einer der Werte ${Object.keys(PROJECT_STATUS).join(", ")} sein.`
          );
        }
        return {
          url,
          title: String(fm.title),
          description: String(fm.description),
          status: fm.status,
          partner: fm.partner ? String(fm.partner) : undefined,
          zeitraum: fm.zeitraum ? String(fm.zeitraum) : undefined,
          themen: Array.isArray(fm.themen) ? fm.themen.map(String) : [],
          bild: fm.bild ? String(fm.bild) : undefined,
          startseite: parseHomePosition(url, fm.startseite),
        };
      })
      .sort(compareProjects);

    const positions = projects.flatMap((p) => p.startseite ?? []);
    const duplicate = positions.find((n, i) => positions.indexOf(n) !== i);
    if (duplicate !== undefined) {
      throw new Error(
        `"startseite: ${duplicate}" ist mehreren Projekten zugeordnet.`
      );
    }
    return projects;
  },
});
