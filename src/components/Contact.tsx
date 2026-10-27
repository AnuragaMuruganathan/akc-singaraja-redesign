import { MapPin, MessageCircle, Navigation, Phone } from "lucide-react";
import { contacts, site, whatsapp } from "@/content/site";

export function Contact() {
  return (
    <section id="kontak" className="section screen">
      {/* The map takes the height the details leave */}
      <div className="shell fill grid grid-rows-[auto_minmax(0,1fr)] gap-[5px] lg:grid-cols-12 lg:grid-rows-[minmax(0,1fr)]">
        <div className="reveal flex flex-col lg:col-span-5">
          <h2 className="h2">Kunjungi Kami</h2>
          <address className="mt-[5px] flex gap-[5px] not-italic leading-relaxed text-ink/90">
            <MapPin className="mt-1 size-5 shrink-0 text-maroon" aria-hidden />
            <span>
              {site.address.line1}
              <br />
              {site.address.line2}
            </span>
          </address>

          <ul className="mt-[5px] divide-y divide-line border-y border-line">
            {contacts.map((c) => (
              <li key={c.intl} className="flex items-center gap-[5px] py-[5px]">
                {/* The whole name + number is one call target */}
                <a href={`tel:+${c.intl}`} className="group flex min-h-11 min-w-0 flex-1 items-center gap-[5px]">
                  <span className="grid size-11 shrink-0 place-items-center rounded-full border border-maroon/25 text-maroon transition-colors group-hover:bg-maroon group-hover:text-ivory">
                    <Phone className="size-4" aria-hidden />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-semibold text-maroon">{c.name}</span>
                    <span className="block text-[0.95rem] text-ink tabular-nums">{c.display}</span>
                  </span>
                </a>
                <a
                  href={whatsapp(c.intl)}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`WhatsApp ${c.name} (tab baru)`}
                  className="grid size-11 shrink-0 place-items-center rounded-full bg-maroon text-ivory transition-colors hover:bg-maroon-deep"
                >
                  <MessageCircle className="size-4" aria-hidden />
                </a>
              </li>
            ))}
          </ul>

          <a
            href={site.address.maps}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary mt-[5px] self-start"
          >
            <Navigation className="size-4" aria-hidden /> Petunjuk Arah
            <span className="sr-only"> (tab baru)</span>
          </a>
        </div>

        <div className="reveal relative min-h-40 overflow-hidden rounded-[16px] border border-line bg-sand lg:col-span-7">
          <iframe
            src={site.address.embed}
            title="Peta lokasi Anand Krishna Centre Singaraja"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="absolute inset-0 size-full border-0"
          />
        </div>
      </div>
    </section>
  );
}
