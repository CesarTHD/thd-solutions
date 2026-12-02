/**
 * Situação e mídia real dos projetos do portfólio.
 *
 * ─── SITUAÇÃO DO PROJETO ──────────────────────────────────────────────
 * Defina `status` com a situação REAL de cada projeto:
 *   "entregue"           → solução em uso por um cliente
 *   "em_desenvolvimento" → projeto em andamento
 *   "demonstracao"       → protótipo / demonstração, sem cliente
 *   null                 → não exibe selo (padrão até você confirmar)
 *
 * ─── SCREENSHOTS E VÍDEOS ─────────────────────────────────────────────
 * 1. Coloque os arquivos na pasta do projeto:
 *      public/projects/cashback/    → Cashback e fidelização integrados ao ERP
 *      public/projects/campaigns/   → Campanhas segmentadas pelo WhatsApp
 *      public/projects/dashboard/   → Dashboard de inteligência empresarial
 *      public/projects/automation/  → Automações e integrações de processos
 * 2. Registre cada arquivo abaixo, com largura e altura reais em pixels
 *    (o next/image precisa delas para evitar saltos de layout).
 *    Prefira PNG/WebP com ~1600 px de largura; o next/image gera os tamanhos menores.
 * 3. Gere um novo build.
 *
 * Enquanto a lista de um projeto estiver vazia, a página mostra a
 * ilustração da interface, identificada como "Ilustração".
 *
 * Use apenas telas reais. Oculte ou anonimize nomes de clientes, valores
 * e qualquer dado pessoal antes de publicar.
 *
 * Exemplo:
 *   cashback: {
 *     status: "entregue",
 *     screenshots: [
 *       { src: "/projects/cashback/clientes.png", alt: "Tela de segmentação de clientes", width: 1600, height: 1000 },
 *     ],
 *     video: { src: "/projects/cashback/demo.mp4", poster: "/projects/cashback/demo-poster.jpg", title: "Demonstração do cashback" },
 *   },
 */

export type ProjectId = "cashback" | "campaigns" | "dashboard" | "automation";

export type ProjectStatus = "entregue" | "em_desenvolvimento" | "demonstracao";

export interface ProjectScreenshot {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface ProjectVideo {
  src: string;
  /** Imagem exibida antes do play (recomendado). */
  poster?: string;
  /** Descrição acessível do vídeo. */
  title: string;
}

export interface ProjectMedia {
  status: ProjectStatus | null;
  screenshots: ProjectScreenshot[];
  video?: ProjectVideo;
}

export const projectMedia: Record<ProjectId, ProjectMedia> = {
  cashback: {
    status: null,
    screenshots: [
      {
        src: "/projects/cashback/dashboard.png",
        alt: "Painel da plataforma de cashback com vendas do ERP, evolução por dia e insights do período",
        width: 1903,
        height: 954,
      },
    ],
  },
  campaigns: { status: null, screenshots: [] },
  dashboard: { status: null, screenshots: [] },
  automation: { status: null, screenshots: [] },
};

export const projectStatusLabel: Record<ProjectStatus, string> = {
  entregue: "Solução entregue",
  em_desenvolvimento: "Em desenvolvimento",
  demonstracao: "Demonstração",
};
