/*
 * SEMUA TEKS DAN GAMBAR DI MEJA 3D ADA DI SINI.
 * Mau menambah proyek, mengganti teks, atau memperbarui sertifikat? Cukup ubah file ini.
 * Kode 3D di folder scene/ tidak perlu disentuh.
 */

export type Project = {
  /** Kode singkat dan unik. Dipakai juga oleh SKILLS (kolom "open") untuk membuka proyek ini. */
  id: string;
  title: string;
  kind: string;
  description: string;
  features: string[];
  technologies: string;
  image: string;
  imageAlt: string;
  /** Alamat website. Kosongkan bila tidak bisa dikunjungi umum. */
  link?: string;
};

export type Skill = {
  title: string;
  description: string;
  technologies: string[];
  /** Catatan kecil di bawah daftar teknologi. */
  also?: string;
  /** Bukti pemakaian. "open" berisi id proyek, atau "wp" untuk folder WordPress. */
  usedIn: { name: string; detail: string; open?: string }[];
};

export const PROFILE = {
  name: "Muhammad Ripaldi",
  role: "Fullstack Web Developer",
  photo: "/desk/ripaldi-meja.webp",
  cv: "/Muhammad-Ripaldi-CV.pdf",
  /** Dua catatan di buku profil: angka, lalu dua baris keterangan. */
  stats: [
    { value: "1+", label: ["tahun", "pengalaman"] },
    { value: "10+", label: ["proyek", "selesai"] },
  ],
  about: [
    "Lulusan S1 Teknologi Informasi dengan pengalaman mengembangkan aplikasi HRIS dan ERP.",
    "Saya mengerjakan aplikasi web dari frontend, backend, hingga database, dengan fokus pada kode yang bersih, mudah dirawat, dan siap berkembang.",
  ],
  /** Versi pendek untuk jendela "Tentang saya" di komputer. */
  short: [
    "Lulusan S1 Teknologi Informasi dengan pengalaman mengembangkan aplikasi HRIS dan ERP.",
    "Saya mengerjakan aplikasi web dari frontend, backend, hingga database.",
  ],
};

export const CONTACT = {
  whatsapp: "https://wa.me/62895613114144",
  email: "muhammadripaldi383@gmail.com",
  github: "https://github.com/ripaldi04",
};

