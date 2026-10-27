"use client";

import Image from "next/image";
import { useState } from "react";
import { ArrowUpRight, Play } from "lucide-react";
import { videos } from "@/content/site";

// sddefault (640×480) exists for every video here; mqdefault is a 16:9 320px still for the list
const poster = (id: string) => `https://i.ytimg.com/vi/${id}/sddefault.jpg`;
const still = (id: string) => `https://i.ytimg.com/vi/${id}/mqdefault.jpg`;

export function Videos() {
  const [current, setCurrent] = useState(0);
  // The YouTube player only loads after the first click (keeps the page light)
  const [playing, setPlaying] = useState(false);
  const video = videos[current];

  return (
    <section id="video" className="section screen">
      <div className="shell">
        <div className="reveal flex flex-wrap items-end justify-between gap-[5px]">
          <h2 className="h2">Video Inspirasi</h2>
          <a
            href="https://www.youtube.com/user/anandashramindonesia"
            target="_blank"
            rel="noopener noreferrer"
            className="nudge inline-flex min-h-11 items-center gap-[5px] font-semibold text-maroon hover:underline"
          >
            Kanal YouTube <ArrowUpRight className="size-4" aria-hidden />
            <span className="sr-only"> (tab baru)</span>
          </a>
        </div>

        <div className="mt-[5px] grid gap-[5px] lg:grid-cols-[1.75fr_1fr]">
          {/* 16:9, capped so the player never outgrows a short screen (≈5rem = heading row) */}
          <div className="reveal tile relative aspect-video w-full min-w-0 max-w-[calc((var(--screen-h)-5rem)*16/9)] justify-self-center bg-ink">
            {playing ? (
              <iframe
                key={video.id}
                src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&rel=0`}
                title={video.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="absolute inset-0 size-full border-0"
              />
            ) : (
              <button
                type="button"
                onClick={() => setPlaying(true)}
                className="group absolute inset-0 size-full cursor-pointer"
                aria-label={`Putar video: ${video.title}`}
              >
                <Image
                  src={poster(video.id)}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 60vw, 100vw"
                  className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                />
                {/* Play cue sits in the corner so it never covers the thumbnail's own title */}
                <span className="absolute bottom-[5px] left-[5px] grid size-14 place-items-center rounded-full bg-ivory text-maroon shadow-lg transition-transform duration-300 group-hover:scale-110">
                  <Play className="size-6 translate-x-0.5 fill-current" aria-hidden />
                </span>
              </button>
            )}
          </div>

          {/* Swipe row on phones, grid from sm */}
          <ol className="swipe min-w-0 sm:mx-0 sm:grid sm:grid-cols-2 sm:content-start sm:px-0 lg:grid-cols-1">
            {videos.map((v, i) => {
              const on = i === current;
              return (
                <li key={v.id} className="min-w-0">
                  <button
                    type="button"
                    onClick={() => {
                      setCurrent(i);
                      setPlaying(true);
                    }}
                    aria-current={on ? "true" : undefined}
                    className={`flex w-full items-center gap-[5px] rounded-[12px] p-[5px] text-left transition-colors duration-200 ${
                      on ? "bg-sand" : "hover:bg-sand/60"
                    }`}
                  >
                    <span className={`relative aspect-video w-32 shrink-0 overflow-hidden rounded-[8px] bg-ink xl:w-36 ${on ? "ring-2 ring-maroon" : ""}`}>
                      <Image src={still(v.id)} alt="" fill sizes="144px" className="object-cover" />
                    </span>
                    <span className={`line-clamp-3 text-[0.95rem] font-semibold leading-snug ${on ? "text-maroon" : "text-ink"}`}>
                      {v.title}
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
