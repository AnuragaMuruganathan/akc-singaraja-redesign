import Link from "next/link";
import { nav, utilityLinks } from "@/content/site";
import { FooterHeight } from "./FooterHeight";
import { Logo } from "./Logo";
import { Year } from "./Year";

// On phones each link list is one swipeable row of pills, so the footer stays short
// enough to share a screen with the contact section; from md they are plain columns.
const row = "swipe *:basis-auto md:mx-0 md:grid md:gap-x-[5px] md:overflow-visible md:px-0";
const pill =
  "inline-flex min-h-11 items-center whitespace-nowrap rounded-full border border-ivory/20 px-4 md:border-0 md:px-0 md:whitespace-normal";

export function Footer() {
  return (
    <footer className="bg-maroon-deep text-ivory">
      <FooterHeight />
      <div className="shell py-[5px]">
        <div className="grid gap-[5px] py-[5px] md:grid-cols-[1fr_1fr_1.4fr]">
          <div>
            <Logo onDark />
            <p lang="en" className="mt-[5px] max-w-xs font-serif text-[0.95rem] italic text-ivory/75">
              One Earth, One Sky, One Humankind
            </p>
          </div>
          <nav aria-label="Navigasi footer" className="min-w-0">
            <ul className={`${row} md:grid-cols-2`}>
              {nav.map((n) => (
                <li key={n.id}>
                  <Link href={`/#${n.id}`} className={`${pill} font-semibold text-ivory/85 hover:text-gold`}>
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <ul aria-label="Jejaring Anand Ashram" className={`${row} min-w-0 md:grid-cols-2`}>
            {utilityLinks.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${pill} text-[0.9rem] text-ivory/80 hover:text-gold`}
                >
                  {l.label}
                  <span className="sr-only"> (tab baru)</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
        {/* Rule sits inside the content width, aligned with the columns above */}
        <p className="border-t border-ivory/15 py-[5px] text-[0.8125rem] text-ivory/70">
          © <Year /> Anand Krishna Centre Singaraja · Bernaung di bawah PHDI · Yayasan Anand Ashram
        </p>
      </div>
    </footer>
  );
}
