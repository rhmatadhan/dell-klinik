"use client";

import { useEffect, useRef, useState } from "react";
import { linkJanji } from "@/data/klinik";
import { menu } from "@/data/menu";
import { Ikon } from "./Ikon";
import { Logo } from "./Logo";
import { Tombol } from "./Tombol";

export function Header() {
  const [terbuka, setTerbuka] = useState(false);
  const tombol = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!terbuka) return;

    function tutupDenganEscape(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      setTerbuka(false);
      tombol.current?.focus();
    }

    document.addEventListener("keydown", tutupDenganEscape);
    return () => document.removeEventListener("keydown", tutupDenganEscape);
  }, [terbuka]);

  return (
    <header className="sticky top-0 z-20 border-b border-garis bg-kartu">
      <div className="wadah flex h-16 items-center justify-between lg:h-20">
        <a href="#atas" aria-label="Ke bagian atas halaman">
          <Logo />
        </a>

        <nav aria-label="Menu utama" className="hidden gap-8 lg:flex">
          {menu.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="garis-menu py-2 text-sm font-semibold"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <Tombol href={linkJanji} className="max-lg:hidden">
          Buat janji
        </Tombol>

        <button
          ref={tombol}
          type="button"
          aria-expanded={terbuka}
          aria-controls="menu-hp"
          aria-label={terbuka ? "Tutup menu" : "Buka menu"}
          onClick={() => setTerbuka(!terbuka)}
          className="-mr-2.5 grid size-11 place-items-center text-hijau-tua lg:hidden"
        >
          <Ikon nama={terbuka ? "tutup" : "menu"} />
        </button>
      </div>

      <nav
        id="menu-hp"
        aria-label="Menu utama"
        hidden={!terbuka}
        className="menu-turun wadah border-t border-garis py-2 lg:hidden"
      >
        {menu.map((item) => (
          <a
            key={item.href}
            href={item.href}
            onClick={() => setTerbuka(false)}
            className="block py-3 font-semibold"
          >
            {item.label}
          </a>
        ))}
      </nav>
    </header>
  );
}
