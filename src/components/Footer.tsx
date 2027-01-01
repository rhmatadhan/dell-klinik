import type { ReactNode } from "react";
import { klinik, layanan, linkTanya } from "@/data/klinik";
import { menu } from "@/data/menu";
import { Ikon, type NamaIkon } from "./Ikon";
import { Logo } from "./Logo";

const gayaTautan =
  "inline-block py-1.5 text-teks-sekunder underline-offset-4 hover:text-hijau-tua hover:underline";

function Kolom({ judul, children }: { judul: string; children: ReactNode }) {
  return (
    <div>
      <h2 className="font-bold">{judul}</h2>
      {children}
    </div>
  );
}

function Kontak({ ikon, children }: { ikon: NamaIkon; children: ReactNode }) {
  return (
    <li className="flex gap-3 py-1.5 text-teks-sekunder">
      <Ikon nama={ikon} className="mt-0.5 size-5 text-hijau-tua" />
      <span>{children}</span>
    </li>
  );
}

export function Footer() {
  return (
    <footer className="mt-16 border-t border-garis bg-kartu lg:mt-24">
      <div className="wadah grid gap-10 py-12 text-sm sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.4fr] lg:gap-12 lg:py-16">
        <div>
          <Logo />
          <p className="mt-4 max-w-xs text-teks-sekunder">
            Klinik gigi keluarga untuk pemeriksaan, perawatan, dan konsultasi
            gigi anak maupun dewasa.
          </p>
        </div>

        <Kolom judul="Layanan">
          <ul className="mt-3">
            {layanan.map((item) => (
              <li key={item.nama}>
                <a href="#layanan" className={gayaTautan}>
                  {item.nama}
                </a>
              </li>
            ))}
          </ul>
        </Kolom>

        <nav aria-label="Menu footer">
          <Kolom judul="Informasi">
            <ul className="mt-3">
              {menu.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className={gayaTautan}>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </Kolom>
        </nav>

        <Kolom judul="Hubungi kami">
          <ul className="mt-3">
            <Kontak ikon="lokasi">
              {klinik.alamat}, {klinik.kota}
            </Kontak>
            <Kontak ikon="telepon">
              <a
                href={linkTanya}
                target="_blank"
                rel="noopener noreferrer"
                className="underline-offset-4 hover:text-hijau-tua hover:underline"
              >
                {klinik.whatsappTampil} (WhatsApp)
                <span className="sr-only">(membuka tab baru)</span>
              </a>
            </Kontak>
            <Kontak ikon="jam">
              Senin–Sabtu, 09.00–17.00
              <br />
              Minggu tutup
            </Kontak>
          </ul>
        </Kolom>
      </div>

      <div className="border-t border-garis">
        {/* Ruang di kanan dan bawah supaya teks tidak tertutup tombol WhatsApp. */}
        <p className="wadah pt-6 pr-24 pb-8 text-sm text-teks-sekunder">
          © {klinik.tahun} {klinik.nama}. Semua hak dilindungi.
        </p>
      </div>
    </footer>
  );
}