/** Isi folder "Fullstack" di komputer. */
export const PROJECTS: Project[] = [
  {
    id: "hris",
    title: "HRIS Microservices",
    kind: "Sistem SDM",
    description:
      "Sistem SDM dengan arsitektur microservices ASP.NET Core. Tim HR mengelola karyawan, memantau absensi dan cuti, memproses gaji bulanan beserta slipnya, dan meninjau jejak audit dari satu dashboard. Antar-service berkomunikasi lewat event RabbitMQ di balik gateway Nginx.",
    features: [
      "Identity service dengan JWT, refresh token, role, dan verifikasi dua langkah (TOTP)",
      "Pengelolaan karyawan, departemen, dan jabatan lewat aplikasi web MVC",
      "Absensi masuk/pulang serta pengajuan dan persetujuan cuti",
      "Penggajian bulanan dan slip gaji yang bisa diunduh",
      "Notifikasi email dan audit log berbasis event (outbox pattern)",
    ],
    technologies: "ASP.NET Core (.NET 10), SQL Server, RabbitMQ, Nginx, Docker, GitLab CI",
    image: "/projects/hris-v2.webp",
    imageAlt: "Dashboard HRIS berisi ringkasan karyawan, kehadiran, dan cuti",
  },
  {
    id: "uqibla",
    title: "Uqibla",
    kind: "Marketplace produk digital",
    description:
      "Marketplace belajar digital tempat pembaca membeli e-book, mendaftar event, dan membaca artikel. Kreator bisa menjual e-book, sementara affiliate mempromosikan produk dengan link sendiri dan mendapat komisi.",
    features: [
      "Toko e-book dengan bundling, kategori, dan harga diskon",
      "Tiket event dengan jenis tiket dan landing page yang bisa diatur",
      "Program affiliate dengan pelacakan link, konversi, dan komisi",
      "Pembayaran Midtrans dengan akses otomatis ke produk",
      "Panel admin dengan notifikasi WhatsApp dan audit log",
    ],
    technologies: "Laravel 13, PHP 8.3, Filament, MySQL, Tailwind CSS, Midtrans",
    image: "/projects/uqibla.webp",
    imageAlt: "Beranda Uqibla yang menampilkan e-book unggulan",
    link: "https://uqibla.asia",
  },
  {
    id: "pelestari",
    title: "Pelestari Hub",
    kind: "ERP internal",
    description:
      "Platform operasional internal PT Peduli Lestari Indonesia. Setiap divisi bekerja dari dashboard masing-masing: keuangan, HR, general affair, dan pelatihan.",
    features: [
      "Akuntansi: jurnal, buku besar, jurnal penutup, dan rekonsiliasi bank",
      "Laporan laba rugi, neraca, neraca saldo, dan arus kas",
      "Invoice, RAB, dan pelacakan purchase order",
      "Dashboard berbasis role untuk setiap divisi",
      "Ekspor Excel/PDF, OCR KTP dan SIM, serta web push notification",
    ],
    technologies: "Next.js, React, TypeScript, NextAuth, MySQL, Tailwind CSS, shadcn/ui",
    image: "/projects/pelestari-hub-v3.webp",
    imageAlt: "Halaman Jurnal Umum di Pelestari Hub",
  },
  {
    id: "bisnis",
    title: "Bisnis & Hukum",
    kind: "Platform edukasi",
    description:
      "Platform yang menggabungkan marketplace e-book bertema bisnis dan hukum, pendaftaran kelas live, dan reservasi event offline.",
    features: [
      "Penjualan dan pengiriman e-book otomatis",
      "Pendaftaran kelas live yang terhubung dengan data peserta",
      "Modul event offline dari publikasi hingga tiket",
      "Integrasi payment gateway untuk checkout",
      "Dashboard admin untuk penjualan, peserta, dan pendaftar event",
    ],
    technologies: "Laravel, PHP, MySQL, Tailwind CSS, JavaScript, Payment Gateway",
    image: "/projects/bisnis-hukum.webp",
    imageAlt: "Beranda platform Bisnis & Hukum",
    link: "https://bisnisdanhukum.com",
  },
  {
    id: "sales",
    title: "Salesmarkethink",
    kind: "Platform membership",
    description:
      "Kursus, artikel, dan playlist dalam satu ekosistem membership. Akses konten dibatasi sesuai level member, reguler atau premium.",
    features: [
      "Autentikasi dan otorisasi member",
      "Pembatasan konten untuk member reguler dan premium",
      "Pembayaran otomatis yang langsung membuka konten premium",
      "Modul kursus terstruktur dan playlist video",
      "Pengecekan status member setiap kali konten dibuka",
    ],
    technologies: "Laravel, PHP, MySQL, Tailwind CSS, JavaScript, Payment Gateway",
    image: "/projects/salesmarkethink.webp",
    imageAlt: "Beranda platform membership Salesmarkethink",
    link: "https://salesmarkethink.com",
  },
  {
    id: "umroh",
    title: "E-Umroh & Haji Management",
    kind: "Sistem manajemen travel",
    description:
      "Platform untuk biro perjalanan haji dan umroh. Calon jamaah memilih paket secara transparan, sementara admin mengelola manifes, dokumen, dan verifikasi pembayaran dari satu dashboard.",
    features: [
      "Katalog paket dengan jadwal, hotel, rute, dan sisa kuota real-time",
      "Formulir digital jamaah untuk paspor, NIK, dan vaksin",
      "Unggah bukti transfer dengan notifikasi WhatsApp ke admin",
      "Pelacakan dokumen visa dan paspor",
      "Laporan keuangan dan ekspor manifes",
    ],
    technologies: "Laravel, PHP, MySQL, Tailwind CSS, WhatsApp Gateway, SMTP",
    image: "/projects/umroh-haji.webp",
    imageAlt: "Website paket perjalanan haji dan umroh",
  },
];

/** Isi folder "WordPress" di komputer. */
export const WORDPRESS_SITES = [
  {
    title: "Gran Harmoni Cibitung",
    description: "Company profile untuk proyek perumahan di Bekasi.",
    image: "/projects/gran-harmoni.webp",
  },
  {
    title: "The Emeralda Resort Bandung",
    description: "Company profile untuk hunian resort di Padalarang.",
    image: "/projects/emeralda-resort.webp",
  },
  {
    title: "Masuda Rukost IPB",
    description: "Company profile untuk kos eksklusif di dekat kampus IPB.",
    image: "/projects/masuda-rukost.webp",
  },
  {
    title: "Asuransi Kerugian Syariah",
    description: "Portal informasi produk perlindungan berbasis syariah.",
    image: "/projects/asuransi-syariah.webp",
  },
  {
    title: "Taman Alhambra",
    description: "Landing page untuk perumahan islami.",
    image: "/projects/taman-alhambra.webp",
  },
];

/** Lima bingkai di dinding, urut dari kiri atas. Ukuran bingkainya ada di scene/certificate-wall.js. */
export const CERTIFICATES = [
  {
    title: "Alibaba Cloud Certified Developer",
    issuer: "Alibaba Cloud",
    date: "Berlaku sampai Jul 2026 (sudah berakhir)",
    image: "/certificates/alibaba-cloud.webp",
  },
  {
    title: "Full-Stack Web Development",
    issuer: "PT Global Investment Institusi, MSIB Batch 7",
    date: "Des 2024, predikat Very Good",
    image: "/certificates/msib7-fswd-kompetensi.webp",
  },
  {
    title: "Essential Programming Course",
    issuer: "PT Global Investment Institusi, MSIB Batch 7",
    date: "Sep–Des 2024",
    image: "/certificates/msib7-fswd-penyelesaian.webp",
  },
  {
    title: "UI/UX Design and Development",
    issuer: "LearningX, Xpresso 4",
    date: "Des 2024",
    image: "/certificates/uiux-design.webp",
  },
  {
    title: "Studi Independen Bersertifikat Angkatan 7",
    issuer: "Kampus Merdeka",
    date: "2024",
    image: "/certificates/studi-independen.webp",
  },
];

