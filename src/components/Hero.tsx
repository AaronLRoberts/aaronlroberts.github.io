import { totalEmployers, totalFounded, totalProjects } from "@/data/portfolio";

export const Hero = () => {
  return (
    <section id="top" className="relative max-w-[1280px] mx-auto px-6 md:px-10 pt-20 md:pt-32 pb-20 md:pb-28">
      <div className="grain absolute inset-0 -z-10" aria-hidden />

      <div className="flex items-center gap-3 mb-10">
        <span className="font-mono text-[11px] text-ember">●</span>
        <span className="small-caps text-xs text-ink-soft">Aaron Roberts · Portfolio</span>
      </div>

      <h1 className="font-display text-[clamp(2.75rem,7.5vw,6.5rem)] leading-[0.95] tracking-tight font-light text-balance max-w-[18ch]">
        Twenty-five years of <em className="italic text-ember font-normal">building</em> things that didn't exist yet.
      </h1>

      <div className="mt-12 md:mt-16 grid md:grid-cols-12 gap-8 items-end">
        <p className="md:col-span-7 md:col-start-1 text-lg md:text-xl leading-relaxed text-ink-soft text-pretty max-w-[60ch]">
          A senior principal engineer with a product mindset — someone who switches stacks when the
          work asks for it and shows up to new categories before they're categories. Eleven years in
          <strong className="font-medium text-foreground"> Alarm.com</strong>'s Creation Lab turning
          research bets into shipped products and seventeen patents. iOS for
          <strong className="font-medium text-foreground"> PBS</strong>,
          <strong className="font-medium text-foreground"> Capital One</strong>,
          <strong className="font-medium text-foreground"> Comcast</strong>,
          <strong className="font-medium text-foreground"> Hobsons</strong>, and
          <strong className="font-medium text-foreground"> Stanley</strong>. Humanitarian mapping for
          the <strong className="font-medium text-foreground">US Holocaust Memorial Museum</strong>.
          Currently CTO of an early-stage startup.
        </p>

        <div className="md:col-span-4 md:col-start-9 grid grid-cols-4 gap-3 border-t border-foreground pt-6">
          <Stat n={totalEmployers.toString()} label="Employers" />
          <Stat n={totalFounded.toString()} label="Founded" />
          <Stat n={totalProjects.toString()} label="Projects" />
          <Stat n="17" label="Patents" />
        </div>
      </div>
    </section>
  );
};

const Stat = ({ n, label }: { n: string; label: string }) => (
  <div>
    <div className="font-display text-3xl md:text-4xl font-light tabular-nums">{n}</div>
    <div className="small-caps text-[10px] text-ink-soft mt-1">{label}</div>
  </div>
);
