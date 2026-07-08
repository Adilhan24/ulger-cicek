# Ülger Çiçek — Premium Çiçekçi Web Sitesi

Next.js 15 (App Router) + TypeScript + Tailwind CSS + Framer Motion + Lucide Icons ile
inşa edilmiş, Apple × Dior × Awwwards hissiyatında premium bir çiçekçi web sitesi.

## Kurulum

```bash
npm install
npm run dev
```

Tarayıcıda `http://localhost:3000` adresini açın.

## Üretim build'i

```bash
npm run build
npm start
```

## Klasör Yapısı

```
app/
  layout.tsx        → Root layout, fontlar (Playfair Display + Poppins), SEO metadata
  page.tsx           → Ana sayfa, tüm bölümlerin birleştiği yer
  globals.css         → Global stiller, custom cursor, scrollbar, section rhythm
components/
  Navbar.tsx          → Şeffaf → glassmorphism navbar + tam ekran mobil menü
  Hero.tsx            → Tam ekran hero, text reveal, mouse-parallax çiçekler
  Categories.tsx      → Kategori kartları + ortak SectionHeading bileşeni
  PopularProducts.tsx → Ürün kartları (favori, indirim, hızlı incele, hover görsel)
  WhyUs.tsx           → "Neden Biz" ikonlu kartlar
  VideoSection.tsx    → Otomatik oynayan arka plan videosu + glass kutu
  Stats.tsx           → Counter animasyonlu istatistikler
  Testimonials.tsx    → Otomatik kayan glass yorum kartları
  InstagramGrid.tsx   → Instagram grid, hover zoom
  Gallery.tsx         → Masonry galeri + lightbox
  Blog.tsx            → Blog kartları
  FAQ.tsx             → Akordiyon SSS
  Contact.tsx         → İletişim formu + harita + kanal kartları
  Footer.tsx          → Premium footer
  Loader.tsx          → Açılış yükleme ekranı (logo fade+scale, blur resolve)
  CustomCursor.tsx    → Özel imleç (masaüstünde)
  ScrollProgress.tsx  → Üst scroll ilerleme çubuğu
lib/
  data.ts             → Tüm içerik verisi (kategori, ürün, yorum, blog, SSS, istatistik)
```

## Notlar

- Görseller Unsplash CDN üzerinden `next/image` ile optimize edilerek sunulur (`next.config.js`
  içinde `images.remotePatterns` tanımlıdır). Kendi görsellerinizi kullanmak isterseniz
  `lib/data.ts` içindeki URL'leri değiştirmeniz yeterlidir.
- Video bölümündeki örnek video linkini kendi videonuzla değiştirin (`components/VideoSection.tsx`).
- Renk paleti ve fontlar `tailwind.config.ts` ve `app/layout.tsx` içinde merkezi olarak tanımlıdır.
- `prefers-reduced-motion` desteklenir; erişilebilirlik için animasyon süreleri otomatik kısalır.
- Mobilde custom cursor devre dışı bırakılır, dokunmatik deneyime uygun native cursor kullanılır.
