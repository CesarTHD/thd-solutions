import { AlarmClock, ArrowLeftRight, BarChart3, Bot, Copy, FileSpreadsheet, MessageCircle, Receipt, Repeat, TriangleAlert, Webhook, Workflow } from "lucide-react";
import { routes } from "@/config/pages";
import { serviceMessage } from "@/config/services";
import { siteConfig } from "@/config/site";
import { defaultDifferentials, heroMicrocopy } from "../landing";
import { defaultProcess, leadBase, lpNav, type ServicePageContent } from "./shared";

const brand = siteConfig.name;
const message = serviceMessage("automacao");

export const automacaoPage: ServicePageContent = {
  path: routes.automacao,
  pageType: "lp_automacao",
  service: "automacao",
  serviceName: "Automação de processos empresariais",
  metadata: {
    title: "Automação de Processos Empresariais e WhatsApp",
    description:
      "Automação de cobranças, notificações, relatórios e transferência de dados entre sistemas, com WhatsApp, APIs e n8n. Converse com um especialista.",
    keywords: [
      "automação de processos empresariais",
      "automação de cobrança WhatsApp",
      "automação n8n",
      "automação de processos",
      "notificações automáticas WhatsApp",
    ],
  },
  nav: lpNav,
  whatsappMessage: message,
  hero: {
    eyebrow: "Automação de processos empresariais",
    title: "Automação de processos",
    titleHighlight: "para empresas",
    subtitle:
      "Automatizamos cobranças, notificações, relatórios e transferências de dados entre sistemas, usando as informações que a sua empresa já tem.",
    primaryCta: "Conversar com um especialista",
    secondaryCta: "Ver o que automatizamos",
    microcopy: heroMicrocopy,
    assurances: ["Integração com o seu ERP", "WhatsApp, APIs e n8n", "Atendimento em todo o Brasil"],
    whatsappMessage: `Olá! Vim pelo site da ${brand} e gostaria de conversar sobre automatizar processos da minha empresa.`,
    visual: "automation",
  },
  pains: {
    eyebrow: "O problema",
    title: "Sua equipe gasta horas com tarefas que poderiam ser automáticas?",
    items: [
      { icon: Receipt, title: "Cobranças uma a uma", text: "Alguém confere os títulos vencidos e manda mensagem para cada cliente." },
      { icon: AlarmClock, title: "Avisos que dependem de memória", text: "Confirmações, lembretes e atualizações só são enviados quando alguém lembra." },
      { icon: Copy, title: "Copiar e colar entre sistemas", text: "Informações transferidas à mão entre ERP, planilhas, e-mail e WhatsApp." },
      { icon: FileSpreadsheet, title: "Relatórios montados à mão", text: "Toda semana, alguém exporta, cruza e formata os mesmos dados." },
      { icon: TriangleAlert, title: "Erros de digitação", text: "Retrabalho e prejuízo causados por dados digitados duas vezes." },
      { icon: Repeat, title: "Rotinas que param", text: "Quando a pessoa responsável falta, o processo para junto." },
    ],
    closing: "Uma automação executa a tarefa sempre do mesmo jeito, na hora certa, e libera a equipe para o trabalho que exige atenção.",
  },
  midCta: {
    text: "Tem uma tarefa repetitiva que gostaria de eliminar?",
    label: "Contar qual é a tarefa",
    whatsappMessage: `Olá! Vim pelo site da ${brand}. Temos uma tarefa repetitiva que gostaríamos de automatizar.`,
  },
  solutions: {
    eyebrow: "Soluções",
    title: "Automações que desenvolvemos",
    subtitle: "Fluxos construídos sobre os seus sistemas, disparados por eventos, horários ou regras de negócio.",
    items: [
      {
        id: "cobranca_whatsapp",
        icon: MessageCircle,
        title: "Cobranças e notificações pelo WhatsApp",
        description: "Lembretes de vencimento, avisos de atraso, confirmações e status de pedido enviados a partir dos dados do sistema.",
        benefits: ["Mensagens no momento certo", "Menos trabalho manual no financeiro"],
      },
      {
        id: "fluxos",
        icon: Workflow,
        title: "Fluxos de trabalho automatizados",
        description: "Processos com várias etapas executados automaticamente com n8n, APIs e regras de negócio.",
        benefits: ["Execução sempre igual", "Registro de cada execução"],
      },
      { id: "integracoes", icon: Webhook, title: "Integrações por APIs e webhooks", description: "Sistemas que avisam uns aos outros quando algo acontece, sem intervenção manual." },
      { id: "sincronizacao", icon: ArrowLeftRight, title: "Sincronização de dados", description: "Informações levadas de um sistema a outro automaticamente, com validação." },
      { id: "relatorios", icon: BarChart3, title: "Relatórios automáticos", description: "Relatórios gerados e enviados por e-mail ou WhatsApp em horários definidos." },
      { id: "ia", icon: Bot, title: "Automação com inteligência artificial", description: "Classificação de solicitações, leitura de documentos e respostas sobre os dados, quando fizer sentido." },
    ],
    cta: {
      title: "Não sabe se o seu processo pode ser automatizado?",
      text: "Descreva como ele funciona hoje e indicamos o que pode ser automatizado.",
      label: "Descrever meu processo",
    },
  },
  examples: {
    eyebrow: "Exemplos de aplicação",
    title: "Tarefas manuais que viram processos automáticos",
    items: [
      { problem: "Cobranças feitas uma a uma", solution: "Lembretes automáticos de vencimento pelo WhatsApp", detail: "Os títulos em aberto no sistema disparam mensagens antes e depois do vencimento." },
      { problem: "Cliente sem notícia do pedido", solution: "Aviso automático a cada mudança de status", detail: "Faturado, enviado, entregue: o cliente é informado sem ninguém precisar lembrar." },
      { problem: "Relatório semanal montado à mão", solution: "Relatório gerado e enviado automaticamente", detail: "Os dados saem do sistema já organizados, no dia e horário definidos." },
      { problem: "Dados copiados entre planilha e ERP", solution: "Fluxo de sincronização automática", detail: "A informação é lançada uma vez e replicada com validação." },
      { problem: "Solicitações chegando por vários canais", solution: "Triagem e registro automático", detail: "Cada solicitação é registrada, classificada e encaminhada à pessoa certa." },
    ],
    cta: {
      text: "Qual dessas tarefas toma mais tempo da sua equipe?",
      label: "Conversar sobre automação",
      whatsappMessage: `Olá! Vim pelo site da ${brand} e gostaria de conversar sobre uma automação parecida com os exemplos.`,
    },
  },
  projects: {
    eyebrow: "Portfólio",
    title: "Automações em projetos que desenvolvemos",
    subtitle: "Fluxos e sistemas que tiram tarefas repetitivas das mãos da equipe.",
    ids: ["automation", "campaigns", "cashback"],
  },
  differentials: defaultDifferentials,
  process: defaultProcess,
  showTechnologies: true,
  faq: {
    title: "Perguntas frequentes sobre automação de processos",
    subtitle: "Cada automação é desenhada a partir do processo que existe hoje.",
    items: [
      {
        q: "Quais processos podem ser automatizados?",
        a: "Tarefas repetitivas e com regras claras: cobranças, notificações, relatórios, transferência de dados entre sistemas, cadastros e aprovações. Avaliamos cada processo antes de propor uma solução.",
      },
      {
        q: "Vocês usam a API oficial do WhatsApp?",
        a: "Avaliamos a melhor forma para cada caso. Para envios em volume, recomendamos a API oficial do WhatsApp Business, que tem regras de uso e custos próprios cobrados pela Meta.",
      },
      {
        q: "O que acontece se uma automação falhar?",
        a: "Os fluxos são planejados para registrar cada execução e tratar falhas com novas tentativas e alertas, para que nada se perca sem aviso.",
      },
      {
        q: "Preciso de um servidor próprio?",
        a: "Depende da automação. Ela pode rodar em nuvem ou em um servidor da empresa; a opção mais adequada é definida na proposta.",
      },
      {
        q: "A automação funciona com o meu ERP?",
        a: "Na maioria dos casos, sim: por API, webhooks ou acesso ao banco de dados. A forma de integração é avaliada na conversa inicial.",
      },
      {
        q: "Quanto custa automatizar um processo?",
        a: "Depende do número de etapas, dos sistemas envolvidos e do volume. Depois de entender o processo, apresentamos uma proposta com escopo, prazo e valor definidos.",
      },
    ],
  },
  lead: {
    ...leadBase,
    service: "automacao",
    needPlaceholder: "Ex.: queremos enviar lembretes de vencimento pelo WhatsApp a partir dos títulos do ERP.",
    whatsappMessage: message,
  },
  finalCta: {
    title: "Qual tarefa a sua equipe não precisa mais fazer à mão?",
    subtitle: "Conte como o processo funciona hoje e mostramos o que pode ser automatizado.",
    cta: "Conversar com um especialista",
    whatsappMessage: message,
  },
};
