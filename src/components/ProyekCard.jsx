import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const variantKategori = {
  html: "html",
  css: "css",
  javascript: "javascript",
  responsive: "responsive",
  codepen: "codepen",
};

export default function ProyekCard({ proyek }) {
  const gambar = String(proyek.gambar_url || proyek.gambar || "").trim();
  const daftarKategori = Array.isArray(proyek.kategori)
    ? proyek.kategori
    : [proyek.kategori];

  return (
    <Link href={`/proyek/${proyek.slug}`} className="block rounded-xl hover:shadow-md">
      <Card className="h-full">
        {gambar ? (
          <Image
            src={gambar}
            alt={`Tangkapan layar ${proyek.judul}`}
            width={640}
            height={420}
            loading="eager"
            className="h-auto w-full"
          />
        ) : (
          <div className="flex h-48 w-full items-center justify-center bg-muted text-sm text-muted-foreground">
            Gambar belum tersedia
          </div>
        )}
        <CardHeader>
          <div className="flex flex-wrap gap-2">
            {daftarKategori.map((k) => (
              <Badge
                key={k}
                variant={variantKategori[String(k).toLowerCase()] || "default"}
              >
                {k}
              </Badge>
            ))}
          </div>
          <CardTitle className="text-lg text-primary">{proyek.judul}</CardTitle>
          <CardDescription>{proyek.deskripsi}</CardDescription>
        </CardHeader>
      </Card>
    </Link>
  );
}