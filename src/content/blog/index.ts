/**
 * Registro dos posts do blog. Para publicar um post novo:
 * 1. crie o arquivo em ./posts/<slug>.tsx exportando `post` (veja ./types.ts);
 * 2. importe-o aqui e inclua na lista `all`.
 * A listagem, o sitemap e as páginas estáticas são gerados a partir desta lista.
 */
import { post as automacaoWhatsapp } from "./posts/automacao-de-whatsapp-para-empresas";
import { post as dashboardErp } from "./posts/dashboard-erp";
import { post as integracaoFirebird } from "./posts/integracao-firebird";
import { post as integracaoSistemas } from "./posts/integracao-de-sistemas-erp";
import { post as oQueEDashboard } from "./posts/o-que-e-dashboard";
import type { BlogPost } from "./types";

export type { BlogCategory, BlogPost } from "./types";

const all: BlogPost[] = [oQueEDashboard, dashboardErp, automacaoWhatsapp, integracaoSistemas, integracaoFirebird];

/** Posts do mais recente para o mais antigo (a ordem da lista desempata posts do mesmo dia). */
export const blogPosts: BlogPost[] = all
  .map((post, index) => ({ post, index }))
  .sort((a, b) => b.post.publishedAt.localeCompare(a.post.publishedAt) || a.index - b.index)
  .map(({ post }) => post);

export function getBlogPost(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug);
}

/** Posts para "continue lendo": primeiro os da mesma categoria, depois os mais recentes. */
export function getRelatedPosts(current: BlogPost, limit = 3): BlogPost[] {
  const others = blogPosts.filter((post) => post.slug !== current.slug);
  const sameCategory = others.filter((post) => post.category === current.category);
  const rest = others.filter((post) => post.category !== current.category);
  return [...sameCategory, ...rest].slice(0, limit);
}

/** Data AAAA-MM-DD por extenso, ex.: 26 de dezembro de 2026. */
export function formatPostDate(date: string): string {
  return new Intl.DateTimeFormat("pt-BR", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(
    new Date(`${date}T00:00:00Z`),
  );
}

if (process.env.NODE_ENV !== "production") {
  const slugs = new Set<string>();
  for (const post of all) {
    if (slugs.has(post.slug)) throw new Error(`Slug de post repetido: ${post.slug}`);
    slugs.add(post.slug);
  }
}
