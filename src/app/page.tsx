import { Hero } from "@/components/Hero";
import { Programs } from "@/components/Programs";
import { About } from "@/components/About";
import { Founder } from "@/components/Founder";
import { Videos } from "@/components/Videos";
import { News } from "@/components/News";
import { Gallery } from "@/components/Gallery";
import { Contact } from "@/components/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <Programs />
      <About />
      <Founder />
      <Videos />
      <News />
      <Gallery />
      <Contact />
    </>
  );
}
