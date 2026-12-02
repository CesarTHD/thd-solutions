import { Archive, BarChart3, Blocks, Braces, Copy, Database, FileSpreadsheet, Gauge, Lock, MessageCircle, RefreshCw, Unplug } from "lucide-react";
import { routes } from "@/config/pages";
import { serviceMessage } from "@/config/services";
import { siteConfig } from "@/config/site";
import { defaultDifferentials, heroMicrocopy } from "../landing";
import { defaultProcess, leadBase, lpNav, type ServicePageContent } from "./shared";

const brand = siteConfig.name;
const message = serviceMessage("firebird");

export const firebirdPage: ServicePageContent = {
  path: routes.firebird,
  pageType: "lp_firebird",
  service: "firebird",
  serviceName: "Integração com banco de dados Firebird",
  metadata: {
    title: "Integração com Firebird: ERP, APIs e Sistemas Legados",
    description:
      "Integração de ERPs com banco Firebird a lojas virtuais, CRMs, WhatsApp, dashboards e APIs, mesmo sem integração nativa. Converse com um especialista.",
    keywords: ["integração Firebird", "API Firebird", "ERP Firebird integração", "sincronização Firebird", "integração sistema legado"],
  },
  nav: lpNav,
  whatsappMessage: message,
  hero: {
    eyebrow: "Integração com banco de dados Firebird",
    title: "Integração com Firebird",
    titleHighlight: "sem trocar o seu ERP",
    subtitle:
      "Conectamos sistemas que usam banco Firebird a lojas virtuais, CRMs, WhatsApp, dashboards e APIs, mesmo quando o ERP não oferece integração nativa.",
    primaryCta: "Conversar com um especialista",
    secondaryCta: "Ver como integramos",
    microcopy: heroMicrocopy,
    assurances: ["Experiência com bancos Firebird", "Acesso controlado aos dados", "Sem substituir o sistema atual"],
    whatsappMessage: `Olá! Vim pelo site da ${brand}. Usamos um sistema com banco Firebird e gostaria de conversar sobre uma integração.`,
    visual: "firebird",
  },
  pains: {
    eyebrow: "O problema",
    title: "Seu ERP usa Firebird e não conversa com mais nada?",
    items: [
      { icon: Unplug, title: "ERP sem API", text: "O sistema guarda tudo em Firebird, mas não oferece uma forma oficial de integrar com outras plataformas." },
      { icon: Lock, title: "Dados presos no sistema", text: "As informações existem, mas só aparecem nas telas e relatórios do próprio ERP." },
      { icon: FileSpreadsheet, title: "Exportações manuais", text: "Arquivos exportados e importados à mão para alimentar a loja virtual, planilhas ou relatórios." },
      { icon: Gauge, title: "Receio de mexer no banco", text: "Medo de que uma integração afete o desempenho ou a estabilidade do sistema principal." },
      { icon: Archive, title: "Sistema legado", text: "Uma versão antiga do sistema que continua funcionando, mas está isolada." },
      { icon: Copy, title: "Fornecedor sem previsão", text: "O fornecedor do ERP não prevê a integração de que a sua operação precisa." },
    ],
    closing: "Com o acesso adequado ao banco, o ERP passa a trocar informações com outras plataformas sem que o sistema precise ser alterado.",
  },
  midCta: {
    text: "Quer saber se o seu sistema em Firebird pode ser integrado?",
    label: "Perguntar a um especialista",
    whatsappMessage: `Olá! Vim pelo site da ${brand}. Gostaria de saber se o nosso sistema em Firebird pode ser integrado.`,
  },
  solutions: {
    eyebrow: "Soluções",
    title: "O que fazemos com o seu banco Firebird",
    subtitle: "Cada integração é planejada para preservar a estabilidade do ERP e respeitar as regras do sistema.",
    items: [
      {
        id: "api_firebird",
        icon: Braces,
        title: "API sobre o banco Firebird",
        description: "Uma API REST que expõe dados e operações do ERP de forma controlada, para que outros sistemas se integrem com segurança.",
        benefits: ["Ponto único e controlado de acesso", "Base para integrações futuras"],
      },
      {
        id: "sincronizacao",
        icon: RefreshCw,
        title: "Sincronização com outras plataformas",
        description: "Pedidos, clientes, produtos, estoque e preços sincronizados entre o ERP e lojas virtuais, CRMs ou marketplaces.",
        benefits: ["Fim da redigitação", "Mesma informação em todos os canais"],
      },
      { id: "replica", icon: Database, title: "Réplica para relatórios e BI", description: "Cópia dos dados para uma base de análise, sem sobrecarregar o banco de produção." },
      { id: "dashboards", icon: BarChart3, title: "Dashboards com dados do ERP", description: "Indicadores comerciais e operacionais calculados a partir do banco do sistema." },
      { id: "whatsapp", icon: MessageCircle, title: "Notificações pelo WhatsApp", description: "Avisos de pedido, cobrança e entrega disparados a partir de eventos registrados no banco." },
      { id: "modulos", icon: Blocks, title: "Módulos complementares", description: "Funcionalidades novas que usam o mesmo banco do ERP, respeitando suas regras." },
    ],
    cta: {
      title: "Não sabe qual versão ou estrutura o seu sistema usa?",
      text: "Sem problema. Levantamos essas informações juntos na conversa inicial.",
      label: "Descrever meu sistema",
    },
  },
  examples: {
    eyebrow: "Exemplos de aplicação",
    title: "O que muda quando o Firebird se conecta a outros sistemas",
    items: [
      { problem: "Loja virtual com estoque desatualizado", solution: "Sincronização de estoque a partir do Firebird", detail: "O saldo do ERP é enviado à loja virtual em intervalos definidos ou a cada movimentação." },
      { problem: "Gestão sem indicadores confiáveis", solution: "Dashboard alimentado pelo banco do ERP", detail: "Vendas, margens e estoque acompanhados sem exportar planilhas." },
      { problem: "Cliente sem aviso sobre o pedido", solution: "Notificação no WhatsApp quando o status muda", detail: "O evento registrado no ERP dispara a mensagem automaticamente." },
      { problem: "Novo sistema precisa dos dados do ERP", solution: "API REST sobre o banco Firebird", detail: "O novo sistema consulta e envia informações de forma controlada, sem acesso direto ao banco." },
    ],
    cta: {
      text: "Tem um cenário parecido com o seu ERP?",
      label: "Conversar sobre a integração",
      whatsappMessage: `Olá! Vim pelo site da ${brand} e gostaria de avaliar uma integração com o nosso banco Firebird.`,
    },
  },
  projects: {
    eyebrow: "Portfólio",
    title: "Projetos com integração a bancos de ERP",
    subtitle: "Soluções que leem e usam os dados do ERP para criar novas funcionalidades.",
    ids: ["cashback", "dashboard", "automation"],
  },
  differentials: defaultDifferentials,
  process: defaultProcess,
  showTechnologies: true,
  faq: {
    title: "Perguntas frequentes sobre integração com Firebird",
    subtitle: "Compatibilidade e forma de acesso são avaliadas caso a caso, antes de qualquer proposta.",
    items: [
      {
        q: "Funciona com qualquer versão do Firebird?",
        a: "Trabalhamos com diferentes versões. A compatibilidade, os drivers necessários e a forma de conexão são avaliados na conversa inicial.",
      },
      {
        q: "Vocês integram outros bancos além do Firebird?",
        a: "Sim. Também trabalhamos com SQL Server, Oracle, MySQL, MariaDB, PostgreSQL, SQLite e MongoDB, inclusive para integrar o Firebird a sistemas que usam esses bancos.",
      },
      {
        q: "A integração pode deixar o ERP lento?",
        a: "A integração é planejada para minimizar o impacto: consultas otimizadas, sincronização incremental e, quando necessário, uma réplica dos dados para leitura. O comportamento é validado em testes antes da implantação.",
      },
      {
        q: "Vocês gravam dados no banco do ERP?",
        a: "Somente quando necessário e de forma controlada, respeitando as regras do sistema. Em muitos casos, a integração apenas lê os dados. Isso é definido no escopo.",
      },
      {
        q: "Preciso de autorização do fornecedor do ERP?",
        a: "Os dados são da sua empresa, mas cada contrato de licença tem regras próprias. Recomendamos verificar o contrato com o fornecedor; avaliamos esse ponto junto com você antes de começar.",
      },
      {
        q: "O servidor fica dentro da empresa. É possível integrar?",
        a: "Sim. Bancos instalados em servidores locais podem ser integrados por um serviço instalado na rede da empresa, que envia os dados de forma segura às demais plataformas.",
      },
      {
        q: "Quanto custa uma integração com Firebird?",
        a: "Depende do volume de dados, das plataformas envolvidas e da forma de acesso ao banco. Depois da conversa inicial, apresentamos uma proposta com escopo, prazo e valor definidos.",
      },
    ],
  },
  lead: {
    ...leadBase,
    service: "firebird",
    systemLabel: "Qual ERP ou sistema usa o banco Firebird?",
    systemMessageLabel: "Sistema com Firebird",
    needPlaceholder: "Ex.: queremos enviar o estoque do ERP para a loja virtual automaticamente.",
    whatsappMessage: message,
  },
  finalCta: {
    title: "Seu ERP em Firebird pode fazer muito mais.",
    subtitle: "Converse com quem vai desenvolver a integração e descubra o que é possível no seu cenário.",
    cta: "Conversar com um especialista",
    whatsappMessage: message,
  },
};
