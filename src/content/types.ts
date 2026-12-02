/**
 * Formato do conteúdo das seções. A página inicial e as páginas de serviço
 * usam os mesmos componentes, cada uma com seu próprio conteúdo.
 */
import type { LucideIcon } from "lucide-react";
import type { ProjectId } from "@/config/project-media";
import type { ServiceId } from "@/config/services";
import type { LeadType } from "@/lib/tracking/events";

/** Ilustração exibida ao lado do título principal. */
export type HeroVisual = "erp" | "firebird" | "automation" | "partner" | "website";

export interface HeroContent {
  eyebrow: string;
  title: string;
  titleHighlight: string;
  subtitle: string;
  primaryCta: string;
  secondaryCta: string;
  /** Âncora do CTA secundário (padrão: #solucoes). */
  secondaryHref?: string;
  /** Linha discreta abaixo dos botões. */
  microcopy: string;
  assurances: string[];
  /** Mensagem inicial do WhatsApp no CTA principal. */
  whatsappMessage: string;
  visual?: HeroVisual;
}

export interface PainsContent {
  eyebrow: string;
  title: string;
  items: { icon: LucideIcon; title: string; text: string }[];
  closing: string;
}

export interface Solution {
  /** Identificador usado como `service` nos eventos. */
  id: string;
  icon: LucideIcon;
  title: string;
  description: string;
  /** Exibidos apenas nos cards em destaque. */
  benefits?: string[];
  /** Página com mais detalhes sobre a solução (link interno). */
  href?: string;
}

export interface SolutionsContent {
  eyebrow: string;
  title: string;
  subtitle: string;
  items: Solution[];
  /** Quantos cards iniciais aparecem em destaque (padrão: 2). */
  featured?: number;
  /** Bloco de CTA exibido ao final da grade. */
  cta: { title: string; text: string; label: string };
}

/** Situação de negócio → solução (seção "O que podemos resolver"). */
export interface ProblemSolutionItem {
  problem: string;
  solution: string;
  detail: string;
  /** Serviço relacionado (evento e página de destino). */
  service?: ServiceId;
}

export interface ProblemSolutionContent {
  /** Âncora da seção (padrão: exemplos). */
  id?: string;
  eyebrow: string;
  title: string;
  subtitle?: string;
  items: ProblemSolutionItem[];
  /** Exibe, em cada linha, um link para a página do serviço (página inicial). */
  linkToServices?: boolean;
  cta: { text: string; label: string; whatsappMessage: string };
}

export interface DifferentialsContent {
  eyebrow: string;
  title: string;
  items: { title: string; text: string }[];
}

/** Faixa curta de contato entre seções. */
export interface InlineCtaContent {
  text: string;
  label: string;
  whatsappMessage: string;
}

export type ProjectMockup = "loyalty" | "campaigns" | "dashboard" | "automation";

export interface Project {
  id: ProjectId;
  tag: string;
  title: string;
  problem: string;
  solution: string;
  features: string[];
  benefits: string[];
  mockup: ProjectMockup;
  /** Serviço relacionado, usado no evento do CTA. */
  service: ServiceId;
  /** Mensagem do CTA "conversar sobre uma solução semelhante". */
  whatsappMessage: string;
}

export interface ProjectsContent {
  eyebrow: string;
  title: string;
  subtitle: string;
  /** Projetos exibidos, na ordem desejada. */
  ids: ProjectId[];
}

export interface ProcessContent {
  eyebrow: string;
  title: string;
  subtitle: string;
  steps: { title: string; text: string }[];
}

export interface FaqContent {
  title: string;
  subtitle: string;
  items: { q: string; a: string }[];
}

export interface LeadContent {
  title: string;
  subtitle: string;
  /** Serviço pré-selecionado no formulário. */
  service: ServiceId;
  needPlaceholder: string;
  /** Rótulo do campo de sistema (padrão: "Qual sistema ou ERP sua empresa utiliza?"). */
  systemLabel?: string;
  /** Rótulo curto do mesmo campo na mensagem do WhatsApp (padrão: "Sistema utilizado"). */
  systemMessageLabel?: string;
  /** Mensagem do atalho "conversar direto pelo WhatsApp". */
  whatsappMessage: string;
  leadType?: LeadType;
}

export interface FinalCtaContent {
  title: string;
  subtitle: string;
  cta: string;
  whatsappMessage: string;
}

/** Bloco de parceria (fundo escuro). */
export interface PartnershipContent {
  eyebrow: string;
  title: string;
  description: string;
  highlights: { icon: LucideIcon; title: string; text?: string }[];
  cta: string;
  /** Link para a página dedicada (exibido na página inicial). */
  pageLink?: { href: string; label: string };
}
