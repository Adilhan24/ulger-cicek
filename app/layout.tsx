import type { Metadata } from "next";
import { Playfair_Display, Poppins } from "next/font/google";
import "./globals.css";
import CustomCursor from "@/components/CustomCursor";
import ScrollProgress from "@/components/ScrollProgress";
import Loader from "@/components/Loader";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  weight: ["400", "500", "600", "700", "800", "900"],
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  variable: "--font-poppins",
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Ülger Çiçek | Çiçeklerin En Zarif Hali",
  description:
    "Sevdiklerinize unutulmayacak anlar yaşatacak özel tasarım çiçekler. Aynı gün teslimat, taze çiçek garantisi ve profesyonel tasarım.",
  keywords: ["çiçekçi", "çiçek siparişi", "gül buketi", "aynı gün çiçek teslimatı"],
  openGraph: {
    title: "Ülger Çiçek | Çiçeklerin En Zarif Hali",
    description:
      "Premium çiçek tasarımları. Sevdiklerinize unutulmayacak anlar yaşatın.",
    type: "website",
    locale: "tr_TR",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="tr" className={`${playfair.variable} ${poppins.variable}`}>
      <body className="font-body bg-cream text-ink antialiased selection:bg-clay">
        <Loader />
        <ScrollProgress />
        <CustomCursor />
        {children}
      </body>
    </html>
  );
}
