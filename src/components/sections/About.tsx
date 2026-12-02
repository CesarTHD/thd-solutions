import { MapPin } from "lucide-react";
import type { ReactNode } from "react";
import { siteConfig } from "@/config/site";
import { about, technologies } from "@/content/landing";
import { WhatsAppCta } from "@/components/cta/WhatsAppCta";
import { Container } from "@/components/ui/Container";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

/**
 * Sobre a empresa: texto + diagrama de camadas (o que a THD adiciona sobre o
 * que o cliente já tem) e diferenciais em colunas numeradas.
 */
export function About({ whatsappMessage }: { whatsappMessage: string }) {
  const ours = about.layers.filter((l) => l.ours);
  const existing = about.layers.filter((l) => !l.ours);

  return (
    <section id="sobre" aria-labelledby="sobre-title" className="section border-y border-slate-200 bg-paper">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:items-center lg:gap-16">
          <div data-reveal>
            <p className="eyebrow">{about.eyebrow}</p>
            <h2 id="sobre-title" className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl sm:leading-[1.15]">
              {about.title}
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-slate-600">{about.description}</p>
            <p className="mt-6 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm font-medium text-navy-800">
              <span className="inline-flex items-center gap-2">
                <MapPin className="size-4 text-electric-600" aria-hidden="true" />
                Sediada em {siteConfig.location.label}
              </span>
              <span className="text-slate-300" aria-hidden="true">
                ·
              </span>
              <span className="font-normal text-slate-600">{siteConfig.location.coverage}</span>
            </p>
            <div className="mt-8">
              <WhatsAppCta
                message={whatsappMessage}
                position="sobre"
                buttonId="sobre_especialista"
                className="btn btn-outline"
              >
                <WhatsAppIcon className="size-4 text-whatsapp-600" />
                {about.cta}
              </WhatsAppCta>
            </div>
          </div>

          <figure data-reveal className="[--reveal-delay:120ms]">
            <figcaption className="sr-only">
              Diagrama: a {siteConfig.name} desenvolve novos módulos, automações, integrações e APIs sobre o ERP e o
              banco de dados que a empresa já utiliza, sem substituí-los.
            </figcaption>
            <div aria-hidden="true">
              <LayerGroup label="Desenvolvemos" tone="ours">
                {ours.map((l) => (
                  <div
                    key={l.label}
                    className="flex items-center justify-between gap-4 rounded-xl border border-electric-200 bg-white px-5 py-4 shadow-soft"
                  >
                    <LayerText label={l.label} detail={l.detail} />
                    <span className="size-2 shrink-0 rounded-full bg-electric-500" />
                  </div>
                ))}
              </LayerGroup>
              <div className="flex justify-center py-1.5 pr-10">
                <span className="h-6 w-px bg-[repeating-linear-gradient(to_bottom,#93b4ff_0_3px,transparent_3px_7px)]" />
              </div>
              <LayerGroup label="Você já tem" tone="existing">
                {existing.map((l, i) => {
                  const base = i === existing.length - 1;
                  return (
                    <div
                      key={l.label}
                      className={`rounded-xl px-5 py-4 ${base ? "bg-navy-900" : "border border-dashed border-slate-300 bg-white/60"}`}
                    >
                      <LayerText label={l.label} detail={l.detail} dark={base} />
                    </div>
                  );
                })}
              </LayerGroup>
            </div>
          </figure>
        </div>

        <ol
          data-reveal="stagger"
          className="mt-14 grid border-t border-slate-200 sm:grid-cols-2 lg:mt-16 lg:grid-cols-5"
          aria-label="Diferenciais"
        >
          {about.differentials.map((d, i) => (
            <li
              key={d.title}
              className="border-b border-slate-200 py-6 sm:pr-6 lg:border-b-0 lg:border-l lg:px-5 lg:py-7 lg:first:border-l-0 lg:first:pl-0"
            >
              <span className="font-mono text-xs text-electric-600" aria-hidden="true">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-2 text-[0.9375rem] leading-snug font-semibold text-navy-900">{d.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{d.text}</p>
            </li>
          ))}
        </ol>

        <div data-reveal className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5">
          <h3 className="shrink-0 text-sm font-semibold text-navy-900">{technologies.title}</h3>
          <ul className="flex flex-wrap gap-2" aria-label="Tecnologias utilizadas">
            {technologies.items.map((t) => (
              <li
                key={t}
                className="rounded-md border border-slate-200 bg-white px-2.5 py-1 font-mono text-xs font-medium text-navy-700"
              >
                {t}
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}

function LayerGroup({ label, tone, children }: { label: string; tone: "ours" | "existing"; children: ReactNode }) {
  return (
    <div className="grid grid-cols-[1fr_auto] gap-x-4">
      <div className="space-y-2.5">{children}</div>
      <span
        className={`flex items-center justify-center border-l-2 pl-2 text-[11px] font-medium tracking-wide uppercase [writing-mode:vertical-rl] ${
          tone === "ours" ? "border-electric-500 text-electric-700" : "border-slate-300 text-slate-500"
        }`}
      >
        {label}
      </span>
    </div>
  );
}

function LayerText({ label, detail, dark = false }: { label: string; detail: string; dark?: boolean }) {
  return (
    <span>
      <span className={`block text-[0.9375rem] font-semibold ${dark ? "text-white" : "text-navy-900"}`}>{label}</span>
      <span className={`mt-0.5 block text-[13px] ${dark ? "text-navy-300" : "text-slate-500"}`}>{detail}</span>
    </span>
  );
}
