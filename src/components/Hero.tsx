import Image from "next/image";
import { ArrowRight, CalendarDays, MapPin, Phone } from "lucide-react";
import { contacts, site } from "@/content/site";

// Staggered CSS entrance; the text is in the HTML from the start
const delay = (s: number) => ({ animationDelay: `${s}s` });

const info = [
  { icon: CalendarDays, label: "Jadwal", value: "Senin · Rabu · Sabtu · Minggu", href: "#program" },
  { icon: MapPin, label: "Alamat", value: "Jl. Kibarak Panji, Sukasada, Buleleng", href: site.address.maps },
  { icon: Phone, label: "Kontak", value: `${contacts[0].name} · ${contacts[0].display}`, href: `tel:+${contacts[0].intl}` },
];

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="screen">
      {/* Text keeps its height; the photo bento takes the rest of the screen */}
      <div className="shell fill grid grid-rows-[auto_minmax(0,1fr)] items-center gap-[5px] py-[5px] lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:grid-rows-[minmax(0,1fr)]">
        <div className="py-[5px]">
          <p className="rise" style={delay(0)} translate="no">
            <span className="text-[0.8125rem] font-semibold uppercase tracking-[0.12em] text-ink">Anand Krishna Centre · {site.place}</span>
          </p>
          <h1
            id="hero-title"
            style={delay(0.08)}
            className="rise mt-[5px] font-display text-[clamp(2.6rem,5.4vw,5.2rem)] font-bold leading-[1.15] text-maroon text-balance"
          >
            Meditasi &amp; Yoga di Singaraja
          </h1>
          <p style={delay(0.16)} className="rise mt-[5px] max-w-md text-[1.05rem] leading-relaxed text-ink/85">
            {site.descriptor}. Kelas mingguan terbuka untuk umum, untuk hidup sehat, sukses &amp; bahagia.
          </p>
          <div style={delay(0.24)} className="rise mt-[5px] grid grid-cols-2 gap-[5px] sm:flex">
            <a href="#program" className="btn btn-primary">
              Lihat Program <ArrowRight className="size-4" aria-hidden />
            </a>
            <a href="#kontak" className="btn btn-ghost">
              Hubungi Kami
            </a>
          </div>
        </div>

        {/* Bento of real centre photos */}
        <div
          style={delay(0.1)}
          className="rise grid h-full max-h-[40rem] grid-cols-5 grid-rows-[minmax(0,1.35fr)_minmax(0,1fr)] gap-[5px] max-lg:[@media(max-height:700px)]:grid-rows-[minmax(0,1fr)]"
        >
          <div className="tile col-span-5">
            <Image
              src="/images/brand/centre.webp"
              alt="Gedung Anand Krishna Centre Singaraja"
              fill
              preload
              sizes="(min-width: 1024px) 55vw, 100vw"
              className="object-cover"
            />
          </div>
          {/* Short phones keep only the centre photo; a second row would be too thin to read */}
          <div className="tile col-span-3 max-lg:[@media(max-height:700px)]:hidden">
            <Image
              src="/images/gallery/yoga-6.webp"
              alt="Kelas AIM Yoga"
              fill
              sizes="(min-width: 1024px) 33vw, 60vw"
              className="object-cover"
            />
          </div>
          <div className="tile col-span-2 flex flex-col items-center justify-center gap-[5px] bg-maroon p-[5px] text-center text-ivory max-lg:[@media(max-height:700px)]:hidden">
            {/* Sized by screen height too, so the tile never clips on short phones */}
            <span className="font-display text-[clamp(1.6rem,min(4vw,5svh),3.4rem)] font-bold leading-none">2019</span>
            <span className="text-[0.95rem] font-semibold leading-tight text-gold">Hadir di Singaraja</span>
            <Image
              src="/images/brand/ornament.webp"
              alt=""
              width={159}
              height={28}
              className="w-24 opacity-80 brightness-0 invert [@media(max-height:760px)]:hidden"
            />
          </div>
        </div>
      </div>

      {/* Quick facts strip */}
      <div className="border-t border-line bg-sand/60">
        <div className="shell">
          {/* One swipeable row on phones, three columns from md */}
          <ul className="swipe md:mx-0 md:grid md:grid-cols-3 md:divide-x md:divide-line md:overflow-visible md:px-0">
            {info.map(({ icon: Icon, label, value, href }) => {
              const external = href.startsWith("http");
              return (
                <li key={label} className="min-w-0">
                  <a
                    href={href}
                    {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="group flex items-center gap-[5px] py-[5px] md:px-[5px] md:first:pl-0"
                  >
                    <span className="grid size-11 shrink-0 place-items-center rounded-full border border-maroon/20 text-maroon transition-colors group-hover:bg-maroon group-hover:text-ivory">
                      <Icon className="size-5" aria-hidden />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-[0.8125rem] font-semibold uppercase tracking-[0.08em] text-maroon">{label}</span>
                      <span className="block text-sm text-ink">{value}</span>
                      {external && <span className="sr-only"> (tab baru)</span>}
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
