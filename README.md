# Dell Klinik

Landing page klinik gigi. Dibuat dengan Next.js, TypeScript, dan Tailwind CSS.

- Desain: [Figma](https://www.figma.com/design/W98kcC9lQSSjCFBIPl5RmI)
- Demo: belum online

## Menjalankan

Butuh Node.js 20.9 atau lebih baru.

```bash
npm install
npm run dev
```

Buka http://localhost:3000.

## Mengubah isi

Nama klinik, nomor WhatsApp, alamat, layanan, harga, dokter, dan FAQ ada di `src/data/klinik.ts`.
Warna, font, dan animasi ada di `src/app/globals.css`.

## Deploy

1. Buat repository kosong di GitHub, tanpa README.
2. Hubungkan dan kirim kodenya:

   ```bash
   git remote add origin https://github.com/USERNAME/dell-klinik.git
   git push -u origin main
   ```

3. Di [Vercel](https://vercel.com/new), masuk dengan GitHub, lalu impor repository tadi.
4. Biarkan pengaturan bawaannya, lalu klik Deploy. Tidak ada environment variable yang perlu diisi.

Setelah itu, setiap `git push` ke `main` otomatis memperbarui website.

## Status

- [x] Fase 1: landing page
- [ ] Fase 2: halaman booking. Sementara ini tombol "Buat janji" membuka WhatsApp.
