import { BellRing, CheckCheck, CircleCheck, Database, Headset, MessageCircle, Send, Smartphone, Workflow } from "lucide-react";
import type { ReactNode } from "react";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { Figure, Flow, FlowArrow, FlowNode, Marker } from "./primitives";

/** Campo variável do modelo de mensagem (preenchido com dados do ERP). */
function Field({ children }: { children: ReactNode }) {
  return <mark className="rounded bg-amber-100 px-0.5 text-navy-900">{children}</mark>;
}

function Bubble({ side = "in", time, children }: { side?: "in" | "out"; time: string; children: ReactNode }) {
  const out = side === "out";
  return (
    <div className={`flex ${out ? "justify-end" : "justify-start"}`}>
      <div
        className={`max-w-[88%] rounded-lg px-2.5 py-1.5 text-[11px] leading-snug text-slate-800 shadow-sm ${
          out ? "rounded-tr-none bg-[#d9fdd3]" : "rounded-tl-none bg-white"
        }`}
      >
        {children}
        <span className="mt-0.5 flex items-center justify-end gap-0.5 text-[9px] text-slate-400">
          {time}
          {out ? <CheckCheck className="size-3 text-sky-500" aria-hidden="true" /> : null}
        </span>
      </div>
    </div>
  );
}

/** Conversa de cobrança automática no celular, com os campos variáveis do modelo destacados. */
export function WhatsAppCollectionChat() {
  return (
    <Figure
      kind="exemplo"
      caption="Lembrete de vencimento enviado automaticamente a partir do ERP. Os trechos destacados são campos variáveis do modelo aprovado: nome, valor, vencimento e código Pix vêm do sistema."
    >
      <div className="grid items-center gap-6 md:grid-cols-[minmax(0,17rem)_1fr]">
        <div className="mx-auto w-full max-w-[17rem] rounded-[2rem] border-[6px] border-navy-900 bg-navy-900 shadow-lifted">
          <div className="overflow-hidden rounded-[1.6rem]">
            <div className="flex items-center gap-2 bg-[#075e54] px-3 py-2.5 text-white">
              <span className="flex size-7 items-center justify-center rounded-full bg-white/15 text-[10px] font-bold">DE</span>
              <span className="min-w-0">
                <span className="block truncate text-[11px] font-semibold">Distribuidora Exemplo</span>
                <span className="block text-[9px] text-white/70">Conta comercial</span>
              </span>
            </div>
            <div className="space-y-2 bg-[#efeae2] px-2.5 py-3">
              <span className="mx-auto block w-fit rounded bg-white/80 px-2 py-0.5 text-[9px] text-slate-500">12 de dezembro</span>
              <div className="relative">
                <Marker n={1} className="absolute -top-2 -right-1 z-10" />
                <Bubble time="09:00">
                  Olá, <Field>Mariana</Field>! O boleto da sua compra de <Field>R$ 1.870,00</Field> vence em{" "}
                  <Field>15/12</Field>. Se preferir, pague pelo Pix copia e cola:
                  <span className="mt-1 block truncate rounded bg-slate-100 px-1.5 py-1 font-mono text-[9.5px] text-slate-600">
                    <Field>00020126580014br.gov.bcb.pix…</Field>
                  </span>
                </Bubble>
                <div className="mt-1 grid max-w-[88%] gap-1">
                  {["Copiar código Pix", "Já paguei", "Falar com o financeiro"].map((b) => (
                    <span key={b} className="rounded-lg bg-white py-1.5 text-center text-[10.5px] font-medium text-sky-600 shadow-sm">
                      {b}
                    </span>
                  ))}
                </div>
              </div>
              <div className="relative">
                <Marker n={2} className="absolute -top-2 -left-1 z-10" />
                <Bubble side="out" time="09:14">
                  Falar com o financeiro
                </Bubble>
              </div>
              <div className="relative">
                <Marker n={3} className="absolute -top-2 -right-1 z-10" />
                <Bubble time="09:15">
                  Certo! Encaminhamos sua conversa para o financeiro. Atendimento de segunda a sexta, das 8h às 18h.
                </Bubble>
              </div>
            </div>
          </div>
        </div>

        <ol className="space-y-4">
          {[
            ["Mensagem iniciada pela empresa", "Usa um modelo aprovado pela Meta. O ERP fornece os dados e a automação envia no dia e horário definidos."],
            ["O cliente responde", "Botões de resposta rápida facilitam a ação e deixam claro o que o cliente quer."],
            ["A conversa segue para quem resolve", "A resposta pode ir para um atendente, registrar uma promessa de pagamento ou parar a régua de cobrança."],
          ].map(([title, text], i) => (
            <li key={title} className="flex gap-3">
              <Marker n={i + 1} className="mt-0.5" />
              <span>
                <span className="block text-sm font-semibold text-navy-900">{title}</span>
                <span className="mt-0.5 block text-[0.8125rem] leading-relaxed text-slate-600">{text}</span>
              </span>
            </li>
          ))}
        </ol>
      </div>
    </Figure>
  );
}

