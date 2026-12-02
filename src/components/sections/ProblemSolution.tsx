import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import { services } from "@/config/services";
import type { ProblemSolutionContent } from "@/content/types";
import { TrackedLink } from "@/components/cta/TrackedLink";
import { WhatsAppCta } from "@/components/cta/WhatsAppCta";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

interface ProblemSolutionProps {
  content: ProblemSolutionContent;
  /** Serviço da página (parâmetro `service` do CTA da seção). */
  service?: string;
  event?: "whatsapp_click" | "partnership_cta_click";
}

/**
 * Situação atual → solução, em linhas de transformação (não em cards).
 * O texto do problema recebe um traço ao aparecer na tela.
 */
export function ProblemSolution({ content, service, event = "whatsapp_click" }: ProblemSolutionProps) {
  const sectionId = content.id ?? "exemplos";

  return (
    <section id={sectionId} aria-labelledby={`${sectionId}-title`} className="section bg-white">
      <Container>
        <SectionHeading id={`${sectionId}-title`} eyebrow={content.eyebrow} title={content.title} subtitle={content.subtitle} />

        <div className="mt-12">
          <div
            aria-hidden="true"
            className="hidden grid-cols-[3rem_1fr_5rem_1.25fr] border-b border-slate-200 pb-3 font-mono text-[11px] font-medium tracking-[0.12em] text-slate-500 uppercase lg:grid"
          >
            <span />
            <span>Situação hoje</span>
            <span />
            <span className="text-electric-700">Como resolvemos</span>
          </div>

          <ol data-reveal="stagger" className="divide-y divide-slate-200 border-b border-slate-200 lg:border-b-0">
            {content.items.map((item, i) => {
              const target = content.linkToServices && item.service ? services[item.service] : null;
              return (
                <li
                  key={item.problem}
                  className="grid gap-x-0 gap-y-3 py-6 lg:grid-cols-[3rem_1fr_5rem_1.25fr] lg:items-center lg:py-7"
                >
                  <span className="hidden font-mono text-xs text-slate-400 lg:block" aria-hidden="true">
                    {String(i + 1).padStart(2, "0")}
                  </span>

                  <p className="text-base text-slate-500 sm:text-[1.0625rem]">
                    <span className="sr-only">Situação: </span>
                    <span className="strike">{item.problem}</span>
                  </p>

                  <span aria-hidden="true" className="flex items-center text-electric-500 lg:justify-center">
                    <ArrowDown className="size-4 lg:hidden" />
                    <svg viewBox="0 0 64 8" className="hidden h-2 w-14 lg:block" fill="none">
                      <line x1="0" y1="4" x2="56" y2="4" stroke="#c5d1e4" strokeWidth="1.5" />
                      <line
                        x1="0"
                        y1="4"
                        x2="56"
                        y2="4"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeDasharray="3 9"
                        strokeLinecap="round"
                        className="animate-flow"
                      />
                      <path d="M56 0.5 L63 4 L56 7.5 Z" fill="currentColor" />
                    </svg>
                  </span>

                  <div className="border-l-2 border-electric-600 pl-4 lg:border-l-0 lg:pl-0">
                    <h3 className="text-lg font-semibold text-navy-900">
                      <span className="sr-only">Solução: </span>
                      {item.solution}
                    </h3>
                    <p className="mt-1 text-[0.9375rem] leading-relaxed text-slate-600">{item.detail}</p>
                    {target?.href ? (
                      <TrackedLink
                        href={target.href}
                        event="service_cta_click"
                        position="exemplos"
                        buttonId={`exemplo_${i + 1}_${target.id}`}
                        service={target.id}
                        className="mt-2 inline-flex items-center gap-1 py-1 text-sm font-semibold text-electric-600 transition-colors hover:text-electric-800"
                      >
                        {target.label}
                        <ArrowUpRight className="size-3.5" aria-hidden="true" />
                      </TrackedLink>
                    ) : null}
                  </div>
                </li>
              );
            })}
          </ol>
        </div>

        <div
          data-reveal
          className="mt-10 flex flex-col gap-4 rounded-2xl bg-navy-900 px-6 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-8"
        >
          <p className="text-lg font-semibold text-white">{content.cta.text}</p>
          <WhatsAppCta
            message={content.cta.whatsappMessage}
            position="exemplos"
            buttonId="exemplos_cta"
            event={event}
            service={service}
            className="btn btn-whatsapp shrink-0 self-start sm:self-auto"
          >
            {content.cta.label}
            <ArrowRight className="size-4" aria-hidden="true" />
          </WhatsAppCta>
        </div>
      </Container>
    </section>
  );
}
