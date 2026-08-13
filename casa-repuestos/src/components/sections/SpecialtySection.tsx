// ============================================================
// SpecialtySection — Rubros y marcas que trabaja el local
// ============================================================
import SectionTitle from '../ui/SectionTitle';
import { SPECIALTIES, BRANDS } from '../../config/constants';

export default function SpecialtySection() {
  // Duplicamos las marcas para el ticker infinito
  const brandList = [...BRANDS, ...BRANDS];

  return (
    <section id="especialidades" className="specialties-section py-5">
      <div className="container py-4">

        {/* ── Título ── */}
        <SectionTitle
          eyebrow="Lo que hacemos"
          title="Nuestras "
          accentWord="especialidades"
          subtitle="Cubrimos todos los sistemas de tu vehículo con repuestos de primera calidad y asesoramiento técnico especializado."
          dark
        />

        {/* ── Grid de especialidades ── */}
        <div className="row gy-4 mb-5">
          {SPECIALTIES.map((spec) => (
            <div className="col-12 col-sm-6 col-lg-4" key={spec.title}>
              <div className="card specialty-card h-100 p-4">
                <div className="specialty-icon">
                  <i className={`bi ${spec.icon}`}></i>
                </div>
                <h4 className="h6 fw-bold text-white mb-2">{spec.title}</h4>
                <p className="text-white-50 mb-0" style={{ fontSize: '0.875rem', lineHeight: 1.7 }}>
                  {spec.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* ── Marcas ticker ── */}
        <div className="text-center mb-4">
          <span className="section-eyebrow">Marcas que trabajamos</span>
        </div>

        <div className="brands-ticker">
          <div className="brands-track px-4">
            {brandList.map((brand, idx) => (
              <span className="brand-chip" key={`${brand}-${idx}`}>
                <i className="bi bi-dot text-warning me-1"></i>
                {brand}
              </span>
            ))}
          </div>
        </div>

        {/* ── CTA Inferior ── */}
        <div className="text-center mt-5">
          <p className="text-white-50 mb-3">¿No encontrás lo que buscás? Consultanos directamente</p>
          <a
            href={`https://wa.me/5491112345678?text=${encodeURIComponent('Hola! Necesito un repuesto específico...')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-warning fw-bold px-5 py-3"
            style={{ borderRadius: '50px', color: '#1A1A1A', fontSize: '1rem' }}
            id="specialties-whatsapp-cta"
          >
            <i className="bi bi-whatsapp me-2"></i>
            Consultar por repuesto específico
          </a>
        </div>

      </div>
    </section>
  );
}
