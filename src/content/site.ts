import articlesBody from "./articles.json";

export const site = {
  name: "Anand Krishna Centre",
  short: "AKC Singaraja",
  place: "Singaraja · Bali",
  tagline: "One Earth, One Sky, One Humankind",
  descriptor: "Centre for Wellbeing & Self Empowerment",
  url: "https://www.akcsingaraja.org",
  address: {
    line1: "Jl. Kibarak Panji, Banjar Dinas Kembang Sari",
    line2: "Panji, Sukasada, Buleleng 81161",
    maps: "https://www.google.com/maps/search/?api=1&query=Anand+Krishna+Centre+Singaraja+Panji+Sukasada+Buleleng",
    embed:
      "https://www.google.com/maps?q=Anand+Krishna+Centre+Singaraja,+Jl.+Kibarak+Panji,+Panji,+Sukasada,+Buleleng&output=embed",
  },
  registration: "23/PHDI Bll/01/2019",
};

export type Contact = { name: string; display: string; intl: string };

export const contacts: Contact[] = [
  { name: "Ketut Suartika", display: "0819 3298 7839", intl: "6281932987839" },
  { name: "Trijesi", display: "0877 6262 5327", intl: "6287762625327" },
  { name: "Sekretariat", display: "0812 3648 629", intl: "628123648629" },
];

export const whatsapp = (intl: string, text = "Om Swastyastu, saya ingin mendaftar program di AKC Singaraja.") =>
  `https://wa.me/${intl}?text=${encodeURIComponent(text)}`;

export const nav = [
  { id: "program", label: "Program" },
  { id: "tentang", label: "Tentang" },
  { id: "pendiri", label: "Pendiri" },
  { id: "video", label: "Video" },
  { id: "berita", label: "Berita" },
  { id: "galeri", label: "Galeri" },
  { id: "kontak", label: "Kontak" },
];

export type Program = {
  title: string;
  subtitle: string;
  summary: string;
  day: string;
  time: string;
  image: string;
};

export const programs: Program[] = [
  {
    title: "Meditasi Pemberdayaan Diri",
    subtitle: "Ananda's Neo Self Empowerment",
    summary: "Mengubah stres menjadi kesejahteraan dan kebahagiaan sejati.",
    day: "Senin",
    time: "19.00 – 20.30",
    image: "/images/gallery/meditasi-4.webp",
  },
  {
    title: "AIM Yoga",
    subtitle: "Ananda's Integral Meditative Yoga",
    summary: "Gerakan sederhana untuk menyeimbangkan body, mind & soul.",
    day: "Minggu",
    time: "19.00 – 20.30",
    image: "/images/gallery/yoga-14.webp",
  },
  {
    title: "Study Class & Bhajan",
    subtitle: "Pendalaman Sastra Suci & Kidung Suci",
    summary: "Membawa meditasi dan spiritualitas ke kehidupan sehari-hari.",
    day: "Rabu",
    time: "19.00 – 20.30",
    image: "/images/gallery/study-1.webp",
  },
  {
    title: "Healing Service",
    subtitle: "Ananda Divya Aushadh",
    summary: "Relaksasi untuk sakit kepala, insomnia, stres dan rasa cemas.",
    day: "Sabtu",
    time: "17.00 – 19.00",
    image: "/images/gallery/meditasi-1-1.webp",
  },
];

export const facts = [
  { title: "Terdaftar PHDI", text: `Tanda Daftar Lembaga Hindu No. ${site.registration}` },
  { title: "Inklusif", text: "Komunitas pembaca karya Anand Krishna, keanggotaan tidak mengikat." },
  { title: "Anand Ashram", text: "Bernaung di bawah Yayasan Anand Ashram, berafiliasi dengan PBB." },
];

export const founderStats = [
  { value: "170+", label: "Judul buku" },
  { value: "1,5 jt+", label: "Eksemplar" },
  { value: "1991", label: "Ashram berdiri" },
];

export const videos = [
  { id: "FPVydK4afxk", title: "Apa itu Meditasi?" },
  { id: "bzhFq_6BBwQ", title: "Sembuh dari Kanker, Insomnia & Kecanduan dengan Meditasi NSE" },
  { id: "SsWYKg9hslg", title: "Belajar dari Sejarah dan Budaya Champa-Vietnam" },
  { id: "i2ewk_JTp1k", title: "Kenapa Harus Beralih ke Diet Vegetarian/Vegan?" },
];

export type Article = {
  slug: string;
  title: string;
  date: string;
  iso: string;
  category: "Berita" | "Blog";
  image: string;
  body: { type: "h" | "p"; text: string }[];
};

const body = articlesBody as Record<string, Article["body"]>;

