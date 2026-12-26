import { ArrowDown, ArrowRight } from "lucide-react";
import Image from "next/image";
import type { ComponentType, ReactNode } from "react";

/** Ícone do Lucide ou qualquer componente de ícone que aceite className. */
export type FigureIcon = ComponentType<{ className?: string }>;

/**
 * Peças das imagens dos posts. As ilustrações são feitas em HTML/CSS (nítidas em
 * qualquer tela, sem peso de download) e usam dados fictícios, sempre identificados
 * na legenda. Telas reais usam <Screenshot>.
 */

type FigureKind = "ilustracao" | "exemplo" | "tela";

const kindLabel: Record<FigureKind, string> = {
  ilustracao: "Ilustração",
  exemplo: "Exemplo com dados fictícios",
  tela: "Tela real",
};

export function Figure({
  caption,
  kind = "ilustracao",
  children,
  className = "",
}: {
  caption: ReactNode;
  kind?: FigureKind;
  children: ReactNode;
  className?: string;
}) {
  return (
    <figure className="not-prose my-10">
      <div className={`overflow-hidden rounded-2xl border border-slate-200 bg-paper p-4 sm:p-6 ${className}`}>{children}</div>
      <figcaption className="mt-3 text-sm leading-relaxed text-slate-500">
        <span className="font-semibold text-navy-700">{kindLabel[kind]}.</span> {caption}
      </figcaption>
    </figure>
  );
}

/** Tela real (arquivo em public/). Informe largura e altura reais. */
export function Screenshot({
  src,
  alt,
  width,
  height,
  caption,
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption: ReactNode;
}) {
  return (
    <Figure kind="tela" caption={caption} className="p-2 sm:p-3">
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        sizes="(min-width: 768px) 720px, 100vw"
        className="h-auto w-full rounded-xl border border-slate-200 shadow-soft"
      />
    </Figure>
  );
}

const nodeTones = {
  navy: "border-navy-900 bg-navy-900 text-white [&_.node-text]:text-navy-200 [&_.node-icon]:bg-white/10 [&_.node-icon]:text-white",
  electric: "border-electric-200 bg-electric-50 text-navy-900 [&_.node-text]:text-slate-600 [&_.node-icon]:bg-electric-600 [&_.node-icon]:text-white",
  white: "border-slate-200 bg-white text-navy-900 [&_.node-text]:text-slate-500 [&_.node-icon]:bg-slate-100 [&_.node-icon]:text-navy-700",
  green: "border-whatsapp-600/25 bg-whatsapp-600/[0.06] text-navy-900 [&_.node-text]:text-slate-600 [&_.node-icon]:bg-whatsapp-600 [&_.node-icon]:text-white",
  amber: "border-amber-200 bg-amber-50 text-navy-900 [&_.node-text]:text-slate-600 [&_.node-icon]:bg-amber-500 [&_.node-icon]:text-white",
} as const;

export type NodeTone = keyof typeof nodeTones;

/** Caixa de um diagrama: ícone, título e uma linha de apoio. */
export function FlowNode({
  icon: Icon,
  title,
  text,
  tone = "white",
  className = "",
}: {
  icon: FigureIcon;
  title: string;
  text?: string;
  tone?: NodeTone;
  className?: string;
}) {
  return (
    <div className={`flex min-w-0 flex-1 items-center gap-3 rounded-xl border p-3 shadow-soft md:flex-col md:items-start md:gap-2.5 ${nodeTones[tone]} ${className}`}>
      <span className="node-icon flex size-8 shrink-0 items-center justify-center rounded-lg">
        <Icon className="size-4" aria-hidden="true" />
      </span>
      <span className="min-w-0">
        <span className="block text-[0.8125rem] leading-snug font-semibold">{title}</span>
        {text ? <span className="node-text mt-0.5 block text-xs leading-snug">{text}</span> : null}
      </span>
    </div>
  );
}

/** Seta entre caixas: vertical no celular, horizontal a partir de md. */
export function FlowArrow({ label }: { label?: string }) {
  return (
    <div className="flex shrink-0 items-center justify-center gap-2 py-1 text-electric-500 md:flex-col md:gap-1 md:px-0.5 md:py-0" aria-hidden="true">
      <ArrowDown className="size-4 md:hidden" />
      <ArrowRight className="hidden size-4 md:block" />
      {label ? <span className="text-[0.6875rem] font-medium whitespace-nowrap text-slate-500">{label}</span> : null}
    </div>
  );
}

/** Sequência de caixas e setas: em coluna no celular, em linha a partir de md. */
export function Flow({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`flex flex-col items-stretch md:flex-row md:items-center ${className}`}>{children}</div>;
}

/** Moldura de navegador para mockups de telas. */
export function BrowserFrame({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-lifted">
      <div className="flex items-center gap-3 border-b border-slate-200 bg-slate-50 px-3 py-2">
        <div className="flex gap-1.5" aria-hidden="true">
          <span className="size-2.5 rounded-full bg-slate-300" />
          <span className="size-2.5 rounded-full bg-slate-300" />
          <span className="size-2.5 rounded-full bg-slate-300" />
        </div>
        <span className="mx-auto truncate rounded-md bg-white px-3 py-0.5 text-[11px] text-slate-500 ring-1 ring-slate-200">
          {title}
        </span>
        <span className="w-10" />
      </div>
      {children}
    </div>
  );
}

/** Marcador numerado usado para apontar partes de uma ilustração. */
export function Marker({ n, className = "" }: { n: number; className?: string }) {
  return (
    <span
      className={`inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-electric-600 text-[0.6875rem] font-bold text-white ring-2 ring-white ${className}`}
    >
      {n}
    </span>
  );
}
