import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { articles } from "@/content/site";

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: PageProps<"/berita/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const article = articles.find((a) => a.slug === slug);
  if (!article) return {};
  return {
    title: article.title,
    description: article.body.find((b) => b.type === "p")?.text.slice(0, 155),
    openGraph: { images: [article.image] },
  };
}

export default async function ArticlePage({ params }: PageProps<"/berita/[slug]">) {
  const { slug } = await params;
  const article = articles.find((a) => a.slug === slug);
  if (!article) notFound();

  const others = articles.filter((a) => a.slug !== slug).slice(0, 3);

  return (
    <article>
      <header className="shell grid gap-[5px] py-[5px] lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-6 lg:pr-[5px]">
          <Link
            href="/#berita"
            className="nudge inline-flex min-h-11 items-center gap-[5px] font-semibold text-maroon hover:underline"
          >
            <ArrowLeft className="size-4" aria-hidden /> Semua Berita
          </Link>
          <time dateTime={article.iso} className="block text-[0.875rem] font-medium text-muted">
            {article.date}
          </time>
          <h1 className="mt-[5px] font-serif text-[clamp(1.8rem,3vw,2.6rem)] font-normal italic leading-[1.2] text-maroon text-balance">
            {article.title}
          </h1>
        </div>
        <div className="tile relative aspect-[4/3] lg:col-span-6">
          <Image src={article.image} alt="" fill preload sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
        </div>
      </header>

      <div className="border-t border-line">
        <div className="shell section grid gap-[5px] lg:grid-cols-12">
          <div className="max-w-[68ch] lg:col-span-8">
            {article.body.map((b, i) =>
              b.type === "h" ? (
                <h2 key={i} className="mt-[5px] font-display text-[1.6rem] font-bold leading-tight text-maroon">
                  {b.text}
                </h2>
              ) : (
                <p key={i} className="mt-[5px] text-[1.02rem] leading-[1.85] text-ink/90">
                  {b.text}
                </p>
              ),
            )}
          </div>

          <aside className="lg:col-span-4">
            <div className="sticky top-[calc(var(--header-h)+5px)] grid gap-[5px]">
              <h2 className="font-display text-[1.5rem] font-bold text-maroon">Artikel Lainnya</h2>
              <ul className="divide-y divide-line border-y border-line">
                {others.map((o) => (
                  <li key={o.slug}>
                    <Link href={`/berita/${o.slug}`} className="group flex gap-[5px] py-[5px]">
                      <span className="relative block size-20 shrink-0 overflow-hidden rounded-[10px]">
                        <Image src={o.image} alt="" fill sizes="80px" className="object-cover" />
                      </span>
                      <span className="min-w-0">
                        <time dateTime={o.iso} className="text-[0.8125rem] text-muted">
                          {o.date}
                        </time>
                        <span className="line-clamp-3 block font-semibold leading-snug text-maroon group-hover:underline">
                          {o.title}
                        </span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
              <Link href="/#program" className="btn btn-primary">
                Ikuti Program <ArrowUpRight className="size-4" aria-hidden />
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </article>
  );
}
