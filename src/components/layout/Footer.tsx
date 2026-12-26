import { Mail, MapPin } from "lucide-react";
import Link from "next/link";
import { routes } from "@/config/pages";
import { footerServices, services } from "@/config/services";
import { formatWhatsAppDisplay, siteConfig } from "@/config/site";
import { TrackedLink } from "@/components/cta/TrackedLink";
import { WhatsAppCta } from "@/components/cta/WhatsAppCta";
import { Container } from "@/components/ui/Container";
import { LinkedinIcon } from "@/components/ui/LinkedinIcon";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { Logo } from "./Logo";

async function getCurrentYear() {
  "use cache";
  return new Date().getFullYear();
}

const linkClass = "text-navy-300 transition-colors hover:text-white";

const companyLinks = [
  { label: "Sobre a empresa", href: "/#sobre" },
  { label: "Projetos", href: "/#projetos" },
  { label: "O que resolvemos", href: "/#exemplos" },
  { label: "Blog", href: routes.blog },
  { label: "Política de privacidade", href: routes.privacidade },
];

/**
 * Rodapé institucional. Todos os dados vêm de src/config/site.ts;
 * campos vazios (CNPJ, e-mail, LinkedIn) simplesmente não aparecem.
 */
export async function Footer({ whatsappMessage }: { whatsappMessage?: string }) {
  const phone = formatWhatsAppDisplay();
  const { email } = siteConfig.contact;
  const { cnpj, linkedinUrl } = siteConfig.company;
  const year = await getCurrentYear();

  return (
    <footer className="border-t border-navy-800 bg-navy-950 text-navy-200">
      <Container className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_0.9fr_1fr]">
        <div className="max-w-sm">
          <Logo tone="light" />
          <p className="mt-4 text-sm leading-relaxed text-navy-300">{siteConfig.shortDescription}</p>
          <p className="mt-5 flex items-start gap-2 text-sm text-navy-200">
            <MapPin className="mt-0.5 size-4 shrink-0 text-electric-300" aria-hidden="true" />
            <span>
              {siteConfig.location.label}
              <span className="block text-navy-400">{siteConfig.location.coverage}</span>
            </span>
          </p>
        </div>

        <nav aria-labelledby="footer-servicos">
          <h2 id="footer-servicos" className="text-sm font-semibold text-white">
            Serviços
          </h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {footerServices.map((id) => {
              const s = services[id];
              return s.href ? (
                <li key={id}>
                  <TrackedLink
                    href={s.href}
                    event={id === "parceria" ? "partnership_cta_click" : "service_cta_click"}
                    position="footer"
                    buttonId={`footer_${id}`}
                    service={id}
                    className={linkClass}
                  >
                    {s.label}
                  </TrackedLink>
                </li>
              ) : null;
            })}
          </ul>
        </nav>

        <nav aria-labelledby="footer-empresa">
          <h2 id="footer-empresa" className="text-sm font-semibold text-white">
            Empresa
          </h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {companyLinks.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={linkClass}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="text-sm font-semibold text-white">Contato comercial</h2>
          <ul className="mt-4 space-y-3 text-sm">
            <li>
              <WhatsAppCta
                message={whatsappMessage}
                position="footer"
                buttonId="footer_whatsapp"
                className={`inline-flex items-center gap-2 ${linkClass}`}
              >
                <WhatsAppIcon className="size-4 shrink-0 text-whatsapp-500" />
                {phone || "WhatsApp comercial"}
              </WhatsAppCta>
            </li>
            {email ? (
              <li>
                <a href={`mailto:${email}`} className={`inline-flex items-center gap-2 break-all ${linkClass}`}>
                  <Mail className="size-4 shrink-0 text-navy-400" aria-hidden="true" />
                  {email}
                </a>
              </li>
            ) : null}
            {linkedinUrl ? (
              <li>
                <a
                  href={linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-2 ${linkClass}`}
                >
                  <LinkedinIcon className="size-4 shrink-0 text-navy-400" />
                  LinkedIn
                  <span className="sr-only"> (abre em nova aba)</span>
                </a>
              </li>
            ) : null}
          </ul>
        </div>
      </Container>
      <div className="border-t border-navy-800/80">
        <Container className="flex flex-col gap-1.5 pt-6 pb-24 text-xs text-navy-400 sm:flex-row sm:justify-between lg:pb-6">
          <span>
            © {year} {siteConfig.legalName || siteConfig.name}. Todos os direitos reservados.
          </span>
          {cnpj ? <span>CNPJ {cnpj}</span> : null}
        </Container>
      </div>
    </footer>
  );
}
