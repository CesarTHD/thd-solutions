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

/** Trilha de navegação (schema.org BreadcrumbList) a partir da página inicial. */
export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Início", path: "/" }, ...items].map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${siteConfig.url}${item.path}`,
    })),
  };
}

/** Post do blog (schema.org BlogPosting), com a empresa como autora e editora. */
export function blogPostingJsonLd(input: {
  title: string;
  description: string;
  path: string;
  publishedAt: string;
  updatedAt?: string;
  keywords: string[];
}) {
  const url = `${siteConfig.url}${input.path}`;
  const organization = { "@id": `${siteConfig.url}/#organizacao`, "@type": "Organization", name: siteConfig.name, url: siteConfig.url };
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: input.title,
    description: input.description,
    url,
    mainEntityOfPage: url,
    datePublished: input.publishedAt,
    dateModified: input.updatedAt ?? input.publishedAt,
    inLanguage: "pt-BR",
    keywords: input.keywords.join(", "),
    image: `${siteConfig.url}/opengraph-image`,
    author: organization,
    publisher: { ...organization, logo: { "@type": "ImageObject", url: `${siteConfig.url}/brand/logo.png` } },
  };
}
