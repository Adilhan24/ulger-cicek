"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Phone, MessageCircle, ShoppingBag, User, Menu, X } from "lucide-react";

const links = [
  { label: "Ana Sayfa", href: "#hero" },
  { label: "Hakkımızda", href: "#why-us" },
  { label: "Kategoriler", href: "#categories" },
  { label: "Kampanyalar", href: "#products" },
  { label: "Galeri", href: "#gallery" },
  { label: "Blog", href: "#blog" },
  { label: "İletişim", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled ? "glass shadow-soft py-3" : "bg-transparent py-6"
        }`}
      >
        <nav className="container-x flex items-center justify-between">
          <a href="#hero" className="font-display text-xl tracking-[0.2em] text-ink" data-cursor="pointer">
            ÜLGER ÇİÇEK<span className="text-moss">.</span>
          </a>

          <ul className="hidden items-center gap-9 lg:flex">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  data-cursor="pointer"
                  className="group relative text-sm font-medium text-ink/80 transition-colors hover:text-moss"
                >
                  {l.label}
                  <span className="absolute -bottom-1 left-0 h-[1px] w-0 bg-moss transition-all duration-300 group-hover:w-full" />
                </a>
              </li>
            ))}
          </ul>

          <div className="hidden items-center gap-5 lg:flex">
            <a href="tel:+902121234567" data-cursor="pointer" className="text-ink/70 transition-colors hover:text-moss">
              <Phone size={19} />
            </a>
            <a
              href="https://wa.me/902121234567"
              data-cursor="pointer"
              className="flex items-center gap-2 rounded-full bg-moss px-4 py-2 text-xs font-semibold text-cream transition-transform hover:scale-105"
            >
              <MessageCircle size={15} /> WhatsApp
            </a>
            <button data-cursor="pointer" className="relative text-ink/70 transition-colors hover:text-moss">
              <ShoppingBag size={19} />
              <span className="absolute -right-2 -top-2 flex h-4 w-4 items-center justify-center rounded-full bg-clay text-[10px] text-cream">
                2
              </span>
            </button>
            <button data-cursor="pointer" className="text-ink/70 transition-colors hover:text-moss">
              <User size={19} />
            </button>
          </div>

          <button
            onClick={() => setOpen(true)}
            data-cursor="pointer"
            className="text-ink lg:hidden"
            aria-label="Menüyü aç"
          >
            <Menu size={26} />
          </button>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ clipPath: "circle(0% at 100% 0%)" }}
            animate={{ clipPath: "circle(150% at 100% 0%)" }}
            exit={{ clipPath: "circle(0% at 100% 0%)" }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[99] flex flex-col bg-moss px-8 py-8 text-cream"
          >
            <div className="flex justify-end">
              <button onClick={() => setOpen(false)} aria-label="Menüyü kapat">
                <X size={28} />
              </button>
            </div>
            <ul className="mt-16 flex flex-1 flex-col gap-6">
              {links.map((l, i) => (
                <motion.li
                  key={l.href}
                  initial={{ opacity: 0, x: 40 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 + i * 0.06 }}
                >
                  <a
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="font-display text-4xl"
                  >
                    {l.label}
                  </a>
                </motion.li>
              ))}
            </ul>
            <div className="flex gap-6 pb-6 text-sm">
              <a href="tel:+902121234567">0212 123 45 67</a>
              <a href="https://wa.me/902121234567">WhatsApp</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
