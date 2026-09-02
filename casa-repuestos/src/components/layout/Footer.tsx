// ============================================================
// Footer — Pie de página con redes, links y copyright
// ============================================================
import { BUSINESS_NAME, BUSINESS_TAGLINE, NAV_LINKS, SOCIAL_LINKS, WHATSAPP_LINK, WHATSAPP_DISPLAY } from '../../config/constants';
import logoScalesi from '../../assets/local/logo-scalesi.png';

export default function Footer() {
  const handleNavClick = (href: string) => {
    const id = href.replace('#', '');
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer text-white pt-5 pb-4" id="footer">
      <div className="container">
        <div className="row gy-4 mb-4">

          {/* ── Brand ── */}
          <div className="col-12 col-md-4">
            <div className="mb-3">
              <img
                src={logoScalesi}
                alt={`${BUSINESS_NAME} ${BUSINESS_TAGLINE}`}
                width="68"
                height="68"
                style={{
                  height: '68px',
                  width: 'auto',
                  objectFit: 'contain',
                  borderRadius: '6px',
                  background: '#fff',
                  padding: '2px 6px',
                }}
              />
            </div>
            <p className="text-white-50 small mb-3">
              Tu casa de repuestos automotores de confianza en Viedma, Río Negro. Más de 20 años en el rubro con atención personalizada y calidad garantizada.
            </p>
            <div className="d-flex gap-2">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-social-link"
                  aria-label={social.name}
                  title={social.name}
                >
                  <i className={`bi ${social.icon}`}></i>
                </a>
              ))}
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-social-link"
                aria-label="WhatsApp"
                title="WhatsApp"
              >
                <i className="bi bi-whatsapp"></i>
              </a>
            </div>
          </div>

          {/* ── Links rápidos ── */}
          <div className="col-6 col-md-4">
            <h6 className="text-warning fw-bold mb-3 text-uppercase" style={{ fontSize: '0.8rem', letterSpacing: '1px' }}>
              Navegación
            </h6>
            <ul className="list-unstyled d-flex flex-column gap-2">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="footer-nav-link"
                    onClick={(e) => { e.preventDefault(); handleNavClick(link.href); }}
                  >
                    <i className="bi bi-chevron-right me-1" style={{ fontSize: '0.7rem' }}></i>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* ── Contacto rápido ── */}
          <div className="col-6 col-md-4">
            <h6 className="text-warning fw-bold mb-3 text-uppercase" style={{ fontSize: '0.8rem', letterSpacing: '1px' }}>
              Contacto Rápido
            </h6>
            <div className="d-flex flex-column gap-2 small text-white-50">
              <div className="d-flex align-items-center gap-2">
                <i className="bi bi-clock-fill text-warning flex-shrink-0"></i>
                <span>Lun–Vie: 08:00–12:30 / 16:00–20:30</span>
              </div>
              <div className="d-flex align-items-center gap-2">
                <i className="bi bi-geo-alt-fill text-warning flex-shrink-0"></i>
                <span>Tucumán 43, Viedma, Río Negro</span>
              </div>
              <div className="d-flex align-items-center gap-2">
                <i className="bi bi-whatsapp text-warning flex-shrink-0"></i>
                <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="text-white-50 text-decoration-none">
                  {WHATSAPP_DISPLAY}
                </a>
              </div>
            </div>
          </div>
        </div>

        <hr className="footer-divider" />

        <div className="d-flex flex-column flex-md-row align-items-center justify-content-between gap-2 pt-1">
          <p className="text-white-50 small mb-0">
            &copy; {currentYear} <strong className="text-white">{BUSINESS_NAME}</strong> · CUIT 30-71015076-8 · Todos los derechos reservados.
          </p>
          <div className="d-flex align-items-center gap-3">
            <a
              href="/privacidad.html"
              className="text-white-50 small text-decoration-none"
              style={{ transition: 'color 0.2s' }}
              onMouseEnter={(e) => (e.currentTarget.style.color = '#FFC107')}
              onMouseLeave={(e) => (e.currentTarget.style.color = '')}
            >
              Política de Privacidad
            </a>
            <span className="text-white-50 small">·</span>
            <a
              href="/terminos.html"
              className="text-white-50 small text-decoration-none"
              style={{ transition: 'color 0.2s' }}
              onMouseEnter={(e) => (e.currentTarget.style.color = '#FFC107')}
              onMouseLeave={(e) => (e.currentTarget.style.color = '')}
            >
              Términos y Condiciones
            </a>
            <span className="text-white-50 small">·</span>
            <p className="text-white-50 small mb-0">
              Hecho con <i className="bi bi-heart-fill text-danger mx-1"></i> en Viedma, Rio Negro
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
