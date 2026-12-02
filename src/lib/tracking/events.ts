/**
 * Eventos enviados ao dataLayer (GTM) ou ao gtag (modo direto).
 *
 * Regras:
 * - Nunca enviar nome, sistema digitado, necessidade descrita ou qualquer dado pessoal.
 * - O caminho da página vai sem query string (a URL pode conter gclid).
 * - Cada interação dispara UM único evento (sem duplicidade entre eventos).
 * - Cliques repetidos no mesmo botão em curto intervalo são ignorados.
 * - Um clique no WhatsApp representa INTENÇÃO de contato, não um lead
 *   recebido nem uma venda (veja docs/TRACKING.md).
 */
import { trackingConfig, trackingMode } from "@/config/tracking";
import { getPageType } from "@/config/pages";
import { getAttribution, getCampaignOrigin, getLandingPage } from "./attribution";

export type TrackEventName =
  /** CTA genérico de contato que abre o WhatsApp (header, hero, flutuante, CTA final…). */
  | "whatsapp_click"
  /** Formulário de diagnóstico validado (abre o WhatsApp com a mensagem pronta). */
  | "diagnostic_form_submit"
  /** CTA ligado a um serviço específico: abre o WhatsApp ou leva à página do serviço. */
  | "service_cta_click"
  /** CTA de parceria para fornecedores de ERP: abre o WhatsApp ou leva à página de parceria. */
  | "partnership_cta_click"
  /** Projeto do portfólio visível na tela (engajamento, nunca conversão). */
  | "project_view";

export type LeadType = "empresa" | "software_house";

/** Para onde o clique leva. Só "whatsapp" gera conversão no Google Ads. */
export type Destination = "whatsapp" | "service_page" | "partnership_page";

export interface TrackEventParams {
  /** Posição do CTA na página (ex.: hero, header, solucoes, problemas, formulario). */
  cta_position: string;
  /** Identificação do botão ou elemento (ex.: hero_especialista, projeto_cashback). */
  button_id: string;
  /** Serviço relacionado (ver src/config/services.ts) ou id da solução/projeto. */
  service?: string;
  lead_type?: LeadType;
  destination?: Destination;
}

const DEDUPE_WINDOW_MS = 1500;
const lastFired = new Map<string, number>();

/** Nível de intenção: diferencia visualização, navegação, clique e formulário. */
function intentLevel(name: TrackEventName, destination?: Destination): string {
  if (name === "project_view") return "view";
  if (name === "diagnostic_form_submit") return "form_intent";
  return destination === "whatsapp" ? "click_intent" : "navigation";
}

/** Destino padrão de cada evento quando não informado. */
const DEFAULT_DESTINATION: Partial<Record<TrackEventName, Destination>> = {
  whatsapp_click: "whatsapp",
  diagnostic_form_submit: "whatsapp",
  service_cta_click: "whatsapp",
  partnership_cta_click: "whatsapp",
};

/** Parâmetros opcionais: limpos no dataLayer antes de cada evento para não herdar valores. */
const RESETTABLE_KEYS = [
  "service",
  "solution_category",
  "lead_type",
  "destination",
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
  "utm_term",
] as const;

export function trackEvent(name: TrackEventName, params: TrackEventParams): void {
  if (typeof window === "undefined") return;

  const key = `${name}:${params.button_id}`;
  const now = Date.now();
  const previous = lastFired.get(key);
  if (previous && now - previous < DEDUPE_WINDOW_MS) return;
  lastFired.set(key, now);

  const destination = params.destination ?? DEFAULT_DESTINATION[name];
  const pagePath = window.location.pathname;
  const attribution = getAttribution();
  const payload: Record<string, string | boolean | undefined> = {
    page_path: pagePath,
    page_type: getPageType(pagePath),
    cta_position: params.cta_position,
    button_id: params.button_id,
    service: params.service,
    lead_type: params.lead_type,
    destination,
    intent_level: intentLevel(name, destination),
    campaign_origin: getCampaignOrigin(attribution),
    landing_page: getLandingPage(),
    utm_source: attribution.utm_source,
    utm_medium: attribution.utm_medium,
    utm_campaign: attribution.utm_campaign,
    utm_content: attribution.utm_content,
    utm_term: attribution.utm_term,
    has_gclid: Boolean(attribution.gclid),
    has_gbraid: Boolean(attribution.gbraid),
    has_wbraid: Boolean(attribution.wbraid),
    /** @deprecated Apelidos mantidos para variáveis já criadas no GTM. Use cta_position e service. */
    button_location: params.cta_position,
    section: params.cta_position,
    solution_category: params.service,
  };
  for (const k of Object.keys(payload)) {
    if (payload[k] === undefined) delete payload[k];
  }

  window.dataLayer = window.dataLayer || [];

  if (trackingMode === "gtag" && typeof window.gtag === "function") {
    window.gtag("event", name, payload);
  } else {
    // Modo GTM (ou sem rastreamento configurado): evento puro no dataLayer.
    window.dataLayer.push(Object.fromEntries(RESETTABLE_KEYS.map((k) => [k, undefined])));
    window.dataLayer.push({ event: name, ...payload });
  }

  if (destination === "whatsapp") sendAdsConversion(name);
}

/**
 * Conversões do Google Ads, enviadas em qualquer modo (GTM ou direto),
 * somente para interações que abrem o WhatsApp:
 * - Envio do formulário → conversão própria, se houver rótulo; senão, "Contato".
 * - Demais cliques para o WhatsApp → conversão "Contato".
 * Links internos e visualizações nunca são conversões.
 * Uma interação gera no máximo uma conversão (o formulário não dispara whatsapp_click).
 */
function sendAdsConversion(name: TrackEventName): void {
  const { adsId, adsLeadLabel, adsWhatsAppLabel, adsConversionValue, adsCurrency } = trackingConfig;
  if (!adsId || typeof window.gtag !== "function" || name === "project_view") return;
  const label = name === "diagnostic_form_submit" ? adsLeadLabel || adsWhatsAppLabel : adsWhatsAppLabel;
  if (!label) return;
  window.gtag("event", "conversion", {
    send_to: `${adsId}/${label}`,
    value: adsConversionValue,
    currency: adsCurrency,
  });
}