/** Régua de cobrança: mensagens antes e depois do vencimento, até o contato humano. */
export function CollectionCadence() {
  const steps = [
    { day: "D-3", title: "Lembrete", text: "Boleto e Pix antes do vencimento", tone: "bg-electric-600" },
    { day: "D0", title: "Vence hoje", text: "Aviso curto com o código de pagamento", tone: "bg-electric-600" },
    { day: "D+3", title: "Em atraso", text: "Mensagem cordial com a segunda via", tone: "bg-amber-500" },
    { day: "D+10", title: "Financeiro assume", text: "A conversa vai para uma pessoa da equipe", tone: "bg-navy-900" },
  ];
  return (
    <Figure caption="Exemplo de régua de cobrança. Quando o ERP registra o pagamento, a régua para e o cliente recebe a confirmação: ninguém recebe cobrança de um título já pago.">
      <ol className="relative grid gap-4 md:grid-cols-4 md:gap-3">
        <span className="absolute top-5 bottom-5 left-[19px] w-px bg-slate-300 md:top-[19px] md:right-[12%] md:bottom-auto md:left-[12%] md:h-px md:w-auto" aria-hidden="true" />
        {steps.map((s) => (
          <li key={s.day} className="relative flex items-start gap-3 md:flex-col md:items-center md:text-center">
            <span className={`relative z-10 flex size-10 shrink-0 items-center justify-center rounded-full text-[11px] font-bold text-white ring-4 ring-paper ${s.tone}`}>
              {s.day}
            </span>
            <span>
              <span className="block text-sm font-semibold text-navy-900">{s.title}</span>
              <span className="mt-0.5 block text-xs leading-snug text-slate-600">{s.text}</span>
            </span>
          </li>
        ))}
      </ol>
      <p className="mt-5 flex items-start gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2.5 text-xs leading-relaxed text-emerald-800">
        <CircleCheck className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
        Pagamento identificado no ERP em qualquer etapa: a régua é interrompida e a confirmação é enviada automaticamente.
      </p>
    </Figure>
  );
}

/** Caminho de uma mensagem automática: do evento no ERP até o cliente, e a resposta de volta. */
export function ErpToWhatsAppFlow() {
  return (
    <Figure caption="O ERP registra o evento, a automação aplica as regras e envia pela API oficial. As respostas do cliente voltam para o atendimento ou para o próprio sistema.">
      <Flow>
        <FlowNode icon={Database} tone="navy" title="ERP" text="Título vencendo, nota emitida, pedido enviado" />
        <FlowArrow label="evento" />
        <FlowNode icon={Workflow} tone="electric" title="Automação" text="Regras, horário de envio e registro (ex.: n8n)" />
        <FlowArrow />
        <FlowNode icon={Send} tone="white" title="API oficial do WhatsApp" text="Modelo aprovado com os dados do cliente" />
        <FlowArrow />
        <FlowNode icon={Smartphone} tone="green" title="Cliente" text="Recebe no WhatsApp que já usa" />
      </Flow>
      <div className="mt-4 grid gap-2 sm:grid-cols-2">
        <p className="flex items-start gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-xs leading-relaxed text-slate-600">
          <Headset className="mt-0.5 size-4 shrink-0 text-navy-600" aria-hidden="true" />
          Respostas do cliente seguem para um atendente quando precisam de uma pessoa.
        </p>
        <p className="flex items-start gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-xs leading-relaxed text-slate-600">
          <BellRing className="mt-0.5 size-4 shrink-0 text-navy-600" aria-hidden="true" />
          Cada envio fica registrado: o que foi enviado, para quem, quando e se foi entregue.
        </p>
      </div>
    </Figure>
  );
}

/** Exemplos de mensagens de status do pedido enviadas a cada etapa. */
export function OrderStatusMessages() {
  const msgs = [
    ["Pedido confirmado", "Recebemos seu pedido nº 4821 com 3 itens. Total: R$ 642,50."],
    ["Nota emitida", "Seu pedido foi faturado. A nota fiscal segue em anexo."],
    ["Saiu para entrega", "Seu pedido saiu para entrega e deve chegar hoje até as 18h."],
  ];
  return (
    <Figure kind="exemplo" caption="Avisos de status disparados a cada mudança registrada no ERP. O cliente acompanha o pedido sem precisar perguntar.">
      <div className="grid gap-3 sm:grid-cols-3">
        {msgs.map(([status, text]) => (
          <div key={status} className="rounded-xl bg-[#efeae2] p-3">
            <span className="mb-2 flex items-center gap-1.5 text-[11px] font-semibold text-navy-900">
              <WhatsAppIcon className="size-3.5 text-whatsapp-600" /> {status}
            </span>
            <div className="rounded-lg rounded-tl-none bg-white px-2.5 py-2 text-[11px] leading-snug text-slate-700 shadow-sm">
              {text}
            </div>
          </div>
        ))}
      </div>
      <p className="mt-3 flex items-center gap-1.5 text-xs text-slate-500">
        <MessageCircle className="size-3.5" aria-hidden="true" /> Todas as mensagens usam modelos da categoria utilidade.
      </p>
    </Figure>
  );
}
