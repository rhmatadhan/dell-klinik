import { klinik } from "@/data/klinik";
import { Ikon } from "./Ikon";

export function Logo() {
  return (
    <span className="inline-flex items-center gap-2 font-judul text-xl font-bold text-hijau-tua">
      <span className="grid size-9 place-items-center rounded-xl bg-hijau-tua text-white">
        <Ikon nama="gigi" className="size-5.5" />
      </span>
      {klinik.nama}
    </span>
  );
}
