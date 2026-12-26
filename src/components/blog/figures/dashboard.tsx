import {
  ArrowDownRight,
  ArrowUpRight,
  BarChart3,
  ClipboardCopy,
  Database,
  FileSpreadsheet,
  FileText,
  Layers,
  LayoutDashboard,
  RefreshCw,
  Send,
  ShieldCheck,
  Smartphone,
  TriangleAlert,
  UserRoundSearch,
} from "lucide-react";
import { BrowserFrame, Figure, Flow, FlowArrow, FlowNode, Marker } from "./primitives";

/* Dados fictícios usados nas ilustrações. */
const monthlySales = [62, 58, 70, 66, 74, 71, 79, 76, 84, 80, 88, 82];
const months = ["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"];

function Sparkline({ points, className = "stroke-electric-500" }: { points: number[]; className?: string }) {
  const max = Math.max(...points);
  const min = Math.min(...points);
  const coords = points
    .map((p, i) => `${(i / (points.length - 1)) * 100},${28 - ((p - min) / (max - min || 1)) * 24}`)
    .join(" ");
  return (
    <svg viewBox="0 0 100 30" preserveAspectRatio="none" className="h-8 w-full" aria-hidden="true">
      <polyline points={coords} fill="none" strokeWidth="2" vectorEffect="non-scaling-stroke" className={className} />
    </svg>
  );
}

function Kpi({
  label,
  value,
  detail,
  tone = "up",
  progress,
}: {
  label: string;
  value: string;
  detail: string;
  tone?: "up" | "down" | "alert";
  progress?: number;
}) {
  const detailColor = tone === "up" ? "text-emerald-700" : tone === "down" ? "text-red-600" : "text-amber-700";
  const Icon = tone === "up" ? ArrowUpRight : tone === "down" ? ArrowDownRight : TriangleAlert;
  return (
    <div className={`rounded-lg border p-2.5 ${tone === "alert" ? "border-amber-200 bg-amber-50/60" : "border-slate-200 bg-white"}`}>
      <span className="block text-[10px] text-slate-500">{label}</span>
      <span className="mt-0.5 block text-sm font-semibold tracking-tight text-navy-900 sm:text-base">{value}</span>
      {progress !== undefined ? (
        <span className="mt-1.5 block h-1.5 overflow-hidden rounded-full bg-slate-100">
          <span className="block h-full rounded-full bg-electric-500" style={{ width: `${progress}%` }} />
        </span>
      ) : null}
      <span className={`mt-1 flex items-center gap-0.5 text-[10px] font-medium ${detailColor}`}>
        <Icon className="size-3" aria-hidden="true" />
        {detail}
      </span>
    </div>
  );
}

