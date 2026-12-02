import type { Metadata } from "next";
import { routes } from "@/config/pages";
import { siteConfig } from "@/config/site";
import {
  faq,
  finalCta,
  hero,
  howItWorks,
  leadForm,
  partnership,
  problemSolution,
  projects,
  solutions,
} from "@/content/landing";
import { buildPageMetadata } from "@/lib/seo";
import { organizationJsonLd } from "@/lib/structured-data";
import { DEFAULT_WHATSAPP_MESSAGE, partnershipMessage } from "@/lib/whatsapp";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { JsonLd } from "@/components/layout/JsonLd";
import { StickyContact } from "@/components/layout/StickyContact";
import { About } from "@/components/sections/About";
import { Faq } from "@/components/sections/Faq";
import { FinalCta } from "@/components/sections/FinalCta";
import { Hero } from "@/components/sections/Hero";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { LeadSection } from "@/components/sections/LeadSection";
import { Partnership } from "@/components/sections/Partnership";
import { ProblemSolution } from "@/components/sections/ProblemSolution";
import { Projects } from "@/components/sections/Projects";
import { Solutions } from "@/components/sections/Solutions";

export const metadata: Metadata = buildPageMetadata({
  title: `${siteConfig.name} | ${siteConfig.seo.title}`,
  absolute: true,
  description: siteConfig.seo.description,
  path: routes.home,
});

export default function Home() {
  const jsonLd = {
    ...organizationJsonLd(),
    serviceType: [
      "Integração de sistemas",
      "Desenvolvimento de software sob medida",
      "Integração com ERP e bancos de dados",
      "Desenvolvimento e integração de APIs",
      "Automação de processos empresariais",
      "Inteligência de dados",
      "Inteligência artificial aplicada",
    ],
  };

  return (
    <>
      <Header />
      <main id="conteudo" className="flex-1">
        <Hero content={hero} />
        <ProblemSolution content={problemSolution} />
        <Solutions content={solutions} />
        <Projects content={projects} />
        <About whatsappMessage={DEFAULT_WHATSAPP_MESSAGE} />
        <Partnership content={partnership} whatsappMessage={partnershipMessage} />
        <HowItWorks content={howItWorks} />
        <LeadSection content={leadForm} />
        <Faq content={faq} />
        <FinalCta content={finalCta} />
      </main>
      <Footer />
      <StickyContact />
      <JsonLd data={jsonLd} />
    </>
  );
}
