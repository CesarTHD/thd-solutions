import { MapPin, Search } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

/**
 * Ilustração de um site de negócio local (desktop + celular), em HTML/CSS.
 * Blocos neutros no lugar de textos para não sugerir um cliente real.
 */
export function WebsiteVisual() {
  return (
    <figure className="relative mx-auto w-full max-w-[540px] pb-6">
      <figcaption className="sr-only">
        Ilustração: um site de negócio local exibido no computador e no celular, com resultado de busca no Google e
        botão de contato pelo WhatsApp.
      </figcaption>

      <div aria-hidden="true" className="relative">
        {/* Busca */}
        <div className="mb-4 ml-auto flex w-[78%] items-center gap-2.5 rounded-full border border-slate-200 bg-white px-4 py-2.5 shadow-soft">
          <Search className="size-4 text-slate-400" />
          <span className="block h-2 w-2/5 rounded-full bg-slate-200" />
          <span className="ml-auto rounded-full bg-electric-50 px-2 py-0.5 text-[10px] font-medium text-electric-700">
            perto de mim
          </span>
        </div>

        {/* Desktop */}
        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-lifted">
          <div className="flex items-center gap-1.5 border-b border-slate-200 bg-slate-50 px-4 py-2.5">
            <span className="size-2.5 rounded-full bg-slate-300" />
            <span className="size-2.5 rounded-full bg-slate-300" />
            <span className="size-2.5 rounded-full bg-slate-300" />
            <span className="mx-auto h-4 w-1/3 rounded-md bg-white ring-1 ring-slate-200" />
          </div>
          <div className="grid grid-cols-[1.2fr_1fr] gap-5 p-5 sm:p-6">
            <div>
              <span className="block h-2 w-16 rounded-full bg-electric-200" />
              <span className="mt-3 block h-3.5 w-11/12 rounded bg-navy-900" />
              <span className="mt-2 block h-3.5 w-3/4 rounded bg-navy-900" />
              <span className="mt-4 block h-2 w-full rounded-full bg-slate-200" />
              <span className="mt-1.5 block h-2 w-5/6 rounded-full bg-slate-200" />
              <span className="mt-5 inline-flex items-center gap-1.5 rounded-md bg-whatsapp-600 px-2.5 py-1.5 text-[10px] font-semibold text-white">
                <WhatsAppIcon className="size-3" /> Agendar pelo WhatsApp
              </span>
            </div>
            <div className="rounded-lg bg-[linear-gradient(135deg,#e3e9f3,#f2f5fa)] ring-1 ring-slate-200" />
          </div>
          <div className="grid grid-cols-3 gap-3 border-t border-slate-100 px-5 py-4 sm:px-6">
            {["Serviços", "Horários", "Localização"].map((l) => (
              <div key={l} className="rounded-lg border border-slate-200 p-2.5">
                <span className="block text-[10px] font-medium text-navy-800">{l}</span>
                <span className="mt-1.5 block h-1.5 w-4/5 rounded-full bg-slate-200" />
              </div>
            ))}
          </div>
        </div>

        {/* Celular */}
        <div className="absolute -bottom-6 -left-2 w-[34%] min-w-[128px] rounded-[1.4rem] border-[5px] border-navy-900 bg-white shadow-[0_18px_40px_-14px_rgba(9,19,39,0.55)] sm:-left-6">
          <div className="space-y-2 p-2.5">
            <span className="mx-auto block h-1 w-8 rounded-full bg-slate-200" />
            <span className="block h-2.5 w-4/5 rounded bg-navy-900" />
            <span className="block h-1.5 w-full rounded-full bg-slate-200" />
            <span className="flex items-center gap-1 text-[9px] text-slate-500">
              <MapPin className="size-2.5" /> <span className="block h-1.5 w-3/5 rounded-full bg-slate-200" />
            </span>
            <span className="block h-1.5 w-2/3 rounded-full bg-slate-200" />
            <span className="flex items-center justify-center gap-1 rounded-md bg-whatsapp-600 py-1.5 text-[9px] font-semibold text-white">
              <WhatsAppIcon className="size-2.5" /> WhatsApp
            </span>
          </div>
        </div>
      </div>
    </figure>
  );
}
