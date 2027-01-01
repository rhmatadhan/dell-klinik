import { linkJanji, linkTanya } from "@/data/klinik";
import { Ikon } from "./Ikon";
import { Tombol } from "./Tombol";

export function Ajakan() {
  return (
    <section className="wadah pt-16 lg:pt-24">
      <div className="muncul flex flex-col gap-4 rounded-4xl bg-hijau-tua px-6 py-8 text-white lg:items-center lg:p-16 lg:text-center">
        <h2 className="judul-bagian text-white">Siap periksa gigi?</h2>
        <p>Tulis layanan, hari, dan jam yang kamu mau. Kami bantu atur jadwalnya.</p>
        <Tombol href={linkJanji} varian="aksen" ikon="panah-kanan">
          Buat janji sekarang
        </Tombol>
      </div>
    </section>
  );
}

export function WhatsappMengambang() {
  return (
    <a
      href={linkTanya}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat WhatsApp (membuka tab baru)"
      className="fixed right-4 bottom-4 z-10 grid size-14 place-items-center rounded-full bg-hijau-tua text-white shadow-kartu ring-2 ring-white transition duration-200 hover:scale-110 active:scale-95 hover:bg-hijau-sedang lg:right-10"
    >
      <Ikon nama="chat" className="size-6.5" />
    </a>
  );
}
