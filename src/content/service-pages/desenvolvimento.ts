import { AppWindow, BarChart3, Blocks, Braces, Bot, EyeOff, FileSpreadsheet, PackagePlus, Puzzle, Repeat, Unplug, Users } from "lucide-react";
import { routes } from "@/config/pages";
import { serviceMessage } from "@/config/services";
import { siteConfig } from "@/config/site";
import { defaultDifferentials, heroMicrocopy } from "../landing";
import { defaultProcess, leadBase, lpNav, type ServicePageContent } from "./shared";

const brand = siteConfig.name;
const message = serviceMessage("desenvolvimento");

export const desenvolvimentoPage: ServicePageContent = {
  path: routes.desenvolvimento,
  pageType: "lp_desenvolvimento",
  service: "desenvolvimento",
  serviceName: "Desenvolvimento de software sob medida",
  metadata: {
    title: "Desenvolvimento de Software Sob Medida para Empresas",
    description:
      "Empresa de desenvolvimento de software e sistemas sob medida: sistemas web, módulos para ERP, APIs, dashboards e IA aplicada. Converse com quem desenvolve.",
    keywords: [
      "desenvolvimento de software sob medida",
      "empresa de desenvolvimento de software",
      "desenvolvimento de sistemas",
      "módulos para ERP",
      "desenvolvimento de API",
    ],
  },
  nav: lpNav,
  whatsappMessage: message,
  hero: {
    eyebrow: "Desenvolvimento de software sob medida",
    title: "Desenvolvimento de software sob medida",
    titleHighlight: "para empresas",
    subtitle:
      "Criamos sistemas, módulos e aplicações de acordo com a forma como a sua empresa trabalha, integrados ao ERP e às ferramentas que você já usa.",
    primaryCta: "Conversar com um especialista",
    secondaryCta: "Ver o que desenvolvemos",
    microcopy: heroMicrocopy,
    assurances: ["Sistemas para operação e gestão", "Integração com seu ERP", "Atendimento em todo o Brasil"],
    whatsappMessage: `Olá! Vim pelo site da ${brand} e gostaria de conversar sobre o desenvolvimento de um sistema para minha empresa.`,
    visual: "erp",
  },
  pains: {
    eyebrow: "O problema",
    title: "Os sistemas atuais não acompanham a sua operação?",
    items: [
      { icon: FileSpreadsheet, title: "Planilhas no lugar de sistema", text: "Processos importantes controlados em planilhas que ninguém mais consegue manter." },
      { icon: PackagePlus, title: "Funcionalidades ausentes", text: "O sistema atual não oferece o que a operação precisa, e o fornecedor não prevê a mudança." },
      { icon: Puzzle, title: "Ferramentas que não se adaptam", text: "Softwares prontos que obrigam a empresa a mudar seu processo para caber no sistema." },
      { icon: Repeat, title: "Retrabalho e controles manuais", text: "Etapas repetidas à mão porque não existe uma ferramenta para elas." },
      { icon: Unplug, title: "Sistemas desconectados", text: "Cada área usa uma ferramenta diferente, sem troca automática de informações." },
      { icon: EyeOff, title: "Pouca visibilidade", text: "Falta de indicadores confiáveis para acompanhar a operação e tomar decisões." },
    ],
    closing: "Um sistema sob medida segue o seu processo, se integra ao que você já usa e cresce junto com a empresa.",
  },
  midCta: {
    text: "Tem uma ideia de sistema e quer saber por onde começar?",
    label: "Conversar sobre a ideia",
    whatsappMessage: `Olá! Vim pelo site da ${brand}. Tenho uma ideia de sistema e gostaria de entender por onde começar.`,
  },
  solutions: {
    eyebrow: "Soluções",
    title: "O que desenvolvemos",
    subtitle:
      "Software para operação e gestão empresarial: sistemas que se conectam ao ERP e resolvem problemas reais do dia a dia.",
    items: [
      {
        id: "sistemas_personalizados",
        icon: Users,
        title: "Sistemas empresariais personalizados",
        description: "Sistemas web desenvolvidos a partir dos seus processos, com regras de negócio, perfis de acesso e relatórios.",
        benefits: ["Construído em torno da sua operação", "Integração com ERP e outras ferramentas"],
      },
      {
        id: "modulos",
        icon: Blocks,
        title: "Módulos complementares para ERP",
        description: "Funcionalidades que o ERP não oferece, construídas ao redor dele e usando os mesmos dados.",
        benefits: ["Sem substituir o sistema atual", "Equipe trabalhando no ambiente que já conhece"],
      },
      { id: "desenvolvimento_api", icon: Braces, title: "Desenvolvimento de APIs", description: "APIs REST seguras para expor dados e funções e permitir integrações entre sistemas." },
      { id: "aplicacoes_web", icon: AppWindow, title: "Aplicações web", description: "Portais, painéis e ferramentas internas acessíveis pelo navegador, no computador ou no celular." },
      { id: "dashboards", icon: BarChart3, title: "Dashboards empresariais", description: "Indicadores comerciais, financeiros e operacionais reunidos em um só lugar." },
      { id: "ia", icon: Bot, title: "Inteligência artificial aplicada", description: "Consultas em linguagem natural aos dados da empresa e automações com IA, quando fizer sentido." },
    ],
    cta: {
      title: "Tem um sistema em mente?",
      text: "Descreva a ideia e ajudamos a definir o escopo da primeira versão.",
      label: "Descrever a ideia",
    },
  },
  examples: {
    eyebrow: "Exemplos de aplicação",
    title: "Sistemas que substituem improvisos",
    items: [
      { problem: "Ordens de serviço controladas em planilha", solution: "Sistema web de ordens de serviço", detail: "Abertura, acompanhamento e histórico em um só lugar, integrado ao cadastro do ERP." },
      { problem: "ERP sem o relatório que a gestão precisa", solution: "Módulo de indicadores sob medida", detail: "Os números que a diretoria acompanha, calculados direto da base do ERP." },
      { problem: "Vendedores externos sem informações", solution: "Aplicação web de consulta e pedidos", detail: "Clientes, preços e estoque disponíveis no celular, com pedidos enviados ao ERP." },
      { problem: "Aprovações por e-mail e papel", solution: "Fluxo de aprovação com regras e histórico", detail: "Cada solicitação segue o caminho certo, com registro de quem aprovou e quando." },
      { problem: "Equipe pedindo relatórios ao TI", solution: "Consultas com inteligência artificial", detail: "Perguntas em linguagem natural respondidas com os dados da empresa, com controle de acesso." },
    ],
    cta: {
      text: "Algum desses se parece com a sua necessidade?",
      label: "Conversar sobre o meu sistema",
      whatsappMessage: `Olá! Vim pelo site da ${brand} e gostaria de conversar sobre um sistema parecido com os exemplos.`,
    },
  },
  projects: {
    eyebrow: "Portfólio",
    title: "Sistemas que desenvolvemos",
    subtitle: "Projetos construídos para resolver problemas concretos de operação, integrados aos sistemas existentes.",
    ids: ["cashback", "campaigns", "dashboard"],
  },
  differentials: defaultDifferentials,
  process: defaultProcess,
  showTechnologies: true,
  faq: {
    title: "Perguntas frequentes sobre desenvolvimento de software",
    subtitle: "Escopo, prazo e investimento são definidos depois da conversa inicial.",
    items: [
      {
        q: "Que tipo de software vocês desenvolvem?",
        a: "Sistemas para operação e gestão de empresas: sistemas web personalizados, módulos complementares para ERPs, APIs, automações, dashboards e soluções com inteligência artificial.",
      },
      {
        q: "O sistema pode ser integrado ao ERP que já usamos?",
        a: "Sim, essa é uma das nossas especialidades. A forma de integração é definida conforme o acesso disponível ao seu ERP.",
      },
      {
        q: "Como são definidos escopo e investimento?",
        a: "Primeiro entendemos a necessidade. Em seguida, apresentamos uma proposta com escopo, prazo e investimento. Projetos maiores podem ser divididos em etapas.",
      },
      {
        q: "É possível começar com uma versão menor?",
        a: "Sim. Recomendamos começar pelas funções que resolvem o problema principal e evoluir o sistema a partir do uso real.",
      },
      {
        q: "O código e os dados ficam com a minha empresa?",
        a: "As condições de propriedade do código, hospedagem e acesso aos dados são definidas em contrato, antes do início do projeto.",
      },
      {
        q: "Vocês oferecem suporte após a entrega?",
        a: "Sim. Após a implantação, acompanhamos o funcionamento da solução. As condições de suporte e manutenção são combinadas em cada projeto.",
      },
    ],
  },
  lead: {
    ...leadBase,
    service: "desenvolvimento",
    needPlaceholder: "Ex.: precisamos de um sistema para controlar as ordens de serviço, integrado ao ERP.",
    whatsappMessage: message,
  },
  finalCta: {
    title: "Vamos tirar seu sistema do papel?",
    subtitle: "Fale com quem vai desenvolver e receba uma avaliação da sua necessidade, sem compromisso.",
    cta: "Conversar com um especialista",
    whatsappMessage: message,
  },
};
