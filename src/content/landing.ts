/**
 * Conteúdo comercial da página inicial e blocos compartilhados entre páginas.
 * Edite os textos aqui sem precisar mexer nos componentes.
 * O conteúdo das páginas de serviço fica em ./service-pages/.
 */
import {
  ArrowLeftRight,
  BarChart3,
  Blocks,
  Bot,
  Code,
  Gift,
  Handshake,
  Layers,
  MessageCircle,
  Network,
  Plug,
  Tag,
  TrendingUp,
  Workflow,
} from "lucide-react";
import { routes } from "@/config/pages";
import { siteConfig } from "@/config/site";
import { DEFAULT_WHATSAPP_MESSAGE } from "@/lib/whatsapp";
import type {
  DifferentialsContent,
  FaqContent,
  FinalCtaContent,
  HeroContent,
  LeadContent,
  PartnershipContent,
  ProblemSolutionContent,
  ProcessContent,
  ProjectsContent,
  SolutionsContent,
} from "./types";

const brand = siteConfig.name;

/* ------------------------------------------------------------------ */
/* Blocos compartilhados                                               */
/* ------------------------------------------------------------------ */

export const sharedAssurances = [
  "Sem precisar trocar seu ERP",
  "Desenvolvimento sob medida",
  "Atendimento em todo o Brasil",
];

export const heroMicrocopy = "Atendimento direto, sem compromisso.";

export const leadFormShared = {
  cta: "Enviar pelo WhatsApp",
  privacyNote:
    "Suas respostas são usadas apenas para montar a mensagem no WhatsApp. Nada é armazenado nesta página.",
  nextSteps: [
    "Você envia a mensagem pelo WhatsApp, já organizada com suas respostas.",
    "Quem vai desenvolver a solução entende o contexto e os sistemas envolvidos.",
    "Avaliamos a viabilidade técnica e indicamos o melhor caminho.",
  ],
};

export const processSteps = [
  { title: "Conversa inicial", text: "Entendemos sua operação, os sistemas envolvidos e o que precisa ser resolvido." },
  { title: "Proposta", text: "Avaliamos a viabilidade técnica e apresentamos escopo, prazo e investimento." },
  { title: "Desenvolvimento", text: "Construímos e testamos a solução, validando cada etapa com você." },
  { title: "Implantação", text: "Colocamos a solução em funcionamento e acompanhamos o uso inicial." },
];

/** Diferenciais da empresa: seção Sobre (início) e páginas de serviço. */
export const companyDifferentials = [
  {
    title: "Experiência com sistemas de gestão empresarial",
    text: "Conhecemos a rotina de quem usa ERP: vendas, estoque, financeiro e as limitações de cada sistema.",
  },
  {
    title: "Especialização em integrações e bancos de dados",
    text: "Trabalhamos com SQL Server, Oracle, MySQL, PostgreSQL, Firebird e outros bancos, além de APIs e webhooks.",
  },
  {
    title: "Desenvolvimento personalizado",
    text: "Cada solução parte do seu processo, não de um pacote pronto que obriga a empresa a se adaptar.",
  },
  {
    title: "Contato direto com quem desenvolve",
    text: "Sem intermediários: você conversa com quem entende o código e toma as decisões técnicas.",
  },
  {
    title: `Sediada em ${siteConfig.location.label}`,
    text: "Reuniões e implantação remotas, com atendimento a empresas de todo o Brasil.",
  },
];

export const defaultDifferentials: DifferentialsContent = {
  eyebrow: `Por que a ${brand}`,
  title: "Quem conversa com você é quem desenvolve.",
  items: companyDifferentials,
};

/* ------------------------------------------------------------------ */
/* Página inicial                                                      */
/* ------------------------------------------------------------------ */

