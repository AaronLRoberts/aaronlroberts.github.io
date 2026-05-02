import type { Project } from "@/data/portfolio";

export const ProjectCard = ({
  project,
  onOpen,
}: {
  project: Project;
  onOpen: () => void;
}) => {
  const hasHero = Boolean(project.hero);

  return (
    <button
      onClick={onOpen}
      className="group text-left bg-paper-deep/60 border border-border hover:border-foreground transition-all flex flex-col relative overflow-hidden"
    >
      {project.hero && (
        <div className="aspect-[16/10] overflow-hidden border-b border-border bg-paper">
          <img
            src={project.hero.src}
            alt={project.hero.alt}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
          />
        </div>
      )}

      <div className={`flex flex-col gap-4 ${hasHero ? "p-6 md:p-7" : "p-6 md:p-7"}`}>
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1">
            {project.client && (
              <div className="small-caps text-[10px] text-ember mb-2">for {project.client}</div>
            )}
            <h3 className="font-display text-2xl md:text-[28px] leading-tight tracking-tight text-balance">
              {project.title}
            </h3>
          </div>
          {project.status && (
            <span className="font-mono text-[10px] uppercase tracking-wider text-ink-soft shrink-0 mt-2">
              {project.status}
            </span>
          )}
        </div>

        <p className="text-[15px] leading-relaxed text-ink-soft text-pretty">{project.pitch}</p>

        <div className="flex flex-wrap gap-1.5 mt-auto pt-2">
          {project.skills.slice(0, 4).map((s) => (
            <span key={s} className="skill-chip">{s}</span>
          ))}
          {project.skills.length > 4 && (
            <span className="skill-chip border-transparent">+{project.skills.length - 4}</span>
          )}
        </div>
      </div>

      <div className="absolute bottom-5 right-6 text-ember opacity-0 group-hover:opacity-100 transition-opacity font-mono text-xs">
        Read →
      </div>
    </button>
  );
};
