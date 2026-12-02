/**
 * Catálogo do portfólio. Texto de cada projeto: problema, solução,
 * funcionalidades e benefícios para a operação.
 *
 * - Situação (entregue / em desenvolvimento / demonstração) e screenshots
 *   ficam em src/config/project-media.ts.
 * - Benefícios são qualitativos: não publique números, clientes ou resultados
 *   que não possam ser comprovados.
 */
import type { ProjectId } from "@/config/project-media";
import { siteConfig } from "@/config/site";
import type { Project } from "./types";

const brand = siteConfig.name;

export const projectCatalog: Record<ProjectId, Project> = {
  cashback: {
    id: "cashback",
    tag: "Relacionamento e fidelização",
    title: "Plataforma de cashback e fidelização integrada ao ERP",
    problem:
      "O ERP registra cada venda, mas não oferece recursos para incentivar o cliente a voltar. O histórico de compras fica parado no banco de dados.",
    solution:
      "Plataforma conectada ao banco do ERP que lê as vendas, calcula o cashback de cada cliente e usa esse histórico para criar ações de recompra.",
    features: [
      "Integração com o ERP e banco Firebird",
      "Cálculo e gestão do saldo de cashback",
      "Cadastro e segmentação de clientes",
      "Histórico de compras por cliente",
      "Campanhas de recompra pelo WhatsApp",
    ],
    benefits: [
      "Um motivo concreto para o cliente voltar a comprar",
      "Aproveita os dados que o ERP já registra",
      "Sem trocar o sistema de gestão nem redigitar vendas",
    ],
    mockup: "loyalty",
    service: "desenvolvimento",
    whatsappMessage: `Olá! Vim pelo site da ${brand} e gostaria de conversar sobre uma plataforma de cashback e fidelização integrada ao meu ERP.`,
  },
  campaigns: {
    id: "campaigns",
    tag: "WhatsApp e marketing",
    title: "Sistema de campanhas segmentadas pelo WhatsApp",
    problem:
      "Mensagens promocionais enviadas à mão, para a lista inteira, sem critério de público e sem registro do que foi enviado a cada cliente.",
    solution:
      "Sistema que monta públicos a partir dos dados de clientes e compras e organiza o envio de campanhas pelo WhatsApp para cada segmento.",
    features: [
      "Segmentação por histórico de compras e inatividade",
      "Modelos de mensagem com personalização",
      "Envio organizado por campanha e por segmento",
      "Registro das campanhas enviadas",
      "Uso da base de clientes do ERP",
    ],
    benefits: [
      "A mensagem certa para cada grupo de clientes",
      "Menos trabalho manual para a equipe comercial",
      "Histórico do que foi enviado e para quem",
    ],
    mockup: "campaigns",
    service: "automacao",
    whatsappMessage: `Olá! Vim pelo site da ${brand} e gostaria de conversar sobre um sistema de campanhas segmentadas pelo WhatsApp.`,
  },
  dashboard: {
    id: "dashboard",
    tag: "Inteligência de dados",
    title: "Dashboard de inteligência empresarial",
    problem:
      "Informações espalhadas entre ERP, planilhas e outros sistemas. Cada relatório exigia exportar, copiar e conferir dados à mão.",
    solution:
      "Painel que reúne dados de diferentes fontes e apresenta indicadores comerciais e operacionais atualizados automaticamente.",
    features: [
      "Conexão com o banco do ERP e outras fontes",
      "Indicadores comerciais, financeiros e operacionais",
      "Filtros por período, unidade, vendedor ou produto",
      "Acesso pelo navegador, no computador ou no celular",
    ],
    benefits: [
      "Decisões apoiadas em dados atualizados",
      "Fim dos relatórios montados em planilha",
      "Uma fonte única de informação para a gestão",
    ],
    mockup: "dashboard",
    service: "desenvolvimento",
    whatsappMessage: `Olá! Vim pelo site da ${brand} e gostaria de conversar sobre um dashboard com os dados da minha empresa.`,
  },
  automation: {
    id: "automation",
    tag: "Integração e automação",
    title: "Automações e integrações de processos empresariais",
    problem:
      "Tarefas repetitivas e informações copiadas de um sistema para outro, com risco de erro e dependência de pessoas específicas.",
    solution:
      "Fluxos que conectam ERP, APIs e WhatsApp e executam as etapas automaticamente a partir de eventos dos sistemas.",
    features: [
      "Integrações por APIs REST e webhooks",
      "Automações com n8n",
      "Sincronização de dados entre sistemas",
      "Notificações automáticas pelo WhatsApp",
      "Registro de execuções e reprocessamento de falhas",
    ],
    benefits: [
      "Menos digitação e retrabalho",
      "Processos que não param quando alguém falta",
      "Informação consistente entre os sistemas",
    ],
    mockup: "automation",
    service: "automacao",
    whatsappMessage: `Olá! Vim pelo site da ${brand} e gostaria de conversar sobre automação e integração dos processos da minha empresa.`,
  },
};