export const hero: HeroContent = {
  eyebrow: "Desenvolvimento de software e integrações empresariais",
  title: "Integramos seus sistemas.",
  titleHighlight: "Automatizamos seus processos.",
  subtitle:
    "Desenvolvemos integrações e softwares personalizados para conectar ERPs, APIs, bancos de dados e ferramentas empresariais, eliminando processos manuais e retrabalho.",
  primaryCta: "Conversar com um especialista",
  secondaryCta: "Conhecer nossas soluções",
  microcopy: heroMicrocopy,
  assurances: sharedAssurances,
  whatsappMessage: DEFAULT_WHATSAPP_MESSAGE,
  visual: "erp",
};

export const problemSolution: ProblemSolutionContent = {
  id: "exemplos",
  eyebrow: "Exemplos práticos",
  title: "O que podemos resolver na sua empresa?",
  subtitle: "Situações comuns em empresas que usam ERP e como cada uma vira um processo automático.",
  linkToServices: true,
  items: [
    {
      problem: "Digitação manual de pedidos",
      solution: "Integração entre e-commerce e ERP",
      detail: "Pedidos da loja virtual entram no ERP automaticamente, com cliente, itens e pagamento.",
      service: "integracao",
    },
    {
      problem: "Clientes que não voltam a comprar",
      solution: "Cashback e campanhas automatizadas",
      detail: "Saldo de cashback calculado a partir das vendas e mensagens de recompra para cada perfil de cliente.",
      service: "desenvolvimento",
    },
    {
      problem: "Cobranças feitas uma a uma",
      solution: "Automação de cobranças pelo WhatsApp",
      detail: "Lembretes de vencimento e avisos de atraso enviados a partir dos títulos em aberto no sistema.",
      service: "automacao",
    },
    {
      problem: "Relatórios montados em planilhas",
      solution: "Dashboards automatizados",
      detail: "Indicadores atualizados direto da base de dados, sem exportar, copiar e conferir.",
      service: "desenvolvimento",
    },
    {
      problem: "ERP com funcionalidades limitadas",
      solution: "Módulos complementares sob medida",
      detail: "O que o ERP não oferece, construído ao redor dele e usando os mesmos dados.",
      service: "desenvolvimento",
    },
    {
      problem: "Dificuldade para consultar informações",
      solution: "Inteligência artificial aplicada aos seus dados",
      detail: "Perguntas em linguagem natural respondidas com base nos dados da empresa, com controle de acesso.",
      service: "desenvolvimento",
    },
    {
      problem: "Sistemas que não se comunicam",
      solution: "Integração de APIs e bancos de dados",
      detail: "ERP, loja virtual, CRM e demais sistemas trocando informações automaticamente.",
      service: "integracao",
    },
  ],
  cta: {
    text: "Reconheceu algum desses cenários na sua empresa?",
    label: "Conversar sobre o meu caso",
    whatsappMessage: `Olá! Vim pelo site da ${brand} e reconheci um problema da minha empresa nos exemplos. Gostaria de conversar.`,
  },
};

export const solutions: SolutionsContent = {
  eyebrow: "Soluções",
  title: "Tecnologia sob medida para a operação e a gestão da sua empresa.",
  subtitle:
    "Integrações, sistemas e automações construídos sobre o que sua equipe já usa, com experiência em ERPs e bancos de dados empresariais.",
  items: [
    {
      id: "integracao",
      icon: Network,
      title: "Integração de sistemas",
      description:
        "Conectamos ERPs, APIs, bancos de dados e plataformas empresariais, permitindo a comunicação automatizada entre diferentes sistemas.",
      benefits: ["Informação atualizada em todos os sistemas", "Inclui sistemas legados e os principais bancos de dados"],
      href: routes.integracao,
    },
    {
      id: "desenvolvimento",
      icon: Code,
      title: "Desenvolvimento de software sob medida",
      description:
        "Desenvolvemos sistemas e módulos personalizados de acordo com os processos e necessidades específicas da sua empresa.",
      benefits: ["Funcionalidades pensadas para o seu processo", "Integração com os sistemas que você já usa"],
      href: routes.desenvolvimento,
    },
    {
      id: "automacao",
      icon: Workflow,
      title: "Automação de processos",
      description:
        "Eliminamos tarefas repetitivas, transferências manuais de informações e retrabalho por meio de automações.",
      href: routes.automacao,
    },
    {
      id: "whatsapp",
      icon: MessageCircle,
      title: "Integração com WhatsApp",
      description:
        "Notificações, campanhas, cobranças e relacionamento com clientes usando os dados dos sistemas da empresa.",
    },
    {
      id: "dashboards",
      icon: BarChart3,
      title: "Dashboards e inteligência de dados",
      description: "Informações dispersas transformadas em indicadores comerciais, financeiros e operacionais.",
    },
    {
      id: "cashback",
      icon: Gift,
      title: "Cashback e fidelização",
      description: "Soluções de relacionamento e incentivo à recompra integradas aos sistemas existentes.",
    },
    {
      id: "ia",
      icon: Bot,
      title: "Inteligência artificial aplicada",
      description: "Consultas aos dados da empresa, automações e apoio à tomada de decisão com IA.",
    },
  ],
  cta: {
    title: "Tem uma necessidade diferente?",
    text: "Conte o que precisa e avaliamos a melhor solução para o seu caso.",
    label: "Descrever minha necessidade",
  },
};

