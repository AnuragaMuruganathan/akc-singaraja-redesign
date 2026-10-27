import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { articles } from "@/content/site";

export function News() {
  return (
    <section id="berita" className="section screen">
      <div className="shell fill flex flex-col justify-center">
        <h2 className="reveal h2">Berita &amp; Arsip Kegiatan</h2>

        {/* Swipe row on phones, grid from sm; photos absorb the height the text leaves */}
        <ul className="swipe fill mt-[5px] max-h-[40rem] sm:mx-0 sm:grid sm:grid-cols-2 sm:grid-rows-[repeat(2,minmax(0,1fr))] sm:px-0 lg:grid-cols-4 lg:grid-rows-[minmax(0,1fr)]">
          {articles.map((a) => (
            <li key={a.slug} className="reveal flex min-h-0">
              <Link href={`/berita/${a.slug}`} className="group flex min-h-0 w-full flex-col">
                {/* Same flexible height in every card, so the text still starts on one line */}
                <div className="tile img-zoom fill min-h-24">
                  <Image
                    src={a.image}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover"
                  />
                </div>
                <time dateTime={a.iso} className="mt-[5px] text-[0.8125rem] font-medium text-muted">
                  {a.date}
                </time>
                <h3 className="line-clamp-3 text-[1.1rem] font-semibold leading-snug text-maroon group-hover:underline">
                  {a.title}
                </h3>
                <span className="nudge mt-auto inline-flex min-h-11 items-center gap-[5px] font-semibold text-ink transition-colors group-hover:text-maroon">
                  Baca <ArrowUpRight className="size-4" aria-hidden />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
