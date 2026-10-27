import Image from "next/image";
import { ArrowUpRight, Clock, Download } from "lucide-react";
import { contacts, programs, whatsapp } from "@/content/site";

export function Programs() {
  return (
    <section id="program" className="section screen">
      <div className="shell fill flex flex-col justify-center">
        <div className="reveal flex flex-wrap items-end justify-between gap-[5px]">
          <h2 className="h2">Program &amp; Jadwal</h2>
          <div className="max-w-md text-[0.95rem] text-muted">
            <p>Kelas mingguan terbuka untuk umum. Semua waktu dalam WITA.</p>
            <a
              href="/images/programs/poster.webp"
              target="_blank"
              rel="noopener noreferrer"
              className="nudge inline-flex min-h-11 items-center gap-[5px] font-semibold text-maroon underline underline-offset-4"
            >
              Unduh poster jadwal <Download className="size-4" aria-hidden />
              <span className="sr-only"> (tab baru)</span>
            </a>
          </div>
        </div>

        {/* Swipe row on phones, grid from sm; photos absorb the height the text leaves */}
        <ul className="swipe fill mt-[5px] max-h-[46rem] sm:mx-0 sm:grid sm:grid-cols-2 sm:grid-rows-[repeat(2,minmax(0,1fr))] sm:px-0 lg:grid-cols-4 lg:grid-rows-[minmax(0,1fr)]">
          {programs.map((p) => (
            <li key={p.title} className="reveal flex min-h-0 flex-col">
              <div className="tile img-zoom fill min-h-24">
                <Image
                  src={p.image}
                  alt={p.title}
                  fill
                  sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
              <div className="flex flex-col pt-[5px]">
                <span className="chip self-start">
                  <Clock className="size-3.5" aria-hidden />
                  {p.day} · {p.time}
                </span>
                <h3 className="mt-[5px] text-[1.15rem] font-semibold leading-snug text-maroon">{p.title}</h3>
                <p className="font-serif text-[0.875rem] italic text-muted">{p.subtitle}</p>
                <p className="mt-[5px] text-[0.95rem] leading-relaxed text-ink/90">{p.summary}</p>
                <a
                  href={whatsapp(contacts[2].intl, `Om Swastyastu, saya ingin mendaftar ${p.title} di AKC Singaraja.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="nudge mt-auto inline-flex min-h-11 items-center gap-[5px] self-start font-semibold text-maroon"
                >
                  Daftar <ArrowUpRight className="size-4" aria-hidden />
                  <span className="sr-only"> {p.title} via WhatsApp (tab baru)</span>
                </a>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
