/**
 * Catálogo de serviços: fonte única para rotas, rótulos e mensagens do WhatsApp.
 * Usado no rodapé, no formulário de diagnóstico, nas páginas de serviço e no
 * parâmetro `service` dos eventos de rastreamento.
 */
import { routes } from "./pages";
import { siteConfig } from "./site";

export type ServiceId =
  | "integracao"
  | "desenvolvimento"
  | "firebird"
  | "automacao"
  | "parceria"
  | "sites"
  | "geral";

export interface ServiceInfo {
  id: ServiceId;
  /** Nome exibido em links e no formulário. */
  label: string;
  /** Página dedicada (vazia para "geral"). */
  href?: string;
  /** Trecho usado na mensagem do WhatsApp: "...e gostaria de conversar sobre <topic>." */
  topic: string;
}

export const services: Record<ServiceId, ServiceInfo> = {
  integracao: {
    id: "integracao",
    label: "Integração de sistemas",
    href: routes.integracao,
    topic: "integração de sistemas",
  },
  desenvolvimento: {
    id: "desenvolvimento",
    label: "Desenvolvimento de software",
    href: routes.desenvolvimento,
    topic: "desenvolvimento de software sob medida",
  },
  firebird: {
    id: "firebird",
    label: "Integração com Firebird",
    href: routes.firebird,
    topic: "integração com um sistema que usa banco Firebird",
  },
  automacao: {
    id: "automacao",
    label: "Automação de processos",
    href: routes.automacao,
    topic: "automação de processos",
  },
  parceria: {
    id: "parceria",
    label: "Parceria para fornecedores de ERP",
    href: routes.parceria,
    topic: "uma parceria tecnológica para a minha empresa de ERP",
  },
  sites: {
    id: "sites",
    label: "Criação de sites",
    href: routes.sites,
    topic: "a criação de um site para o meu negócio",
  },
  geral: {
    id: "geral",
    label: "Outro assunto",
    topic: "um projeto",
  },
};

/** Ordem de exibição no rodapé. */
export const footerServices: ServiceId[] = [
  "integracao",
  "desenvolvimento",
  "firebird",
  "automacao",
  "parceria",
  "sites",
];

/** Opções do formulário de diagnóstico. */
export const formServiceOptions: ServiceId[] = [
  "integracao",
  "desenvolvimento",
  "automacao",
  "firebird",
  "parceria",
  "sites",
  "geral",
];

/** Mensagem inicial padrão de um serviço. */
export function serviceMessage(id: ServiceId): string {
  return `Olá! Vim pelo site da ${siteConfig.name} e gostaria de conversar sobre ${services[id].topic}.`;
}
