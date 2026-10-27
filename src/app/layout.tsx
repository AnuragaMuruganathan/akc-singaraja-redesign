import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Merriweather, Montserrat } from "next/font/google";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { site } from "@/content/site";
import "./globals.css";

// Aniron: the lettering of the AKC logo and the centre's signage (page and section titles only)
const aniron = localFont({
  variable: "--font-aniron",
  display: "swap",
  src: [
    { path: "../fonts/aniron-regular.woff2", weight: "400", style: "normal" },
    { path: "../fonts/aniron-bold.woff2", weight: "700", style: "normal" },
  ],
});

// Merriweather: the logo tagline (only used in italic)
const merriweather = Merriweather({
  variable: "--font-merriweather",
  subsets: ["latin"],
  weight: ["400"],
  style: ["italic"],
});

// Montserrat: the logo's "Est. 1991"; also all interface text
const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Anand Krishna Centre Singaraja · Meditasi & Yoga di Bali",
    template: "%s · AKC Singaraja",
  },
  description:
    "Pusat pelatihan meditasi dan yoga di Panji, Singaraja, Bali. Meditasi Pemberdayaan Diri, AIM Yoga, Study Class & Bhajan, dan Healing Service.",
  openGraph: {
    title: "Anand Krishna Centre Singaraja",
    description: site.tagline,
    locale: "id_ID",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#fbf7f1",
  colorScheme: "light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="id" className={`${aniron.variable} ${merriweather.variable} ${montserrat.variable}`}>
      <body className="min-h-dvh overflow-x-clip">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-maroon focus:px-4 focus:py-2 focus:text-ivory"
        >
          Lewati ke konten
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
