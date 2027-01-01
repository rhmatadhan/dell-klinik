import { faq } from "@/data/klinik";
import { Ikon } from "./Ikon";
import { JudulBagian } from "./JudulBagian";

export function Faq() {
  return (
    <section
      id="tanya-jawab"
      className="wadah grid items-start gap-6 pt-16 lg:grid-cols-3 lg:pt-24"
    >
      <JudulBagian
        judul="Yang sering ditanyakan"
        keterangan="Belum terjawab? Tanya lewat WhatsApp."
      />
      <div className="space-y-3 lg:col-span-2">
        {faq.map((item, i) => (
          <details
            key={item.tanya}
            open={i === 0}
            className="muncul faq group rounded-2xl border border-garis bg-kartu transition-colors duration-300 open:border-mint-lembut open:bg-mint-lembut"
          >
            <summary className="flex cursor-pointer list-none items-center justify-between gap-3 rounded-2xl p-5 font-judul font-bold text-hijau-tua [&::-webkit-details-marker]:hidden">
              {item.tanya}
              <Ikon
                nama="bawah"
                className="size-5 transition-transform duration-300 group-open:rotate-180 motion-reduce:transition-none"
              />
            </summary>
            <p className="-mt-2 px-5 pb-5 text-teks-sekunder">{item.jawab}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
