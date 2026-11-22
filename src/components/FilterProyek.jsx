
"use client";

import { useState } from "react";
import ProyekCard from "./ProyekCard";
import { Button } from "@/components/ui/button";

const daftarkategori = [
  "Semua",
  "HTML",
  "CSS",
  "JavaScript",
  "Responsive",
  "CodePen",
];

export default function FilterProyek({ proyek }) {
  const [kategori, setKategori] = useState("Semua");
  const [kata, setKata] = useState("");

  const hasil = proyek.filter((p) => {
    const textKategori = p.kategori.join(" ").toLowerCase();

    const cocokKategori =
      kategori === "Semua" ||
      textKategori.includes(kategori.toLowerCase());

    const cocokKata = p.judul.toLowerCase().includes(kata.toLowerCase());

    return cocokKategori && cocokKata;
  });

  return (
    <div className="mt-8">
      <div className="flex flex-wrap gap-2">
        {daftarkategori.map((k) => (
          <Button
            key={k}
            type="button"
            variant={kategori === k ? "default" : "outline"}
            onClick={() => setKategori(k)}
            className="rounded-full px-4 py-1 text-sm font-semibold"
          >
            {k}
          </Button>
        ))}
      </div>

      <p className="mt-4 text-muted-foreground">
        Kategori terpilih: {kategori}
      </p>

      <div className="mt-6">
        <label
          htmlFor="cari"
          className="block font-semibold text-foreground"
        >
          Cari proyek
        </label>

        <input
          type="text"
          id="cari"
          value={kata}
          onChange={(e) => setKata(e.target.value)}
          placeholder="Contoh: Modul 1"
          className="mt-2 w-full rounded-lg border border-input bg-background p-2 text-foreground placeholder:text-muted-foreground md:w-80"
        />

        {kata !== "" && (
          <Button
            type="button"
            variant="link"
            onClick={() => setKata("")}
            className="mt-2 px-0 text-aksen"
          >
            Hapus pencarian
          </Button>
        )}

        <p className="mt-4 text-sm text-muted-foreground">
          Menampilkan {hasil.length} dari {proyek.length} proyek
        </p>
      </div>

      <div className="mt-6 flex flex-wrap justify-center gap-6">
        {hasil.map((item) => (
          <div key={item.slug} className="w-full max-w-[400px]">
            <ProyekCard proyek={item} />
          </div>
        ))}
      </div>

      {hasil.length === 0 && (
        <p className="mt-6 rounded-xl border-2 border-dashed border-border p-6 text-center text-muted-foreground">
          Belum ada proyek yang cocok.
        </p>
      )}
    </div>
  );
}
