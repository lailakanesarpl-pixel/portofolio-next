import Image from "next/image";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";

export default function Hero({ nama, tagline }) {
  return (
    <div className="flex flex-col items-center gap-6 md:flex-row">
      {/* FOTO PROFIL */}
      <div className="relative h-32 w-32 shrink-0 overflow-hidden rounded-full border-4 border-aksen bg-muted shadow-md">
        <Image
          src="/foto-profil.jpg"
          alt="Foto Profil"
          fill
          sizes="128px"
          className="object-cover"
        />
      </div>

      {/* TEKS SAMBUTAN */}
      <div>
        <h1 className="mb-2 text-3xl font-bold text-foreground md:text-4xl">
          Halo, saya {nama}!
        </h1>

        <p className="text-base text-muted-foreground md:text-lg">
          {tagline}
        </p>

        <div className="mt-5 flex justify-center gap-3 md:justify-start">
          <Link href="/proyek" className={buttonVariants({ size: "lg" })}>
            Lihat Proyek
          </Link>
          <Link
            href="/kontak"
            className={buttonVariants({ variant: "outline", size: "lg" })}
          >
            Hubungi Saya
          </Link>
        </div>
      </div>
    </div>
  );
}