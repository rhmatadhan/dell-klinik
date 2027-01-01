import Image from "next/image";
import { klinik, linkJanji, linkTanya } from "@/data/klinik";
import { Ikon, type NamaIkon } from "./Ikon";
import { Tombol } from "./Tombol";

const info: { ikon: NamaIkon; judul: string; isi: string }[] = [
  { ikon: "jam", judul: "Senin–Sabtu", isi: "09.00–17.00" },
  { ikon: "lokasi", judul: klinik.alamat, isi: klinik.kota },
  { ikon: "telepon", judul: "WhatsApp", isi: klinik.whatsappTampil },
];

export function Hero() {
  return (
    <section className="wadah pt-4 lg:pt-6">
      <div className="relative isolate grid items-center gap-6 overflow-hidden rounded-4xl bg-mint px-5 pt-6 pb-5 lg:grid-cols-[1fr_28.75rem] lg:gap-16 lg:p-16">
        <div
          aria-hidden="true"
          className="masuk-lingkaran absolute -right-24 -bottom-16 -z-10 size-90 rounded-full bg-lime lg:-top-30 lg:-right-50 lg:bottom-auto lg:size-190"
        />

        <div>
          <p className="masuk inline-block rounded-full bg-kartu px-3 py-2 text-xs font-semibold text-hijau-tua">
            Klinik gigi keluarga
          </p>
          <h1 className="masuk-geser mt-4 text-4xl leading-[1.15] font-extrabold tracking-tight lg:mt-6 lg:text-[3.5rem] lg:leading-[1.1]">
            Gigi sehat, senyum tanpa ragu
          </h1>
          <p className="masuk-geser mt-4 lg:mt-6 lg:text-lg">
            Periksa, bersihkan, dan rawat gigi bersama dokter yang menjelaskan
            setiap langkahnya. Atur jadwal dari HP, tanpa perlu menelepon.
          </p>
          <div className="masuk mt-4 flex flex-col [animation-delay:150ms] gap-3 sm:flex-row lg:mt-6">
            <Tombol href={linkJanji} ikon="panah-kanan">
              Buat janji
            </Tombol>
            <Tombol href={linkTanya} varian="sekunder" ikon="chat">
              Chat WhatsApp
            </Tombol>
          </div>
        </div>

        <Image
          src="/gambar/hero.png"
          alt="Ilustrasi pasien tersenyum di ruang tunggu klinik"
          width={1024}
          height={1024}
          preload
          sizes="(min-width: 1024px) 460px, (min-width: 640px) 448px, calc(100vw - 72px)"
          className="masuk-gambar mx-auto aspect-square w-full max-w-md rounded-3xl object-cover lg:max-w-none"
        />
      </div>

      <ul className="mt-4 grid gap-3 md:grid-cols-3 lg:gap-6">
        {info.map((item) => (
          <li
            key={item.judul}
            className="muncul flex items-center gap-3 rounded-2xl bg-kartu p-4 text-sm"
          >
            <Ikon nama={item.ikon} className="size-6 text-hijau-tua" />
            <span>
              <strong className="block font-semibold text-hijau-tua">
                {item.judul}
              </strong>
              <span className="text-teks-sekunder">{item.isi}</span>
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
