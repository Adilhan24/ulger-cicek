"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Instagram } from "lucide-react";
import { galleryImages } from "@/lib/data";

export default function InstagramGrid() {
  const imgs = galleryImages.slice(0, 6);

  return (
    <section className="section-pad bg-cream">
      <div className="container-x">
        <div className="flex flex-col items-center gap-2 text-center">
          <p className="eyebrow">Bizi Takip Edin</p>
          <h2 className="font-display text-3xl md:text-4xl">@ulgercicek</h2>
        </div>

        <div className="mt-10 grid grid-cols-3 gap-2 md:grid-cols-6 md:gap-3">
          {imgs.map((src, i) => (
            <motion.a
              href="#"
              data-cursor="pointer"
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="group relative aspect-square overflow-hidden rounded-xl"
            >
              <Image
                src={src}
                alt="Instagram gönderisi"
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-125"
                sizes="16vw"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-moss/0 text-cream opacity-0 transition-all duration-300 group-hover:bg-moss/60 group-hover:opacity-100">
                <Instagram size={20} />
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
