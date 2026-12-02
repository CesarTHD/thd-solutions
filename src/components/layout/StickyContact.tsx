"use client";

import { useEffect, useState } from "react";
import { WhatsAppCta } from "@/components/cta/WhatsAppCta";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { DEFAULT_WHATSAPP_MESSAGE } from "@/lib/whatsapp";

interface StickyContactProps {
  whatsappMessage?: string;
  service?: string;
  event?: "whatsapp_click" | "partnership_cta_click";
  label?: string;
}

/** Distância rolada (px) a partir da qual a barra aparece no celular: depois do hero. */
const SHOW_AFTER = 520;

/**
 * Contato sempre ao alcance:
 * - Desktop: botão flutuante do WhatsApp.
 * - Celular: barra fixa no rodapé da tela, exibida depois que o hero sai de vista
 *   (o hero já tem o CTA principal). Sem pop-up e sem bloquear o conteúdo.
 */
export function StickyContact({
  whatsappMessage = DEFAULT_WHATSAPP_MESSAGE,
  service,
  event = "whatsapp_click",
  label = "Conversar pelo WhatsApp",
}: StickyContactProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      setVisible(window.scrollY > SHOW_AFTER);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <>
      <WhatsAppCta
        message={whatsappMessage}
        position="botao_flutuante"
        buttonId="floating_whatsapp"
        event={event}
        service={service}
        aria-label={label}
        className="fixed right-6 bottom-6 z-40 hidden size-13 items-center justify-center rounded-full bg-whatsapp-600 text-white shadow-[0_8px_24px_-6px_rgba(17,107,51,0.55)] transition-[scale,background-color] duration-200 ease-out hover:scale-105 hover:bg-whatsapp-700 active:scale-95 lg:inline-flex"
      >
        <WhatsAppIcon className="size-6" />
      </WhatsAppCta>

      <div
        className={`fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white/95 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur-md transition-transform duration-300 ease-out lg:hidden ${
          visible ? "translate-y-0" : "pointer-events-none translate-y-full"
        }`}
        aria-hidden={!visible}
        inert={!visible}
      >
        <WhatsAppCta
          message={whatsappMessage}
          position="barra_mobile"
          buttonId="mobile_bar_whatsapp"
          event={event}
          service={service}
          className="btn btn-whatsapp w-full"
        >
          <WhatsAppIcon className="size-5" />
          {label}
        </WhatsAppCta>
      </div>
    </>
  );
}
