"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { trackEvent } from "@/lib/tracking/events";

interface TrackedLinkProps {
  href: string;
  /** service_cta_click → página de serviço; partnership_cta_click → página de parceria. */
  event: "service_cta_click" | "partnership_cta_click";
  position: string;
  buttonId: string;
  service?: string;
  className?: string;
  children: ReactNode;
}

/**
 * Link interno para uma página de serviço, com evento de navegação.
 * Não gera conversão (destination ≠ whatsapp).
 */
export function TrackedLink({ href, event, position, buttonId, service, className, children }: TrackedLinkProps) {
  return (
    <Link
      href={href}
      className={className}
      onClick={() =>
        trackEvent(event, {
          cta_position: position,
          button_id: buttonId,
          service,
          destination: event === "partnership_cta_click" ? "partnership_page" : "service_page",
          lead_type: event === "partnership_cta_click" ? "software_house" : undefined,
        })
      }
    >
      {children}
    </Link>
  );
}
