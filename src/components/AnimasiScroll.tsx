"use client";

import { useEffect } from "react";

/**
 * Memulai animasi elemen ".muncul" sekali, saat elemen itu sampai di layar.
 * Hanya elemen di bawah layar yang disembunyikan, jadi tanpa JavaScript pun
 * seluruh isi halaman tetap terlihat.
 */
export function AnimasiScroll() {
  useEffect(() => {
    const pengamat = new IntersectionObserver(
      (daftar) => {
        for (const { isIntersecting, target } of daftar) {
          if (!isIntersecting) continue;
          target.setAttribute("data-muncul", "mulai");
          pengamat.unobserve(target);
        }
      },
      // Tunggu sampai elemen melewati 15% bagian bawah layar.
      { rootMargin: "0px 0px -15% 0px" },
    );

    for (const elemen of document.querySelectorAll(".muncul")) {
      if (elemen.getBoundingClientRect().top < window.innerHeight) continue;
      elemen.setAttribute("data-muncul", "tunggu");
      pengamat.observe(elemen);
    }

    return () => {
      pengamat.disconnect();
      for (const elemen of document.querySelectorAll("[data-muncul]")) {
        elemen.removeAttribute("data-muncul");
      }
    };
  }, []);

  return null;
}
