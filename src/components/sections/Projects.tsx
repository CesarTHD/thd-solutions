import { ArrowRight, Check, Info } from "lucide-react";
import { projectMedia, projectStatusLabel, type ProjectStatus } from "@/config/project-media";
import { projectCatalog } from "@/content/projects";
import type { Project, ProjectsContent } from "@/content/types";
import { TrackOnView } from "@/components/analytics/TrackOnView";
import { WhatsAppCta } from "@/components/cta/WhatsAppCta";
import { ProjectMockupView } from "@/components/mockups/Mockups";
import { ProjectGallery } from "@/components/projects/ProjectGallery";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

const STATUS_TONE: Record<ProjectStatus, string> = {
  entregue: "border-emerald-200 bg-emerald-50 text-emerald-800",
  em_desenvolvimento: "border-amber-200 bg-amber-50 text-amber-800",
  demonstracao: "border-slate-200 bg-slate-100 text-slate-700",
};

interface ProjectsProps {
  content: ProjectsContent;
  event?: "service_cta_click" | "partnership_cta_click";
}

/**
 * Portfólio em formato de estudo de caso: problema, solução, funcionalidades,
 * benefícios, mídia (screenshots reais ou ilustração) e CTA por projeto.
 */
export function Projects({ content, event = "service_cta_click" }: ProjectsProps) {
  const items = content.ids.map((id) => projectCatalog[id]);

  return (
    <section id="projetos" aria-labelledby="projetos-title" className="section bg-white">
      <Container>
        <SectionHeading id="projetos-title" eyebrow={content.eyebrow} title={content.title} subtitle={content.subtitle} />

        <div className="mt-12 divide-y divide-slate-200 border-t border-slate-200">
          {items.map((p, i) => (
            <TrackOnView
              key={p.id}
              params={{ cta_position: "portfolio", button_id: `projeto_${p.id}`, service: p.service }}
            >
              <ProjectCase project={p} reversed={i % 2 === 1} event={event} />
            </TrackOnView>
          ))}
        </div>
      </Container>
    </section>
  );
}

function ProjectCase({
  project: p,
  reversed,
  event,
}: {
  project: Project;
  reversed: boolean;
  event: "service_cta_click" | "partnership_cta_click";
}) {
  const status = projectMedia[p.id].status;

  return (
    <article
      className="grid gap-10 py-12 lg:grid-cols-[1.05fr_1fr] lg:items-start lg:gap-14 lg:py-16"
      aria-labelledby={`projeto-${p.id}`}
    >
      <div data-reveal className={reversed ? "lg:order-2" : ""}>
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-navy-700">
            {p.tag}
          </span>
          {status ? (
            <span className={`inline-flex rounded-full border px-3 py-1 text-xs font-medium ${STATUS_TONE[status]}`}>
              {projectStatusLabel[status]}
            </span>
          ) : null}
        </div>
        <h3 id={`projeto-${p.id}`} className="mt-4 text-2xl font-semibold tracking-tight sm:text-[1.75rem] sm:leading-tight">
          {p.title}
        </h3>

        <dl className="mt-6 space-y-4">
          <div className="grid gap-1 sm:grid-cols-[7.5rem_1fr] sm:gap-4">
            <dt className="pt-0.5 font-mono text-[11px] font-medium tracking-[0.1em] text-slate-500 uppercase">Problema</dt>
            <dd className="text-[0.9375rem] leading-relaxed text-slate-600">{p.problem}</dd>
          </div>
          <div className="grid gap-1 sm:grid-cols-[7.5rem_1fr] sm:gap-4">
            <dt className="pt-0.5 font-mono text-[11px] font-medium tracking-[0.1em] text-electric-700 uppercase">Solução</dt>
            <dd className="text-[0.9375rem] leading-relaxed text-navy-800">{p.solution}</dd>
          </div>
        </dl>

        <div className="mt-7 grid gap-6 border-t border-slate-100 pt-6 sm:grid-cols-2">
          <div>
            <h4 className="text-sm font-semibold text-navy-900">Principais funcionalidades</h4>
            <ul className="mt-3 space-y-2">
              {p.features.map((f) => (
                <li key={f} className="flex gap-2.5 text-sm leading-snug text-slate-700">
                  <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-electric-600" aria-hidden="true" />
                  {f}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-navy-900">Benefícios para a operação</h4>
            <ul className="mt-3 space-y-2">
              {p.benefits.map((b) => (
                <li key={b} className="flex gap-2 text-sm leading-snug text-slate-700">
                  <Check className="mt-0.5 size-4 shrink-0 text-emerald-600" aria-hidden="true" />
                  {b}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <WhatsAppCta
          message={p.whatsappMessage}
          position="portfolio"
          buttonId={`projeto_${p.id}_cta`}
          event={event}
          service={p.service}
          className="btn btn-primary mt-8 whitespace-normal text-left"
        >
          Conversar sobre uma solução semelhante
          <ArrowRight className="size-4 shrink-0" aria-hidden="true" />
        </WhatsAppCta>
      </div>

      <div data-reveal className={`relative [--reveal-delay:120ms] lg:sticky lg:top-24 ${reversed ? "lg:order-1" : ""}`}>
        <ProjectMediaSlot project={p} />
      </div>
    </article>
  );
}

/**
 * Área de mídia do projeto. Com screenshots registrados em
 * src/config/project-media.ts, exibe a galeria real; sem eles, a ilustração.
 */
function ProjectMediaSlot({ project }: { project: Project }) {
  const media = projectMedia[project.id];
  const hasScreens = media.screenshots.length > 0;

  if (!hasScreens && !media.video) {
    return (
      <figure>
        <div aria-hidden="true">
          <ProjectMockupView type={project.mockup} />
        </div>
        <figcaption className="mt-3 flex items-center justify-center gap-1.5 text-center text-xs text-slate-500">
          <Info className="size-3.5 shrink-0" aria-hidden="true" />
          Ilustração da interface · não exibe dados de clientes
        </figcaption>
      </figure>
    );
  }

  return (
    <div className="space-y-5">
      {hasScreens ? <ProjectGallery title={project.title} screenshots={media.screenshots} /> : null}
      {media.video ? (
        <video
          controls
          preload="none"
          playsInline
          poster={media.video.poster}
          aria-label={media.video.title}
          className="w-full rounded-xl border border-slate-200 bg-navy-950 shadow-lifted"
        >
          <source src={media.video.src} />
        </video>
      ) : null}
    </div>
  );
}
