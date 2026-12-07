"use client";

import {
  AppWindow,
  Blocks,
  Braces,
  Database,
  Globe2,
  SearchCheck,
  ServerCog,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/reveal";

const skills: {
  title: string;
  description: string;
  icon: LucideIcon;
}[] = [
  {
    title: "Frontend Development",
    description: "UI responsif, komponen yang dapat dipakai ulang, dan pengalaman pengguna yang matang.",
    icon: AppWindow,
  },
  {
    title: "Backend Development",
    description:
      "Logika aplikasi, autentikasi, validasi, serta integrasi pembayaran, email/SMTP, dan WhatsApp.",
    icon: ServerCog,
  },
  {
    title: "Fullstack Development",
    description: "Integrasi end-to-end agar seluruh produk tetap cepat dan menyatu.",
    icon: Workflow,
  },
  {
    title: "Database Design",
    description: "Desain skema, relasi antartabel, dan query yang teroptimasi.",
    icon: Database,
  },
  {
    title: "Deployment & DevOps",
    description: "Konfigurasi environment, deployment ke server, dan rilis yang stabil.",
    icon: Blocks,
  },
  {
    title: "SEO Optimization",
    description: "SEO teknis, performa halaman, metadata, dan URL yang ramah SEO.",
    icon: SearchCheck,
  },
  {
    title: "WordPress Development",
    description: "Pengaturan tema dan plugin, landing page, pembaruan UI, dan integrasi bisnis.",
    icon: Globe2,
  },
  {
    title: "Application Architecture",
    description: "Kode yang bersih dan mudah dirawat, dibangun sesuai kebutuhan nyata pengguna dan bisnis.",
    icon: Braces,
  },
];

export function AboutAndSkills() {
  return (
    <section className="section" id="skills">
      <div className="container">
        <div className="skill-header">
          <Reveal>
            <p className="eyebrow">Yang saya kerjakan</p>
            <h2 className="section-title">
              End-to-end development
              <br />
              <span className="accent-text">
                dengan perhatian pada setiap detail.
              </span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="section-copy skill-intro">
              Menggabungkan beragam keahlian untuk membangun intuitive
              interfaces dan robust applications yang fungsional, andal, serta
              scalable.
            </p>
          </Reveal>
        </div>
        <StaggerGroup className="skill-grid">
          {skills.map(({ title, description, icon: Icon }) => (
            <StaggerItem className="skill-card" key={title}>
              <span className="skill-icon">
                <Icon aria-hidden="true" size={20} strokeWidth={1.8} />
              </span>
              <h3 className="skill-title">{title}</h3>
              <p className="skill-description">{description}</p>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
