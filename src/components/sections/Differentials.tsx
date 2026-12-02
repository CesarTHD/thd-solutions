import type { DifferentialsContent } from "@/content/types";
import { Container } from "@/components/ui/Container";

/** Diferenciais em lista numerada (páginas de serviço). */
export function Differentials({ content }: { content: DifferentialsContent }) {
  return (
    <section aria-labelledby="diferenciais-title" className="section border-y border-slate-200 bg-paper">
      <Container className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div data-reveal className="lg:sticky lg:top-28 lg:self-start">
          <p className="eyebrow">{content.eyebrow}</p>
          <h2 id="diferenciais-title" className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl sm:leading-[1.15]">
            {content.title}
          </h2>
        </div>
        <ol data-reveal="stagger" className="divide-y divide-slate-200 border-y border-slate-200">
          {content.items.map((d, i) => (
            <li key={d.title} className="grid grid-cols-[2.5rem_1fr] gap-x-2 py-5 sm:py-6">
              <span className="pt-0.5 font-mono text-xs text-electric-600" aria-hidden="true">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="text-base font-semibold text-navy-900">{d.title}</h3>
                <p className="mt-1 text-[0.9375rem] leading-relaxed text-slate-600">{d.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
