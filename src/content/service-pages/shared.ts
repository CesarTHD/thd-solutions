/**
 * Formato e blocos comuns das páginas de serviço (destinos do Google Ads).
 * Cada página fica em um arquivo próprio nesta pasta.
 */
import type { PageType } from "@/config/pages";
import type { ServiceId } from "@/config/services";
import type { NavItem } from "@/config/site";
import { processSteps } from "../landing";
import type {
  DifferentialsContent,
  FaqContent,
  FinalCtaContent,
  HeroContent,
  InlineCtaContent,
  LeadContent,
  PainsContent,
  PartnershipContent,
  ProblemSolutionContent,
  ProcessContent,
  ProjectsContent,
  SolutionsContent,
} from "../types";

export interface ServicePageContent {
  path: string;
  pageType: PageType;
  /** Serviço da página: parâmetro `service` dos eventos e assunto do formulário. */
  service: ServiceId;
  /** Nome do serviço (dados estruturados). */
  serviceName: string;
  metadata: { title: string; description: string; keywords: string[] };
  /** Menu da página (âncoras locais, para o visitante do anúncio não sair da página). */
  nav: NavItem[];
  /** Mensagem do WhatsApp nos CTAs globais (header, botão flutuante, barra no celular). */
  whatsappMessage: string;
  /** Evento dos CTAs globais. A página de parceria usa partnership_cta_click. */
  ctaEvent?: "whatsapp_click" | "partnership_cta_click";
  hero: HeroContent;
  pains: PainsContent;
  midCta: InlineCtaContent;
  /** Cards de soluções; ou, na página de parceria, o bloco de benefícios. */
  solutions?: SolutionsContent;
  partnership?: PartnershipContent;
  examples: ProblemSolutionContent;
  projects?: ProjectsContent;
  differentials: DifferentialsContent;
  process: ProcessContent;
  showTechnologies: boolean;
  faq: FaqContent;
  lead: LeadContent;
  finalCta: FinalCtaContent;
}

export const lpNav: NavItem[] = [
  { label: "Soluções", href: "#solucoes" },
  { label: "Exemplos", href: "#exemplos" },
  { label: "Como funciona", href: "#como-funciona" },
  { label: "Dúvidas", href: "#faq" },
];

export const defaultProcess: ProcessContent = {
  eyebrow: "Como funciona",
  title: "Da primeira conversa à solução funcionando",
  subtitle: "Você sabe o que será entregue, em quanto tempo e por qual investimento antes de começarmos.",
  steps: processSteps,
};

export const leadBase = {
  title: "Prefere descrever sua necessidade antes?",
  subtitle: "Preencha três campos e enviamos tudo organizado pelo WhatsApp. Ou comece a conversa direto, sem formulário.",
};
