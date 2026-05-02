import { useState } from "react";
import { SiteHeader } from "@/components/SiteHeader";
import { Hero } from "@/components/Hero";
import { TimelineRail } from "@/components/TimelineRail";
import { EmployerSection } from "@/components/EmployerSection";
import { SiteFooter } from "@/components/SiteFooter";
import { ProjectDialog } from "@/components/ProjectDialog";
import { employers, type Project, type Employer } from "@/data/portfolio";

const Index = () => {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<{ project: Project; employer: Employer } | null>(null);

  const openProject = (employer: Employer) => (project: Project) => {
    setActive({ project, employer });
    setOpen(true);
  };

  return (
    <div className="min-h-screen bg-paper text-foreground">
      <SiteHeader />
      <Hero />

      <main id="work" className="max-w-[1280px] mx-auto px-6 md:px-10 pb-16">
        <div className="lg:grid lg:grid-cols-[180px_1fr] lg:gap-12">
          <TimelineRail />
          <div>
            {employers.map((e, i) => (
              <EmployerSection
                key={e.slug}
                employer={e}
                index={i}
                onOpenProject={openProject(e)}
              />
            ))}
          </div>
        </div>
      </main>

      <SiteFooter />

      <ProjectDialog
        project={active?.project ?? null}
        employer={active?.employer ?? null}
        open={open}
        onOpenChange={setOpen}
      />
    </div>
  );
};

export default Index;
