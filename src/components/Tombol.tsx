import type { ReactNode } from "react";
import { Ikon, type NamaIkon } from "./Ikon";

const gaya = {
  primer: "bg-hijau-tua text-white hover:bg-hijau-sedang",
  sekunder:
    "bg-kartu text-hijau-tua inset-ring-[1.5px] inset-ring-hijau-tua hover:bg-mint-lembut",
  aksen: "bg-lime text-hijau-tua hover:bg-mint",
};

export function Tombol({
  href,
  children,
  varian = "primer",
  ikon,
  className = "",
}: {
  href: string;
  children: ReactNode;
  varian?: keyof typeof gaya;
  ikon?: NamaIkon;
  className?: string;
}) {
  const keluar = href.startsWith("http");

  return (
    <a
      href={href}
      {...(keluar && { target: "_blank", rel: "noopener noreferrer" })}
      className={`group/tombol inline-flex min-h-13 items-center justify-center gap-2 rounded-full px-6 py-3 text-center font-judul font-semibold transition duration-200 active:scale-97 ${gaya[varian]} ${className}`}
    >
      {children}
      {ikon && (
        <Ikon
          nama={ikon}
          className={`size-5 transition-transform duration-200 ${ikon === "panah-kanan" ? "group-hover/tombol:translate-x-1" : ""}`}
        />
      )}
      {keluar && <span className="sr-only">(membuka tab baru)</span>}
    </a>
  );
}
