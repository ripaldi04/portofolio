"use client";

import { ArrowUpRight, Menu, X } from "lucide-react";
import { useState } from "react";
import { whatsappUrl } from "@/components/contact";

const navigation = [
  { label: "Beranda", href: "#home" },
  { label: "Keahlian", href: "#skills" },
  { label: "Teknologi", href: "#tech-stack" },
  { label: "Portofolio", href: "#portfolio" },
  { label: "Sertifikasi", href: "#certifications" },
];

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className="site-header">
      <nav className="container nav-shell" aria-label="Navigasi utama">
        <a className="brand" href="#home" onClick={closeMenu}>
          <span className="brand-mark">MR</span>
          <span>Muhammad Ripaldi</span>
        </a>

        <button
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Tutup menu" : "Buka menu"}
          className="menu-toggle"
          onClick={() => setMenuOpen((open) => !open)}
          type="button"
        >
          {menuOpen ? <X size={19} /> : <Menu size={19} />}
        </button>

        <ul className={`nav-links${menuOpen ? " is-open" : ""}`}>
          {navigation.map((item) => (
            <li key={item.href}>
              <a href={item.href} onClick={closeMenu}>
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          className="button button-primary nav-cta"
          href={whatsappUrl}
          rel="noopener noreferrer"
          target="_blank"
        >
          Hubungi Saya <ArrowUpRight aria-hidden="true" size={15} />
        </a>
      </nav>
    </header>
  );
}
