import { describe, it, expect } from "vitest";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { employers, totalEmployers, totalProjects } from "@/data/portfolio";

const VALID_STATUSES = new Set(["shipped", "prototype", "research", "personal"]);
const PUBLIC_DIR = join(process.cwd(), "public");

describe("portfolio data", () => {
  it("has unique employer slugs", () => {
    const slugs = employers.map((e) => e.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it("has unique project slugs within each employer", () => {
    for (const e of employers) {
      const slugs = e.projects.map((p) => p.slug);
      expect(new Set(slugs).size, `duplicate project slugs in ${e.slug}`).toBe(slugs.length);
    }
  });

  it("uses valid status values", () => {
    for (const e of employers) {
      for (const p of e.projects) {
        if (p.status) {
          expect(VALID_STATUSES.has(p.status), `invalid status on ${e.slug}/${p.slug}`).toBe(true);
        }
      }
    }
  });

  it("references images that exist on disk", () => {
    for (const e of employers) {
      for (const p of e.projects) {
        const refs: string[] = [];
        if (p.hero) refs.push(p.hero.src);
        for (const m of p.gallery ?? []) refs.push(m.src);
        for (const src of refs) {
          const fsPath = join(PUBLIC_DIR, src.replace(/^\//, ""));
          expect(existsSync(fsPath), `missing media: ${src}`).toBe(true);
        }
      }
    }
  });

  it("derives stats from the data array", () => {
    expect(totalProjects).toBe(employers.reduce((s, e) => s + e.projects.length, 0));
    expect(totalEmployers).toBe(
      employers.filter((e) => e.kind === "employer" || e.kind === "education").length,
    );
  });

  it("has a non-empty pitch for every project", () => {
    for (const e of employers) {
      for (const p of e.projects) {
        expect(p.pitch.length, `${e.slug}/${p.slug} pitch`).toBeGreaterThan(0);
      }
    }
  });

  it("excludes the current-employer and job-analysis projects", () => {
    const allSlugs = employers.flatMap((e) => e.projects.map((p) => p.slug));
    expect(allSlugs).not.toContain("homelogix");
    expect(allSlugs).not.toContain("job-analysis");
  });
});