export const projects: ProjectsContent = {
  eyebrow: "Portfólio",
  title: "Projetos que desenvolvemos",
  subtitle:
    "Sistemas construídos para resolver problemas concretos de operação. Cada projeto mostra o problema, a solução e o que ela muda no dia a dia.",
  ids: ["cashback", "campaigns", "dashboard", "automation"],
};

export const about = {
  eyebrow: `Sobre a ${brand}`,
  title: "Experiência técnica aplicada a problemas reais.",
  description:
    "A THD Solutions nasceu da experiência prática com desenvolvimento de software, sistemas de gestão empresarial, integração de dados e automação de processos. Desenvolvemos soluções que complementam os sistemas existentes e resolvem problemas específicos de cada operação.",
  differentials: companyDifferentials,
  /** Camadas do diagrama: o que a THD adiciona sobre o que a empresa já tem. */
  layers: [
    { label: "Novos módulos e automações", detail: "Funcionalidades que o ERP não oferece", ours: true },
    { label: "Integrações e APIs", detail: "Loja virtual, CRM, WhatsApp, financeiro", ours: true },
    { label: "Seu ERP e sistemas atuais", detail: "Continuam funcionando como hoje", ours: false },
    { label: "Banco de dados", detail: "SQL Server, Oracle, MySQL, PostgreSQL, Firebird e outros", ours: false },
  ],
  cta: "Falar com quem desenvolve",
};

export const partnership: PartnershipContent = {
  eyebrow: "Para fornecedores de ERP e software houses",
  title: "Amplie o que seu ERP pode oferecer aos clientes.",
  description:
    "Atuamos como parceira tecnológica de empresas fornecedoras de ERP: desenvolvemos módulos, integrações e funcionalidades que seus clientes pedem, sem que você precise ampliar a equipe interna.",
  highlights: [
    { icon: TrendingUp, title: "Amplie seu portfólio sem contratar uma nova equipe" },
    { icon: Blocks, title: "Ofereça funcionalidades complementares aos seus clientes" },
    { icon: Layers, title: "Desenvolvimento de módulos personalizados" },
    { icon: Plug, title: "Integração com sistemas externos" },
    { icon: Tag, title: "Soluções white label, com a sua marca" },
    { icon: Handshake, title: "Terceirização de demandas de desenvolvimento" },
    { icon: ArrowLeftRight, title: "Possibilidade de novas fontes de receita" },
  ],
  cta: "Conversar sobre uma parceria",
  pageLink: { href: routes.parceria, label: "Ver como funciona a parceria" },
};

export const howItWorks: ProcessContent = {
  eyebrow: "Como funciona",
  title: "Um processo claro, da primeira conversa à implantação",
  subtitle: "Cada etapa é validada com você antes de seguirmos para a próxima.",
  steps: processSteps,
};

