import Image from "next/image";
import Link from "next/link";

export function Logo({ onDark = false, preload = false, onClick }: { onDark?: boolean; preload?: boolean; onClick?: () => void }) {
  return (
    <Link href="/" onClick={onClick} className="group flex items-center gap-[5px]" aria-label="Anand Krishna Centre Singaraja, beranda">
      <span
        className={`relative block size-11 shrink-0 overflow-hidden rounded-full md:size-12 ${onDark ? "ring-1 ring-gold/40" : ""}`}
      >
        {/* Emblem pre-cropped at 2× its largest display size */}
        <Image src="/images/brand/logo.webp" alt="" width={168} height={168} preload={preload} className="size-full" />
      </span>
      <span translate="no" className={`whitespace-nowrap font-display leading-none ${onDark ? "text-ivory" : "text-maroon"}`}>
        <span className="block text-[0.9rem] font-bold sm:text-[1.2rem] xl:text-[1rem] 2xl:text-[1.2rem]">Anand Krishna Centre</span>
        <span className={`mt-[5px] block text-[0.78rem] sm:text-[0.85rem] ${onDark ? "text-gold" : "text-ink/70"}`}>Singaraja Chapter</span>
      </span>
    </Link>
  );
}
