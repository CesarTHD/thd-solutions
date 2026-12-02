import { siteConfig } from "@/config/site";

/** Organização (schema.org ProfessionalService). Campos vazios são omitidos. */
export function organizationJsonLd(description: string = siteConfig.seo.description) {
  const { whatsappNumber, email } = siteConfig.contact;
  const { cnpj, linkedinUrl } = siteConfig.company;
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${siteConfig.url}/#organizacao`,
    name: siteConfig.name,
    ...(siteConfig.legalName ? { legalName: siteConfig.legalName } : {}),
    description,
    url: siteConfig.url,
    logo: `${siteConfig.url}/brand/logo.png`,
    image: `${siteConfig.url}/opengraph-image`,
    address: {
      "@type": "PostalAddress",
      addressLocality: siteConfig.location.city,
      addressRegion: siteConfig.location.region,
      addressCountry: siteConfig.location.country,
    },
    areaServed: { "@type": "Country", name: "Brasil" },
    ...(cnpj ? { taxID: cnpj } : {}),
    ...(email ? { email } : {}),
    ...(whatsappNumber ? { telephone: `+${whatsappNumber}` } : {}),
    ...(linkedinUrl ? { sameAs: [linkedinUrl] } : {}),
  };
}

/** Serviço de uma página de destino, vinculado à organização. */
export function serviceJsonLd(input: { name: string; description: string; path: string }) {
  const url = `${siteConfig.url}${input.path}`;
  return [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: input.name,
      description: input.description,
      url,
      areaServed: { "@type": "Country", name: "Brasil" },
      provider: organizationJsonLd(),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Início", item: `${siteConfig.url}/` },
        { "@type": "ListItem", position: 2, name: input.name, item: url },
      ],
    },
  ];
}
