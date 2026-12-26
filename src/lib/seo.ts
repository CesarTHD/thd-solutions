import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

interface PageMetadataInput {
  /** Título da página. Com `absolute`, é usado sem o sufixo do template. */
  title: string;
  absolute?: boolean;
  description: string;
  /** Caminho canônico, ex.: "/integracao-de-sistemas". */
  path: string;
  /** Preenchido nos posts do blog: Open Graph do tipo "article". */
  article?: { publishedTime: string; modifiedTime?: string; tags?: string[] };
}

/** Imagem gerada por src/app/opengraph-image.tsx. */
const shareImage = { url: "/opengraph-image", width: 1200, height: 630, alt: siteConfig.name };

/**
 * Metadata completa de uma página: title, description, canonical, Open Graph e Twitter.
 * O Next substitui objetos aninhados (openGraph, twitter) em vez de mesclá-los,
 * por isso cada página precisa declarar o conjunto inteiro.
 * A imagem de compartilhamento é referenciada explicitamente, pois um openGraph
 * declarado na página descarta a imagem herdada do segmento raiz.
 */
export function buildPageMetadata({ title, absolute, description, path, article }: PageMetadataInput): Metadata {
  const fullTitle = absolute ? title : `${title} | ${siteConfig.name}`;
  const common = {
    locale: siteConfig.locale,
    url: path,
    siteName: siteConfig.name,
    title: fullTitle,
    description,
    images: [shareImage],
  };
  return {
    title: absolute ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: article
      ? {
          ...common,
          type: "article",
          publishedTime: article.publishedTime,
          modifiedTime: article.modifiedTime ?? article.publishedTime,
          authors: [siteConfig.name],
          tags: article.tags,
        }
      : { ...common, type: "website" },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [shareImage.url],
    },
  };
}
