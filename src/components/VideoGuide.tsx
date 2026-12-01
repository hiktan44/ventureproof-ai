"use client";

import { useRef, useState } from "react";
import { useLanguage } from "@/lib/i18n";

const seconds = [0, 48, 100, 165, 212, 271, 318, 380, 449, 509, 577, 635];
const video = "https://www.youtube.com/watch?v=gVymQb6GzVM";
const embed = "https://www.youtube-nocookie.com/embed/gVymQb6GzVM?rel=0&playsinline=1";

export function VideoGuide() {
  const { t } = useLanguage();
  const player = useRef<HTMLDivElement>(null);
  const [selected, setSelected] = useState<{ start: number; revision: number } | null>(null);

  return (
    <section id="video-rehber" aria-labelledby="video-rehber-baslik"
      className="mx-auto w-[calc(100%-24px)] max-w-[1400px] scroll-mt-6 py-16 sm:w-[calc(100%-32px)]">
      <div className="mb-7 max-w-2xl">
        <h2 id="video-rehber-baslik" className="text-3xl font-black tracking-tight sm:text-4xl">{t("videoGuide.title")}</h2>
        <p className="mt-3 leading-relaxed text-ink/75">{t("videoGuide.description")}</p>
      </div>
      <div className="grid min-w-0 gap-4 min-[921px]:grid-cols-[minmax(0,1fr)_clamp(264px,21vw,296px)] min-[921px]:gap-5">
        <div className="min-w-0 overflow-hidden rounded-2xl border border-line bg-white shadow-soft">
          <div ref={player} className="relative aspect-video w-full min-h-[200px] scroll-mt-6 bg-ink">
            <iframe key={selected?.revision ?? 0}
              src={selected ? embed + "&start=" + selected.start + "&autoplay=1" : embed}
              title={t("videoGuide.title")} loading={selected ? "eager" : "lazy"}
              referrerPolicy="strict-origin-when-cross-origin"
              allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen
              className="absolute inset-0 h-full w-full border-0"
            />
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 text-sm text-ink/75">
            <span>{t("videoGuide.narration")}</span>
            <a href={selected ? video + "&t=" + selected.start + "s" : video} target="_blank" rel="noopener noreferrer"
              className="font-semibold text-moss underline underline-offset-4">
              {t("videoGuide.youtube")} <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
        <div className="flex min-w-0 flex-col overflow-hidden rounded-2xl border border-line bg-white">
          <h3 className="flex flex-wrap items-baseline justify-between gap-2 border-b border-line px-4 py-3 font-bold">
            <span id="video-bolumleri">{t("videoGuide.chapters")}</span>
            <small className="font-normal text-ink/75">{t("videoGuide.count", { count: seconds.length })}</small>
          </h3>
          <div className="min-[921px]:relative min-[921px]:min-h-0 min-[921px]:flex-1">
            <ol role="list" aria-labelledby="video-bolumleri"
              className="max-h-[248px] overflow-y-auto p-2 min-[921px]:absolute min-[921px]:inset-0 min-[921px]:max-h-none">
              {seconds.map((start, index) => (
                <li key={start}>
                  <a href={video + "&t=" + start + "s"} aria-current={selected?.start === start ? "true" : undefined}
                    className="grid grid-cols-[3.25rem_minmax(0,1fr)] items-baseline gap-2 rounded-lg px-3 py-2.5 text-sm hover:bg-mist focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-moss aria-[current=true]:bg-citrus/40 aria-[current=true]:font-semibold"
                    onClick={(event) => {
                      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
                      event.preventDefault();
                      setSelected(previous => ({ start, revision: (previous?.revision ?? 0) + 1 }));
                      player.current?.scrollIntoView({ block: "nearest" });
                    }}>
                    <span className="font-mono font-semibold text-moss">
                      {String(Math.floor(start / 60)).padStart(2, "0")}:{String(start % 60).padStart(2, "0")}
                    </span>
                    <span>{t("videoGuide.chapter." + index)}</span>
                  </a>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
