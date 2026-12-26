import { Info, Lightbulb, TriangleAlert } from "lucide-react";
import type { ReactNode } from "react";
import type { ServiceId } from "@/config/services";
import { WhatsAppCta } from "@/components/cta/WhatsAppCta";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

/**
 * Blocos usados no corpo dos posts (dentro de `.prose-blog`).
 * Títulos, parágrafos, listas e tabelas usam as tags HTML comuns; o estilo vem do CSS.
 */

const calloutStyles = {
  dica: { icon: Lightbulb, label: "Dica", box: "border-electric-200 bg-electric-50/70", iconColor: "text-electric-600" },
  atencao: { icon: TriangleAlert, label: "Atenção", box: "border-amber-200 bg-amber-50/70", iconColor: "text-amber-600" },
  resumo: { icon: Info, label: "Resumo", box: "border-slate-200 bg-slate-50", iconColor: "text-navy-600" },
} as const;

/** Caixa de destaque: dica, alerta ou resumo. */
export function Callout({ type = "dica", title, children }: { type?: keyof typeof calloutStyles; title?: string; children: ReactNode }) {
  const style = calloutStyles[type];
  const Icon = style.icon;
  return (
    <aside className={`not-prose my-8 rounded-xl border p-5 sm:p-6 ${style.box}`}>
      <p className="flex items-center gap-2 text-sm font-semibold text-navy-900">
        <Icon className={`size-4 ${style.iconColor}`} aria-hidden="true" />
        {title ?? style.label}
      </p>
      <div className="mt-2 space-y-2 text-[0.9375rem] leading-relaxed text-slate-700 [&_li]:ml-5 [&_li]:list-disc [&_strong]:text-navy-900">
        {children}
      </div>
    </aside>
  );
}

/** Chamada curta para o WhatsApp no meio do texto. */
export function InlinePostCta({
  slug,
  service,
  text,
  label,
  message,
}: {
  slug: string;
  service: ServiceId;
  text: string;
  label: string;
  message: string;
}) {
  return (
    <aside className="not-prose my-10 flex flex-col gap-4 rounded-xl border border-whatsapp-600/20 bg-whatsapp-600/[0.05] p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
      <p className="font-semibold text-navy-900">{text}</p>
      <WhatsAppCta
        message={message}
        position="blog_meio"
        buttonId={`blog_${slug}_meio`}
        service={service}
        className="btn btn-whatsapp btn-sm shrink-0 self-start sm:self-auto"
      >
        <WhatsAppIcon className="size-4" />
        {label}
      </WhatsAppCta>
    </aside>
  );
}
