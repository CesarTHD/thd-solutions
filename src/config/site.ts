/**
 * Configurações institucionais centralizadas.
 *
 * Valores marcados com `env` podem ser definidos via variáveis de ambiente
 * (veja .env.example). Variáveis NEXT_PUBLIC_* são embutidas no bundle no
 * momento do build — altere-as e gere um novo build para que tenham efeito.
 *
 * Regra: campo vazio não aparece no site. Nunca preencha com valores de exemplo.
 */

function clean(value: string | undefined): string {
  return (value ?? "").trim();
}

const siteUrl = clean(process.env.NEXT_PUBLIC_SITE_URL) || "http://localhost:3000";

export const siteConfig = {
  /** Nome exibido no header, footer, metadata e mensagens. */
  name: clean(process.env.NEXT_PUBLIC_COMPANY_NAME) || "THD Solutions",
  /** Razão social (opcional). Exibida no rodapé junto ao CNPJ. */
  legalName: clean(process.env.NEXT_PUBLIC_COMPANY_LEGAL_NAME),
  /** Descrição curta usada no footer. */
  shortDescription:
    "Integração de sistemas, desenvolvimento de software sob medida e automação de processos para empresas. Soluções que complementam o ERP que você já usa.",
  url: siteUrl.replace(/\/+$/, ""),
  locale: "pt_BR",

  /** Sede. Exibida no rodapé, na seção Sobre e nos dados estruturados. */
  location: {
    city: "Brasília",
    region: "DF",
    country: "BR",
    label: "Brasília – DF",
    coverage: "Atendimento em todo o Brasil",
  },

  seo: {
    /** Título da página inicial (o nome da empresa é prefixado automaticamente). */
    title: "Integração de Sistemas e Desenvolvimento de Software",
    description:
      "Integração de sistemas e ERPs, desenvolvimento de software sob medida e automação de processos. Empresa de Brasília – DF com atendimento em todo o Brasil.",
    keywords: [
      "empresa de desenvolvimento de software",
      "integração de sistemas",
      "empresa de desenvolvimento de sistemas",
      "desenvolvimento de software sob medida",
      "integração de API",
      "integração Firebird",
      "automação de processos empresariais",
      "integração com ERP",
      "desenvolvimento de software Brasília",
    ],
  },

  contact: {
    /** Somente dígitos, com DDI e DDD. Ex.: 5561999999999 */
    whatsappNumber: clean(process.env.NEXT_PUBLIC_WHATSAPP_NUMBER).replace(/\D/g, ""),
    /** Texto exibido para o número (opcional). Se vazio, é derivado do número. */
    whatsappDisplay: clean(process.env.NEXT_PUBLIC_WHATSAPP_DISPLAY),
    /** E-mail corporativo. */
    email: clean(process.env.NEXT_PUBLIC_CONTACT_EMAIL),
  },

  /** Dados institucionais. Só aparecem quando preenchidos. */
  company: {
    /** CNPJ formatado, ex.: 00.000.000/0001-00 */
    cnpj: clean(process.env.NEXT_PUBLIC_CNPJ),
    /** URL completa da página da empresa no LinkedIn. */
    linkedinUrl: clean(process.env.NEXT_PUBLIC_LINKEDIN_URL),
  },

  /** Menu da página inicial (âncoras desta página). */
  nav: [
    { label: "Soluções", href: "#solucoes" },
    { label: "Projetos", href: "#projetos" },
    { label: "Sobre", href: "#sobre" },
    { label: "Parcerias", href: "#parcerias" },
    { label: "Dúvidas", href: "#faq" },
  ],

  /** Páginas de serviço (links internos no rodapé). */
  services: [
    { label: "Integração de sistemas", href: "/integracao-de-sistemas" },
    { label: "Desenvolvimento de software", href: "/desenvolvimento-de-software" },
    { label: "Parcerias para fornecedores de ERP", href: "/#parcerias" },
  ],
} as const;

export type NavItem = { label: string; href: string };

export function formatWhatsAppDisplay(): string {
  const { whatsappDisplay, whatsappNumber } = siteConfig.contact;
  if (whatsappDisplay) return whatsappDisplay;
  const n = whatsappNumber;
  // Formato brasileiro: 55 + DDD (2) + número (8 ou 9)
  if (n.startsWith("55") && (n.length === 12 || n.length === 13)) {
    const ddd = n.slice(2, 4);
    const rest = n.slice(4);
    const head = rest.slice(0, rest.length - 4);
    const tail = rest.slice(-4);
    return `+55 (${ddd}) ${head}-${tail}`;
  }
  return n ? `+${n}` : "";
}
