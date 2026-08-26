// ============================================================
// AboutSection — Historia institucional y métricas
// ============================================================
import SectionTitle from '../ui/SectionTitle';
import { FOUNDED_YEAR } from '../../config/constants';

const yearsInBusiness = new Date().getFullYear() - FOUNDED_YEAR;

export default function AboutSection() {
  return (
    <section id="nosotros" className="about-section py-5">
      <div className="container py-4">

        {/* ── Título ── */}
        <SectionTitle
          eyebrow="Nuestra Historia"
          title={`Más de ${yearsInBusiness} años al servicio del automovilista`}
          accentWord="automovilista"
          subtitle="Nacimos en Viedma con pasión por el mundo automotor y crecimos gracias a la confianza de nuestros clientes. Hoy somos referentes en la región patagónica."
        />

        {/* ── Historia institucional ── */}
        <div className="row gy-4 align-items-stretch">
          {/* Texto */}
          <div className="col-12 col-md-7">
            <div className="card border-0 shadow-sm h-100 p-4" style={{ borderRadius: '1.25rem' }}>
              <div className="d-flex align-items-center gap-3 mb-4">
                <div
                  className="rounded-3 d-flex align-items-center justify-content-center flex-shrink-0"
                  style={{ width: 56, height: 56, background: 'rgba(255, 193, 7, 0.12)', border: '1px solid rgba(255,193,7,0.25)' }}
                >
                  <i className="bi bi-building fs-4 text-warning"></i>
                </div>
                <div>
                  <h3 className="h5 fw-bold text-dark mb-0">Scalesi Hnos. SA</h3>
                  <span className="text-secondary small">Fundada en {FOUNDED_YEAR} · Tucumán 43, Viedma, Río Negro</span>
                </div>
              </div>

              <p className="text-secondary mb-3" style={{ lineHeight: 1.8 }}>
                Comenzamos como un emprendimiento familiar en Viedma con el objetivo claro de brindar repuestos de calidad y asesoramiento honesto a toda la región patagónica. Con el tiempo, nos convertimos en una referencia del rubro automotriz en la Patagonia.
              </p>
              <p className="text-secondary mb-4" style={{ lineHeight: 1.8 }}>
                Hoy contamos con un amplio stock de repuestos y autopartes para todas las marcas y modelos del mercado, trabajando con las mejores marcas nacionales e importadas. Nuestra fortaleza es la atención personalizada y el conocimiento técnico de nuestro equipo.
              </p>

              <div className="row gy-2">
                {[
                  'Atención personalizada y asesoramiento técnico especializado',
                  'Stock actualizado de repuestos originales y alternativos',
                  'Las mejores marcas: Gates, NGK, Bosch, Monroe y más',
                  'Servicio a particulares, talleres y flotas vehiculares',
                ].map((item) => (
                  <div className="col-12" key={item}>
                    <div className="d-flex align-items-center gap-2">
                      <div className="rounded-circle d-flex align-items-center justify-content-center flex-shrink-0"
                        style={{ width: 22, height: 22, background: '#FFC107', minWidth: 22 }}>
                        <i className="bi bi-check-lg text-dark" style={{ fontSize: '0.75rem' }}></i>
                      </div>
                      <span className="text-dark small fw-medium">{item}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Métricas */}
          <div className="col-12 col-md-5">
            <div className="row gy-3 h-100">
              {[
                { icon: 'bi-calendar-check', number: `${yearsInBusiness}+`, label: 'Años de experiencia', bg: '#FFC107', dark: true },
                { icon: 'bi-people-fill', number: '5k+', label: 'Clientes satisfechos', bg: '#1A1A1A', dark: false },
                { icon: 'bi-boxes', number: '10k+', label: 'Repuestos en stock', bg: '#FFC107', dark: true },
                { icon: 'bi-star-fill', number: '4.0★', label: 'Calificación promedio', bg: '#1A1A1A', dark: false },
              ].map((metric) => (
                <div className="col-6" key={metric.label}>
                  <div
                    className="card border-0 h-100 p-3 text-center"
                    style={{ borderRadius: '1rem', background: metric.bg, color: metric.dark ? '#1A1A1A' : '#fff' }}
                  >
                    <i className={`bi ${metric.icon} fs-3 mb-2`}></i>
                    <div className="fw-black fs-3 mb-1" style={{ lineHeight: 1 }}>{metric.number}</div>
                    <div className="small opacity-75 fw-medium">{metric.label}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
