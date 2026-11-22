import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { supabase } from "@/lib/supabase";

async function ambilProyek(slug) {
  const { data } = await supabase
    .from("projects")
    .select("*")
    .eq("slug", slug)
    .single();
  return data;
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const item = await ambilProyek(slug);

  if (!item) {
    return { title: "Proyek tidak ditemukan" };
  }
  return { title: item.judul, description: item.deskripsi };
}

export default async function DetailProyek({ params }) {
  const { slug } = await params;
  const item = await ambilProyek(slug);

  if (!item) {
    notFound();
  }

  const kategori = Array.isArray(item.kategori)
    ? item.kategori
    : String(item.kategori || "")
        .split(",")
        .map((k) => k.trim())
        .filter(Boolean);

  const fitur = Array.isArray(item.fitur)
    ? item.fitur
    : String(item.fitur || "")
        .split("\n")
        .map((f) => f.trim())
        .filter(Boolean);

  const gambar = String(item.gambar_url || "").trim();

  return (
    <main className="mx-auto max-w-3xl px-4 py-10">
      <Link
        href="/proyek"
        className="text-sm font-semibold text-aksen hover:underline"
      >
        &larr; Kembali ke daftar proyek
      </Link>

      <h1 className="mt-4 text-3xl font-bold text-primary md:text-4xl">
        {item.judul}
      </h1>

      <div className="mt-3 flex flex-wrap items-center gap-3">
        {kategori.map((k) => (
          <Badge key={k}>{k}</Badge>
        ))}
        {item.minggu && (
          <span className="text-muted-foreground">Dibuat di {item.minggu}</span>
        )}
      </div>

      {gambar && (
        <Image
          src={gambar}
          alt={`Tangkapan layar ${item.judul}`}
          width={640}
          height={420}
          loading="eager"
          className="mt-6 h-auto w-full rounded-xl border border-border"
        />
      )}

      <p className="mt-6 text-lg">{item.deskripsi}</p>

      {fitur.length > 0 && (
        <>
          <hr className="my-8 border-border" />
          <h2 className="text-2xl font-bold text-primary">Yang Saya Pelajari</h2>
          <ul className="mt-3 list-disc pl-5">
            {fitur.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
        </>
      )}
    </main>
  );
}