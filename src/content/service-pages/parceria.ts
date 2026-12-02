import {
  ArrowLeftRight,
  Blocks,
  Clock,
  Handshake,
  Layers,
  ListTodo,
  Plug,
  Tag,
  TrendingDown,
  TrendingUp,
  UserMinus,
  Wallet,
} from "lucide-react";
import { routes } from "@/config/pages";
import { siteConfig } from "@/config/site";
import { partnershipMessage } from "@/lib/whatsapp";
import { heroMicrocopy } from "../landing";
import type { ServicePageContent } from "./shared";

const brand = siteConfig.name;

export const parceriaPage: ServicePageContent = {
  path: routes.parceria,
  pageType: "lp_parceria",
  service: "parceria",
  serviceName: "Parceria tecnológica para fornecedores de ERP",
  metadata: {
    title: "Parceria Tecnológica para Fornecedores de ERP e Software Houses",
    description:
      "Módulos, integrações e desenvolvimento white label para fornecedores de ERP e software houses. Amplie seu portfólio sem contratar uma nova equipe.",
    keywords: [
      "parceria software house",
      "desenvolvimento white label",
      "terceirização de desenvolvimento ERP",
      "módulos para ERP",
      "parceiro tecnológico ERP",
    ],
  },
  nav: [
    { label: "Benefícios", href: "#solucoes" },
    { label: "Exemplos", href: "#exemplos" },
    { label: "Como funciona", href: "#como-funciona" },
    { label: "Dúvidas", href: "#faq" },
  ],
  whatsappMessage: partnershipMessage,
  ctaEvent: "partnership_cta_click",
  hero: {
    eyebrow: "Para fornecedores de ERP e software houses",
    title: "Seu ERP entrega mais,",
    titleHighlight: "sem aumentar a sua equipe.",
    subtitle:
      "Desenvolvemos módulos, integrações e funcionalidades complementares para o seu sistema, em formato white label ou como extensão da sua equipe de desenvolvimento.",
    primaryCta: "Conversar sobre parceria",
    secondaryCta: "Ver benefícios da parceria",
    microcopy: heroMicrocopy,
    assurances: ["White label com a sua marca", "Escopo e prazo definidos", "Experiência com ERPs"],
    whatsappMessage: partnershipMessage,
    visual: "partner",
  },
  pains: {
    eyebrow: "O desafio",
    title: "Seus clientes pedem mais do que a sua equipe consegue entregar?",
    items: [
      { icon: ListTodo, title: "Backlog que não diminui", text: "Pedidos de clientes se acumulam enquanto a equipe cuida do produto principal." },
      { icon: Plug, title: "Cada cliente quer uma integração", text: "Loja virtual, WhatsApp, BI, marketplaces: cada um quer conectar o ERP a algo diferente." },
      { icon: Wallet, title: "Contratar pesa no custo fixo", text: "Montar e manter uma equipe para demandas pontuais é caro e demorado." },
      { icon: UserMinus, title: "Risco de perder clientes", text: "Quando o sistema não atende, o cliente começa a procurar outro fornecedor." },
      { icon: Clock, title: "Projetos que desviam o roadmap", text: "Demandas personalizadas tiram a equipe das prioridades do produto." },
      { icon: TrendingDown, title: "Receita deixada na mesa", text: "Funcionalidades que poderiam ser vendidas como módulos extras nunca saem do papel." },
    ],
    closing: "Um parceiro técnico absorve essas demandas e transforma pedidos de clientes em novas oportunidades comerciais.",
  },
  midCta: {
    text: "Tem demandas de clientes paradas por falta de equipe?",
    label: "Conversar sobre essas demandas",
    whatsappMessage: `Olá! Vim pelo site da ${brand}. Temos demandas de clientes do nosso ERP paradas e gostaríamos de conversar sobre uma parceria.`,
  },
  partnership: {
    eyebrow: "Benefícios da parceria",
    title: "Uma equipe técnica a mais, sem ampliar a sua estrutura.",
    description:
      "Trabalhamos sobre o seu sistema e com as suas regras. Você define como a solução chega ao cliente e mantém o relacionamento com ele.",
    highlights: [
      { icon: TrendingUp, title: "Amplie seu portfólio sem contratar uma nova equipe", text: "Atendemos novas demandas enquanto a sua equipe segue focada no produto principal." },
      { icon: Blocks, title: "Ofereça funcionalidades complementares", text: "Cashback, campanhas, dashboards, portais e automações que se somam ao seu ERP." },
      { icon: Layers, title: "Desenvolvimento de módulos personalizados", text: "Construídos sobre o banco e as regras do seu sistema, para um cliente ou para toda a base." },
      { icon: Plug, title: "Integração com sistemas externos", text: "Lojas virtuais, marketplaces, CRMs, WhatsApp e APIs de terceiros." },
      { icon: Tag, title: "Soluções white label", text: "A solução é entregue com a sua marca, e o relacionamento com o cliente continua sendo seu." },
      { icon: Handshake, title: "Terceirização de demandas de desenvolvimento", text: "Projetos pontuais ou recorrentes, com escopo e prazo combinados em conjunto." },
      { icon: ArrowLeftRight, title: "Possibilidade de novas fontes de receita", text: "Módulos e integrações que você pode comercializar como serviços adicionais." },
    ],
    cta: "Conversar sobre parceria",
  },
  examples: {
    eyebrow: "Exemplos de aplicação",
    title: "Como a parceria funciona na prática",
    items: [
      { problem: "Cliente pede integração com a loja virtual", solution: "Conector desenvolvido por nós, entregue com a sua marca", detail: "Você atende o pedido sem tirar a equipe do roadmap." },
      { problem: "Vários clientes pedem o mesmo recurso", solution: "Módulo complementar para toda a base", detail: "Desenvolvido uma vez e oferecido por você como item adicional." },
      { problem: "Equipe sem tempo para um projeto especial", solution: "Desenvolvimento terceirizado com escopo fechado", detail: "Prazo e entregas combinados antes do início." },
      { problem: "Cliente quer indicadores que o ERP não mostra", solution: "Dashboard white label conectado ao banco", detail: "Os dados do seu sistema transformados em indicadores para o cliente final." },
    ],
    cta: {
      text: "Tem um caso parecido na sua base de clientes?",
      label: "Conversar sobre o caso",
      whatsappMessage: `Olá! Vim pelo site da ${brand}. Temos um caso parecido na nossa base de clientes e gostaríamos de conversar sobre uma parceria.`,
    },
  },
  projects: {
    eyebrow: "Portfólio",
    title: "Exemplos de módulos que desenvolvemos",
    subtitle: "Soluções que complementam ERPs e podem ser oferecidas aos seus clientes.",
    ids: ["cashback", "campaigns", "dashboard"],
  },
  differentials: {
    eyebrow: `Por que a ${brand}`,
    title: "Um parceiro que entende de ERP.",
    items: [
      { title: "Experiência com ERPs e bancos de dados", text: "SQL Server, Oracle, MySQL, PostgreSQL, Firebird e a rotina de quem usa sistema de gestão no dia a dia." },
      { title: "O cliente final continua sendo seu", text: "No formato white label, a relação comercial e o atendimento ficam com você." },
      { title: "Contato direto com quem desenvolve", text: "Sem camadas de gerência entre a sua equipe técnica e a nossa." },
      { title: "Escopo e prazo antes de começar", text: "Cada demanda tem entregas e condições combinadas por escrito." },
      { title: `Sediada em ${siteConfig.location.label}`, text: "Trabalho remoto com software houses de todo o Brasil." },
    ],
  },
  process: {
    eyebrow: "Como funciona",
    title: "Da primeira conversa à primeira entrega",
    subtitle: "Formato, responsabilidades e condições comerciais definidos antes de qualquer desenvolvimento.",
    steps: [
      { title: "Conversa inicial", text: "Entendemos o seu produto, a base de clientes e as demandas em aberto." },
      { title: "Modelo de parceria", text: "Definimos o formato (white label, terceirização ou outro) e as condições comerciais." },
      { title: "Desenvolvimento", text: "Construímos sobre o seu sistema, com validação da sua equipe a cada etapa." },
      { title: "Entrega e suporte", text: "Você entrega ao cliente; combinamos como funciona o suporte depois." },
    ],
  },
  showTechnologies: true,
  faq: {
    title: "Perguntas frequentes sobre a parceria",
    subtitle: "Cada parceria é formalizada em contrato, com regras claras para os dois lados.",
    items: [
      {
        q: "Como funciona o formato white label?",
        a: "A solução é entregue com a sua marca, e você a apresenta ao cliente como parte do seu portfólio. Identificação, suporte e comunicação são definidos no acordo de parceria.",
      },
      {
        q: "Vocês falam diretamente com os nossos clientes?",
        a: "Somente se você quiser. No formato white label, o contato com o cliente final é seu; podemos participar de reuniões técnicas como parte da sua equipe.",
      },
      {
        q: "Como ficam a confidencialidade e a propriedade do código?",
        a: "As regras de confidencialidade, propriedade do código e acesso a dados são formalizadas em contrato antes do início do trabalho.",
      },
      {
        q: "Quais modelos comerciais são possíveis?",
        a: "Projeto com escopo fechado, demanda recorrente ou outras combinações. O modelo é definido conforme o volume e o tipo de demanda.",
      },
      {
        q: "Vocês trabalham com qualquer ERP?",
        a: "Trabalhamos com diferentes tecnologias e bancos de dados, como SQL Server, Oracle, MySQL, MariaDB, PostgreSQL e Firebird. A viabilidade técnica é avaliada caso a caso.",
      },
      {
        q: "Podemos começar com uma demanda pequena?",
        a: "Sim. Uma primeira entrega menor é uma boa forma de alinhar processos entre as equipes antes de projetos maiores.",
      },
    ],
  },
  lead: {
    title: "Conte qual demanda está parada",
    subtitle: "Três campos e a mensagem chega organizada pelo WhatsApp. Ou comece a conversa direto, sem formulário.",
    service: "parceria",
    systemLabel: "Qual ERP ou software sua empresa fornece?",
    systemMessageLabel: "ERP/software fornecido",
    needPlaceholder: "Ex.: nossos clientes pedem integração com loja virtual e não temos equipe para desenvolver.",
    whatsappMessage: partnershipMessage,
    leadType: "software_house",
  },
  finalCta: {
    title: "Vamos ampliar o que o seu ERP entrega?",
    subtitle: "Uma conversa direta, entre equipes técnicas, para entender as demandas da sua base de clientes.",
    cta: "Conversar sobre parceria",
    whatsappMessage: partnershipMessage,
  },
};
