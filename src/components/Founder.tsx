import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { founderStats } from "@/content/site";

export function Founder() {
  return (
    <section id="pendiri" className="section screen">
      <div className="shell fill grid max-h-[46rem] grid-rows-[minmax(0,1fr)_auto] items-center gap-[5px] lg:grid-cols-12 lg:grid-rows-[minmax(0,1fr)]">
        {/* Takes the height the text leaves, but never larger than its pixels */}
        <div className="reveal tile h-full max-h-[529px] min-h-16 w-full max-w-[585px] justify-self-center lg:col-span-5">
          <Image
            src="/images/brand/founder.webp"
            alt="Bapak Anand Krishna"
            fill
            sizes="(min-width: 1024px) 40vw, 100vw"
            className="object-cover"
          />
        </div>

        <div className="reveal lg:col-span-7 lg:pl-[5px]">
          <h2 className="h2" translate="no">Anand Krishna</h2>
          <p className="mt-[5px] max-w-xl text-[1.02rem] leading-relaxed text-ink/90">
            Pendiri Yayasan Anand Ashram. Humanis spiritual dari Solo yang menginspirasi lembaga sosial dan pendidikan
            lintas iman di seluruh Nusantara.
          </p>

          <dl className="mt-[5px] grid grid-cols-3 divide-x divide-line border-y border-line">
            {founderStats.map((s) => (
              <div key={s.label} className="flex flex-col-reverse py-[5px] text-center">
                <dt className="text-[0.8125rem] font-medium text-muted">{s.label}</dt>
                <dd className="text-[clamp(1.5rem,2.6vw,2.2rem)] font-semibold leading-tight text-maroon tabular-nums">
                  {s.value}
                </dd>
              </div>
            ))}
          </dl>

          <figure className="mt-[5px] border-l-2 border-gold pl-[5px]">
            <blockquote className="font-serif text-[1.05rem] italic leading-relaxed text-ink">
              “Bila kita menginginkan kedamaian, maka kita harus mendengar apa yang dikatakan Anand Krishna.”
            </blockquote>
            <figcaption className="text-[0.95rem] font-semibold text-maroon">K.H. Abdurrahman Wahid</figcaption>
          </figure>

          <div className="mt-[5px] flex flex-wrap gap-[5px]">
            <Link href="/berita/anand-krishna-sembuh-dari-kanker-darah-lewat-meditasi" className="btn btn-primary">
              Kisah Kesembuhan Beliau <ArrowRight className="size-4" aria-hidden />
            </Link>
            <a href="https://www.booksindonesia.com/" target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
              Toko Buku <ArrowUpRight className="size-4" aria-hidden />
              <span className="sr-only"> (tab baru)</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
