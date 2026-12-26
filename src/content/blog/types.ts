import type { ComponentType } from "react";
import type { ServiceId } from "@/config/services";

export type BlogCategory = "Dashboards e dados" | "Automação" | "Integração de sistemas";

/**
 * Um post do blog. Os posts são escritos direto no código: cada um fica em um
 * arquivo de src/content/blog/posts/ e é registrado em src/content/blog/index.ts.
 */
export interface BlogPost {
  /** Endereço do post: /blog/<slug>. Não altere depois de publicado (perde o histórico no Google). */
  slug: string;
  /** Título do post (H1). Também é o <title>, salvo quando `seoTitle` é definido. */
  title: string;
  /** Título mais curto para o <title> e o compartilhamento, se o H1 for longo. */
  seoTitle?: string;
  /** Meta description e resumo na listagem (até ~155 caracteres). */
  description: string;
  category: BlogCategory;
  /** Termos de pesquisa que o post quer alcançar (meta keywords e dados estruturados). */
  keywords: string[];
  /** Data de publicação, no formato AAAA-MM-DD. */
  publishedAt: string;
  /** Data da última revisão relevante, no formato AAAA-MM-DD. */
  updatedAt?: string;
  readingMinutes: number;
  /** Serviço relacionado: parâmetro `service` dos eventos e link para a página do serviço. */
  service: ServiceId;
  /** Chamada no fim do post. */
  cta: { title: string; text: string; label: string; whatsappMessage: string };
  /** Corpo do post. Use os blocos de src/components/blog/ArticleBlocks.tsx. */
  Content: ComponentType;
}
