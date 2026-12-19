
import { Toaster } from "@/components/ui/sonner";
import "./globals.css";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import { Geist } from "next/font/google";
import { cn } from "@/lib/utils";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-sans",
});

export const metadata = {
  title: {
    default: "Laila Nur Abidah",
    template: "%s / Laila Nur Abidah",
  },
  description:
    "Portofolio Laila Nur Abidah, siswa SMK calon Junior Web Developer.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="id" className={cn("font-sans", geist.variable)}>
      <body className="min-h-screen flex flex-col bg-background text-foreground">
        <Navbar />
        {children}
        <Footer />
        <Toaster position="top-center"/>
      </body>
    </html>
  );
}
