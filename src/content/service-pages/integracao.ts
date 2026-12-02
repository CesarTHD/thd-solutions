import { Archive, ArrowLeftRight, Cable, Database, EyeOff, FileSpreadsheet, Network, Plug, Repeat, Unplug, Workflow } from "lucide-react";
import { routes } from "@/config/pages";
import { serviceMessage } from "@/config/services";
import { siteConfig } from "@/config/site";
import { defaultDifferentials, heroMicrocopy, sharedAssurances } from "../landing";
import { defaultProcess, leadBase, lpNav, type ServicePageContent } from "./shared";

const brand = siteConfig.name;
const message = serviceMessage("integracao");

export const integracaoPage: ServicePageContent = {
  path: routes.integracao,
  pageType: "lp_integracao",
  service: "integracao",
  serviceName: "Integração de sistemas",
  metadata: {
    title: "Integração de Sistemas, ERP e APIs para Empresas",
    description:
      "Integração de sistemas, ERP, APIs e bancos de dados para eliminar redigitação e processos manuais, inclusive em sistemas legados. Converse com um especialista.",
    keywords: ["integração de sistemas", "integração com ERP", "integração de API", "integração de software", "integração e-commerce ERP"],
  },
  nav: lpNav,
  whatsappMessage: message,
  hero: {
    eyebrow: "Integração de sistemas, ERP e APIs",
    title: "Integração de sistemas",
    titleHighlight: "para empresas",
    subtitle:
      "Conectamos ERPs, APIs, bancos de dados e plataformas empresariais para eliminar a redigitação e manter a informação igual em todos os sistemas.",
    primaryCta: "Conversar com um especialista",
    secondaryCta: "Ver o que integramos",
    microcopy: heroMicrocopy,
    assurances: sharedAssurances,
    whatsappMessage: `Olá! Vim pelo site da ${brand} e gostaria de conversar sobre a integração dos sistemas da minha empresa.`,
    visual: "erp",
  },
  pains: {
    eyebrow: "O problema",
    title: "Seus sistemas não conversam entre si?",
    items: [
      { icon: ArrowLeftRight, title: "Redigitação entre sistemas", text: "Pedidos, clientes e produtos cadastrados mais de uma vez, em plataformas diferentes." },
      { icon: Unplug, title: "ERP isolado", text: "O sistema de gestão não troca informações com a loja virtual, o CRM ou o WhatsApp." },
      { icon: Archive, title: "Sistema legado sem API", text: "Um sistema antigo que funciona, mas não oferece uma forma simples de integração." },
      { icon: FileSpreadsheet, title: "Planilhas como ponte", text: "Exportações e importações manuais para levar dados de um lugar para outro." },
      { icon: EyeOff, title: "Informações desencontradas", text: "Estoque, preços e status diferentes em cada sistema, gerando erros e retrabalho." },
      { icon: Repeat, title: "Processos dependentes de pessoas", text: "Rotinas que param quando quem faz a transferência de dados não está disponível." },
    ],
    closing: "Com a integração certa, cada informação é registrada uma única vez e chega automaticamente aonde precisa.",
  },
  midCta: {
    text: "Quer saber se os seus sistemas podem ser integrados?",
    label: "Perguntar a um especialista",
    whatsappMessage: `Olá! Vim pelo site da ${brand} e gostaria de saber se é possível integrar os sistemas que usamos.`,
  },
  solutions: {
    eyebrow: "Soluções",
    title: "Integrações que desenvolvemos",
    subtitle:
      "Avaliamos como cada sistema pode trocar informações e construímos a integração mais segura e estável para o seu cenário.",
    items: [
      {
        id: "integracao_erp",
        icon: Database,
        title: "Integração com ERP",
        description:
          "Conectamos seu ERP a lojas virtuais, CRMs, WhatsApp e outros sistemas, com acesso a bancos SQL Server, Oracle, MySQL, PostgreSQL, Firebird e outros.",
        benefits: ["Sem precisar trocar o ERP", "Dados atualizados automaticamente"],
      },
      {
        id: "integracao_api",
        icon: Plug,
        title: "Integração de APIs",
        description: "Integramos APIs REST e webhooks de plataformas externas aos seus sistemas, com tratamento de erros e reprocessamento.",
        benefits: ["Comunicação automática entre plataformas", "Monitoramento das integrações"],
      },
      { id: "integracao_software", icon: Network, title: "Integração de software", description: "Sistemas diferentes funcionando como uma operação única, sem redigitação." },
      { id: "integracao_banco", icon: Cable, title: "Integração de bancos de dados", description: "Sincronização entre bancos como SQL Server, Oracle, MySQL, PostgreSQL e MongoDB, com regras de transformação e validação." },
      {
        id: "sistemas_legados",
        icon: Archive,
        title: "Sistemas legados e Firebird",
        description: "Integração de sistemas antigos por acesso ao banco, arquivos ou serviços intermediários, quando não há API.",
        href: routes.firebird,
      },
      {
        id: "automacao",
        icon: Workflow,
        title: "Automação de processos",
        description: "Fluxos automáticos disparados por eventos dos sistemas, com n8n, APIs e webhooks.",
        href: routes.automacao,
      },
    ],
    cta: {
      title: "Não sabe se seu sistema pode ser integrado?",
      text: "Descreva o cenário e avaliamos a viabilidade técnica sem custo.",
      label: "Descrever meu cenário",
    },
  },
  examples: {
    eyebrow: "Exemplos de aplicação",
    title: "Integrações que resolvem problemas do dia a dia",
    items: [
      { problem: "Pedidos da loja virtual redigitados no ERP", solution: "Integração entre e-commerce e ERP", detail: "Cada pedido entra no ERP com cliente, itens, frete e pagamento, sem digitação." },
      { problem: "Estoque e preço diferentes em cada canal", solution: "Sincronização automática de estoque e preços", detail: "O ERP continua sendo a referência e os demais canais são atualizados a partir dele." },
      { problem: "Clientes cadastrados duas vezes", solution: "Integração entre CRM e ERP", detail: "Cadastro único, com as mesmas informações nas equipes comercial e financeira." },
      { problem: "Sistema antigo sem forma de integração", solution: "API intermediária sobre o banco de dados", detail: "Outros sistemas passam a consultar e enviar dados de forma controlada." },
      { problem: "Status de pedido informado por telefone", solution: "Integração entre ERP e WhatsApp", detail: "O cliente recebe a atualização quando o status muda no sistema." },
    ],
    cta: {
      text: "Tem uma integração parecida em mente?",
      label: "Conversar sobre a minha integração",
      whatsappMessage: `Olá! Vim pelo site da ${brand} e gostaria de avaliar uma integração entre os sistemas da minha empresa.`,
    },
  },
  projects: {
    eyebrow: "Portfólio",
    title: "Integrações em projetos que desenvolvemos",
    subtitle: "Sistemas conectados a ERPs e bancos de dados para resolver problemas concretos de operação.",
    ids: ["automation", "cashback", "dashboard"],
  },
  differentials: defaultDifferentials,
  process: defaultProcess,
  showTechnologies: true,
  faq: {
    title: "Perguntas frequentes sobre integração de sistemas",
    subtitle: "A viabilidade de cada integração é avaliada na conversa inicial, sem custo.",
    items: [
      {
        q: "Quais sistemas vocês conseguem integrar?",
        a: "ERPs, lojas virtuais, CRMs, plataformas de mensagem e sistemas internos, por meio de APIs REST, webhooks ou acesso a bancos de dados como SQL Server, Oracle, MySQL, MariaDB, PostgreSQL, Firebird e MongoDB. Cada cenário é avaliado individualmente.",
      },
      {
        q: "É possível integrar sistemas que não possuem API?",
        a: "Em muitos casos, sim — por acesso ao banco de dados, arquivos de exportação ou serviços intermediários. Isso depende do sistema e das permissões disponíveis.",
      },
      { q: "Preciso trocar meu ERP para integrar com outras plataformas?", a: "Não. A integração é construída em torno do sistema que sua empresa já utiliza." },
      {
        q: "A integração funciona em tempo real?",
        a: "Depende dos sistemas envolvidos. Quando há webhooks ou APIs, a troca pode ser imediata. Em outros casos, usamos sincronizações programadas. A frequência é definida no escopo.",
      },
      {
        q: "O que acontece se uma integração falhar?",
        a: "As integrações são planejadas para registrar cada operação e tentar novamente em caso de falha, para que nenhuma informação se perca sem aviso.",
      },
      {
        q: "Quanto custa uma integração?",
        a: "O investimento depende do escopo, da complexidade e da forma de acesso aos sistemas. Depois de entender o cenário, apresentamos uma proposta com escopo, prazo e valor definidos.",
      },
    ],
  },
  lead: {
    ...leadBase,
    service: "integracao",
    needPlaceholder: "Ex.: quero que os pedidos da loja virtual entrem automaticamente no ERP.",
    whatsappMessage: message,
  },
  finalCta: {
    title: "Pronto para integrar os sistemas da sua empresa?",
    subtitle: "Fale com quem vai desenvolver a integração e descubra como conectar suas ferramentas sem trocar o que já funciona.",
    cta: "Conversar com um especialista",
    whatsappMessage: message,
  },
};
