import { AnimasiScroll } from "@/components/AnimasiScroll";
import { Dokter } from "@/components/Dokter";
import { Faq } from "@/components/Faq";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Layanan } from "@/components/Layanan";
import { Lokasi } from "@/components/Lokasi";
import { Ajakan, WhatsappMengambang } from "@/components/Penutup";
import { Testimoni } from "@/components/Testimoni";

export default function Home() {
  return (
    <div id="atas">
      <Header />
      <main>
        <Hero />
        <Layanan />
        <Dokter />
        <Testimoni />
        <Lokasi />
        <Faq />
        <Ajakan />
      </main>
      <Footer />
      <WhatsappMengambang />
      <AnimasiScroll />
    </div>
  );
}
