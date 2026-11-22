import Link from "next/link";
import Hero from "../components/Hero";
import ProyekCard from "../components/ProyekCard";
import SkillCard from "../components/SkillCard";
import { buttonVariants } from "../components/ui/button";
import { supabase } from "@/lib/supabase";

export const revalidate = 60;

export default async function Home() {
  const { data: skills } = await supabase
    .from("skills")
    .select("*")
    .order("id");

  const { data } = await supabase
    .from("projects")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(3);

  // Ubah kategori jadi array supaya badge tampil terpisah
  const proyekTerbaru = data
    ? data.map((p) => ({
        ...p,
        kategori: Array.isArray(p.kategori)
          ? p.kategori
          : String(p.kategori || "")
              .split(",")
              .map((k) => k.trim())
              .filter(Boolean),
      }))
    : null;

  return (
    <main className="min-h-screen bg-background px-5 py-10 text-foreground transition-colors duration-300 md:px-8">
      <div className="mx-auto max-w-5xl space-y-14">

        {/* HERO */}
        <section className="rounded-2xl border border-border bg-card p-6 shadow-sm md:p-10">
          <Hero
            nama="Laila Nur Abidah"
            tagline="Siswa kelas X SMK, calon Junior Web Developer di Kelas Industri UBIG."
          />
        </section>

        {/* KEAHLIAN */}
        <section>
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="font-semibold text-aksen">Kemampuan Saya</p>
              <h2 className="mt-1 text-3xl font-bold">Keahlian</h2>
            </div>

            <Link
              href="/tentang#keahlian"
              className="font-semibold text-aksen hover:underline"
            >
              Lihat semua keahlian →
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {skills &&
              skills.map((skill) => (
                <SkillCard
                  key={skill.id}
                  nama={skill.nama}
                  level={skill.level}
                />
              ))}
          </div>
        </section>

        {/* PROYEK TERBARU */}
        <section>
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="font-semibold text-aksen">Hasil Karya</p>
              <h2 className="mt-1 text-3xl font-bold">Proyek Terbaru</h2>
            </div>

            <Link
              href="/proyek"
              className={buttonVariants({
                size: "lg",
                className: "mt-6",
              })}
            >
              Lihat Semua Proyek →
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {proyekTerbaru &&
              proyekTerbaru.map((item) => (
                <ProyekCard key={item.slug} proyek={item} />
              ))}
          </div>
        </section>

      </div>
    </main>
  );
}