import { ChevronRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { blogPostPath, routes } from "@/config/pages";
import { services } from "@/config/services";
import { blogPosts, formatPostDate, getBlogPost, getRelatedPosts } from "@/content/blog";
import { buildPageMetadata } from "@/lib/seo";
import { blogPostingJsonLd, breadcrumbJsonLd } from "@/lib/structured-data";
import { PostCard } from "@/components/blog/PostCard";
import { TrackedLink } from "@/components/cta/TrackedLink";
import { WhatsAppCta } from "@/components/cta/WhatsAppCta";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { JsonLd } from "@/components/layout/JsonLd";
import { StickyContact } from "@/components/layout/StickyContact";
import { Container } from "@/components/ui/Container";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) notFound();
  return {
    ...buildPageMetadata({
      title: post.seoTitle ?? post.title,
      description: post.description,
      path: blogPostPath(post.slug),
      article: { publishedTime: post.publishedAt, modifiedTime: post.updatedAt, tags: post.keywords },
    }),
    keywords: post.keywords,
  };
}

export default async function BlogPostPage({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) notFound();

  const { Content, cta } = post;
  const path = blogPostPath(post.slug);
  const service = services[post.service];
  const related = getRelatedPosts(post);

  return (
    <>
      <Header anchorsOnPage={false} whatsappMessage={cta.whatsappMessage} service={post.service} />
      <main id="conteudo" className="flex-1 bg-white">
        <article>
          <header className="border-b border-slate-200 bg-paper">
            <Container size="narrow" className="py-12 sm:py-16">
              <nav aria-label="Trilha de navegação">
                <ol className="flex flex-wrap items-center gap-1.5 text-sm text-slate-500">
                  <li>
                    <Link href="/" className="hover:text-navy-900">
                      Início
                    </Link>
                  </li>
                  <ChevronRight className="size-3.5" aria-hidden="true" />
                  <li>
                    <Link href={routes.blog} className="hover:text-navy-900">
                      Blog
                    </Link>
                  </li>
                </ol>
              </nav>
              <p className="eyebrow mt-8">{post.category}</p>
              <h1 className="mt-3 text-3xl leading-tight font-semibold tracking-tight sm:text-[2.625rem]">{post.title}</h1>
              <p className="mt-5 text-lg leading-relaxed text-slate-600">{post.description}</p>
              <p className="mt-6 text-sm text-slate-500">
                Publicado em <time dateTime={post.publishedAt}>{formatPostDate(post.publishedAt)}</time>
                {post.updatedAt ? (
                  <>
                    {" "}
                    · Atualizado em <time dateTime={post.updatedAt}>{formatPostDate(post.updatedAt)}</time>
                  </>
                ) : null}{" "}
                · {post.readingMinutes} min de leitura
              </p>
            </Container>
          </header>

          <Container size="narrow" className="py-12 sm:py-14">
            <div className="prose-blog">
              <Content />
            </div>
          </Container>
        </article>

        <aside aria-labelledby="post-cta" className="bg-white pb-16">
          <Container size="narrow">
            <div className="rounded-2xl bg-navy-900 p-7 text-navy-100 sm:p-10">
              <h2 id="post-cta" className="text-2xl font-semibold tracking-tight text-white">
                {cta.title}
              </h2>
              <p className="mt-3 leading-relaxed text-navy-200">{cta.text}</p>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
                <WhatsAppCta
                  message={cta.whatsappMessage}
                  position="blog_final"
                  buttonId={`blog_${post.slug}_final`}
                  service={post.service}
                  className="btn btn-whatsapp"
                >
                  <WhatsAppIcon className="size-4" />
                  {cta.label}
                </WhatsAppCta>
                {service.href ? (
                  <TrackedLink
                    href={service.href}
                    event={post.service === "parceria" ? "partnership_cta_click" : "service_cta_click"}
                    position="blog_final"
                    buttonId={`blog_${post.slug}_servico`}
                    service={post.service}
                    className="btn text-white ring-1 ring-white/25 hover:bg-white/10"
                  >
                    Conhecer o serviço de {service.label.toLowerCase()}
                  </TrackedLink>
                ) : null}
              </div>
            </div>
          </Container>
        </aside>

        {related.length > 0 ? (
          <section aria-labelledby="continue-lendo" className="border-t border-slate-200 bg-paper py-14 sm:py-16">
            <Container>
              <h2 id="continue-lendo" className="text-2xl font-semibold tracking-tight">
                Continue lendo
              </h2>
              <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {related.map((item) => (
                  <li key={item.slug}>
                    <PostCard post={item} headingLevel="h3" />
                  </li>
                ))}
              </ul>
            </Container>
          </section>
        ) : null}
      </main>
      <Footer whatsappMessage={cta.whatsappMessage} />
      <StickyContact whatsappMessage={cta.whatsappMessage} service={post.service} />
      <JsonLd
        data={[
          blogPostingJsonLd({
            title: post.title,
            description: post.description,
            path,
            publishedAt: post.publishedAt,
            updatedAt: post.updatedAt,
            keywords: post.keywords,
          }),
          breadcrumbJsonLd([
            { name: "Blog", path: routes.blog },
            { name: post.title, path },
          ]),
        ]}
      />
    </>
  );
}
