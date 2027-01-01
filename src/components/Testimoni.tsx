import { testimoni } from "@/data/klinik";
import { JudulBagian } from "./JudulBagian";

export function Testimoni() {
  return (
    <section className="wadah pt-16 lg:pt-24">
      <JudulBagian
        judul="Cerita pasien"
        keterangan="Isi bagian ini masih contoh dan akan diganti ulasan asli."
      />
      <ul className="mt-6 grid gap-4 md:grid-cols-3 lg:mt-10 lg:gap-6">
        {testimoni.map((item) => (
          <li key={item.nama} className="muncul">
            <figure className="flex h-full flex-col items-start rounded-3xl border border-garis bg-kartu p-6">
              <span className="rounded-full bg-lime px-3 py-2 text-xs font-semibold text-hijau-tua">
                Contoh testimoni
              </span>
              <blockquote className="my-4">“{item.isi}”</blockquote>
              <figcaption className="mt-auto text-sm font-semibold text-teks-sekunder">
                {item.nama}
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </section>
  );
}
