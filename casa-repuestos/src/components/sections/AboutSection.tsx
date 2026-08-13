// ============================================================
// AboutSection — Historia del local y equipo de trabajo
// ============================================================
import SectionTitle from '../ui/SectionTitle';
import { TEAM_MEMBERS, FOUNDED_YEAR } from '../../config/constants';

const yearsInBusiness = new Date().getFullYear() - FOUNDED_YEAR;

export default function AboutSection() {
  return (
    <section id="nosotros" className="about-section py-5">
      <div className="container py-4">

        {/* ── Título ── */}
        <SectionTitle
          eyebrow="Nuestra Historia"
          title={`Más de ${yearsInBusiness} años al servicio del`}
          accentWord="automovilista"
          subtitle="Nacimos por pasión al mundo automotor y crecimos gracias a la confianza de nuestros clientes. Hoy somos referentes en la zona con el mejor servicio y stock del mercado."
        />

        {/* ── Historia institucional ── */}
        <div className="row gy-4 align-items-stretch mb-5">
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
                  <h3 className="h5 fw-bold text-dark mb-0">RepuestosYA</h3>
                  <span className="text-secondary small">Fundada en {FOUNDED_YEAR} · Buenos Aires, Argentina</span>
                </div>
              </div>

              <p className="text-secondary mb-3" style={{ lineHeight: 1.8 }}>
                Comenzamos como un pequeño local familiar con el objetivo claro de brindar repuestos de calidad con asesoramiento honesto. Con el tiempo, nos convertimos en una referencia del rubro automotriz en la zona, gracias al compromiso con cada cliente.
              </p>
              <p className="text-secondary mb-4" style={{ lineHeight: 1.8 }}>
                Hoy contamos con un amplio stock de repuestos para todas las marcas y modelos del mercado, trabajando con las mejores marcas nacionales e importadas. Además, expandimos nuestra presencia al canal digital a través de Mercado Libre, Instagram y Facebook.
              </p>

              {/* Checkmarks */}
              <div className="row gy-2">
                {[
                  'Atención personalizada y asesoramiento técnico',
                  'Stock actualizado de repuestos originales y alternativos',
                  'Las mejores marcas del mercado: Gates, NGK, Bosch y más',
                  'Ventas locales y envíos a todo el país por MELI',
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
                { icon: 'bi-star-fill', number: '4.9★', label: 'Calificación promedio', bg: '#1A1A1A', dark: false },
              ].map((metric) => (
                <div className="col-6" key={metric.label}>
                  <div
                    className="card border-0 h-100 p-3 text-center"
                    style={{
                      borderRadius: '1rem',
                      background: metric.bg,
                      color: metric.dark ? '#1A1A1A' : '#fff',
                    }}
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

        {/* ── Equipo ── */}
        <div className="text-center mb-4">
          <span className="section-eyebrow">Nuestro Equipo</span>
          <h3 className="h3 fw-bold text-dark mt-1">Las personas detrás de <span className="text-accent">RepuestosYA</span></h3>
        </div>

        <div className="row gy-4 justify-content-center">
          {TEAM_MEMBERS.map((member) => (
            <div className="col-12 col-sm-6 col-md-3" key={member.id}>
              <div className="card border-0 shadow-sm team-card text-center p-4">
                <div className="team-avatar">{member.initials}</div>
                <h5 className="fw-bold text-dark mb-1" style={{ fontSize: '1rem' }}>{member.name}</h5>
                <span className="text-secondary" style={{ fontSize: '0.85rem' }}>{member.role}</span>
                <div className="mt-3 d-flex justify-content-center gap-2">
                  <span className="badge bg-warning text-dark" style={{ fontSize: '0.7rem', borderRadius: '50px', padding: '4px 10px' }}>
                    <i className="bi bi-check-circle-fill me-1"></i>Activo
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
