import { siteConfig } from "@/config/site";
import { services, type ServiceId } from "@/config/services";

/**
 * Mensagem genérica, usada quando a página não define uma mensagem própria.
 * As páginas de serviço passam mensagens contextualizadas pelo conteúdo
 * (prop `message` do WhatsAppCta); as mensagens por serviço ficam em
 * src/config/services.ts.
 */
export const DEFAULT_WHATSAPP_MESSAGE = `Olá! Vim pelo site da ${siteConfig.name} e gostaria de conversar com um especialista.`;

export const partnershipMessage = `Olá! Vim pelo site da ${siteConfig.name}. Tenho uma empresa de software/ERP e gostaria de conversar sobre uma parceria tecnológica.`;

/** Mensagem padrão para um CTA de solução específica. */
export function solutionMessage(title: string): string {
  return `Olá! Vim pelo site da ${siteConfig.name} e gostaria de informações sobre ${title.charAt(0).toLowerCase()}${title.slice(1)}.`;
}

/**
 * Monta a URL do WhatsApp (wa.me) com a mensagem codificada corretamente.
 * Sem número configurado, a URL abre o seletor de contatos do WhatsApp.
 */
export function buildWhatsAppUrl(message: string, phone = siteConfig.contact.whatsappNumber): string {
  const digits = phone.replace(/\D/g, "");
  const text = encodeURIComponent(message.trim());
  return digits ? `https://wa.me/${digits}?text=${text}` : `https://wa.me/?text=${text}`;
}

export function withReference(message: string, reference: string | null): string {
  return reference ? `${message}\n\nRef.: ${reference}` : message;
}

export interface LeadFormData {
  name: string;
  service?: ServiceId;
  system?: string;
  need: string;
}

/** Mensagem estruturada enviada a partir do formulário de diagnóstico. */
export function buildLeadMessage(data: LeadFormData, systemLabel = "Sistema utilizado"): string {
  const lines = [
    `Olá! Vim pelo site da ${siteConfig.name} e gostaria de solicitar um diagnóstico.`,
    "",
    `*Nome:* ${data.name.trim()}`,
  ];
  if (data.service && data.service !== "geral") lines.push(`*Assunto:* ${services[data.service].label}`);
  const system = data.system?.trim();
  if (system) lines.push(`*${systemLabel}:* ${system}`);
  lines.push("", `*Necessidade:* ${data.need.trim()}`);
  return lines.join("\n");
}
