"use client";

import Image from "next/image";
import { Star, Quote } from "lucide-react";
import { testimonials } from "@/lib/data";
import { SectionHeading } from "./Categories";

export default function Testimonials() {
  const loop = [...testimonials, ...testimonials];

  return (
    <section className="section-pad overflow-hidden bg-blush/40">
      <div className="container-x">
        <SectionHeading
          eyebrow="Yorumlar"
          title="Müşterilerimiz Ne Diyor?"
          center
        />
      </div>

      <div className="group relative mt-14 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
        <div className="flex w-max animate-marquee gap-6 group-hover:[animation-play-state:paused]">
          {loop.map((t, i) => (
            <div
              key={i}
              className="glass w-[320px] shrink-0 rounded-2xl p-7 shadow-soft md:w-[380px]"
            >
              <Quote className="text-clay" size={26} />
              <p className="mt-4 text-sm leading-relaxed text-ink/80">
                {t.text}
              </p>
              <div className="mt-5 flex items-center gap-3">
                <div className="relative h-11 w-11 overflow-hidden rounded-full">
                  <Image src={t.avatar} alt={t.name} fill className="object-cover" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-ink">{t.name}</p>
                  <p className="text-xs text-muted">{t.role}</p>
                </div>
                <div className="ml-auto flex gap-0.5">
                  {Array.from({ length: 5 }).map((_, s) => (
                    <Star key={s} size={12} className="fill-clay text-clay" />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