export const articles: Article[] = [
  {
    slug: "anand-krishna-centre-akc-singaraja-mengadakan-bhakti-sosial-penanaman-pohon-kelapa",
    title: "Bhakti Sosial Penanaman Pohon Kelapa di Kembang Sari",
    date: "24 Februari 2020",
    iso: "2020-02-24",
    category: "Berita",
    image: "/images/news/pohon-kelapa.webp",
  },
  {
    slug: "distribution-of-dharma-literature-bersama-akc-singaraja-bali",
    title: "Distribution of Dharma Literature bersama AKC Singaraja",
    date: "24 Maret 2019",
    iso: "2019-03-24",
    category: "Blog",
    image: "/images/news/dharma-literature.webp",
  },
  {
    slug: "telah-hadir-tempat-belajar-meditasi-di-singaraja-bali",
    title: "Telah Hadir Tempat Belajar Meditasi di Singaraja, Bali",
    date: "12 Februari 2019",
    iso: "2019-02-12",
    category: "Berita",
    image: "/images/news/opening.webp",
  },
  {
    slug: "anand-krishna-sembuh-dari-kanker-darah-lewat-meditasi",
    title: "Anand Krishna Sembuh dari Kanker Darah lewat Meditasi",
    date: "1 Februari 2019",
    iso: "2019-02-01",
    category: "Blog",
    image: "/images/news/kanker-darah.webp",
  },
].map((a) => ({ ...a, category: a.category as Article["category"], body: body[a.slug] ?? [] }));

export const galleryCategories = ["Semua", "Meditasi", "Yoga", "Study Class", "Kegiatan"] as const;
export type GalleryCategory = (typeof galleryCategories)[number];

export const gallery: { src: string; alt: string; category: Exclude<GalleryCategory, "Semua"> }[] = [
  { src: "/images/gallery/yoga-4.webp", alt: "Kelas AIM Yoga di AKC Singaraja", category: "Yoga" },
  { src: "/images/gallery/meditasi-2.webp", alt: "Peserta meditasi duduk bersama", category: "Meditasi" },
  { src: "/images/gallery/opening-13.webp", alt: "Peresmian AKC Singaraja bersama warga", category: "Kegiatan" },
  { src: "/images/gallery/study-1.webp", alt: "Study class dan bhajan", category: "Study Class" },
  { src: "/images/gallery/yoga-10.webp", alt: "Gerakan yoga peregangan", category: "Yoga" },
  { src: "/images/gallery/opening-3.webp", alt: "Penandatanganan prasasti pembukaan", category: "Kegiatan" },
  { src: "/images/gallery/meditasi-1-1.webp", alt: "Meditasi di ruang latihan", category: "Meditasi" },
  { src: "/images/gallery/yoga-14.webp", alt: "Latihan yoga bersama", category: "Yoga" },
  { src: "/images/gallery/opening-10.webp", alt: "Tamu undangan peresmian", category: "Kegiatan" },
  { src: "/images/gallery/study-2.webp", alt: "Peserta study class", category: "Study Class" },
  { src: "/images/gallery/opening-4.webp", alt: "Suasana pembukaan centre", category: "Kegiatan" },
  { src: "/images/gallery/yoga-8.webp", alt: "Latihan pernapasan yoga", category: "Yoga" },
  { src: "/images/gallery/meditasi-4.webp", alt: "Meditasi kelompok", category: "Meditasi" },
  { src: "/images/gallery/opening-1.webp", alt: "Peresmian oleh pejabat Buleleng", category: "Kegiatan" },
  { src: "/images/gallery/yoga-9.webp", alt: "Kelas yoga sore", category: "Yoga" },
  { src: "/images/gallery/opening-2.webp", alt: "Penandatanganan prasasti", category: "Kegiatan" },
];


export const utilityLinks = [
  { label: "Anand Ashram", href: "https://www.anandashram.or.id/" },
  { label: "Toko Buku", href: "https://www.booksindonesia.com/" },
  { label: "Bhagavad Gita Online", href: "https://bhagavadgita.or.id/" },
  { label: "Aplikasi Bhagavad Gita", href: "https://www.anandashram.or.id/download-intisari-bhagavad-gita-di-playstore" },
  { label: "Vegetarian", href: "https://www.anandashram.or.id/vegetarian" },
  { label: "Charter for Global Harmony", href: "https://www.charterforglobalharmony.org/" },
  { label: "Bali Meditators' Festival", href: "https://www.balimeditates.com/" },
  { label: "YouTube Anand Krishna", href: "https://www.youtube.com/user/Anandkrishnaindo" },
  { label: "YouTube Anand Ashram", href: "https://www.youtube.com/user/anandashramindonesia" },
];
