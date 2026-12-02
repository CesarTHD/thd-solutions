import { leadFormShared } from "@/content/landing";
import type { LeadContent } from "@/content/types";
import { WhatsAppCta } from "@/components/cta/WhatsAppCta";
import { LeadForm } from "@/components/forms/LeadForm";
import { Container } from "@/components/ui/Container";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

interface LeadSectionProps {
  content: LeadContent;
  event?: "whatsapp_click" | "partnership_cta_click";
}

/**
 * Formulário de diagnóstico como alternativa ao contato direto.
 * O atalho para o WhatsApp fica antes do formulário: ninguém precisa preenchê-lo para conversar.
 */
export function LeadSection({ content, event = "whatsapp_click" }: LeadSectionProps) {
  return (
    <section id="diagnostico" aria-labelledby="diagnostico-title" className="section bg-paper">
      <Container className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <div data-reveal className="lg:pt-4">
          <p className="eyebrow">Diagnóstico</p>
          <h2 id="diagnostico-title" className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl sm:leading-[1.15]">
            {content.title}
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-slate-600">{content.subtitle}</p>

          <div className="mt-7 flex flex-col gap-2 rounded-xl border border-slate-200 bg-white p-5">
            <p className="text-sm font-medium text-navy-900">Prefere não preencher nada?</p>
            <WhatsAppCta
              message={content.whatsappMessage}
              position="formulario_atalho"
              buttonId="formulario_whatsapp_direto"
              event={event}
              service={content.service}
              leadType={content.leadType}
              className="btn btn-whatsapp self-start"
            >
              <WhatsAppIcon className="size-4" />
              Conversar direto pelo WhatsApp
            </WhatsAppCta>
          </div>

          <div className="mt-10 hidden lg:block">
            <h3 className="text-sm font-semibold text-navy-900">O que acontece depois</h3>
            <ol className="mt-4 space-y-4">
              {leadFormShared.nextSteps.map((s, i) => (
                <li key={s} className="flex gap-3.5 text-[0.9375rem] leading-relaxed text-slate-600">
                  <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-navy-900 font-mono text-[11px] font-semibold text-white">
                    {i + 1}
                  </span>
                  {s}
                </li>
              ))}
            </ol>
          </div>
        </div>

        <div data-reveal className="[--reveal-delay:120ms]">
          <LeadForm
            service={content.service}
            needPlaceholder={content.needPlaceholder}
            systemLabel={content.systemLabel}
            systemMessageLabel={content.systemMessageLabel}
            leadType={content.leadType}
          />
        </div>
      </Container>
    </section>
  );
}
