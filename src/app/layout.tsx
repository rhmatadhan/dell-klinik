import type { Metadata, Viewport } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import { klinik } from "@/data/klinik";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
});

const judul = `${klinik.nama} | Klinik gigi keluarga`;
const deskripsi =
  "Periksa, bersihkan, dan rawat gigi bersama dokter yang menjelaskan setiap langkahnya.";

export const metadata: Metadata = {
  title: judul,
  description: deskripsi,
  openGraph: {
    title: judul,
    description: deskripsi,
    locale: "id_ID",
    type: "website",
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#173b33" };

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id" className={`${inter.variable} ${jakarta.variable}`}>
      <body>{children}</body>
    </html>
  );
}
