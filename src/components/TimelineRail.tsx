import { employers } from "@/data/portfolio";
import { useEffect, useState } from "react";

export const TimelineRail = () => {
  const [active, setActive] = useState<string>(employers[0].slug);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: 0 }
    );

    employers.forEach((e) => {
      const el = document.getElementById(e.slug);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <aside className="hidden lg:block sticky top-24 self-start py-2 pr-2">
      <div className="small-caps text-[10px] text-ink-soft mb-6 pl-6">Career spine</div>
      <ol className="relative">
        <span className="absolute left-[7px] top-2 bottom-2 w-px bg-border" aria-hidden />
        {employers.map((e) => {
          const isActive = active === e.slug;
          return (
            <li key={e.slug} className="relative pl-6 pb-6 last:pb-0">
              <span
                className={`absolute left-0 top-[7px] w-[15px] h-[15px] rounded-full border transition-all ${
                  isActive
                    ? "bg-ember border-ember scale-110"
                    : "bg-paper border-foreground/40"
                }`}
                aria-hidden
              />
              <a
                href={`#${e.slug}`}
                className={`block transition-colors ${
                  isActive ? "text-foreground" : "text-ink-soft hover:text-foreground"
                }`}
              >
                <div className="font-mono text-[10px] tracking-wide">
                  {e.startYear === "always"
                    ? "always"
                    : `${e.startYear}–${e.endYear === "present" ? "now" : String(e.endYear).slice(-2)}`}
                </div>
                <div className="font-display text-base leading-tight mt-0.5">{e.name}</div>
              </a>
            </li>
          );
        })}
      </ol>
    </aside>
  );
};
