"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, Eye, ShoppingBag, Star } from "lucide-react";
import { products } from "@/lib/data";
import { SectionHeading } from "./Categories";

export default function PopularProducts() {
  const [favs, setFavs] = useState<number[]>([]);

  const toggleFav = (id: number) =>
    setFavs((f) => (f.includes(id) ? f.filter((x) => x !== id) : [...f, id]));

  return (
    <section id="products" className="section-pad bg-blush/40">
      <div className="container-x">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Bestseller"
            title="Popüler Ürünler"
            desc="En çok tercih edilen 8 premium çiçek tasarımımızla tanışın."
          />
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((p, i) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: (i % 4) * 0.08 }}
              whileHover={{ y: -8 }}
              className="group relative overflow-hidden rounded-2xl bg-cream shadow-soft"
            >
              <div className="relative aspect-[4/5] overflow-hidden">
                <Image
                  src={p.image}
                  alt={p.name}
                  fill
                  className="object-cover opacity-100 transition-opacity duration-500 group-hover:opacity-0"
                  sizes="(max-width: 768px) 50vw, 25vw"
                />
                <Image
                  src={p.hoverImage}
                  alt={`${p.name} alternatif görsel`}
                  fill
                  className="scale-105 object-cover opacity-0 transition-all duration-500 group-hover:scale-100 group-hover:opacity-100"
                  sizes="(max-width: 768px) 50vw, 25vw"
                />

                {p.discount && (
                  <span className="absolute left-3 top-3 rounded-full bg-moss px-3 py-1 text-[11px] font-semibold text-cream">
                    -%{p.discount}
                  </span>
                )}

                <button
                  onClick={() => toggleFav(p.id)}
                  data-cursor="pointer"
                  className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-cream/90 text-ink transition-transform hover:scale-110"
                  aria-label="Favorilere ekle"
                >
                  <Heart
                    size={16}
                    className={favs.includes(p.id) ? "fill-clay text-clay" : ""}
                  />
                </button>

                <div className="absolute inset-x-3 bottom-3 flex translate-y-14 gap-2 opacity-0 transition-all duration-400 group-hover:translate-y-0 group-hover:opacity-100">
                  <button
                    data-cursor="pointer"
                    className="flex flex-1 items-center justify-center gap-1.5 rounded-full bg-cream/95 py-2.5 text-xs font-semibold text-ink backdrop-blur"
                  >
                    <Eye size={14} /> Hızlı İncele
                  </button>
                  <button
                    data-cursor="pointer"
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-ink text-cream"
                    aria-label="Sepete ekle"
                  >
                    <ShoppingBag size={15} />
                  </button>
                </div>
              </div>

              <div className="p-5">
                <p className="text-[11px] uppercase tracking-wide text-clay">{p.category}</p>
                <h3 className="mt-1 font-display text-lg text-ink">{p.name}</h3>
                <div className="mt-1.5 flex items-center gap-1">
                  {Array.from({ length: 5 }).map((_, s) => (
                    <Star
                      key={s}
                      size={12}
                      className={s < p.rating ? "fill-clay text-clay" : "text-muted/30"}
                    />
                  ))}
                </div>
                <div className="mt-3 flex items-baseline gap-2">
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={p.price}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="font-display text-xl text-ink"
                    >
                      {p.price.toLocaleString("tr-TR")} ₺
                    </motion.span>
                  </AnimatePresence>
                  {p.oldPrice && (
                    <span className="text-sm text-muted line-through">
                      {p.oldPrice.toLocaleString("tr-TR")} ₺
                    </span>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
