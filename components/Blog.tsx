"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Clock, ArrowRight } from "lucide-react";
import { blogPosts } from "@/lib/data";
import { SectionHeading } from "./Categories";

export default function Blog() {
  return (
    <section id="blog" className="section-pad bg-blush/30">
      <div className="container-x">
        <SectionHeading
          eyebrow="Blog"
          title="İlham Köşesi"
          desc="Çiçek bakımı, seçim rehberleri ve daha fazlası."
        />

        <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-3">
          {blogPosts.map((b, i) => (
            <motion.article
              key={b.title}
              data-cursor="pointer"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: i * 0.12, duration: 0.7 }}
              whileHover={{ y: -8 }}
              className="group cursor-pointer overflow-hidden rounded-2xl bg-cream shadow-soft"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image
                  src={b.image}
                  alt={b.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <span className="absolute left-4 top-4 rounded-full bg-cream/90 px-3 py-1 text-[11px] font-semibold text-moss">
                  {b.category}
                </span>
              </div>
              <div className="p-6">
                <div className="flex items-center gap-1.5 text-xs text-muted">
                  <Clock size={13} /> {b.readTime}
                </div>
                <h3 className="mt-3 font-display text-xl leading-snug text-ink">
                  {b.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{b.excerpt}</p>
                <div className="mt-4 flex items-center gap-1.5 text-sm font-semibold text-moss">
                  Devamını Oku
                  <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
