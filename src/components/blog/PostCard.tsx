import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { blogPostPath } from "@/config/pages";
import { formatPostDate, type BlogPost } from "@/content/blog";

/** Cartão de um post na listagem e em "continue lendo". */
export function PostCard({ post, headingLevel = "h2" }: { post: BlogPost; headingLevel?: "h2" | "h3" }) {
  const Heading = headingLevel;
  return (
    <article className="group relative flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-soft transition-[box-shadow,border-color,translate] duration-200 hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-lifted">
      <p className="eyebrow">{post.category}</p>
      <Heading className="mt-3 text-lg leading-snug font-semibold tracking-tight">
        <Link href={blogPostPath(post.slug)} className="after:absolute after:inset-0 after:rounded-2xl">
          {post.title}
        </Link>
      </Heading>
      <p className="mt-3 flex-1 text-[0.9375rem] leading-relaxed text-slate-600">{post.description}</p>
      <div className="mt-5 flex items-center justify-between gap-4 text-sm text-slate-500">
        <span>
          <time dateTime={post.publishedAt}>{formatPostDate(post.publishedAt)}</time> · {post.readingMinutes} min
        </span>
        <ArrowRight
          className="size-4 text-electric-600 transition-transform duration-200 group-hover:translate-x-0.5"
          aria-hidden="true"
        />
      </div>
    </article>
  );
}
