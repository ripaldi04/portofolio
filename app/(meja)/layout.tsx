import type { Metadata, Viewport } from "next";
import "./desk.css";

export const metadata: Metadata = {
  title: "Muhammad Ripaldi | Fullstack Web Developer",
  description:
    "Portofolio 3D Muhammad Ripaldi, Fullstack Web Developer. Jelajahi meja kerjanya: proyek di monitor, keahlian di deretan buku, sertifikat di dinding, dan kontak di HP.",
};

export const viewport: Viewport = { themeColor: "#0b1714" };

export default function DeskLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
