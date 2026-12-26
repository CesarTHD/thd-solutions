import {
  ArrowLeftRight,
  ArrowRight,
  BarChart3,
  Bell,
  Cloud,
  Database,
  FileText,
  Landmark,
  Lock,
  Network,
  Server,
  ShieldCheck,
  ShoppingCart,
  UserRound,
  Users,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import type { ReactNode } from "react";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { Figure, Flow, FlowArrow, FlowNode } from "./primitives";

function Chip({ icon: Icon, label, tone = "white" }: { icon: LucideIcon; label: string; tone?: "white" | "navy" }) {
  return (
    <span
      className={`inline-flex items-center justify-center gap-1.5 rounded-lg border px-2.5 py-2 text-[11px] font-semibold shadow-soft ${
        tone === "navy" ? "border-navy-900 bg-navy-900 text-white" : "border-slate-200 bg-white text-navy-900"
      }`}
    >
      <Icon className="size-3.5 shrink-0" aria-hidden="true" />
      {label}
    </span>
  );
}

/** Antes: a equipe faz a ponte entre os sistemas. Depois: uma camada de integração troca os dados. */
export function BeforeAfterIntegration() {
  const systems: [LucideIcon, string][] = [
    [ShoppingCart, "Loja virtual"],
    [Database, "ERP"],
    [Users, "CRM"],
  ];
  return (
    <Figure caption="Sem integração, uma pessoa é a ponte entre os sistemas e digita a mesma informação mais de uma vez. Com integração, os dados são lançados uma vez e chegam aos outros sistemas automaticamente.">
      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-xl border border-red-200 bg-red-50/40 p-4">
          <p className="text-xs font-semibold text-red-700">Antes</p>
          <div className="mt-3 grid grid-cols-3 gap-2">
            {systems.map(([icon, label]) => (
              <Chip key={label} icon={icon} label={label} />
            ))}
          </div>
          <div className="grid grid-cols-3" aria-hidden="true">
            {systems.map(([, label]) => (
              <span key={label} className="mx-auto h-6 border-l-2 border-dashed border-red-300" />
            ))}
          </div>
          <div className="flex flex-col items-center gap-1.5 rounded-lg border border-dashed border-red-300 bg-white px-3 py-2.5 text-center">
            <UserRound className="size-5 text-red-600" aria-hidden="true" />
            <span className="text-[11px] font-semibold text-navy-900">Equipe copiando e colando</span>
            <span className="text-[10px] leading-snug text-slate-500">Pedidos digitados de novo, estoque atualizado em dois lugares</span>
          </div>
        </div>

        <div className="rounded-xl border border-emerald-200 bg-emerald-50/40 p-4">
          <p className="text-xs font-semibold text-emerald-700">Depois</p>
          <div className="mt-3 grid grid-cols-3 gap-2">
            {systems.map(([icon, label]) => (
              <Chip key={label} icon={icon} label={label} />
            ))}
          </div>
          <div className="grid grid-cols-3" aria-hidden="true">
            {systems.map(([, label]) => (
              <span key={label} className="mx-auto h-6 border-l-2 border-electric-400" />
            ))}
          </div>
          <div className="flex flex-col items-center gap-1.5 rounded-lg border border-electric-200 bg-electric-50 px-3 py-2.5 text-center">
            <ArrowLeftRight className="size-5 text-electric-600" aria-hidden="true" />
            <span className="text-[11px] font-semibold text-navy-900">Camada de integração</span>
            <span className="text-[10px] leading-snug text-slate-500">Troca os dados sozinha, com validação e registro de cada operação</span>
          </div>
        </div>
      </div>
    </Figure>
  );
}

function MethodCard({ title, text, children }: { title: string; text: string; children: ReactNode }) {
  return (
    <div className="flex flex-col rounded-xl border border-slate-200 bg-white p-3.5">
      <p className="text-sm font-semibold text-navy-900">{title}</p>
      <div className="my-3 flex min-h-16 items-center justify-center gap-2 rounded-lg bg-slate-50 px-2 py-3 text-[10px] text-slate-600">
        {children}
      </div>
      <p className="text-xs leading-relaxed text-slate-600">{text}</p>
    </div>
  );
}

function Mini({ icon: Icon, label }: { icon: LucideIcon; label: string }) {
  return (
    <span className="flex flex-col items-center gap-1 text-center">
      <span className="flex size-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-navy-700">
        <Icon className="size-4" aria-hidden="true" />
      </span>
      <span className="leading-tight font-medium">{label}</span>
    </span>
  );
}

function Labeled({ label, reverse = false }: { label: string; reverse?: boolean }) {
  return (
    <span className="flex flex-col items-center text-electric-600">
      <span className="text-[9.5px] font-medium whitespace-nowrap text-slate-500">{label}</span>
      <ArrowRight className={`size-4 ${reverse ? "rotate-180" : ""}`} aria-hidden="true" />
    </span>
  );
}

/** As quatro formas mais comuns de trocar dados entre sistemas. */
export function IntegrationMethods() {
  return (
    <Figure caption="As quatro formas mais comuns de integração. Um mesmo projeto pode usar mais de uma: webhook da loja para avisar do pedido e banco de dados para gravar no ERP, por exemplo.">
      <div className="grid gap-3 sm:grid-cols-2">
        <MethodCard title="API" text="Um sistema pergunta e o outro responde, por um canal oficial e documentado.">
          <Mini icon={Workflow} label="Integração" />
          <span className="flex flex-col gap-1">
            <Labeled label="consulta" />
            <Labeled label="resposta" reverse />
          </span>
          <Mini icon={ShoppingCart} label="Loja" />
        </MethodCard>
        <MethodCard title="Webhook" text="O sistema avisa no momento em que algo acontece, sem ninguém precisar perguntar.">
          <Mini icon={ShoppingCart} label="Loja" />
          <Labeled label="“novo pedido!”" />
          <Mini icon={Bell} label="Integração" />
        </MethodCard>
        <MethodCard title="Banco de dados" text="A integração lê as tabelas do sistema. Funciona mesmo quando o ERP não tem API.">
          <Mini icon={Workflow} label="Integração" />
          <Labeled label="lê tabelas" />
          <Mini icon={Database} label="Banco do ERP" />
        </MethodCard>
        <MethodCard title="Arquivos" text="Troca por CSV, XML ou arquivos de remessa e retorno, gerados e lidos automaticamente.">
          <Mini icon={Database} label="ERP" />
          <ArrowRight className="size-4 text-electric-600" aria-hidden="true" />
          <Mini icon={FileText} label="CSV / XML" />
          <ArrowRight className="size-4 text-electric-600" aria-hidden="true" />
          <Mini icon={Landmark} label="Banco" />
        </MethodCard>
      </div>
    </Figure>
  );
}

/** Caminho de um pedido da loja virtual até o cliente, passando pelo ERP. */
export function OrderIntegrationFlow() {
  return (
    <Figure caption="Um pedido integrado de ponta a ponta: ele entra no ERP sem digitação, o estoque volta atualizado para a loja e o cliente recebe os avisos.">
      <Flow>
        <FlowNode icon={ShoppingCart} tone="white" title="Pedido na loja" text="Cliente finaliza a compra" />
        <FlowArrow label="webhook" />
        <FlowNode icon={ShieldCheck} tone="electric" title="Validação" text="CPF/CNPJ, endereço, NCM e preço conferidos" />
        <FlowArrow />
        <FlowNode icon={Database} tone="navy" title="ERP" text="Pedido, nota fiscal e baixa de estoque" />
        <FlowArrow />
        <FlowNode icon={WhatsAppGlyph} tone="green" title="Retorno" text="Estoque na loja e aviso ao cliente" />
      </Flow>
    </Figure>
  );
}

/** Ícone do WhatsApp no formato dos ícones do Lucide (aceita className). */
function WhatsAppGlyph({ className }: { className?: string }) {
  return <WhatsAppIcon className={className} />;
}

/** Arquitetura de integração com Firebird: agente local, conexão de saída e API na nuvem. */
export function FirebirdArchitecture() {
  return (
    <Figure caption="O banco Firebird continua fechado na rede da empresa. Um agente local lê os dados e os envia por HTTPS, sempre de dentro para fora, para uma API que alimenta a loja, o dashboard e o WhatsApp.">
      <div className="grid items-center gap-3 md:grid-cols-[1.15fr_auto_1fr_auto_1fr]">
        <div className="rounded-xl border-2 border-dashed border-navy-300 bg-white/70 p-3">
          <p className="mb-2 flex items-center gap-1.5 text-[11px] font-semibold text-navy-700">
            <Network className="size-3.5" aria-hidden="true" /> Rede da empresa
          </p>
          <div className="space-y-2">
            <FlowNode icon={Server} tone="navy" title="Servidor Firebird" text="Banco do ERP" className="md:flex-row md:items-center" />
            <div className="flex items-center justify-center gap-1.5 text-[10px] text-slate-500">
              <span className="h-4 border-l-2 border-electric-400" aria-hidden="true" /> leitura local, somente leitura
            </div>
            <FlowNode icon={Workflow} tone="electric" title="Agente de integração" text="Lê o que mudou" className="md:flex-row md:items-center" />
          </div>
          <p className="mt-2 flex items-center gap-1.5 rounded-md bg-red-50 px-2 py-1 text-[10px] font-medium text-red-700">
            <Lock className="size-3" aria-hidden="true" /> Porta 3050 fechada para a internet
          </p>
        </div>

        <FlowArrow label="HTTPS de saída" />

        <div className="rounded-xl border border-slate-200 bg-white p-3">
          <p className="mb-2 flex items-center gap-1.5 text-[11px] font-semibold text-navy-700">
            <Cloud className="size-3.5" aria-hidden="true" /> Nuvem
          </p>
          <FlowNode icon={ArrowLeftRight} tone="white" title="API de integração" text="A API que o ERP não tem" />
        </div>

        <FlowArrow />

        <div className="grid gap-2">
          <FlowNode icon={ShoppingCart} tone="white" title="Loja e marketplaces" className="md:flex-row md:items-center" />
          <FlowNode icon={BarChart3} tone="white" title="Dashboard" className="md:flex-row md:items-center" />
          <FlowNode icon={WhatsAppGlyph} tone="green" title="WhatsApp" className="md:flex-row md:items-center" />
        </div>
      </div>
    </Figure>
  );
}

/** Tabela de eventos alimentada por triggers: o agente lê só o que mudou. */
export function FirebirdEventTable() {
  const rows = [
    ["1041", "PEDIDOS", "88213", "INSERT", "14:02:11", "enviado"],
    ["1042", "ESTOQUE", "7731", "UPDATE", "14:02:15", "enviado"],
    ["1043", "CLIENTES", "5120", "UPDATE", "14:03:40", "pendente"],
    ["1044", "PEDIDOS", "88214", "INSERT", "14:04:02", "pendente"],
  ];
  return (
    <Figure kind="exemplo" caption="Triggers registram cada inclusão e alteração em uma tabela de eventos. O agente lê só os eventos pendentes, envia e marca como enviados, sem reler o banco inteiro.">
      <div className="grid items-center gap-3 md:grid-cols-[auto_1fr_auto]">
        <div className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-center text-[11px] text-slate-600">
          <span className="block font-semibold text-navy-900">Trigger do ERP</span>
          grava o evento
        </div>
        <div className="overflow-x-auto rounded-xl border border-navy-800 bg-navy-950">
          <p className="border-b border-navy-800 px-3 py-1.5 font-mono text-[10.5px] text-electric-300">INTEGRACAO_EVENTOS</p>
          <table className="w-full min-w-[26rem] text-left font-mono text-[10px] text-navy-200">
            <thead className="text-navy-400">
              <tr>
                {["ID", "TABELA", "CHAVE", "OPERACAO", "HORA", "STATUS"].map((h) => (
                  <th key={h} className="px-3 py-1.5 font-medium">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r[0]} className="border-t border-navy-800/70">
                  {r.map((c, i) => (
                    <td
                      key={i}
                      className={`px-3 py-1.5 ${i === 5 ? (c === "pendente" ? "text-amber-300" : "text-emerald-300") : ""}`}
                    >
                      {c}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="rounded-lg border border-electric-200 bg-electric-50 px-3 py-2 text-center text-[11px] text-slate-600">
          <span className="block font-semibold text-navy-900">Agente</span>
          envia os pendentes
        </div>
      </div>
    </Figure>
  );
}
