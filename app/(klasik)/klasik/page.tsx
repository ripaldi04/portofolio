import { AboutAndSkills } from "@/components/about-and-skills";
import { whatsappUrl } from "@/components/contact";
import { CertificationsSection } from "@/components/certifications-section";
import { HeroSection } from "@/components/hero-section";
import { ProjectsSection } from "@/components/projects-section";
import { SiteHeader } from "@/components/site-header";
import { TechStackSection } from "@/components/tech-stack-section";

export default function ClassicPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <HeroSection />
        <AboutAndSkills />
        <TechStackSection />
        <ProjectsSection />
        <CertificationsSection />
      </main>
      <footer className="site-footer">
        <div className="container footer-inner">
          <a className="brand footer-brand" href="#home" aria-label="Kembali ke atas">
            <span className="brand-mark">MR</span>
            <span>Muhammad Ripaldi</span>
          </a>
          <p>Dirancang &amp; dibangun dengan sepenuh hati. © 2026.</p>
          {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
          <a className="footer-link" href="/">
            Versi meja 3D
          </a>
          <a
            className="footer-link"
            href={whatsappUrl}
            rel="noopener noreferrer"
            target="_blank"
          >
            Ayo bekerja sama <span aria-hidden="true">↗</span>
          </a>
        </div>
      </footer>
    </>
  );
}
