"use client";

import Image from "next/image";
import {
  ArrowUpRight,
  Check,
  Code2,
  Database,
  Mail,
  ShieldCheck,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Reveal } from "@/components/reveal";

type ProjectCategory = "Proyek Fullstack" | "Pengembangan WordPress";

type Project = {
  id: string;
  title: string;
  category: ProjectCategory;
  image: string;
  imageAlt: string;
  summary: string;
  quantity: string;
  description: string;
  highlights: string[];
  stack: string[];
  link?: string;
};

const projects: Project[] = [
  {
    id: "hris",
    title: "HRIS Microservices",
    category: "Proyek Fullstack",
    image: "/projects/hris-v2.webp",
    imageAlt: "Dashboard HRIS berisi ringkasan karyawan, kehadiran, dan cuti",
    summary: "Sistem SDM untuk data karyawan, absensi, cuti, dan penggajian.",
    quantity: ".NET Microservices",
    description:
      "Human Resource Information System yang dibangun dengan arsitektur microservices ASP.NET Core. Tim HR mengelola karyawan, departemen, dan jabatan, memantau absensi harian dan persetujuan cuti, memproses penggajian bulanan beserta slip gaji, serta meninjau jejak audit dari satu dashboard. Antar-service berkomunikasi lewat event RabbitMQ dan berada di balik gateway Nginx.",
    highlights: [
      "Identity service dengan JWT, refresh token, role, dan verifikasi dua langkah (TOTP)",
      "Pengelolaan karyawan, departemen, dan jabatan lewat aplikasi web MVC",
      "Absensi masuk/pulang serta pengajuan dan persetujuan cuti",
      "Proses penggajian bulanan dan slip gaji yang bisa diunduh",
      "Notifikasi email dan audit log berbasis event RabbitMQ (outbox pattern)",
    ],
    stack: [
      "ASP.NET Core (.NET 10)",
      "SQL Server",
      "RabbitMQ",
      "Nginx",
      "Docker",
      "GitLab CI",
    ],
  },
  {
    id: "uqibla",
    title: "Uqibla",
    category: "Proyek Fullstack",
    image: "/projects/uqibla.webp",
    imageAlt: "Beranda Uqibla yang menampilkan e-book unggulan",
    summary: "Marketplace e-book dan event dengan program affiliate bawaan.",
    quantity: "Marketplace Produk Digital",
    description:
      "uqibla.asia adalah marketplace belajar digital tempat pembaca membeli e-book pilihan, mendaftar event gratis maupun premium, dan membaca artikel. Kreator bisa menjual e-book mereka di platform ini, sementara affiliate mempromosikan produk dengan link sendiri dan mendapat komisi dari transaksi yang memenuhi syarat.",
    highlights: [
      "Toko e-book dengan bundling, kategori, dan harga diskon",
      "Penjualan tiket event dengan jenis tiket dan landing page yang bisa diatur",
      "Program affiliate dengan pelacakan link, konversi, dan komisi",
      "Pembayaran Midtrans dengan akses otomatis ke produk yang dibeli",
      "Panel admin Filament dengan notifikasi WhatsApp dan audit log",
    ],
    stack: [
      "Laravel 13",
      "PHP 8.3",
      "Filament",
      "MySQL",
      "Tailwind CSS",
      "Midtrans",
    ],
    link: "https://uqibla.asia",
  },
  {
    id: "pelestari-hub",
    title: "Pelestari Hub",
    category: "Proyek Fullstack",
    image: "/projects/pelestari-hub-v2.webp",
    imageAlt: "Halaman Jurnal Umum di Pelestari Hub",
    summary: "ERP internal untuk keuangan, SDM, general affair, dan pelatihan.",
    quantity: "ERP Internal",
    description:
      "Pelestari Hub adalah platform operasional internal PT Peduli Lestari Indonesia. Setiap divisi bekerja dari dashboard masing-masing: keuangan mengelola invoice, jurnal, rekonsiliasi bank, dan laporan keuangan; HR memantau data karyawan dan absensi; general affair mengelola aset dan purchase order; dan tim pelatihan merencanakan batch serta anggarannya.",
    highlights: [
      "Modul akuntansi: jurnal, buku besar, jurnal penutup, dan rekonsiliasi bank",
      "Laporan laba rugi, neraca, neraca saldo, dan arus kas",
      "Invoice, RAB, dan pelacakan purchase order",
      "Dashboard berbasis role untuk keuangan, HR, GA, manajer, dan karyawan",
      "Ekspor Excel/PDF, OCR KTP & SIM, penyimpanan file di Cloudflare R2, dan web push notification",
    ],
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "NextAuth",
      "MySQL",
      "Tailwind CSS",
      "shadcn/ui",
    ],
  },
  {
    id: "bisnis-hukum",
    title: "Bisnis & Hukum",
    category: "Proyek Fullstack",
    image: "/projects/bisnis-hukum.webp",
    imageAlt: "Beranda platform Bisnis & Hukum",
    summary: "Produk digital, kelas live, dan manajemen event dalam satu platform.",
    quantity: "Platform Edukasi",
    description:
      "bisnisdanhukum.com adalah platform multifungsi yang menggabungkan marketplace e-book bertema bisnis dan hukum, pusat pendaftaran kelas live interaktif, dan sistem reservasi untuk event offline profesional.",
    highlights: [
      "Alur e-commerce yang aman untuk penjualan dan pengiriman e-book otomatis",
      "Pendaftaran kelas live yang terhubung dengan data peserta",
      "Modul event offline dari publikasi informasi hingga tiket",
      "Integrasi payment gateway untuk checkout yang instan dan aman",
      "Dashboard admin untuk penjualan, peserta kelas, dan pendaftar event",
    ],
    stack: ["Laravel", "PHP", "MySQL", "Tailwind CSS", "JavaScript", "Payment Gateway"],
    link: "https://bisnisdanhukum.com",
  },
  {
    id: "salesmarkethink",
    title: "Salesmarkethink",
    category: "Proyek Fullstack",
    image: "/projects/salesmarkethink.webp",
    imageAlt: "Beranda platform membership Salesmarkethink",
    summary: "Platform membership dengan akses bertingkat ke kursus dan artikel.",
    quantity: "Platform Edukasi",
    description:
      "salesmarkethink.com menyatukan kursus, artikel, dan playlist dalam satu ekosistem membership. Akses konten dibatasi secara dinamis sesuai level akun member, reguler atau premium.",
    highlights: [
      "Autentikasi dan otorisasi member yang dibangun dengan Laravel",
      "Logika pembatasan konten untuk member reguler dan premium",
      "Pembayaran otomatis yang langsung membuka konten premium setelah checkout",
      "Modul kursus terstruktur dan playlist video",
      "Pengecekan status member yang cepat setiap kali konten dibuka",
    ],
    stack: ["Laravel", "PHP", "MySQL", "Tailwind CSS", "JavaScript", "Payment Gateway"],
    link: "https://salesmarkethink.com",
  },
  {
    id: "umroh-haji",
    title: "E-Umroh & Haji Management",
    category: "Proyek Fullstack",
    image: "/projects/umroh-haji.webp",
    imageAlt: "Website paket perjalanan haji dan umroh",
    summary: "Reservasi paket dan manajemen jamaah untuk biro perjalanan.",
    quantity: "Sistem Manajemen Travel",
    description:
      "Platform untuk memodernisasi proses bisnis biro perjalanan haji dan umroh. Calon jamaah bisa memilih paket secara transparan, sementara admin mengelola manifes keberangkatan, dokumen jamaah, dan verifikasi pembayaran dari satu dashboard terintegrasi.",
    highlights: [
      "Katalog paket berisi jadwal penerbangan, hotel, rute, dan sisa kuota real-time",
      "Formulir digital jamaah untuk data paspor, NIK, dan vaksin",
      "Unggah bukti transfer dengan notifikasi WhatsApp ke admin",
      "Pelacakan dokumen visa dan paspor di dashboard jamaah",
      "Laporan keuangan dan ekspor manifes untuk maskapai dan hotel",
    ],
    stack: ["Laravel", "PHP", "MySQL", "Tailwind CSS", "WhatsApp Gateway", "SMTP"],
  },
  {
    id: "gran-harmoni",
    title: "Gran Harmoni Cibitung",
    category: "Pengembangan WordPress",
    image: "/projects/gran-harmoni.webp",
    imageAlt: "Website perumahan Gran Harmoni Cibitung",
    summary: "Company profile untuk proyek perumahan di Bekasi.",
    quantity: "Company Profile",
    description:
      "Website resmi proyek perumahan Gran Harmoni Cibitung: brosur digital interaktif yang menyajikan informasi rumah subsidi dan komersial, fasilitas lingkungan, serta progres pembangunan untuk calon pembeli.",
    highlights: [
      "Katalog tipe rumah dengan spesifikasi dan denah",
      "Galeri rumah contoh dan fasilitas perumahan",
      "Peta dan informasi akses ke gerbang tol serta transportasi",
      "Tombol WhatsApp marketing di setiap halaman utama",
      "SEO on-page untuk pencarian properti di Cibitung dan Bekasi",
    ],
    stack: ["WordPress", "Elementor", "SEO", "Desain Responsif"],
  },
  {
    id: "emeralda-resort",
    title: "The Emeralda Resort Bandung",
    category: "Pengembangan WordPress",
    image: "/projects/emeralda-resort.webp",
    imageAlt: "Website The Emeralda Resort Bandung",
    summary: "Company profile untuk hunian resort mewah di Padalarang.",
    quantity: "Company Profile",
    description:
      "theemeraldaresortbandung.com menampilkan kawasan hunian resort eksklusif di Bandung Barat, menonjolkan arsitektur modern yang menyatu dengan alam beserta tipe unit, fasilitas, dan nilai investasinya.",
    highlights: [
      "Galeri foto arsitektur dan lingkungan resort",
      "Detail tipe unit lengkap dengan spesifikasi dan denah",
      "Lead generation lewat WhatsApp dan formulir kontak",
      "Kompresi gambar agar tetap cepat meski banyak foto beresolusi tinggi",
      "Konfigurasi server dan domain untuk stabilitas dan keamanan",
    ],
    stack: ["WordPress", "Elementor", "SEO", "Optimasi Gambar"],
  },
  {
    id: "masuda-rukost",
    title: "Masuda Rukost IPB",
    category: "Pengembangan WordPress",
    image: "/projects/masuda-rukost.webp",
    imageAlt: "Website kos Masuda Rukost IPB",
    summary: "Company profile untuk kos eksklusif di dekat kampus IPB.",
    quantity: "Company Profile",
    description:
      "masudarukostipb.com membantu mahasiswa dan orang tua meninjau kamar, fasilitas, dan lingkungan Masuda Rukost di sekitar Institut Pertanian Bogor sebelum survei langsung.",
    highlights: [
      "Detail tiap tipe kamar: ukuran, furnitur, dan fasilitas dalam kamar",
      "Galeri fasilitas: parkir, WiFi, keamanan 24 jam, dan ruang bersama",
      "Tanya ketersediaan kamar lewat WhatsApp dengan satu klik",
      "Tema mobile-first untuk target pengguna mahasiswa",
      "SEO lokal agar mudah ditemukan di Google Maps sekitar IPB",
    ],
    stack: ["WordPress", "SEO Lokal", "Desain Responsif"],
    link: "https://masudarukostipb.com",
  },
  {
    id: "asuransi-syariah",
    title: "Asuransi Kerugian Syariah",
    category: "Pengembangan WordPress",
    image: "/projects/asuransi-syariah.webp",
    imageAlt: "Website Asuransi Kerugian Syariah",
    summary: "Portal informasi produk perlindungan berbasis syariah.",
    quantity: "Company Profile",
    description:
      "asuransikerugiansyariah.com mengedukasi pengunjung tentang produk perlindungan umum berbasis prinsip tolong-menolong (takaful), menjembatani perusahaan asuransi dengan nasabah yang mencari perlindungan sesuai nilai syariah.",
    highlights: [
      "Direktori produk dari kendaraan dan properti hingga pengangkutan laut",
      "Panduan klaim langkah demi langkah dan formulir polis yang bisa diunduh",
      "Formulir permintaan premi yang langsung masuk ke tim admin",
      "SSL/TLS dan security hardening untuk melindungi data pengunjung",
      "Optimasi kecepatan halaman dan SEO teknis untuk kata kunci keuangan",
    ],
    stack: ["WordPress", "SEO", "Security Hardening", "Desain Responsif"],
    link: "https://asuransikerugiansyariah.com",
  },
  {
    id: "taman-alhambra",
    title: "Taman Alhambra",
    category: "Pengembangan WordPress",
    image: "/projects/taman-alhambra.webp",
    imageAlt: "Landing page perumahan Taman Alhambra",
    summary: "Landing page berkonversi tinggi untuk perumahan islami.",
    quantity: "Landing Page",
    description:
      "Landing page yang berfokus pada konversi, mengarahkan calon pembeli memahami nilai jual Taman Alhambra, melihat galeri unit dan lokasi, lalu mengambil tindakan, semuanya dalam satu halaman.",
    highlights: [
      "Tata letak mengikuti customer journey dari atas ke bawah",
      "Galeri unit dan denah yang ringan dengan lazy loading",
      "Tombol WhatsApp melayang dan formulir kontak singkat",
      "Desain mobile-first untuk trafik dari iklan",
      "Pemasangan analytics untuk mengukur efektivitas kampanye",
    ],
    stack: ["WordPress", "Page Builder", "Lazy Loading", "Analytics"],
    link: "https://tamanalhambra.com",
  },
];

