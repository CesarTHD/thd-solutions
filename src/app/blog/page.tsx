import type { Metadata } from "next";
import { routes } from "@/config/pages";
import { siteConfig } from "@/config/site";
import { blogPosts } from "@/content/blog";
import { buildPageMetadata } from "@/lib/seo";
import { breadcrumbJsonLd } from "@/lib/structured-data";
import { PostCard } from "@/components/blog/PostCard";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { JsonLd } from "@/components/layout/JsonLd";
import { Container } from "@/components/ui/Container";

const description =
  "Artigos sobre dashboards, integração de sistemas, ERPs e automação de processos para empresas que querem ganhar tempo e decidir com dados.";

export const metadata: Metadata = buildPageMetadata({
  title: "Blog: Dashboards, Integração de Sistemas e Automação",
  description,
  path: routes.blog,
});

export default function BlogPage() {
  return (
    <>
      <Header anchorsOnPage={false} />
      <main id="conteudo" className="flex-1 bg-paper">
        <section className="border-b border-slate-200 bg-white">
          <Container className="py-14 sm:py-20">
            <p className="eyebrow">Blog da {siteConfig.name}</p>
            <h1 className="mt-3 max-w-3xl text-3xl font-semibold tracking-tight sm:text-5xl">
              Dados, integrações e automação na prática
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-slate-600">{description}</p>
          </Container>
        </section>
        <Container className="py-12 sm:py-16">
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {blogPosts.map((post) => (
              <li key={post.slug}>
                <PostCard post={post} />
              </li>
            ))}
          </ul>
        </Container>
      </main>
      <Footer />
      <JsonLd data={breadcrumbJsonLd([{ name: "Blog", path: routes.blog }])} />
    </>
  );
}
