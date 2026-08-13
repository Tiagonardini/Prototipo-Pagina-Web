// ============================================================
// HeroSection — Banner principal con llamado a la acción
// ============================================================
import { BUSINESS_TAGLINE, BUSINESS_DESCRIPTION, WHATSAPP_LINK, FOUNDED_YEAR } from '../../config/constants';

const yearsInBusiness = new Date().getFullYear() - FOUNDED_YEAR;

export default function HeroSection() {
  const scrollToContact = () => {
    document.getElementById('contacto')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="inicio" className="hero-section d-flex align-items-center">
      <div className="container py-5" style={{ paddingTop: '100px !important' }}>
        <div className="row align-items-center gy-5">

          {/* ── Columna izquierda: Texto ── */}
          <div className="col-12 col-lg-6 animate-fade-left">
            {/* Badge */}
            <div className="mb-4">
              <span className="hero-badge">
                <i className="bi bi-shield-fill-check"></i>
                Calidad Garantizada desde {FOUNDED_YEAR}
              </span>
            </div>

            {/* Título */}
            <h1 className="hero-title mb-4">
              El repuesto que<br />
              necesitás, <span className="accent">cuando lo</span><br />
              <span className="accent">necesitás</span>
            </h1>

            {/* Descripción */}
            <p className="hero-subtitle mb-5">
              {BUSINESS_DESCRIPTION}
            </p>

            {/* CTAs */}
            <div className="d-flex flex-wrap gap-3 mb-5">
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-warning btn-lg fw-bold d-flex align-items-center gap-2 px-4"
                style={{ borderRadius: '50px', color: '#1A1A1A' }}
                id="hero-whatsapp-cta"
              >
                <i className="bi bi-whatsapp fs-5"></i>
                Consultar por WhatsApp
              </a>
              <button
                className="btn btn-outline-light btn-lg fw-semibold d-flex align-items-center gap-2 px-4"
                style={{ borderRadius: '50px' }}
                onClick={scrollToContact}
                id="hero-contact-cta"
              >
                <i className="bi bi-geo-alt fs-5"></i>
                Cómo llegar
              </button>
            </div>

            {/* Stats */}
            <div className="hero-stats">
              <div className="hero-stat">
                <span className="stat-number">{yearsInBusiness}+</span>
                <span className="stat-label">Años de<br />experiencia</span>
              </div>
              <div className="hero-stat" style={{ borderLeft: '1px solid rgba(255,255,255,0.1)', paddingLeft: '2rem' }}>
                <span className="stat-number">10k+</span>
                <span className="stat-label">Repuestos<br />en stock</span>
              </div>
              <div className="hero-stat" style={{ borderLeft: '1px solid rgba(255,255,255,0.1)', paddingLeft: '2rem' }}>
                <span className="stat-number">98%</span>
                <span className="stat-label">Clientes<br />satisfechos</span>
              </div>
            </div>
          </div>

          {/* ── Columna derecha: Visual ── */}
          <div className="col-12 col-lg-6 animate-fade-right d-flex justify-content-center">
            <div className="hero-image-card" style={{ maxWidth: '420px', width: '100%' }}>
              {/* Cabecera de la card */}
              <div className="d-flex align-items-center gap-2 mb-4">
                <div className="rounded-circle" style={{ width: 12, height: 12, background: '#FF5F57' }}></div>
                <div className="rounded-circle" style={{ width: 12, height: 12, background: '#FEBC2E' }}></div>
                <div className="rounded-circle" style={{ width: 12, height: 12, background: '#28C840' }}></div>
                <span className="text-white-50 ms-2" style={{ fontSize: '0.8rem' }}>Nuestras Especialidades</span>
              </div>

              {/* Grilla de íconos */}
              <div className="hero-icon-grid mb-4">
                {[
                  { icon: 'bi-gear-wide-connected', label: 'Distribución' },
                  { icon: 'bi-shield-fill-check', label: 'Frenos' },
                  { icon: 'bi-droplet-fill', label: 'Mangueras' },
                  { icon: 'bi-funnel-fill', label: 'Filtros' },
                  { icon: 'bi-lightning-fill', label: 'Eléctrico' },
                  { icon: 'bi-wrench-adjustable', label: 'Suspensión' },
                ].map((item) => (
                  <div className="hero-icon-item" key={item.label}>
                    <i className={`bi ${item.icon}`}></i>
                    <span>{item.label}</span>
                  </div>
                ))}
              </div>

              {/* Banner MELI */}
              <div
                className="rounded-3 p-3 d-flex align-items-center gap-3"
                style={{ background: 'rgba(255, 230, 0, 0.08)', border: '1px solid rgba(255, 230, 0, 0.2)' }}
              >
                <div className="rounded-2 d-flex align-items-center justify-content-center flex-shrink-0"
                  style={{ width: 44, height: 44, background: '#FFE600' }}>
                  <i className="bi bi-bag-heart-fill text-dark fs-5"></i>
                </div>
                <div>
                  <div className="text-white fw-semibold" style={{ fontSize: '0.85rem' }}>También en Mercado Libre</div>
                  <div className="text-white-50" style={{ fontSize: '0.75rem' }}>Envíos a todo el país · Compra segura</div>
                </div>
                <i className="bi bi-chevron-right text-warning ms-auto"></i>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* ── Indicador de scroll ── */}
      <div
        className="position-absolute bottom-0 start-50 translate-middle-x pb-4 d-none d-lg-block"
        style={{ animation: 'float 2s ease-in-out infinite' }}
      >
        <i className="bi bi-chevron-double-down text-white-50 fs-4"></i>
      </div>
    </section>
  );
}
