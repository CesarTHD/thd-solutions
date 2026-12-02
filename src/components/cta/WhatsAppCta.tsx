"use client";

import type { MouseEvent, ReactNode } from "react";
import { trackingConfig } from "@/config/tracking";
import { getAttributionReference } from "@/lib/tracking/attribution";
import { trackEvent, type LeadType, type TrackEventName } from "@/lib/tracking/events";
import { buildWhatsAppUrl, DEFAULT_WHATSAPP_MESSAGE, withReference } from "@/lib/whatsapp";

export interface WhatsAppCtaProps {
  /** Mensagem inicial (contextualizada pela página ou pelo serviço). */
  message?: string;
  /** Posição do CTA na página (cta_position). */
  position: string;
  buttonId: string;
  event?: Extract<TrackEventName, "whatsapp_click" | "service_cta_click" | "partnership_cta_click">;
  /** Serviço relacionado (parâmetro `service`). */
  service?: string;
  leadType?: LeadType;
  className?: string;
  children: ReactNode;
  "aria-label"?: string;
}

/**
 * Link para o WhatsApp comercial com mensagem inicial.
 * Funciona sem JavaScript (href estático); com JS, registra UM evento por clique.
 */
export function WhatsAppCta({
  message = DEFAULT_WHATSAPP_MESSAGE,
  position,
  buttonId,
  event = "whatsapp_click",
  service,
  leadType,
  className = "btn btn-whatsapp",
  children,
  ...rest
}: WhatsAppCtaProps) {
  const href = buildWhatsAppUrl(message);

  function handleClick(e: MouseEvent<HTMLAnchorElement>) {
    if (trackingConfig.whatsappIncludeAttribution) {
      e.currentTarget.href = buildWhatsAppUrl(withReference(message, getAttributionReference()));
    }
    trackEvent(event, {
      cta_position: position,
      button_id: buttonId,
      service,
      destination: "whatsapp",
      lead_type: leadType ?? (event === "partnership_cta_click" ? "software_house" : undefined),
    });
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={handleClick}
      className={className}
      aria-label={rest["aria-label"]}
    >
      {children}
    </a>
  );
}
