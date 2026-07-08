"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowRight, ShoppingBag } from "lucide-react";

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 20 });
  const sy = useSpring(my, { stiffness: 60, damping: 20 });

  const p1x = useTransform(sx, [-1, 1], [-24, 24]);
  const p1y = useTransform(sy, [-1, 1], [-16, 16]);
  const p2x = useTransform(sx, [-1, 1], [18, -18]);
  const p2y = useTransform(sy, [-1, 1], [14, -14]);

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    mx.set(px * 2);
    my.set(py * 2);
  };

  return (
    <section
      id="hero"
      ref={ref}
      onMouseMove={handleMove}
      className="relative flex min-h-screen items-center overflow-hidden bg-blush"
    >
      {/* background image with blur resolve on load */}
      <motion.div
        initial={{ opacity: 0, filter: "blur(24px)", scale: 1.1 }}
        animate={{ opacity: 1, filter: "blur(0px)", scale: 1 }}
        transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
        className="absolute inset-0"
      >
        <Image
          src="https://images.unsplash.com/photo-1490750967868-88aa4486c946?q=80&w=2400&auto=format&fit=crop"
          alt="Premium çiçek buketi"
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-cream via-cream/70 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-cream/60 via-transparent to-transparent" />
      </motion.div>

      {/* floating leaves */}
      <motion.div style={{ x: p1x, y: p1y }} className="absolute right-[8%] top-[18%] hidden md:block animate-float">
        <FlowerSVG className="h-24 w-24 opacity-70" />
      </motion.div>
      <motion.div style={{ x: p2x, y: p2y }} className="absolute right-[22%] bottom-[16%] hidden md:block animate-float-slow">
        <FlowerSVG className="h-16 w-16 opacity-50" />
      </motion.div>

      <div className="container-x relative z-10 pt-24">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.7 }}
          className="eyebrow mb-6"
        >
          Ülger Çiçek — Atölye 2014&apos;ten beri
        </motion.p>

        <h1 className="max-w-3xl font-display text-[13vw] font-medium leading-[0.98] text-ink sm:text-6xl md:text-7xl lg:text-[5.5rem]">
          {"Çiçeklerin En Zarif Hali".split(" ").map((word, i) => (
            <span key={i} className="mr-4 inline-block overflow-hidden align-bottom">
              <motion.span
                initial={{ y: "110%" }}
                animate={{ y: "0%" }}
                transition={{
                  delay: 0.5 + i * 0.12,
                  duration: 0.9,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`inline-block ${i === 3 ? "text-gradient italic" : ""}`}
              >
                {word}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.3, duration: 0.7 }}
          className="mt-6 max-w-md text-base leading-relaxed text-muted md:text-lg"
        >
          Sevdiklerinize unutulmayacak anlar yaşatacak özel tasarım çiçekler.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.55, duration: 0.7 }}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <a
            href="#products"
            data-cursor="pointer"
            className="btn-shine group flex items-center gap-2 rounded-full bg-ink px-8 py-4 text-sm font-semibold text-cream transition-transform hover:scale-[1.03]"
          >
            Çiçekleri İncele
            <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
          </a>
          <a
            href="#contact"
            data-cursor="pointer"
            className="group flex items-center gap-2 rounded-full border border-ink/20 px-8 py-4 text-sm font-semibold text-ink transition-colors hover:border-moss hover:text-moss"
          >
            <ShoppingBag size={16} />
            Hemen Sipariş Ver
          </a>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-10 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-xs tracking-[0.2em] text-muted md:flex"
      >
        <span>AŞAĞI KAYDIR</span>
        <motion.span
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.8 }}
          className="h-8 w-[1px] bg-muted"
        />
      </motion.div>
    </section>
  );
}

function FlowerSVG({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" fill="none" className={className}>
      <path
        d="M50 20 C 60 30, 60 45, 50 55 C 40 45, 40 30, 50 20 Z M50 55 C 60 65, 60 78, 50 88 C 40 78, 40 65, 50 55 Z M50 20 C 35 25, 20 25, 15 35 C 25 40, 38 38, 50 20 Z M50 20 C 65 25, 80 25, 85 35 C 75 40, 62 38, 50 20 Z"
        stroke="#506D4E"
        strokeWidth="1.5"
      />
      <circle cx="50" cy="24" r="4" fill="#D8B4A0" />
    </svg>
  );
}