export const leadForm: LeadContent = {
  title: "Prefere descrever sua necessidade antes?",
  subtitle:
    "Preencha três campos e enviamos tudo organizado pelo WhatsApp. Se preferir, comece a conversa direto, sem formulário.",
  service: "geral",
  needPlaceholder: "Ex.: queremos que os pedidos da loja virtual entrem automaticamente no ERP, sem redigitação.",
  whatsappMessage: DEFAULT_WHATSAPP_MESSAGE,
};

export const faq: FaqContent = {
  title: "Perguntas frequentes",
  subtitle: "Cada projeto passa por avaliação técnica antes de qualquer proposta.",
  items: [
    {
      q: "Vocês desenvolvem sistemas sob medida ou apenas integrações?",
      a: "Os dois. Desenvolvemos sistemas, módulos e APIs personalizados e também integramos sistemas existentes. Nosso foco é tecnologia aplicada à operação e à gestão de empresas.",
    },
    {
      q: "Preciso trocar meu ERP?",
      a: "Não. Nosso trabalho é complementar o sistema que sua empresa já utiliza, com integrações, automações e novas funcionalidades desenvolvidas em torno dele.",
    },
    {
      q: "Com quais bancos de dados vocês trabalham?",
      a: "Trabalhamos com os bancos mais usados no mercado, como SQL Server, Oracle, MySQL, MariaDB, PostgreSQL, Firebird, SQLite e MongoDB. Se o seu sistema usa outro banco, também podemos avaliar. A forma de acesso aos dados e a viabilidade de cada integração são avaliadas na conversa inicial.",
    },
    {
      q: "É possível integrar sistemas que não possuem API?",
      a: "Em muitos casos, sim — por exemplo, por acesso ao banco de dados, arquivos de exportação ou serviços intermediários. Isso depende do sistema e das permissões disponíveis, por isso cada caso passa por avaliação técnica.",
    },
    {
      q: "Quanto custa um projeto?",
      a: "O investimento depende do escopo, da complexidade e da forma de acesso aos sistemas. Depois de entender a necessidade, apresentamos uma proposta com escopo, prazo e valor definidos.",
    },
    {
      q: "Preciso preencher algum formulário para conversar?",
      a: "Não. Você pode iniciar a conversa direto pelo WhatsApp. O formulário é só uma opção para quem prefere descrever a necessidade antes.",
    },
    {
      q: "Vocês oferecem suporte e manutenção?",
      a: "Sim. Após a implantação, acompanhamos o funcionamento da solução. As condições de suporte e manutenção são combinadas em cada projeto.",
    },
    {
      q: "Onde a empresa fica? Atendem outras cidades?",
      a: `Estamos em ${siteConfig.location.label} e atendemos empresas de todo o Brasil, com reuniões e implantação realizadas de forma remota.`,
    },
    {
      q: "Trabalham em parceria com fornecedores de ERP?",
      a: "Sim. Desenvolvemos módulos complementares, integrações e soluções que podem ser oferecidas em formato white label, conforme o modelo de parceria definido.",
    },
  ],
};

export const finalCta: FinalCtaContent = {
  title: "Vamos conectar seus sistemas e automatizar sua operação?",
  subtitle: "Conte qual processo você precisa automatizar ou qual sistema precisa desenvolver. A conversa é direta e sem compromisso.",
  cta: "Conversar com um especialista",
  whatsappMessage: DEFAULT_WHATSAPP_MESSAGE,
};

/* ------------------------------------------------------------------ */
/* Tecnologias                                                         */
/* ------------------------------------------------------------------ */

export const technologies = {
  title: "Tecnologias e compatibilidade",
  items: [
    "SQL Server",
    "Oracle",
    "MySQL",
    "MariaDB",
    "PostgreSQL",
    "Firebird",
    "SQLite",
    "MongoDB",
    "APIs REST",
    "Webhooks",
    "WhatsApp",
    "Node.js",
    "Python",
    "n8n",
  ],
  note: "Seu banco ou sistema não está na lista? Também trabalhamos com outras tecnologias. A viabilidade de cada integração é avaliada individualmente, conforme as possibilidades de acesso aos seus sistemas.",
};
