import type { Employer, Project } from "@/data/portfolio";
import { ProjectCard } from "./ProjectCard";

const kindLabel: Record<Employer["kind"], string> = {
  employer: "Employer",
  founded: "Founded",
  education: "University",
  personal: "Independent",
};

export const EmployerSection = ({
  employer,
  index,
  onOpenProject,
}: {
  employer: Employer;
  index: number;
  onOpenProject: (p: Project) => void;
}) => {
  const isPersonal = employer.kind === "personal";

  return (
    <section
      id={employer.slug}
      className="relative scroll-mt-24 py-16 md:py-24 first:pt-8"
    >
      <div className="border-t border-foreground pt-8 md:pt-12">
        <div className="flex flex-wrap items-baseline gap-x-6 gap-y-2 mb-3">
          <span className="font-mono text-xs text-ember">
            {String(index + 1).padStart(2, "0")} —
          </span>
          <span className="small-caps text-[11px] text-ink-soft">
            {kindLabel[employer.kind]} · {employer.timeframe}
          </span>
          {employer.location && (
            <span className="small-caps text-[11px] text-ink-soft">· {employer.location}</span>
          )}
        </div>

        <div className="grid md:grid-cols-12 gap-8 mb-12">
          <div className="md:col-span-7">
            <h2 className="font-display text-5xl md:text-6xl lg:text-7xl font-light tracking-tight leading-[0.98] text-balance">
              {employer.name}
            </h2>
            <div className="mt-3 font-display italic text-ink-soft text-lg">
              {employer.position}
            </div>
          </div>

          <div className="md:col-span-5 md:pt-3">
            <p className="text-[16px] leading-relaxed text-foreground/85 text-pretty">
              {employer.summary}
            </p>
            {employer.metric && (
              <div className="mt-5 pt-5 border-t border-border">
                <div className="small-caps text-[10px] text-ink-soft">{employer.metric.label}</div>
                <div className="font-display text-2xl mt-1 text-ember">{employer.metric.value}</div>
              </div>
            )}
          </div>
        </div>

        <div
          className={`grid gap-4 md:gap-5 ${
            isPersonal
              ? "md:grid-cols-2 lg:grid-cols-3"
              : employer.projects.length === 1
              ? "md:grid-cols-1 max-w-3xl"
              : "md:grid-cols-2"
          }`}
        >
          {employer.projects.map((p) => (
            <ProjectCard key={p.slug} project={p} onOpen={() => onOpenProject(p)} />
          ))}
        </div>
      </div>
    </section>
  );
};
