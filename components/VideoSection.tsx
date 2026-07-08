"use client";

import { motion } from "framer-motion";

export default function VideoSection() {
  return (
    <section className="relative flex h-[70vh] items-center justify-center overflow-hidden bg-ink">
      <video
        autoPlay
        muted
        loop
        playsInline
        poster="https://images.unsplash.com/photo-1487070183336-b863922373d4?q=80&w=2000&auto=format&fit=crop"
        className="absolute inset-0 h-full w-full object-cover opacity-70"
      >
        <source
          src="https://cdn.coverr.co/videos/coverr-arranging-flowers-4192/1080p.mp4"
          type="video/mp4"
        />
      </video>
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-ink/20" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="glass container-x relative z-10 mx-4 max-w-2xl rounded-3xl px-8 py-12 text-center md:mx-auto"
      >
        <p className="eyebrow text-clay">Atölyemizin İçinden</p>
        <h2 className="mt-4 font-display text-3xl text-cream md:text-4xl">
          Her Buket, Elde Sarılan Bir Hikaye
        </h2>
        <p className="mt-4 text-sm leading-relaxed text-cream/70 md:text-base">
          Deneyimli floristlerimiz, her çiçeği tek tek seçerek sizin için
          eşsiz bir kompozisyon yaratıyor.
        </p>
      </motion.div>
    </section>
  );
}
