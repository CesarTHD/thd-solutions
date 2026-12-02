import type { Metadata } from "next";
import type { ServicePageContent } from "@/content/service-pages";
import { buildPageMetadata } from "@/lib/seo";
import { serviceJsonLd } from "@/lib/structured-data";
import { Differentials } from "@/components/sections/Differentials";
import { Faq } from "@/components/sections/Faq";
import { FinalCta } from "@/components/sections/FinalCta";
import { Hero } from "@/components/sections/Hero";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { InlineCta } from "@/components/sections/InlineCta";
import { LeadSection } from "@/components/sections/LeadSection";
import { Pains } from "@/components/sections/Pains";
import { Partnership } from "@/components/sections/Partnership";
import { ProblemSolution } from "@/components/sections/ProblemSolution";
import { Projects } from "@/components/sections/Projects";
import { Solutions } from "@/components/sections/Solutions";
import { Technologies } from "@/components/sections/Technologies";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { JsonLd } from "./JsonLd";
import { StickyContact } from "./StickyContact";

export function servicePageMetadata(page: ServicePageContent): Metadata {
  return {
    ...buildPageMetadata({ title: page.metadata.title, description: page.metadata.description, path: page.path }),
    keywords: page.metadata.keywords,
  };
}

/**
 * Página de destino de anúncios: mesma identidade visual da página inicial,
 * com conteúdo e mensagens de WhatsApp focados em uma intenção de pesquisa.
 * Ordem: problema → contato → solução → exemplos → prova → diferenciais → processo → contato.
 */
export function ServiceLandingPage({ page }: { page: ServicePageContent }) {
  const event = page.ctaEvent ?? "whatsapp_click";
  const service = page.service;
  const cta = { service, event } as const;

  return (
    <>
      <Header nav={page.nav} whatsappMessage={page.whatsappMessage} {...cta} />
      <main id="conteudo" className="flex-1">
        <Hero content={page.hero} {...cta} />
        <Pains content={page.pains} />
        <InlineCta content={page.midCta} position="meio_pagina" {...cta} />
        {page.partnership ? (
          <Partnership content={page.partnership} whatsappMessage={page.whatsappMessage} id="solucoes" layout="detailed" />
        ) : null}
        {page.solutions ? <Solutions content={page.solutions} service={service} /> : null}
        <ProblemSolution content={page.examples} {...cta} />
        {page.projects ? (
          <Projects
            content={page.projects}
            event={event === "partnership_cta_click" ? "partnership_cta_click" : "service_cta_click"}
          />
        ) : null}
        <Differentials content={page.differentials} />
        <HowItWorks content={page.process} />
        {page.showTechnologies ? <Technologies /> : null}
        <LeadSection content={page.lead} event={event} />
        <Faq content={page.faq} />
        <FinalCta content={page.finalCta} {...cta} />
      </main>
      <Footer whatsappMessage={page.whatsappMessage} />
      <StickyContact whatsappMessage={page.whatsappMessage} {...cta} />
      <JsonLd data={serviceJsonLd({ name: page.serviceName, description: page.metadata.description, path: page.path })} />
    </>
  );
}
