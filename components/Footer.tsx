"use client";

import { Instagram, Facebook, Twitter, Send } from "lucide-react";

const quickLinks = ["Ana Sayfa", "Hakkımızda", "Kategoriler", "Galeri", "Blog", "İletişim"];
const hours = [
  { day: "Pazartesi – Cuma", time: "09:00 – 20:00" },
  { day: "Cumartesi", time: "10:00 – 18:00" },
  { day: "Pazar", time: "11:00 – 16:00" },
];

export default function Footer() {
  return (
    <footer className="bg-ink pt-20 text-cream/80">
      <div className="container-x grid grid-cols-1 gap-12 pb-16 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="font-display text-2xl tracking-[0.2em] text-cream">
            ÜLGER ÇİÇEK<span className="text-clay">.</span>
          </p>
          <p className="mt-4 max-w-xs text-sm leading-relaxed">
            2014&apos;ten beri sevdiklerinize en zarif çiçekleri ulaştırıyoruz.
            Her buket, elde sarılan bir hikayedir.
          </p>
          <div className="mt-6 flex gap-3">
            {[Instagram, Facebook, Twitter].map((Icon, i) => (
              <a
                key={i}
                href="#"
                data-cursor="pointer"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-cream/15 transition-colors hover:border-clay hover:text-clay"
              >
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-display text-lg text-cream">Hızlı Linkler</h4>
          <ul className="mt-5 space-y-3 text-sm">
            {quickLinks.map((l) => (
              <li key={l}>
                <a href="#" className="transition-colors hover:text-clay">
                  {l}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-display text-lg text-cream">Çalışma Saatleri</h4>
          <ul className="mt-5 space-y-3 text-sm">
            {hours.map((h) => (
              <li key={h.day} className="flex justify-between gap-4">
                <span>{h.day}</span>
                <span className="text-cream/50">{h.time}</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-display text-lg text-cream">Bültene Katılın</h4>
          <p className="mt-4 text-sm leading-relaxed">
            Kampanya ve yeni koleksiyonlardan ilk siz haberdar olun.
          </p>
          <form
            onSubmit={(e) => e.preventDefault()}
            className="mt-4 flex items-center gap-2 rounded-full border border-cream/15 p-1.5"
          >
            <input
              type="email"
              placeholder="E-posta adresiniz"
              className="w-full bg-transparent px-3 text-sm outline-none placeholder:text-cream/40"
            />
            <button
              type="submit"
              data-cursor="pointer"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-clay text-ink transition-transform hover:scale-105"
              aria-label="Abone ol"
            >
              <Send size={14} />
            </button>
          </form>
        </div>
      </div>

      <div className="border-t border-cream/10 py-6">
        <div className="container-x flex flex-col items-center justify-between gap-3 text-xs text-cream/50 md:flex-row">
          <p>© {new Date().getFullYear()} Ülger Çiçek. Tüm hakları saklıdır.</p>
          <p>Sevgiyle tasarlandı, özenle gönderildi.</p>
        </div>
      </div>
    </footer>
  );
}