/** Anatomia de um dashboard comercial: números no topo, evolução no meio, detalhes e alertas embaixo. */
export function DashboardAnatomy() {
  return (
    <Figure
      kind="exemplo"
      caption="Um painel comercial organizado do geral para o detalhe: (1) números principais com referência, (2) evolução no tempo comparada à meta e (3) detalhes e alertas que pedem ação."
    >
      <BrowserFrame title="Painel · Visão comercial">
        <div className="space-y-3 p-3 sm:p-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-navy-900">Visão comercial · Dezembro</span>
            <span className="rounded-md border border-slate-200 px-2 py-0.5 text-[10px] text-slate-500">Atualizado há 5 min</span>
          </div>

          <div className="relative">
            <Marker n={1} className="absolute -top-2 -left-2 z-10" />
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              <Kpi label="Faturamento do mês" value="R$ 412,4 mil" detail="82% da meta" progress={82} />
              <Kpi label="Ticket médio" value="R$ 1.245" detail="6% vs. novembro" />
              <Kpi label="Pedidos" value="331" detail="4% vs. novembro" tone="down" />
              <Kpi label="Inadimplência" value="3,8%" detail="Acima do limite de 3%" tone="alert" />
            </div>
          </div>

          <div className="relative rounded-lg border border-slate-200 bg-white p-3">
            <Marker n={2} className="absolute -top-2 -left-2 z-10" />
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-medium text-slate-600">Vendas por mês (R$ mil)</span>
              <span className="flex items-center gap-1.5 text-[10px] text-slate-500">
                <span className="w-4 border-t-2 border-dashed border-amber-500" /> Meta
              </span>
            </div>
            <div className="relative mt-2 flex h-24 items-end gap-1 sm:h-28 sm:gap-1.5">
              <span className="absolute inset-x-0 bottom-[78%] border-t-2 border-dashed border-amber-500/70" aria-hidden="true" />
              {monthlySales.map((h, i) => (
                <span key={i} className="flex h-full flex-1 flex-col items-center justify-end gap-1">
                  <span
                    className={`w-full rounded-t-sm ${i === monthlySales.length - 1 ? "bg-electric-600" : "bg-electric-200"}`}
                    style={{ height: `${h}%` }}
                  />
                  <span className="text-[9px] leading-none text-slate-400">{months[i]}</span>
                </span>
              ))}
            </div>
          </div>

          <div className="relative grid gap-2 sm:grid-cols-2">
            <Marker n={3} className="absolute -top-2 -left-2 z-10" />
            <div className="rounded-lg border border-slate-200 bg-white p-3">
              <span className="text-[10px] font-medium text-slate-600">Vendas por vendedor</span>
              <ul className="mt-2 space-y-1.5">
                {[
                  ["Ana", 92],
                  ["Bruno", 74],
                  ["Carla", 61],
                  ["Diego", 38],
                ].map(([name, w]) => (
                  <li key={name} className="flex items-center gap-2 text-[10px] text-slate-600">
                    <span className="w-9 shrink-0">{name}</span>
                    <span className="h-2 flex-1 rounded-full bg-slate-100">
                      <span className="block h-full rounded-full bg-navy-500" style={{ width: `${w}%` }} />
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-lg border border-slate-200 bg-white p-3">
              <span className="text-[10px] font-medium text-slate-600">Alertas</span>
              <ul className="mt-2 space-y-1.5 text-[10px] leading-snug text-slate-700">
                <li className="flex items-start gap-1.5">
                  <span className="mt-1 size-1.5 shrink-0 rounded-full bg-red-500" /> 7 títulos vencidos há mais de 15 dias
                </li>
                <li className="flex items-start gap-1.5">
                  <span className="mt-1 size-1.5 shrink-0 rounded-full bg-amber-500" /> 4 produtos abaixo do estoque mínimo
                </li>
                <li className="flex items-start gap-1.5">
                  <span className="mt-1 size-1.5 shrink-0 rounded-full bg-amber-500" /> 2 pedidos aguardando faturamento há 3 dias
                </li>
              </ul>
            </div>
          </div>
        </div>
      </BrowserFrame>
    </Figure>
  );
}

/** Relatório (lista detalhada) lado a lado com o dashboard (situação resumida). */
export function ReportVsDashboard() {
  const rows = [
    ["01/12", "18.204", "Mercado Bom Preço", "1.870,00"],
    ["01/12", "18.205", "Padaria Central", "642,50"],
    ["02/12", "18.206", "Distribuidora Sol", "4.215,80"],
    ["02/12", "18.207", "Mercado Bom Preço", "980,00"],
    ["03/12", "18.208", "Loja Ponto Certo", "1.312,40"],
    ["03/12", "18.209", "Farmácia Vida", "755,90"],
  ];
  return (
    <Figure
      kind="exemplo"
      caption="O relatório lista cada registro e serve para investigar. O dashboard resume a situação e mostra na hora se algo está fora do esperado."
    >
      <div className="grid gap-4 md:grid-cols-2">
        <div className="flex flex-col">
          <p className="mb-2 flex items-center gap-1.5 text-xs font-semibold text-navy-900">
            <FileText className="size-3.5 text-slate-500" aria-hidden="true" /> Relatório de notas emitidas
          </p>
          <div className="flex-1 overflow-hidden rounded-xl border border-slate-200 bg-white">
            <table className="w-full text-left text-[10px] text-slate-600">
              <thead className="bg-slate-50 text-slate-500">
                <tr>
                  <th className="px-2 py-1.5 font-medium">Data</th>
                  <th className="px-2 py-1.5 font-medium">Nota</th>
                  <th className="px-2 py-1.5 font-medium">Cliente</th>
                  <th className="px-2 py-1.5 text-right font-medium">Valor</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r[1]} className="border-t border-slate-100">
                    <td className="px-2 py-1.5">{r[0]}</td>
                    <td className="px-2 py-1.5">{r[1]}</td>
                    <td className="truncate px-2 py-1.5">{r[2]}</td>
                    <td className="px-2 py-1.5 text-right tabular-nums">{r[3]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="border-t border-slate-100 px-2 py-1.5 text-[10px] text-slate-400">… e mais 325 linhas</p>
          </div>
          <p className="mt-2 text-xs text-slate-600">
            Responde: <strong className="text-navy-900">quais notas foram emitidas?</strong>
          </p>
        </div>

        <div className="flex flex-col">
          <p className="mb-2 flex items-center gap-1.5 text-xs font-semibold text-navy-900">
            <LayoutDashboard className="size-3.5 text-electric-600" aria-hidden="true" /> Dashboard de faturamento
          </p>
          <div className="flex flex-1 flex-col justify-between rounded-xl border border-slate-200 bg-white p-4">
            <div>
              <span className="text-[11px] text-slate-500">Faturamento do mês</span>
              <span className="mt-0.5 block text-2xl font-semibold tracking-tight text-navy-900">R$ 412,4 mil</span>
              <span className="mt-2 block h-2 overflow-hidden rounded-full bg-slate-100">
                <span className="block h-full w-[82%] rounded-full bg-electric-500" />
              </span>
              <span className="mt-1 flex justify-between text-[10px] text-slate-500">
                <span>82% da meta</span>
                <span>Meta: R$ 500 mil</span>
              </span>
            </div>
            <div className="mt-4">
              <Sparkline points={[20, 34, 41, 55, 63, 70, 82]} />
              <span className="mt-1 flex items-center gap-1 text-[10px] font-medium text-amber-700">
                <TriangleAlert className="size-3" aria-hidden="true" /> Ritmo atual fecha o mês 6% abaixo da meta
              </span>
            </div>
          </div>
          <p className="mt-2 text-xs text-slate-600">
            Responde: <strong className="text-navy-900">vamos bater a meta?</strong>
          </p>
        </div>
      </div>
    </Figure>
  );
}

/** Os três tipos de dashboard, cada um com o tipo de informação que costuma mostrar. */
export function DashboardTypes() {
  return (
    <Figure
      kind="exemplo"
      caption="Cada público precisa de um painel diferente: tendências para a diretoria, comparações para os gerentes e a fila do dia para a operação."
    >
      <div className="grid gap-3 sm:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-white p-3">
          <p className="text-[11px] font-semibold text-navy-900">Estratégico</p>
          <p className="text-[10px] text-slate-500">Margem bruta, últimos 12 meses</p>
          <div className="mt-3">
            <Sparkline points={[31, 30, 32, 33, 31, 34, 35, 34, 36, 37, 36, 38]} className="stroke-navy-700" />
          </div>
          <p className="mt-2 text-[10px] font-medium text-emerald-700">De 31% para 38%</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-3">
          <p className="text-[11px] font-semibold text-navy-900">Tático</p>
          <p className="text-[10px] text-slate-500">Vendas por região vs. meta</p>
          <ul className="mt-3 space-y-1.5">
            {[
              ["Centro", 96],
              ["Norte", 81],
              ["Sul", 64],
            ].map(([r, w]) => (
              <li key={r} className="flex items-center gap-2 text-[10px] text-slate-600">
                <span className="w-9 shrink-0">{r}</span>
                <span className="relative h-2 flex-1 rounded-full bg-slate-100">
                  <span className={`block h-full rounded-full ${Number(w) < 70 ? "bg-amber-500" : "bg-electric-500"}`} style={{ width: `${w}%` }} />
                </span>
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-3">
          <p className="text-[11px] font-semibold text-navy-900">Operacional</p>
          <p className="text-[10px] text-slate-500">Pedidos de hoje</p>
          <ul className="mt-3 space-y-1.5 text-[10px]">
            {[
              ["#4821", "Separando", "bg-electric-50 text-electric-700"],
              ["#4822", "Atrasado", "bg-red-50 text-red-700"],
              ["#4823", "Faturado", "bg-emerald-50 text-emerald-700"],
            ].map(([id, status, tone]) => (
              <li key={id} className="flex items-center justify-between text-slate-600">
                <span className="tabular-nums">{id}</span>
                <span className={`rounded px-1.5 py-0.5 font-medium ${tone}`}>{status}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Figure>
  );
}

/** Caminho dos dados do ERP até o painel, com as proteções de cada etapa. */
export function ErpDataPipeline() {
  return (
    <Figure caption="O painel não consulta o ERP a cada clique. Os dados novos são copiados periodicamente, com um usuário somente leitura, para uma base própria de análise. É dela que o dashboard lê.">
      <Flow>
        <FlowNode icon={Database} tone="navy" title="Banco do ERP" text="SQL Server, Firebird, PostgreSQL…" />
        <FlowArrow label="somente leitura" />
        <FlowNode icon={RefreshCw} tone="electric" title="Carga incremental" text="Lê só o que mudou, a cada intervalo" />
        <FlowArrow />
        <FlowNode icon={Layers} tone="white" title="Base de análise" text="Dados organizados e cálculos padronizados" />
        <FlowArrow />
        <FlowNode icon={Smartphone} tone="green" title="Dashboard" text="No computador e no celular, com login" />
      </Flow>
      <p className="mt-4 flex items-start gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-xs leading-relaxed text-slate-600">
        <ShieldCheck className="mt-0.5 size-4 shrink-0 text-emerald-600" aria-hidden="true" />
        O ERP é consultado poucas vezes e nunca recebe alterações do painel. Se o sistema ficar fora do ar, o dashboard
        continua mostrando a última atualização.
      </p>
    </Figure>
  );
}

/** Rotina manual de relatório comparada com o painel atualizado automaticamente. */
export function ManualVsAutomatic() {
  return (
    <Figure caption="Sem integração, alguém repete as mesmas etapas toda semana e o número já nasce atrasado. Com o painel conectado ao ERP, a informação está pronta quando alguém precisa dela.">
      <div className="space-y-5">
        <div>
          <p className="mb-2 text-xs font-semibold text-red-700">Hoje: relatório montado à mão</p>
          <Flow>
            <FlowNode icon={FileSpreadsheet} title="Exportar do ERP" text="Vários relatórios" />
            <FlowArrow />
            <FlowNode icon={ClipboardCopy} title="Colar e cruzar" text="Planilha paralela" />
            <FlowArrow />
            <FlowNode icon={UserRoundSearch} title="Conferir" text="Números que não batem" />
            <FlowArrow />
            <FlowNode icon={Send} title="Enviar" text="Dias depois do fechamento" tone="amber" />
          </Flow>
        </div>
        <div>
          <p className="mb-2 text-xs font-semibold text-emerald-700">Com o painel conectado ao ERP</p>
          <Flow>
            <FlowNode icon={Database} tone="navy" title="ERP" text="Registra vendas e financeiro" />
            <FlowArrow label="automático" />
            <FlowNode icon={BarChart3} tone="green" title="Painel sempre atualizado" text="Consulta a qualquer hora, sem ninguém montar" className="md:flex-[3]" />
          </Flow>
        </div>
      </div>
    </Figure>
  );
}
