import { employers } from "@/data/portfolio";

export const SiteHeader = () => {
  return (
    <header className="sticky top-0 z-40 backdrop-blur-md bg-paper/80 border-b border-border">
      <div className="max-w-[1280px] mx-auto px-6 md:px-10 h-14 flex items-center justify-between">
        <a href="#top" className="font-display text-lg tracking-tight">
          Aaron Roberts<span className="text-ember">.</span>
        </a>
        <nav className="hidden md:flex items-center gap-6 text-xs small-caps text-ink-soft">
          <a href="#work" className="hover:text-foreground transition-colors">Work</a>
          {employers.slice(0, 3).map((e) => (
            <a key={e.slug} href={`#${e.slug}`} className="hover:text-foreground transition-colors">
              {e.name.split(" ")[0]}
            </a>
          ))}
          <a href="#about" className="hover:text-foreground transition-colors">About</a>
        </nav>
        <a
          href="mailto:aaronlroberts@gmail.com"
          className="text-xs small-caps border-b border-foreground pb-0.5 hover:text-ember hover:border-ember transition-colors"
        >
          Get in touch
        </a>
      </div>
    </header>
  );
};
