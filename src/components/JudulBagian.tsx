export function JudulBagian({
  judul,
  keterangan,
}: {
  judul: string;
  keterangan: string;
}) {
  return (
    <div className="muncul max-w-2xl">
      <h2 className="judul-bagian">{judul}</h2>
      <p className="mt-3 text-teks-sekunder lg:text-lg">{keterangan}</p>
    </div>
  );
}
