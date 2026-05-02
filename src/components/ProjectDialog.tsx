import { useEffect, useState } from "react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { ImageLightbox } from "./ImageLightbox";
import type { Project, Employer, Media } from "@/data/portfolio";

export const ProjectDialog = ({
  project,
  employer,
  open,
  onOpenChange,
}: {
  project: Project | null;
  employer: Employer | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) => {
  const [zoomed, setZoomed] = useState<Media | null>(null);

  useEffect(() => {
    if (!open) setZoomed(null);
  }, [open]);

  if (!project || !employer) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl bg-paper border-foreground/20 p-0 max-h-[90vh] overflow-y-auto">
        <article className="p-8 md:p-12">
          <div className="flex items-center gap-3 mb-4 small-caps text-[10px] text-ink-soft">
            <span>{employer.name}</span>
            <span className="opacity-40">/</span>
            <span>{employer.timeframe}</span>
            {project.status && (
              <>
                <span className="opacity-40">/</span>
                <span className="text-ember">{project.status}</span>
              </>
            )}
          </div>

          <DialogTitle asChild>
            <h2 className="font-display text-4xl md:text-5xl font-light tracking-tight leading-[1.05] text-balance">
              {project.title}
            </h2>
          </DialogTitle>

          {project.client && (
            <div className="mt-2 text-ink-soft italic font-display">for {project.client}</div>
          )}

          <p className="mt-6 text-xl leading-relaxed text-foreground font-display italic font-light text-pretty border-l-2 border-ember pl-5">
            {project.pitch}
          </p>

          <div className="mt-8 space-y-5 text-[16px] leading-[1.7] text-foreground/90 text-pretty">
            {project.body.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>

          {project.gallery && project.gallery.length > 0 && (
            <div className="mt-10">
              <h3 className="small-caps text-[11px] text-ink-soft mb-3">Gallery</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {project.gallery.map((m, i) => (
                  <figure key={i} className="border border-border bg-paper-deep/40 group">
                    <button
                      type="button"
                      onClick={() => setZoomed(m)}
                      className="block w-full cursor-zoom-in"
                      aria-label={`Open ${m.alt} larger`}
                    >
                      <img
                        src={m.src}
                        alt={m.alt}
                        loading="lazy"
                        className="w-full h-auto block transition-opacity group-hover:opacity-90"
                      />
                    </button>
                    {m.caption && (
                      <figcaption className="px-3 py-2 text-xs text-ink-soft border-t border-border">
                        {m.caption}
                      </figcaption>
                    )}
                  </figure>
                ))}
              </div>
            </div>
          )}

          {project.highlights && project.highlights.length > 0 && (
            <div className="mt-10">
              <h3 className="small-caps text-[11px] text-ink-soft mb-3">Notable</h3>
              <ul className="space-y-2">
                {project.highlights.map((h, i) => (
                  <li key={i} className="flex gap-3 text-[15px] leading-relaxed">
                    <span className="text-ember font-mono leading-relaxed">▸</span>
                    <span>
                      {typeof h === "string" ? (
                        h
                      ) : (
                        <a
                          href={h.href}
                          target="_blank"
                          rel="noreferrer"
                          className="border-b border-ember/40 hover:border-ember hover:text-ember transition-colors"
                        >
                          {h.text}
                        </a>
                      )}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {project.press && project.press.length > 0 && (
            <div className="mt-10">
              <h3 className="small-caps text-[11px] text-ink-soft mb-3">Press</h3>
              <ul className="flex flex-wrap gap-x-6 gap-y-2 font-display italic text-foreground">
                {project.press.map((p, i) => (
                  <li key={i}>
                    {p.url ? (
                      <a
                        href={p.url}
                        target="_blank"
                        rel="noreferrer"
                        className="border-b border-ember/40 hover:border-ember hover:text-ember transition-colors"
                      >
                        {p.title}
                      </a>
                    ) : (
                      p.title
                    )}
                    {p.outlet && <span className="text-ink-soft not-italic font-sans text-sm"> · {p.outlet}</span>}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {project.skills.length > 0 && (
            <div className="mt-10 pt-6 border-t border-border">
              <h3 className="small-caps text-[11px] text-ink-soft mb-3">Stack</h3>
              <div className="flex flex-wrap gap-1.5">
                {project.skills.map((s) => (
                  <span key={s} className="skill-chip">{s}</span>
                ))}
              </div>
            </div>
          )}
        </article>

      </DialogContent>

      <ImageLightbox image={zoomed} onClose={() => setZoomed(null)} />
    </Dialog>
  );
};
