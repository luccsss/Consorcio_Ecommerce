"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { ArrowRight, ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Banner } from "@/types";

const gradients = [
  "from-primary via-primary to-[#0a3a7a]",
  "from-[#052f66] via-primary to-brand-sky",
  "from-brand-sky via-primary to-[#052f66]",
];

function reducedMotion() {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

const arrowClass =
  "absolute top-1/2 z-10 hidden size-10 -translate-y-1/2 place-items-center rounded-full bg-black/35 text-white backdrop-blur transition hover:bg-black/55 focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-none sm:grid";

export function HeroSlider({ banners }: { banners: Banner[] }) {
  const multiple = banners.length > 1;
  const [autoplay] = React.useState(() => Autoplay({ delay: 5500, stopOnInteraction: false, stopOnMouseEnter: true }));
  const [viewportRef, api] = useEmblaCarousel({ axis: "x", loop: multiple, duration: 28 }, multiple ? [autoplay] : []);
  const [index, setIndex] = React.useState(0);
  const [playing, setPlaying] = React.useState(true);

  React.useEffect(() => {
    if (!api) return;
    const onSelect = () => setIndex(api.selectedScrollSnap());
    api.on("select", onSelect);
    if (reducedMotion()) autoplay.stop();
    return () => {
      api.off("select", onSelect);
    };
  }, [api, autoplay]);

  const toggle = () => {
    if (autoplay.isPlaying()) { autoplay.stop(); setPlaying(false); } else { autoplay.play(); setPlaying(true); }
  };

  return (
    <section aria-roledescription="carrusel" aria-label="Banners destacados" className="mx-auto max-w-7xl px-4 pt-6">
      <div className="relative overflow-hidden rounded-3xl bg-secondary">
        <div ref={viewportRef} className="overflow-hidden">
          <div className="flex">
            {banners.map((b, i) => {
              const inner = b.image ? (
                <Image
                  src={b.image}
                  alt={b.alt}
                  fill
                  sizes="(min-width: 1280px) 1216px, 100vw"
                  priority={i === 0}
                  className="object-cover"
                />
              ) : (
                <div className={cn("absolute inset-0 flex flex-col justify-center bg-gradient-to-br p-6 text-white sm:p-12 md:p-16", gradients[i % gradients.length])}>
                  <div className="absolute -top-24 -right-24 size-96 rounded-full bg-white/10 blur-2xl" aria-hidden />
                  <h2 className="max-w-xl text-3xl leading-tight font-bold sm:text-5xl md:text-6xl">{b.title}</h2>
                  {b.subtitle ? <p className="mt-2 max-w-lg text-sm text-white/85 sm:mt-3 sm:text-base">{b.subtitle}</p> : null}
                  {b.cta ? (
                    <span className="mt-4 inline-flex h-10 w-fit items-center gap-2 rounded-full bg-white px-5 text-sm font-semibold text-primary sm:mt-6">
                      {b.cta} <ArrowRight className="size-4" />
                    </span>
                  ) : null}
                </div>
              );
              return (
                <div
                  key={b.id}
                  role="group"
                  aria-roledescription="diapositiva"
                  aria-label={`${i + 1} de ${banners.length}`}
                  aria-hidden={i !== index}
                  className="relative aspect-[1942/809] min-w-0 flex-[0_0_100%]"
                >
                  <Link
                    href={b.href}
                    aria-label={b.alt}
                    tabIndex={i === index ? 0 : -1}
                    className="absolute inset-0 block focus-visible:ring-4 focus-visible:ring-ring focus-visible:outline-none focus-visible:ring-inset"
                  >
                    {inner}
                  </Link>
                </div>
              );
            })}
          </div>
        </div>

        {multiple ? (
          <>
            <button type="button" aria-label="Banner anterior" onClick={() => api?.scrollPrev()} className={cn(arrowClass, "left-3")}><ChevronLeft className="size-5" /></button>
            <button type="button" aria-label="Banner siguiente" onClick={() => api?.scrollNext()} className={cn(arrowClass, "right-3")}><ChevronRight className="size-5" /></button>
          </>
        ) : null}
      </div>

      {multiple ? (
            <div className="mx-auto mt-3 flex w-fit items-center gap-3 rounded-full bg-secondary px-3 py-1.5">
              <ol className="flex items-center gap-1.5" aria-label="Elegir banner">
                {banners.map((b, i) => (
                  <li key={b.id}>
                    <button
                      type="button"
                      aria-label={`Ir al banner ${i + 1}`}
                      aria-current={i === index}
                      onClick={() => api?.scrollTo(i)}
                      className={cn("block h-2 rounded-full transition-all focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none", i === index ? "w-6 bg-primary" : "w-2 bg-primary/25 hover:bg-primary/50")}
                    />
                  </li>
                ))}
              </ol>
              <button type="button" aria-label={playing ? "Pausar rotación" : "Reanudar rotación"} onClick={toggle} className="grid size-6 place-items-center rounded-full text-primary hover:bg-primary/10 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none">
                {playing ? <Pause className="size-3.5" /> : <Play className="size-3.5" />}
              </button>
            </div>
      ) : null}
    </section>
  );
}
