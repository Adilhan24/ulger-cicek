"use client";

import { motion } from "framer-motion";
import { Truck, Leaf, ShieldCheck, Sparkles } from "lucide-react";
import { SectionHeading } from "./Categories";

const items = [
  {
    icon: Truck,
    title: "Aynı Gün Teslimat",
    desc: "Saat 15:00'a kadar verilen siparişler aynı gün kapınızda.",
  },
  {
    icon: Leaf,
    title: "Taze Çiçek Garantisi",
    desc: "Tüm buketlerimiz 7 günlük tazelik garantisiyle hazırlanır.",
  },
  {
    icon: ShieldCheck,
    title: "Güvenli Ödeme",
    desc: "256-bit SSL korumalı, güvenilir ödeme altyapısı.",
  },
  {
    icon: Sparkles,
    title: "Profesyonel Tasarım",
    desc: "Deneyimli floristlerimizden özenle hazırlanmış kompozisyonlar.",
  },
];

export default function WhyUs() {
  return (
    <section id="why-us" className="section-pad bg-cream">
      <div className="container-x">
        <SectionHeading
          eyebrow="Neden Biz?"
          title="Fark Yaratan Detaylar"
          desc="Her siparişte özen, tazelik ve güveni bir araya getiriyoruz."
        />

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((it, i) => (
            <motion.div
              key={it.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              whileHover={{ y: -6 }}
              className="group rounded-2xl border border-ink/5 bg-blush/30 p-8 transition-shadow duration-300 hover:shadow-glow"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-cream text-moss shadow-soft transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-6">
                <it.icon size={24} />
              </div>
              <h3 className="mt-6 font-display text-xl text-ink">{it.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{it.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
