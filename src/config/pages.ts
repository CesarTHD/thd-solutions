/**
 * Rotas do site e seus tipos de página.
 * O `page_type` acompanha todos os eventos de rastreamento, o que permite
 * comparar o desempenho da página institucional com o das páginas de anúncio.
 */

export const routes = {
  home: "/",
  integracao: "/integracao-de-sistemas",
  desenvolvimento: "/desenvolvimento-de-software",
  firebird: "/integracao-firebird",
  automacao: "/automacao-de-processos",
  parceria: "/parceria-erp",
  sites: "/criacao-de-sites",
  blog: "/blog",
  privacidade: "/privacidade",
} as const;

/** Endereço de um post do blog. */
export function blogPostPath(slug: string): string {
  return `${routes.blog}/${slug}`;
}

export type PageType =
  | "home"
  | "lp_integracao"
  | "lp_desenvolvimento"
  | "lp_firebird"
  | "lp_automacao"
  | "lp_parceria"
  | "lp_sites"
  | "blog"
  | "blog_post"
  | "privacidade"
  | "outra";

const PAGE_TYPES: Record<string, PageType> = {
  [routes.home]: "home",
  [routes.integracao]: "lp_integracao",
  [routes.desenvolvimento]: "lp_desenvolvimento",
  [routes.firebird]: "lp_firebird",
  [routes.automacao]: "lp_automacao",
  [routes.parceria]: "lp_parceria",
  [routes.sites]: "lp_sites",
  [routes.blog]: "blog",
  [routes.privacidade]: "privacidade",
};

export function getPageType(pathname: string): PageType {
  const normalized = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  if (normalized.startsWith(`${routes.blog}/`)) return "blog_post";
  return PAGE_TYPES[normalized] ?? "outra";
}
