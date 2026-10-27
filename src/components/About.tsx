import Image from "next/image";
import { facts } from "@/content/site";

export function About() {
  return (
    <section id="tentang" className="section screen">
      {/* The photo takes the height the text and motto leave; my-auto keeps the motto at the bottom */}
      <div className="shell fill my-auto grid max-h-[46rem] grid-rows-[minmax(0,1fr)_auto] items-center gap-[5px] lg:grid-cols-12 lg:grid-rows-[minmax(0,1fr)]">
        <div className="reveal tile img-zoom h-full min-h-24 lg:col-span-5">
          <Image
            src="/images/gallery/meditasi-3.webp"
            alt="Ruang meditasi AKC Singaraja"
            fill
            sizes="(min-width: 1024px) 40vw, 100vw"
            className="object-cover"
          />
        </div>

        <div className="reveal lg:col-span-7 lg:pl-[5px]">
          <h2 className="h2">AKC Singaraja</h2>
          <p className="mt-[5px] max-w-xl text-[1.02rem] leading-relaxed text-ink/90">
            Pusat pelatihan yoga dan meditasi di Panji, Buleleng, untuk mewujudkan visi{" "}
            <span className="font-serif italic text-maroon">Satu Bumi, Satu Langit, Satu Kemanusiaan.</span>
          </p>

          {/* Swipe row on phones so the three facts take one line of height */}
          <ul className="swipe mt-[5px] border-t border-line pt-[5px] sm:mx-0 sm:grid sm:grid-cols-3 sm:px-0">
            {facts.map((f) => (
              <li key={f.title} className="min-w-0">
                <h3 className="text-[1rem] font-semibold text-maroon">{f.title}</h3>
                <p className="text-[0.9rem] leading-relaxed text-muted">{f.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Motto */}
      <figure className="reveal shell mt-[5px] shrink-0 border-t border-line pt-[5px] text-center">
        <blockquote className="mx-auto max-w-4xl font-serif text-[clamp(1.3rem,2.4vw,2rem)] italic leading-snug text-maroon text-balance">
          “Layanilah Tuhan dengan Melayani Kemanusiaan dan Masyarakat”
        </blockquote>
        <figcaption lang="en" className="mt-[5px] text-[0.95rem] font-medium text-muted">
          Serve the Almighty by Serving Humanity &amp; Society
        </figcaption>
      </figure>
    </section>
  );
}
