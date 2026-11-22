
import Image from "next/image";
import Link from "next/link";

export default function DetailProyek({ data }) {
  return (
    <main className="mx-auto min-h-screen max-w-5xl px-4 py-10">
      <Link
        href="/proyek"
        className="mb-8 inline-block font-semibold text-primary hover:underline"
      >
        ← Kembali ke Daftar Proyek
      </Link>

      <div className="mb-6">
        <div className="mb-3 flex flex-wrap gap-2">
          {data.kategori.map((kat, index) => (
            <span
              key={index}
              className="rounded-full bg-muted px-3 py-1 text-xs font-semibold text-muted-foreground"
            >
              {kat}
            </span>
          ))}
        </div>

        <p className="mb-2 text-sm text-muted-foreground">
          {data.minggu}
        </p>

        <h1 className="text-3xl font-bold text-foreground md:text-4xl">
          {data.judul}
        </h1>

        <p className="mt-4 leading-relaxed text-muted-foreground">
          {data.deskripsi}
        </p>
      </div>

      <div className="mb-10 overflow-hidden rounded-2xl border border-border bg-card shadow-md">
        <Image
          src={data.gambar}
          alt={`Tangkapan layar ${data.judul}`}
          width={1200}
          height={750}
          className="h-auto w-full"
        />
      </div>

      <section className="rounded-2xl border border-border bg-card p-6">
        <h2 className="mb-5 text-2xl font-bold text-foreground">
          Fitur dan Hal yang Saya Pelajari
        </h2>

        <ul className="list-inside list-disc space-y-3 text-muted-foreground">
          {data.fitur.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      </section>
    </main>
  );
}
