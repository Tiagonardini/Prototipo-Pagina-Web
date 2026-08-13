// ============================================================
// Navbar — Menú principal sticky con smooth scroll
// ============================================================
import { useState, useEffect } from 'react';
import { NAV_LINKS, BUSINESS_NAME, WHATSAPP_LINK } from '../../config/constants';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('inicio');
  const [menuOpen, setMenuOpen] = useState(false);

  // Detectar scroll para sombra
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Detectar sección activa con IntersectionObserver
  useEffect(() => {
    const sectionIds = NAV_LINKS.map((l) => l.href.replace('#', ''));
    const observers: IntersectionObserver[] = [];

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActiveSection(id); },
        { rootMargin: '-50% 0px -50% 0px' }
      );
      obs.observe(el);
      observers.push(obs);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, []);

  const handleNavClick = (href: string) => {
    setMenuOpen(false);
    const id = href.replace('#', '');
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav
      className={`navbar navbar-expand-lg navbar-dark bg-dark navbar-custom fixed-top transition-base ${
        scrolled ? 'shadow-lg' : ''
      }`}
      style={{ transition: 'box-shadow 0.3s ease' }}
    >
      <div className="container">
        {/* ── Logo / Marca ── */}
        <a
          className="navbar-brand navbar-brand-logo"
          href="#inicio"
          onClick={(e) => { e.preventDefault(); handleNavClick('#inicio'); }}
        >
          <i className="bi bi-gear-wide-connected me-2" style={{ color: '#FFC107' }}></i>
          <span style={{ color: '#fff' }}>Repuestos</span>
          <span className="brand-accent">YA</span>
        </a>

        {/* ── Toggler ── */}
        <button
          className="navbar-toggler border-0"
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-controls="mainNav"
          aria-expanded={menuOpen}
          aria-label="Abrir menú"
        >
          <i className={`bi ${menuOpen ? 'bi-x-lg' : 'bi-list'} fs-4`} style={{ color: '#FFC107' }}></i>
        </button>

        {/* ── Menú ── */}
        <div className={`collapse navbar-collapse ${menuOpen ? 'show' : ''}`} id="mainNav">
          <ul className="navbar-nav ms-auto mb-2 mb-lg-0 align-items-lg-center gap-lg-1">
            {NAV_LINKS.map((link) => (
              <li className="nav-item" key={link.href}>
                <a
                  className={`nav-link px-3 py-2 ${activeSection === link.href.replace('#', '') ? 'active' : ''}`}
                  href={link.href}
                  onClick={(e) => { e.preventDefault(); handleNavClick(link.href); }}
                >
                  {link.label}
                </a>
              </li>
            ))}

            {/* ── Botón WhatsApp ── */}
            <li className="nav-item ms-lg-3">
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-warning btn-sm fw-bold d-flex align-items-center gap-2 px-3"
                style={{ color: '#1A1A1A', borderRadius: '50px' }}
              >
                <i className="bi bi-whatsapp"></i>
                <span>WhatsApp</span>
              </a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
