export const SiteFooter = () => {
  return (
    <footer id="about" className="border-t border-foreground mt-24">
      <div className="max-w-[1280px] mx-auto px-6 md:px-10 py-16 md:py-24 grid md:grid-cols-12 gap-8">
        <div className="md:col-span-7">
          <div className="small-caps text-[10px] text-ember mb-4">Colophon</div>
          <h2 className="font-display text-4xl md:text-5xl font-light tracking-tight leading-[1.05] text-balance">
            Currently between things — and reading carefully.
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-ink-soft max-w-[55ch]">
            Open to senior / principal / staff roles where the work meaningfully crosses AI, hardware,
            and product. Also happy to talk patents, technical due diligence, and what eleven years
            inside a Creation Lab actually looks like.
          </p>
        </div>

        <div className="md:col-span-5 md:pt-2 grid gap-6">
          <div>
            <div className="small-caps text-[10px] text-ink-soft mb-2">Email</div>
            <a
              href="mailto:aaronlroberts@gmail.com"
              className="font-display text-2xl hover:text-ember transition-colors"
            >
              aaronlroberts@gmail.com
            </a>
          </div>
          <div className="grid grid-cols-2 gap-4 pt-6 border-t border-border">
            <FooterLink label="LinkedIn" href="https://www.linkedin.com/in/theaaronroberts/" />
            <FooterLink label="Patents" href="https://patents.google.com/?inventor=Aaron+Roberts&assignee=Alarm.com" />
            <FooterLink label="Résumé (PDF)" href="/Roberts_Aaron_Res.pdf" />
          </div>
        </div>
      </div>
      <div className="border-t border-border">
        <div className="max-w-[1280px] mx-auto px-6 md:px-10 py-5 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-ink-soft">
          <div>© {new Date().getFullYear()} Aaron Roberts</div>
          <div>Set in Fraunces & Inter · Hand-built, no template</div>
        </div>
      </div>
    </footer>
  );
};

const FooterLink = ({ label, href }: { label: string; href: string }) => {
  const isExternal = /^https?:\/\//.test(href) || href.endsWith(".pdf");
  return (
    <a
      href={href}
      target={isExternal ? "_blank" : undefined}
      rel={isExternal ? "noreferrer" : undefined}
      className="group flex items-center justify-between text-sm hover:text-ember transition-colors"
    >
      <span>{label}</span>
      <span className="font-mono text-xs opacity-50 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all">↗</span>
    </a>
  );
};
