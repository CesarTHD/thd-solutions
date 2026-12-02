import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { PartnershipContent } from "@/content/types";
import { TrackedLink } from "@/components/cta/TrackedLink";
import { WhatsAppCta } from "@/components/cta/WhatsAppCta";
import { Container } from "@/components/ui/Container";

interface PartnershipProps {
  content: PartnershipContent;
  whatsappMessage: string;
  /** Âncora da seção: "parcerias" na página inicial, "solucoes" na página de parceria. */
  id?: string;
  /** "compact": lista lateral (página inicial). "detailed": itens com descrição (página de parceria). */
  layout?: "compact" | "detailed";
}

const gridBg =
  "absolute inset-0 opacity-60 [background-image:linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)] [background-size:32px_32px] [mask-image:radial-gradient(ellipse_at_top_right,black_20%,transparent_70%)]";

/** Bloco para fornecedores de ERP e software houses (fundo escuro). */
export function Partnership({ content, whatsappMessage, id = "parcerias", layout = "compact" }: PartnershipProps) {
  const titleId = `${id}-title`;

  const cta = (
    <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
      <WhatsAppCta
        message={whatsappMessage}
        event="partnership_cta_click"
        position={id}
        buttonId={`${id}_conversar`}
        service="parceria"
        leadType="software_house"
        className="btn btn-lg bg-white text-navy-900 hover:bg-navy-50"
      >
        {content.cta}
        <ArrowRight className="size-4" aria-hidden="true" />
      </WhatsAppCta>
      {content.pageLink ? (
        <TrackedLink
          href={content.pageLink.href}
          event="partnership_cta_click"
          position={id}
          buttonId={`${id}_pagina`}
          service="parceria"
          className="inline-flex items-center gap-1.5 py-2 text-sm font-semibold whitespace-nowrap text-electric-200 transition-colors hover:text-white"
        >
          {content.pageLink.label}
          <ArrowUpRight className="size-4" aria-hidden="true" />
        </TrackedLink>
      ) : null}
    </div>
  );

  const header = (
    <>
      <p className="eyebrow text-electric-300">{content.eyebrow}</p>
      <h2 id={titleId} className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl sm:leading-[1.15]">
        {content.title}
      </h2>
      <p className="mt-5 text-lg leading-relaxed text-navy-200">{content.description}</p>
    </>
  );

  return (
    <section id={id} aria-labelledby={titleId} className="relative overflow-hidden bg-navy-950 py-16 sm:py-20 lg:py-24">
      <div aria-hidden="true" className={gridBg} />

      {layout === "compact" ? (
        <Container className="relative grid gap-12 lg:grid-cols-[1fr_1fr] lg:items-center lg:gap-16">
          <div data-reveal>
            {header}
            <div className="mt-9">{cta}</div>
          </div>
          <ul
            data-reveal
            className="divide-y divide-white/10 rounded-2xl border border-white/10 bg-white/[0.03] [--reveal-delay:120ms]"
          >
            {content.highlights.map(({ icon: Icon, title }) => (
              <li key={title} className="flex items-center gap-4 px-5 py-3.5 sm:px-6">
                <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-electric-500/15 text-electric-300 ring-1 ring-electric-400/20">
                  <Icon className="size-4" aria-hidden="true" />
                </span>
                <span className="text-[0.9375rem] font-medium text-white">{title}</span>
              </li>
            ))}
          </ul>
        </Container>
      ) : (
        <Container className="relative">
          <div data-reveal className="max-w-2xl">
            {header}
          </div>
          <ul data-reveal="stagger" className="mt-12 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
            {content.highlights.map(({ icon: Icon, title, text }) => (
              <li key={title} className="border-t border-white/10 py-6">
                <Icon className="size-5 text-electric-300" aria-hidden="true" strokeWidth={1.75} />
                <h3 className="mt-3 text-base font-semibold text-white">{title}</h3>
                {text ? <p className="mt-1.5 text-[0.9375rem] leading-relaxed text-navy-200">{text}</p> : null}
              </li>
            ))}
          </ul>
          <div data-reveal className="mt-10">
            {cta}
          </div>
        </Container>
      )}
    </section>
  );
}
