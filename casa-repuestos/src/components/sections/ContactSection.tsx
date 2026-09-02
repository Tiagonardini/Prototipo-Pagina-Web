// ============================================================
// ContactSection — Horarios, dirección y mapa de Viedma
// ============================================================
import ContactCard from '../ui/ContactCard';
import SectionTitle from '../ui/SectionTitle';
import {
  BUSINESS_HOURS,
  BUSINESS_ADDRESS,
  BUSINESS_CITY,
  BUSINESS_POSTAL,
  GOOGLE_MAPS_EMBED_URL,
  WHATSAPP_LINK,
  WHATSAPP_DISPLAY,
  BUSINESS_PHONE_FIXED,
  CLOSED_DAYS,
} from '../../config/constants';

export default function ContactSection() {
  return (
    <section id="contacto" className="contact-section py-5">
      <div className="container py-4">

        {/* ── Título ── */}
        <SectionTitle
          eyebrow="Encontranos en Viedma"
          title="Horarios y "
          accentWord="ubicación"
          subtitle="Visitanos en nuestro local en el centro de Viedma o consultanos por WhatsApp. ¡Siempre estamos para ayudarte!"
        />

        <div className="row gy-4 align-items-start">

          {/* ── Columna izquierda: Info de contacto ── */}
          <div className="col-12 col-lg-5">
            <div className="d-flex flex-column gap-3">

              {/* Horarios */}
              <ContactCard icon="bi-clock-fill" title="Horarios de Atención">
                {BUSINESS_HOURS.map((hour) => (
                  <div key={hour.days} className={hour.days !== BUSINESS_HOURS[0].days ? 'mt-3 pt-3 border-top' : ''}>
                    <div className="fw-semibold text-dark mb-1">
                      <i className="bi bi-calendar3 me-2 text-warning"></i>
                      {hour.days}
                    </div>
                    <div className="d-flex flex-column gap-1 ps-3">
                      <span>
                        <span className="hours-badge me-2">
                          <i className="bi bi-sun-fill"></i>
                          Mañana
                        </span>
                        {hour.morning}
                      </span>
                      {hour.afternoon && (
                        <span>
                          <span className="hours-badge me-2">
                            <i className="bi bi-moon-fill"></i>
                            Tarde
                          </span>
                          {hour.afternoon}
                        </span>
                      )}
                    </div>
                  </div>
                ))}
                <div className="mt-3 pt-2 border-top small text-muted">
                  <i className="bi bi-x-circle me-1 text-danger"></i>
                  {CLOSED_DAYS}
                </div>
              </ContactCard>

              {/* Dirección */}
              <ContactCard icon="bi-geo-alt-fill" title="Dirección del Local">
                <div className="fw-semibold text-dark mb-1">{BUSINESS_ADDRESS}</div>
                <div className="text-secondary">{BUSINESS_POSTAL} {BUSINESS_CITY}</div>
                <div className="small mt-1">
                  <i className="bi bi-car-front-fill me-1 text-warning"></i>
                  Centro de Viedma, fácil acceso y estacionamiento cercano
                </div>
                <div className="mt-3">
                  <a
                    href={`https://maps.google.com/?q=Tucumán+43,+Viedma,+Río+Negro,+Argentina`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-outline-warning btn-sm fw-semibold"
                    style={{ borderRadius: '50px' }}
                    id="contact-maps-btn"
                  >
                    <i className="bi bi-map me-1"></i>
                    Ver en Google Maps
                  </a>
                </div>
              </ContactCard>

              {/* WhatsApp */}
              <ContactCard icon="bi-whatsapp" title="Atención por WhatsApp" iconBg="rgba(37, 211, 102, 0.1)">
                <p className="mb-1">
                  Escribinos directamente y te respondemos a la brevedad.
                </p>
                <p className="fw-semibold text-dark mb-1">
                  <i className="bi bi-whatsapp me-2 text-success"></i>
                  {WHATSAPP_DISPLAY}
                </p>
                <p className="fw-semibold text-dark mb-3">
                  <i className="bi bi-telephone-fill me-2 text-secondary"></i>
                  {BUSINESS_PHONE_FIXED} <span className="text-muted fw-normal small">(Tel. Fijo)</span>
                </p>
                <a
                  href={WHATSAPP_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-success fw-bold d-flex align-items-center gap-2 justify-content-center"
                  style={{ borderRadius: '50px', maxWidth: '220px' }}
                  id="contact-whatsapp-btn"
                >
                  <i className="bi bi-whatsapp fs-5"></i>
                  Iniciar conversación
                </a>
              </ContactCard>

            </div>
          </div>

          {/* ── Columna derecha: Mapa ── */}
          <div className="col-12 col-lg-7">
            <div className="card border-0 shadow overflow-hidden" style={{ borderRadius: '1.25rem' }}>
              {/* Header del mapa */}
              <div className="card-header bg-dark border-0 d-flex align-items-center gap-2 py-3 px-4">
                <i className="bi bi-geo-alt-fill text-warning fs-5"></i>
                <span className="text-white fw-semibold">Tucumán 43, Viedma — Scalesi Hnos.</span>
                <a
                  href="https://maps.google.com/?q=Tucumán+43,+Viedma,+Río+Negro,+Argentina"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ms-auto btn btn-outline-warning btn-sm fw-semibold"
                  style={{ borderRadius: '50px', fontSize: '0.75rem' }}
                >
                  <i className="bi bi-box-arrow-up-right me-1"></i>
                  Abrir en Maps
                </a>
              </div>

              {/* Mapa embebido */}
              <div style={{ height: '420px', position: 'relative' }}>
                <iframe
                  src={GOOGLE_MAPS_EMBED_URL}
                  title="Ubicación de Scalesi Hnos. en Viedma, Río Negro"
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  style={{ width: '100%', height: '100%', border: 'none' }}
                ></iframe>
              </div>

              {/* Footer del mapa */}
              <div className="card-footer bg-light border-0 py-3 px-4">
                <div className="d-flex align-items-center gap-2 text-secondary small">
                  <i className="bi bi-pin-map-fill text-warning"></i>
                  <span>Tucumán 43, R8500BEA Viedma, Río Negro, Argentina</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