/** Enam buku di meja, urut dari kiri. Warna dan ukuran bukunya ada di scene/bookshelf.js. */
export const SKILLS: Skill[] = [
  {
    title: "Frontend",
    description: "UI responsif dan komponen yang bisa dipakai ulang.",
    technologies: ["HTML", "JavaScript", "Next.js", "Tailwind CSS"],
    usedIn: [
      {
        name: "Pelestari Hub",
        detail: "Dashboard berbeda untuk setiap role, dibangun dengan Next.js dan Tailwind CSS.",
        open: "pelestari",
      },
    ],
  },
  {
    title: "Backend",
    description: "Logika aplikasi, autentikasi, validasi, dan integrasi layanan.",
    technologies: ["Laravel", "ASP.NET Core", "PHP", "C#", "Python"],
    usedIn: [
      { name: "HRIS Microservices", detail: "Login JWT dan verifikasi dua langkah.", open: "hris" },
      { name: "Uqibla", detail: "Pembayaran Midtrans dan komisi affiliate.", open: "uqibla" },
      { name: "Website membership gym", detail: "Memakai Python. Dibuat saat studi independen." },
    ],
  },
  {
    title: "Database",
    description: "Desain skema, relasi antartabel, dan query yang teroptimasi.",
    technologies: ["MySQL", "SQL Server", "MongoDB"],
    also: "Juga: PostgreSQL",
    usedIn: [
      { name: "Uqibla", detail: "MySQL untuk e-book, event, dan affiliate.", open: "uqibla" },
      {
        name: "HRIS Microservices",
        detail: "SQL Server untuk data karyawan dan penggajian.",
        open: "hris",
      },
      { name: "Website membership gym", detail: "Memakai MongoDB. Dibuat saat studi independen." },
    ],
  },
  {
    title: "Arsitektur",
    description: "Kode yang mudah dirawat, sesuai kebutuhan pengguna dan bisnis.",
    technologies: ["Microservices", "RabbitMQ"],
    usedIn: [
      {
        name: "HRIS Microservices",
        detail: "Antar-service berkomunikasi lewat event RabbitMQ, dengan outbox pattern.",
        open: "hris",
      },
    ],
  },
  {
    title: "DevOps",
    description: "Konfigurasi environment, deployment ke server, dan rilis yang stabil.",
    technologies: ["Docker", "Nginx", "Git dan GitHub", "GitLab CI"],
    usedIn: [
      {
        name: "HRIS Microservices",
        detail: "Berjalan di Docker, di balik gateway Nginx, dengan GitLab CI.",
        open: "hris",
      },
    ],
  },
  {
    title: "WordPress",
    description: "Tema, plugin, landing page, dan performa halaman.",
    technologies: ["WordPress", "SEO teknis"],
    usedIn: [
      {
        name: "Lima website",
        detail:
          "Gran Harmoni Cibitung, The Emeralda Resort Bandung, Masuda Rukost IPB, Asuransi Kerugian Syariah, dan Taman Alhambra.",
        open: "wp",
      },
    ],
  },
];

/** Pilihan balasan di HP. "whatsapp" adalah pesan yang sudah terisi saat WhatsApp terbuka. */
export const REPLIES = [
  {
    choice: "Saya mau menawarkan pekerjaan",
    answer: "Terima kasih! Boleh ceritakan posisi dan perusahaannya? Kita lanjut di WhatsApp, ya.",
    whatsapp:
      "Halo Ripaldi, saya sudah melihat portofolio Anda dan ingin membicarakan peluang kerja.",
  },
  {
    choice: "Saya punya proyek",
    answer: "Menarik! Ceritakan kebutuhannya di WhatsApp, ya.",
    whatsapp:
      "Halo Ripaldi, saya sudah melihat portofolio Anda. Saya punya proyek dan ingin berdiskusi.",
  },
  {
    choice: "Cuma mau menyapa",
    answer: "Salam kenal juga! Kalau mau lanjut ngobrol, saya ada di WhatsApp.",
    whatsapp: "Halo Ripaldi, saya baru melihat portofolio Anda. Salam kenal!",
  },
];

/** Kode yang diketik di monitor. */
export const CODE_LINES = `const ripaldi = {
  nama: "Muhammad Ripaldi",
  peran: "Fullstack Web Developer",
  lulusan: "S1 Teknologi Informasi",
  stack: ["Next.js", "Laravel", ".NET"],
  minuman: "kopi",
  proyek: ${PROJECTS.length + WORDPRESS_SITES.length},
};

function kerja() {
  minumKopi();
  bangun(ripaldi.proyek);
}

export default ripaldi;`.split("\n");
