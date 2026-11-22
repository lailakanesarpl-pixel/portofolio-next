
"use client";

import { useState } from "react";

export default function FormKontak() {
  const [status, setStatus] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    setStatus(
      "Terima kasih! Formulir berhasil diisi. Pengiriman pesan otomatis belum diaktifkan."
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5 rounded-2xl border border-border bg-card p-6 shadow-md"
    >
      <div>
        <h2 className="text-2xl font-bold text-primary">
          Hubungi Saya
        </h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Punya pertanyaan atau ingin bekerja sama? Isi formulir berikut.
        </p>
      </div>

      <div>
        <label className="mb-2 block font-medium text-foreground">
          Nama lengkap
        </label>
        <input
          type="text"
          placeholder="Masukkan nama lengkap"
          required
          className="w-full rounded-lg border border-input bg-background p-3 text-foreground outline-none placeholder:text-muted-foreground focus:border-aksen focus:ring-2 focus:ring-aksen/20"
        />
      </div>

      <div>
        <label className="mb-2 block font-medium text-foreground">
          Email
        </label>
        <input
          type="email"
          placeholder="nama@email.com"
          required
          className="w-full rounded-lg border border-input bg-background p-3 text-foreground outline-none placeholder:text-muted-foreground focus:border-aksen focus:ring-2 focus:ring-aksen/20"
        />
      </div>

      <div>
        <label className="mb-2 block font-medium text-foreground">
          Nomor HP
        </label>
        <input
          type="tel"
          placeholder="Contoh: 081234567890"
          required
          className="w-full rounded-lg border border-input bg-background p-3 text-foreground outline-none placeholder:text-muted-foreground focus:border-aksen focus:ring-2 focus:ring-aksen/20"
        />
      </div>

      <div>
        <label className="mb-2 block font-medium text-foreground">
          Keperluan
        </label>
        <select
          required
          defaultValue=""
          className="w-full rounded-lg border border-input bg-background p-3 text-foreground outline-none focus:border-aksen"
        >
          <option value="" disabled>
            Pilih keperluan
          </option>
          <option value="Pertanyaan">Pertanyaan</option>
          <option value="Kerja sama">Kerja sama</option>
          <option value="Proyek">Proyek</option>
          <option value="Lainnya">Lainnya</option>
        </select>
      </div>

      <div>
        <label className="mb-2 block font-medium text-foreground">
          Pesan
        </label>
        <textarea
          rows="5"
          placeholder="Tuliskan pesan kamu di sini..."
          required
          className="w-full rounded-lg border border-input bg-background p-3 text-foreground outline-none placeholder:text-muted-foreground focus:border-aksen focus:ring-2 focus:ring-aksen/20"
        />
      </div>

      <button
        type="submit"
        className="w-full rounded-lg bg-aksen px-5 py-3 font-semibold text-white transition hover:opacity-90"
      >
        Kirim Pesan
      </button>

      {status && (
        <p className="rounded-lg bg-muted p-3 text-sm text-foreground">
          {status}
        </p>
      )}

      <p className="text-center text-xs text-muted-foreground">
        Formulir ini belum terhubung dengan layanan pengiriman pesan otomatis.
      </p>
    </form>
  );
}
