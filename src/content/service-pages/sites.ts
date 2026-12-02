import { CalendarClock, Gauge, LayoutTemplate, LineChart, MapPinOff, Megaphone, MessageCircle, PhoneOff, Search, Smartphone, Wrench } from "lucide-react";
import { routes } from "@/config/pages";
import { serviceMessage } from "@/config/services";
import { siteConfig } from "@/config/site";
import { heroMicrocopy } from "../landing";
import { lpNav, type ServicePageContent } from "./shared";

const brand = siteConfig.name;
const message = serviceMessage("sites");

/**
 * Página voltada a negócios locais (comércio, clínicas, prestadores de serviço).
 * Não aparece no menu nem nas soluções da página inicial, para não alterar o
 * posicionamento institucional; é acessada por anúncios e pelo rodapé.
 */
export const sitesPage: ServicePageContent = {
  path: routes.sites,
  pageType: "lp_sites",
  service: "sites",
  serviceName: "Criação de sites profissionais",
  metadata: {
    title: "Criação de Sites para Empresas, Clínicas e Prestadores de Serviço",
    description:
      "Sites profissionais, rápidos no celular, preparados para o Google e com contato pelo WhatsApp. Para comércios, clínicas e prestadores de serviço.",
    keywords: [
      "criação de sites",
      "criação de site para clínica",
      "site para empresa",
      "site profissional",
      "criação de sites Brasília",
    ],
  },
  nav: lpNav,
  whatsappMessage: message,
  hero: {
    eyebrow: "Criação de sites profissionais",
    title: "Sites profissionais",
    titleHighlight: "para empresas e negócios locais",
    subtitle:
      "Criamos sites rápidos, fáceis de encontrar no Google e com contato direto pelo WhatsApp para comércios, clínicas, consultórios e prestadores de serviço.",
    primaryCta: "Conversar sobre o meu site",
    secondaryCta: "Ver o que está incluído",
    microcopy: heroMicrocopy,
    assurances: ["Pensado para o celular", "WhatsApp em todas as páginas", "Estrutura preparada para o Google"],
    whatsappMessage: `Olá! Vim pelo site da ${brand} e gostaria de conversar sobre a criação de um site para o meu negócio.`,
    visual: "website",
  },
  pains: {
    eyebrow: "O problema",
    title: "Seus clientes procuram você na internet e não encontram o que precisam?",
    items: [
      { icon: MapPinOff, title: "Só redes sociais", text: "Quem procura no Google não encontra informações claras sobre o seu negócio." },
      { icon: Smartphone, title: "Site antigo ou lento", text: "Um site que demora ou não funciona bem no celular passa uma imagem ruim." },
      { icon: PhoneOff, title: "Contato difícil", text: "Telefone escondido, formulário sem resposta e nenhum botão de WhatsApp." },
      { icon: CalendarClock, title: "Informações espalhadas", text: "Horários, serviços, endereço e formas de atendimento perdidos em posts e mensagens." },
      { icon: Wrench, title: "Plataforma limitada", text: "Um site feito em ferramenta genérica, difícil de ajustar e cheio de restrições." },
      { icon: Search, title: "Concorrentes aparecem antes", text: "Quando alguém procura o serviço na sua região, outros negócios são encontrados primeiro." },
    ],
    closing: "Um bom site responde às dúvidas do cliente e deixa o contato a um toque de distância.",
  },
  midCta: {
    text: "Quer um site que transforme visitas em contatos?",
    label: "Conversar sobre o meu site",
    whatsappMessage: message,
  },
  solutions: {
    eyebrow: "O que está incluído",
    title: "Um site pensado para gerar contatos",
    subtitle: "Feito por quem desenvolve sistemas: código próprio, carregamento rápido e medição de resultados.",
    items: [
      {
        id: "site_institucional",
        icon: LayoutTemplate,
        title: "Site institucional",
        description: "Apresentação do negócio, serviços, equipe, localização e formas de contato, em páginas bem organizadas.",
        benefits: ["Informações claras para o cliente", "Visual alinhado à sua marca"],
      },
      {
        id: "whatsapp",
        icon: MessageCircle,
        title: "Contato pelo WhatsApp",
        description: "Botões com mensagens prontas para cada serviço, para o cliente chamar com um toque.",
        benefits: ["Contato direto, sem formulário", "Você sabe qual serviço o cliente procura"],
      },
      { id: "landing_page", icon: Megaphone, title: "Páginas para campanhas", description: "Páginas focadas em um serviço, preparadas para anúncios no Google e nas redes sociais." },
      { id: "seo", icon: Search, title: "Estrutura para buscas", description: "Títulos, descrições, velocidade e dados estruturados que ajudam o Google a entender o seu negócio." },
      { id: "desempenho", icon: Gauge, title: "Rápido no celular", description: "Páginas leves, imagens otimizadas e layout que se adapta a qualquer tela." },
      { id: "medicao", icon: LineChart, title: "Medição de resultados", description: "Google Analytics e Tag Manager configurados para saber de onde vêm os contatos." },
    ],
    cta: {
      title: "Precisa de algo além do site?",
      text: "Agendamento, catálogo ou integração com o sistema que você já usa: conte o que precisa.",
      label: "Descrever o que preciso",
    },
  },
  examples: {
    eyebrow: "Exemplos de aplicação",
    title: "Sites que resolvem problemas do dia a dia",
    items: [
      { problem: "Clínica que responde as mesmas perguntas todo dia", solution: "Site com especialidades, horários e formas de atendimento", detail: "O paciente encontra as respostas e chama no WhatsApp já sabendo o que quer." },
      { problem: "Prestador de serviço que depende de indicação", solution: "Site encontrável no Google com contato direto", detail: "Quem procura o serviço na região encontra o seu negócio e fala com você." },
      { problem: "Comércio local sem presença na internet", solution: "Página com produtos, endereço, horário e rota", detail: "O cliente confere as informações antes de sair de casa." },
      { problem: "Anúncios levando direto para o Instagram", solution: "Página de campanha com medição de contatos", detail: "Cada real investido em anúncio pode ser acompanhado até o clique no WhatsApp." },
    ],
    cta: {
      text: "Seu negócio se parece com algum desses?",
      label: "Conversar sobre o meu site",
      whatsappMessage: message,
    },
  },
  differentials: {
    eyebrow: `Por que a ${brand}`,
    title: "Um site feito por quem desenvolve software.",
    items: [
      { title: "Código próprio, não modelo pronto", text: "Estrutura leve e organizada, sem plugins desnecessários." },
      { title: "Pensado para gerar contato", text: "Cada página leva o visitante ao WhatsApp com uma mensagem pronta." },
      { title: "Medição desde o primeiro dia", text: "Você sabe quantas pessoas clicaram para falar com você e de onde vieram." },
      { title: "Contato direto com quem desenvolve", text: "Alterações e dúvidas tratadas sem intermediários." },
      { title: `Sediada em ${siteConfig.location.label}`, text: "Atendimento remoto para negócios de todo o Brasil." },
    ],
  },
  process: {
    eyebrow: "Como funciona",
    title: "Do primeiro contato ao site no ar",
    subtitle: "Você aprova cada etapa antes da publicação.",
    steps: [
      { title: "Conversa inicial", text: "Entendemos o seu negócio, o público e o que o site precisa mostrar." },
      { title: "Proposta", text: "Definimos páginas, recursos, prazo e investimento." },
      { title: "Criação", text: "Estrutura, textos e layout desenvolvidos e validados com você." },
      { title: "Publicação", text: "Site no ar, com domínio, medição e cadastro no Google Search Console." },
    ],
  },
  showTechnologies: false,
  faq: {
    title: "Perguntas frequentes sobre criação de sites",
    subtitle: "Valor e prazo dependem do número de páginas e dos recursos necessários.",
    items: [
      {
        q: "Quanto custa um site?",
        a: "Depende do número de páginas, dos recursos e de quem fornece os conteúdos. Depois de uma conversa rápida, apresentamos uma proposta com escopo, prazo e valor definidos.",
      },
      {
        q: "Em quanto tempo o site fica pronto?",
        a: "O prazo depende do escopo e da entrega dos conteúdos, como textos, fotos e logotipo. Ele é definido na proposta.",
      },
      {
        q: "O site vai aparecer no Google?",
        a: "O site é construído com a estrutura técnica que o Google recomenda e é cadastrado no Google Search Console. A posição nas buscas depende também da concorrência e do conteúdo, por isso ninguém pode garantir a primeira posição.",
      },
      {
        q: "Preciso ter domínio e hospedagem?",
        a: "Não é preciso ter antes. Orientamos o registro do domínio, que fica no nome da sua empresa, e indicamos a hospedagem adequada.",
      },
      {
        q: "Vou conseguir alterar o site depois?",
        a: "Combinamos isso na proposta: as alterações podem ser feitas por nós ou, se for necessário, o site pode incluir uma área para editar conteúdos.",
      },
      {
        q: "Vocês atendem fora de Brasília?",
        a: `Sim. Estamos em ${siteConfig.location.label} e atendemos negócios de todo o Brasil de forma remota.`,
      },
    ],
  },
  lead: {
    title: "Conte um pouco sobre o seu negócio",
    subtitle: "Três campos e a mensagem chega organizada pelo WhatsApp. Ou comece a conversa direto, sem formulário.",
    service: "sites",
    systemLabel: "Qual é o tipo do seu negócio?",
    systemMessageLabel: "Tipo de negócio",
    needPlaceholder: "Ex.: tenho uma clínica e quero um site com as especialidades e botão de WhatsApp.",
    whatsappMessage: message,
  },
  finalCta: {
    title: "Vamos colocar o seu negócio na internet do jeito certo?",
    subtitle: "Conte o que você faz e mostramos como o site pode trazer mais contatos.",
    cta: "Conversar sobre o meu site",
    whatsappMessage: message,
  },
};
