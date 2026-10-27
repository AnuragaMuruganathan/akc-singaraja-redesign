"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { contacts, nav, whatsapp } from "@/content/site";
import { Logo } from "./Logo";

export function Header() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLElement>(null);

  // Highlight the section crossing the middle of the viewport; sections outside the nav clear it
  useEffect(() => {
    if (!isHome) return;
    const sections = Array.from(document.querySelectorAll<HTMLElement>("main > section"));
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id || null);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, [isHome]);

  useEffect(() => {
    if (!open) return;
    // Only the header stays reachable while the menu covers the page
    const behind = [document.getElementById("main"), document.querySelector("footer")].filter(
      (el): el is HTMLElement => Boolean(el),
    );
    behind.forEach((el) => (el.inert = true));
    menuRef.current?.querySelector("a")?.focus();

    const toggle = toggleRef.current;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggle?.focus({ preventScroll: true });
      }
    };
    const onResize = () => window.innerWidth >= 1280 && setOpen(false);
    document.documentElement.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      behind.forEach((el) => (el.inert = false));
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  const href = (id: string) => (isHome ? `#${id}` : `/#${id}`);
  const close = () => setOpen(false);

  // Close the menu first, then scroll, so the target is measured with the final layout
  const goTo = (id: string) => (e: React.MouseEvent) => {
    close();
    if (!isHome) return;
    e.preventDefault();
    // Two frames: let React commit the close and release the scroll lock first
    requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
        history.replaceState(null, "", `#${id}`);
      }),
    );
  };

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-ivory">
      {/* Bar + its 1px bottom border add up to exactly --header-h */}
      <div className="shell flex h-[calc(var(--header-h)-1px)] items-center justify-between gap-[5px]">
        <Logo onClick={close} preload />

        <nav aria-label="Navigasi utama" className="hidden xl:block">
          <ul className="flex items-center gap-[5px]">
            {nav.map((item) => {
              const isActive = isHome && active === item.id;
              return (
                <li key={item.id}>
                  <Link
                    href={href(item.id)}
                    aria-current={isActive ? "true" : undefined}
                    className={`relative flex min-h-11 items-center px-[5px] text-[0.95rem] font-semibold transition-colors duration-200 2xl:text-base ${
                      isActive ? "text-maroon" : "text-ink hover:text-maroon"
                    }`}
                  >
                    {item.label}
                    <span
                      aria-hidden
                      className={`absolute inset-x-[5px] bottom-1.5 h-px origin-left bg-maroon transition-transform duration-300 ${
                        isActive ? "scale-x-100" : "scale-x-0"
                      }`}
                    />
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-[5px]">
          <a
            href={whatsapp(contacts[2].intl)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary hidden sm:inline-flex"
          >
            Daftar<span className="sr-only"> via WhatsApp (tab baru)</span>
          </a>
          <button
            ref={toggleRef}
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Tutup menu" : "Buka menu"}
            className="grid size-12 place-items-center rounded-full text-maroon transition-colors hover:bg-sand xl:hidden"
          >
            {open ? <X className="size-6" aria-hidden /> : <Menu className="size-6" aria-hidden />}
          </button>
        </div>
      </div>

      {open && (
        <nav
          ref={menuRef}
          id="mobile-nav"
          aria-label="Navigasi seluler"
          className="rise absolute inset-x-0 top-full h-[calc(100dvh-var(--header-h))] overflow-y-auto overscroll-contain border-t border-line bg-ivory [animation-duration:0.3s] xl:hidden"
        >
          <ul className="shell flex flex-col py-[5px]">
            {nav.map((item) => (
              <li key={item.id} className="border-b border-line">
                <Link
                  href={href(item.id)}
                  onClick={goTo(item.id)}
                  className="flex min-h-14 items-center font-display text-[1.8rem] leading-none text-maroon"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="shell py-[5px]">
            <a
              href={whatsapp(contacts[2].intl)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={close}
              className="btn btn-primary w-full"
            >
              Daftar via WhatsApp<span className="sr-only"> (tab baru)</span>
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
