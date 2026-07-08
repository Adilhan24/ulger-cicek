"use client";

import { motion } from "framer-motion";
import { Phone, MessageCircle, Instagram, Facebook, Mail, MapPin, Send } from "lucide-react";
import { SectionHeading } from "./Categories";

const channels = [
  { icon: Phone, label: "Telefon", value: "0212 123 45 67", href: "tel:+902121234567" },
  { icon: MessageCircle, label: "WhatsApp", value: "0532 123 45 67", href: "https://wa.me/905321234567" },
  { icon: Mail, label: "E-posta", value: "info@ulgercicek.com", href: "mailto:info@ulgercicek.com" },
  { icon: MapPin, label: "Adres", value: "Nişantaşı, İstanbul", href: "#" },
];

export default function Contact() {
  return (
    <section id="contact" className="section-pad bg-blush/40">
      <div className="container-x">
        <SectionHeading
          eyebrow="İletişim"
          title="Bize Ulaşın"
          desc="Sorularınız için buradayız, siparişinizi birlikte tasarlayalım."
        />

        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-5">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-2 space-y-4"
          >
            {channels.map((c) => (
              <a
                key={c.label}
                href={c.href}
                data-cursor="pointer"
                className="group flex items-center gap-4 rounded-2xl bg-cream p-5 shadow-soft transition-transform hover:-translate-y-1"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-blush text-moss transition-colors group-hover:bg-moss group-hover:text-cream">
                  <c.icon size={19} />
                </span>
                <div>
                  <p className="text-xs text-muted">{c.label}</p>
                  <p className="font-medium text-ink">{c.value}</p>
                </div>
              </a>
            ))}
            <div className="flex gap-3 pt-2">
              {[Instagram, Facebook].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  data-cursor="pointer"
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-ink text-cream transition-colors hover:bg-moss"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="rounded-2xl bg-cream p-6 shadow-soft lg:col-span-3"
          >
            <form
              onSubmit={(e) => e.preventDefault()}
              className="grid grid-cols-1 gap-4 sm:grid-cols-2"
            >
              <input
                type="text"
                placeholder="Adınız Soyadınız"
                className="rounded-xl border border-ink/10 bg-blush/30 px-4 py-3 text-sm outline-none transition-colors focus:border-moss"
              />
              <input
                type="tel"
                placeholder="Telefon Numaranız"
                className="rounded-xl border border-ink/10 bg-blush/30 px-4 py-3 text-sm outline-none transition-colors focus:border-moss"
              />
              <input
                type="email"
                placeholder="E-posta Adresiniz"
                className="rounded-xl border border-ink/10 bg-blush/30 px-4 py-3 text-sm outline-none transition-colors focus:border-moss sm:col-span-2"
              />
              <textarea
                placeholder="Mesajınız"
                rows={4}
                className="rounded-xl border border-ink/10 bg-blush/30 px-4 py-3 text-sm outline-none transition-colors focus:border-moss sm:col-span-2"
              />
              <button
                type="submit"
                data-cursor="pointer"
                className="btn-shine group flex items-center justify-center gap-2 rounded-full bg-ink py-3.5 text-sm font-semibold text-cream transition-transform hover:scale-[1.02] sm:col-span-2"
              >
                Mesajı Gönder
                <Send size={15} className="transition-transform group-hover:translate-x-1" />
              </button>
            </form>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-8 h-72 overflow-hidden rounded-2xl shadow-soft"
        >
          <iframe
            title="Konum haritası"
            className="h-full w-full grayscale-[20%]"
            loading="lazy"
            src="https://maps.google.com/maps?q=Ni%C5%9Fanta%C5%9F%C4%B1%2C%20%C4%B0stanbul&t=&z=14&ie=UTF8&iwloc=&output=embed"
          />
        </motion.div>
      </div>
    </section>
  );
}
