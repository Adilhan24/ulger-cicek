"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { categories } from "@/lib/data";

export default function Categories() {
  return (
    <section id="categories" className="section-pad bg-cream">
      <div className="container-x">
        <SectionHeading
          eyebrow="Koleksiyon"
          title="Kategorilerimizi Keşfedin"
          desc="Her an, her duygu için özenle tasarlanmış çiçek koleksiyonları."
        />

        <div className="mt-14 grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-6 lg:grid-cols-4">
          {categories.map((c, i) => (
            <motion.a
              href="#products"
              data-cursor="pointer"
              key={c.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, delay: (i % 4) * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className={`group relative overflow-hidden rounded-2xl shadow-soft ${
                i === 0 ? "col-span-2 row-span-2 md:col-span-2 md:row-span-2" : ""
              }`}
            >
              <div className={`relative w-full ${i === 0 ? "aspect-square md:aspect-auto md:h-full" : "aspect-[4/5]"}`}>
                <Image
                  src={c.image}
                  alt={c.name}
                  fill
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  sizes="(max-width: 768px) 50vw, 25vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/10 to-transparent transition-opacity duration-500 group-hover:from-moss/80" />
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <p className="font-display text-lg text-cream md:text-xl">{c.name}</p>
                  <div className="mt-1 flex items-center justify-between">
                    <span className="text-xs text-cream/70">{c.count}</span>
                    <span className="flex h-8 w-8 translate-y-2 items-center justify-center rounded-full bg-cream/90 text-ink opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                      <ArrowUpRight size={15} />
                    </span>
                  </div>
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  desc,
  center = false,
  light = false,
}: {
  eyebrow: string;
  title: string;
  desc?: string;
  center?: boolean;
  light?: boolean;
}) {
  return (
    <div className={`max-w-xl ${center ? "mx-auto text-center" : ""}`}>
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className={`eyebrow ${light ? "text-clay" : ""}`}
      >
        {eyebrow}
      </motion.p>
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1 }}
        className={`mt-3 font-display text-3xl leading-tight md:text-4xl lg:text-5xl ${
          light ? "text-cream" : "text-ink"
        }`}
      >
        {title}
      </motion.h2>
      {desc && (
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className={`mt-4 leading-relaxed ${light ? "text-cream/70" : "text-muted"}`}
        >
          {desc}
        </motion.p>
      )}
    </div>
  );
}
