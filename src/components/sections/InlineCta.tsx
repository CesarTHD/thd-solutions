import type { InlineCtaContent } from "@/content/types";
import { WhatsAppCta } from "@/components/cta/WhatsAppCta";
import { Container } from "@/components/ui/Container";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

interface InlineCtaProps {
  content: InlineCtaContent;
  position: string;
  service?: string;
  event?: "whatsapp_click" | "partnership_cta_click";
}

/** Faixa curta de contato entre seções: aproxima a apresentação do serviço da conversa. */
export function InlineCta({ content, position, service, event = "whatsapp_click" }: InlineCtaProps) {
  return (
    <aside aria-label="Contato" className="border-y border-electric-100 bg-electric-50/60">
      <Container className="flex flex-col gap-4 py-7 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-lg font-semibold text-navy-900">{content.text}</p>
        <WhatsAppCta
          message={content.whatsappMessage}
          position={position}
          buttonId={`${position}_cta`}
          event={event}
          service={service}
          className="btn btn-whatsapp shrink-0 self-start sm:self-auto"
        >
          <WhatsAppIcon className="size-4" />
          {content.label}
        </WhatsAppCta>
      </Container>
    </aside>
  );
}
