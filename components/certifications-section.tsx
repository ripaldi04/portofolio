"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, FileText, X } from "lucide-react";
import { useEffect, useState } from "react";
import { whatsappUrl } from "@/components/contact";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/reveal";

type Certification = {
  id: string;
  title: string;
  issuer: string;
  date: string;
  image: string;
  pdf?: string;
};

const certifications: Certification[] = [
  {
    id: "alibaba-cloud",
    title: "Alibaba Cloud Certified Developer",
    issuer: "Alibaba Cloud",
    date: "Berlaku hingga Jul 2026",
    image: "/certificates/alibaba-cloud.webp",
  },
  {
    id: "fswd-kompetensi",
    title: "Full-Stack Web Development",
    issuer: "PT Global Investment Institusi · MSIB Batch 7",
    date: "Des 2024 · Predikat Very Good",
    image: "/certificates/msib7-fswd-kompetensi.webp",
    pdf: "/certificates/msib7-fswd-kompetensi.pdf",
  },
  {
    id: "fswd-penyelesaian",
    title: "MSIB Batch 7 – Essential Programming Course",
    issuer: "PT Global Investment Institusi · Kampus Merdeka",
    date: "Sep – Des 2024",
    image: "/certificates/msib7-fswd-penyelesaian.webp",
    pdf: "/certificates/msib7-fswd-penyelesaian.pdf",
  },
  {
    id: "uiux-design",
    title: "UI/UX Design and Development",
    issuer: "LearningX · Xpresso 4",
    date: "Des 2024",
    image: "/certificates/uiux-design.webp",
    pdf: "/certificates/uiux-design.pdf",
  },
  {
    id: "studi-independen",
    title: "Studi Independen Bersertifikat Angkatan 7",
    issuer: "Kampus Merdeka · PT Global Investment Institusi",
    date: "2024",
    image: "/certificates/studi-independen.webp",
    pdf: "/certificates/studi-independen.pdf",
  },
];

export function CertificationsSection() {
  const [selected, setSelected] = useState<Certification | null>(null);

  useEffect(() => {
    if (!selected) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setSelected(null);
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selected]);

  return (
    <>
      <section className="section" id="certifications">
        <div className="container">
          <Reveal className="section-heading">
            <p className="eyebrow">Belajar &amp; berkembang</p>
            <h2 className="section-title">
              Sertifikasi
            </h2>
            <p className="section-copy">
              Sertifikasi profesional yang membuktikan keahlian saya di bidang
              pengembangan web. Pilih salah satu untuk melihatnya.
            </p>
          </Reveal>
          <StaggerGroup className="certification-grid">
            {certifications.map((cert) => (
              <StaggerItem key={cert.id}>
                <button
                  aria-label={`Lihat sertifikat: ${cert.title}`}
                  className="certification-card"
                  onClick={() => setSelected(cert)}
                  type="button"
                >
                  <span className="certification-thumb">
                    <Image
                      alt=""
                      className="certification-image"
                      fill
                      sizes="(max-width: 580px) 90vw, (max-width: 820px) 44vw, 360px"
                      src={cert.image}
                    />
                  </span>
                  <span className="certification-body">
                    <span className="certification-title">{cert.title}</span>
                    <span className="certification-org">{cert.issuer}</span>
                    <span className="certification-date">{cert.date}</span>
                  </span>
                </button>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      <AnimatePresence>
        {selected && (
          <motion.div
            animate={{ opacity: 1 }}
            className="modal-backdrop"
            exit={{ opacity: 0 }}
            initial={{ opacity: 0 }}
            onClick={() => setSelected(null)}
          >
            <motion.section
              animate={{ opacity: 1, y: 0, scale: 1 }}
              aria-labelledby="certificate-title"
              aria-modal="true"
              className="case-modal certificate-modal"
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              initial={{ opacity: 0, y: 18, scale: 0.98 }}
              onClick={(event) => event.stopPropagation()}
              role="dialog"
              transition={{ duration: 0.2, ease: "easeOut" }}
            >
              <button
                aria-label="Tutup sertifikat"
                className="modal-close"
                onClick={() => setSelected(null)}
                type="button"
              >
                <X aria-hidden="true" size={18} />
              </button>
              <Image
                alt={`Sertifikat ${selected.title}`}
                className="certificate-full"
                height={1000}
                sizes="(max-width: 620px) 90vw, 560px"
                src={selected.image}
                width={1400}
              />
              <p className="eyebrow">{selected.issuer}</p>
              <h2 className="section-title" id="certificate-title">
                {selected.title}
              </h2>
              <p className="modal-description">{selected.date}</p>
              <a
                className="button button-primary"
                href={selected.pdf ?? selected.image}
                rel="noopener noreferrer"
                target="_blank"
              >
                {selected.pdf ? (
                  <>
                    <FileText aria-hidden="true" size={15} /> Buka PDF
                  </>
                ) : (
                  <>
                    Lihat ukuran penuh <ArrowUpRight aria-hidden="true" size={15} />
                  </>
                )}
              </a>
            </motion.section>
          </motion.div>
        )}
      </AnimatePresence>

      <section className="contact-strip">
        <div className="container contact-strip-inner">
          <div>
            <p className="eyebrow">Sedang mencari developer?</p>
            <h2 className="section-title">Mari berdiskusi.</h2>
            <p className="section-copy">
              Saya terbuka untuk posisi Fullstack Web Developer. Hubungi saya untuk berdiskusi lebih lanjut.
            </p>
          </div>
          <a
            className="button button-primary"
            href={whatsappUrl}
            rel="noopener noreferrer"
            target="_blank"
          >
            Hubungi Saya <span aria-hidden="true">↗</span>
          </a>
        </div>
      </section>
    </>
  );
}
