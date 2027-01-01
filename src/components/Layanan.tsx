import { layanan } from "@/data/klinik";
import { Ikon } from "./Ikon";
import { JudulBagian } from "./JudulBagian";

export function Layanan() {
  return (
    <section id="layanan" className="wadah pt-16 lg:pt-24">
      <JudulBagian
        judul="Layanan dan kisaran harga"
        keterangan="Harga di bawah adalah contoh. Biaya akhir dijelaskan dokter sebelum tindakan dimulai."
      />
      <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:mt-10 lg:grid-cols-3 lg:gap-6">
        {layanan.map((item, i) => (
          <li
            key={item.nama}
            className="muncul kartu-angkat group relative flex flex-col overflow-hidden rounded-3xl bg-kartu p-6 shadow-kartu"
          >
            <span
              aria-hidden="true"
              className={`absolute -top-20 -right-20 size-40 rounded-full transition-transform duration-500 ease-halus group-hover:scale-125 ${i % 2 ? "bg-lime" : "bg-mint"}`}
            />
            <span className="relative grid size-12 place-items-center rounded-full bg-mint-lembut text-hijau-tua">
              <Ikon nama={item.ikon} />
            </span>
            <h3 className="mt-3 text-xl font-bold">{item.nama}</h3>
            <p className="mt-3 text-teks-sekunder">{item.penjelasan}</p>
            <p className="mt-auto pt-3 text-sm font-semibold text-hijau-sedang">
              {item.harga}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