const filters = [
  "Semua",
  "Proyek Fullstack",
  "Pengembangan WordPress",
] as const;

type Filter = (typeof filters)[number];

export function ProjectsSection() {
  const [filter, setFilter] = useState<Filter>("Semua");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  useEffect(() => {
    if (!selectedProject) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setSelectedProject(null);
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedProject]);

  const visibleProjects =
    filter === "Semua"
      ? projects
      : projects.filter((project) => project.category === filter);

  return (
    <>
      <section className="section project-section" id="portfolio">
        <div className="container">
          <div className="project-header">
            <Reveal className="section-heading" >
              <p className="eyebrow">Karya pilihan</p>
              <h2 className="section-title">
                Beberapa proyek yang
                <br />
                <span className="accent-text">pernah saya bangun.</span>
              </h2>
              <p className="section-copy">
                Dari sistem HRIS dan ERP hingga marketplace dan website
                perusahaan, dibangun end-to-end dari database sampai tampilan.
              </p>
            </Reveal>
            <div aria-label="Filter project berdasarkan kategori" className="project-filters">
              {filters.map((item) => (
                <button
                  aria-pressed={filter === item}
                  className={`filter-button${filter === item ? " is-active" : ""}`}
                  key={item}
                  onClick={() => setFilter(item)}
                  type="button"
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          <motion.div className="project-grid" layout>
            <AnimatePresence mode="popLayout">
              {visibleProjects.map((project) => (
                <motion.button
                  aria-label={`Buka case study: ${project.title}, ${project.quantity}`}
                  className="project-card"
                  initial={{ opacity: 0, y: 18, scale: 0.98 }}
                  key={project.id}
                  layout
                  onClick={() => setSelectedProject(project)}
                  type="button"
                  whileHover={{ y: -4 }}
                  exit={{ opacity: 0, y: -8, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.22, ease: "easeOut" }}
                >
                  <div className="project-image-wrap">
                    <Image
                      alt={project.imageAlt}
                      className="project-image"
                      fill
                      sizes="(max-width: 580px) 90vw, (max-width: 820px) 44vw, 360px"
                      src={project.image}
                    />
                    <span className="project-count">{project.quantity}</span>
                  </div>
                  <div className="project-content">
                    <span className="project-category">{project.category}</span>
                    <span className="project-title-row">
                      <span className="project-title">{project.title}</span>
                      <ArrowUpRight aria-hidden="true" className="project-arrow" size={17} />
                    </span>
                    <span className="project-summary">{project.summary}</span>
                  </div>
                </motion.button>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      <AnimatePresence>
        {selectedProject && (
          <motion.div
            animate={{ opacity: 1 }}
            className="modal-backdrop"
            exit={{ opacity: 0 }}
            initial={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
          >
            <motion.section
              aria-labelledby="case-study-title"
              aria-modal="true"
              className="case-modal"
              initial={{ opacity: 0, y: 18, scale: 0.98 }}
              onClick={(event) => event.stopPropagation()}
              role="dialog"
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
            >
              <button
                aria-label="Tutup case study"
                className="modal-close"
                onClick={() => setSelectedProject(null)}
                type="button"
              >
                <X aria-hidden="true" size={18} />
              </button>
              <div className="modal-image-wrap">
                <Image
                  alt={selectedProject.imageAlt}
                  className="modal-image"
                  fill
                  sizes="(max-width: 620px) 90vw, 560px"
                  src={selectedProject.image}
                />
              </div>
              <p className="eyebrow">{selectedProject.category}</p>
              <h2 className="section-title" id="case-study-title">
                {selectedProject.title}
              </h2>
              <p className="modal-description">{selectedProject.description}</p>
              <ul className="modal-highlights">
                {selectedProject.highlights.map((highlight, index) => {
                  const HighlightIcon = [
                    Check,
                    ShieldCheck,
                    Database,
                    Code2,
                    Mail,
                  ][index % 5];

                  return (
                    <li key={highlight}>
                      <HighlightIcon aria-hidden="true" size={15} />
                      {highlight}
                    </li>
                  );
                })}
              </ul>
              <div aria-label="Teknologi proyek" className="modal-tech">
                {selectedProject.stack.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
              {selectedProject.link && (
                <a
                  className="button button-primary modal-link"
                  href={selectedProject.link}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  Kunjungi situs <ArrowUpRight aria-hidden="true" size={15} />
                </a>
              )}
            </motion.section>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
