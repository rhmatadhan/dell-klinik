import Image from "next/image";
import { dokter } from "@/data/klinik";
import { JudulBagian } from "./JudulBagian";

export function Dokter() {
  return (
    <section
      id="dokter"
      className="wadah grid items-center gap-6 pt-16 lg:grid-cols-3 lg:pt-24"
    >
      <JudulBagian
        judul="Kenalan dengan dokternya"
        keterangan="Kamu bisa memilih hari sesuai jadwal praktik dokter."
      />
      <ul className="grid gap-4 sm:grid-cols-2 lg:col-span-2 lg:gap-6">
        {dokter.map((item) => (
          <li
            key={item.nama}
            className="muncul kartu-angkat group overflow-hidden rounded-3xl bg-kartu shadow-kartu"
          >
            <div className="overflow-hidden bg-mint">
              <Image
                src={item.foto}
                alt={`Ilustrasi ${item.nama}`}
                width={1024}
                height={1024}
                sizes="(min-width: 1024px) 384px, (min-width: 640px) 50vw, calc(100vw - 32px)"
                className="h-75 w-full origin-top object-cover object-top transition-transform duration-500 ease-halus group-hover:scale-105"
              />
            </div>
            <div className="px-6 pt-5 pb-6">
              <h3 className="text-xl font-bold">{item.nama}</h3>
              <p className="mt-2 text-teks-sekunder">{item.spesialisasi}</p>
              <p className="mt-2 text-sm font-semibold text-hijau-sedang">
                {item.hari}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
