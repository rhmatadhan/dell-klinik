import { jamBuka, klinik } from "@/data/klinik";
import { Ikon } from "./Ikon";
import { JudulBagian } from "./JudulBagian";
import { Tombol } from "./Tombol";

export function Lokasi() {
  return (
    <section id="lokasi" className="wadah pt-16 lg:pt-24">
      <JudulBagian
        judul="Lokasi dan jam buka"
        keterangan="Parkir motor dan mobil tersedia di depan klinik."
      />
      <div className="mt-6 grid gap-4 md:grid-cols-2 lg:mt-10 lg:gap-6">
        {/* Gambar peta contoh. Ganti dengan embed Google Maps untuk klinik sungguhan. */}
        <div
          aria-hidden="true"
          className="muncul relative grid min-h-60 place-items-center overflow-hidden rounded-3xl bg-mint-lembut"
        >
          <svg
            viewBox="0 0 588 400"
            preserveAspectRatio="xMidYMid slice"
            className="absolute inset-0 size-full"
          >
            <path
              d="M0 127h588M0 299h588M154 0v400M410 0v400"
              className="stroke-kartu"
              strokeWidth="18"
            />
            <rect x="194" y="160" width="84" height="88" rx="12" className="fill-mint" />
            <rect x="450" y="32" width="116" height="62" rx="12" className="fill-mint" />
          </svg>
          <span className="relative grid size-14 place-items-center rounded-full bg-hijau-tua text-white">
            <Ikon nama="lokasi" className="size-7" />
          </span>
        </div>

        <div className="muncul rounded-3xl bg-kartu p-6 shadow-kartu">
          <h3 className="text-xl font-bold">
            {klinik.alamat}, {klinik.kota}
          </h3>
          <dl className="mt-3 space-y-3">
            {jamBuka.map((item) => (
              <div key={item.hari} className="flex justify-between">
                <dt>{item.hari}</dt>
                <dd
                  className={`text-sm leading-6.5 font-semibold ${item.jam ? "" : "text-error"}`}
                >
                  {item.jam ?? "Tutup"}
                </dd>
              </div>
            ))}
          </dl>
          <Tombol
            href={klinik.petaUrl}
            varian="sekunder"
            className="mt-4 max-sm:w-full"
          >
            Buka di Google Maps
          </Tombol>
        </div>
      </div>
    </section>
  );
}
