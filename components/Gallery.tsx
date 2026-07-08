"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { galleryImages } from "@/lib/data";
import { SectionHeading } from "./Categories";

export default function Gallery() {
  const [active, setActive] = useState<number | null>(null);

  const next = () =>
    setActive((a) => (a === null ? 0 : (a + 1) % galleryImages.length));
  const prev = () =>
    setActive((a) =>
      a === null ? 0 : (a - 1 + galleryImages.length) % galleryImages.length
    );

  return (
    <section id="gallery" className="section-pad bg-cream">
      <div className="container-x">
        <SectionHeading
          eyebrow="Galeri"
          title="Tasarımlarımızdan Kareler"
          desc="Atölyemizden çıkan en beğenilen kompozisyonlar."
        />

        <div className="mt-14 columns-2 gap-4 sm:columns-3 lg:columns-4">
          {galleryImages.map((src, i) => (
            <motion.button
              key={i}
              data-cursor="pointer"
              onClick={() => setActive(i)}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: (i % 4) * 0.08, duration: 0.6 }}
              className="group relative mb-4 block w-full overflow-hidden rounded-2xl"
            >
              <Image
                src={src}
                alt={`Galeri görseli ${i + 1}`}
                width={500}
                height={i % 3 === 0 ? 650 : 400}
                className="w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-ink/0 transition-colors duration-300 group-hover:bg-ink/20" />
            </motion.button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {active !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-ink/90 p-6"
            onClick={() => setActive(null)}
          >
            <button
              className="absolute right-6 top-6 text-cream"
              onClick={() => setActive(null)}
              aria-label="Kapat"
            >
              <X size={28} />
            </button>
            <button
              className="absolute left-4 text-cream md:left-10"
              onClick={(e) => {
                e.stopPropagation();
                prev();
              }}
              aria-label="Önceki"
            >
              <ChevronLeft size={32} />
            </button>
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="relative h-[70vh] w-full max-w-3xl"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={galleryImages[active]}
                alt="Büyütülmüş galeri görseli"
                fill
                className="rounded-xl object-contain"
              />
            </motion.div>
            <button
              className="absolute right-4 text-cream md:right-10"
              onClick={(e) => {
                e.stopPropagation();
                next();
              }}
              aria-label="Sonraki"
            >
              <ChevronRight size={32} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
