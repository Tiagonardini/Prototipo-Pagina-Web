// ============================================================
// ContactSection — Horarios, dirección y mapa
// ============================================================
import ContactCard from '../ui/ContactCard';
import SectionTitle from '../ui/SectionTitle';
import {
  BUSINESS_HOURS,
  BUSINESS_FULL_ADDRESS,
  GOOGLE_MAPS_EMBED_URL,
  WHATSAPP_LINK,
  SATURDAY_HOURS,
  CLOSED_DAYS,
} from '../../config/constants';

export default function ContactSection() {
  return (
    <section id="contacto" className="contact-section py-5">
      <div className="container py-4">

        {/* ── Título ── */}
        <SectionTitle
          eyebrow="Encontranos"
          title="Horarios y "
          accentWord="ubicación"
          subtitle="Visitanos en nuestro local o contactanos a través de cualquiera de nuestros canales. Siempre estamos para ayudarte."
        />

        <div className="row gy-4 align-items-start">

          {/* ── Columna izquierda: Info de contacto ── */}
          <div className="col-12 col-lg-5">
            <div className="d-flex flex-column gap-3">

              {/* Horarios */}
              <ContactCard icon="bi-clock-fill" title="Horarios de Atención">
                {BUSINESS_HOURS.map((hour) => (
                  <div key={hour.days}>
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
                      <span>
                        <span className="hours-badge me-2">
                          <i className="bi bi-moon-fill"></i>
                          Tarde
                        </span>
                        {hour.afternoon}
                      </span>
                    </div>
                    <div className="mt-2 small text-secondary">
                      <i className="bi bi-info-circle me-1"></i>
                      {SATURDAY_HOURS}
                    </div>
                    <div className="small text-muted">
                      <i className="bi bi-x-circle me-1"></i>
                      {CLOSED_DAYS}
                    </div>
                  </div>
                ))}
              </ContactCard>

              {/* Dirección */}
              <ContactCard icon="bi-geo-alt-fill" title="Dirección del Local">
                <div className="fw-semibold text-dark mb-1">{BUSINESS_FULL_ADDRESS}</div>
                <div className="small">
                  <i className="bi bi-car-front-fill me-1 text-warning"></i>
                  Estacionamiento disponible en la zona
                </div>
                <div className="mt-3">
                  <a
                    href={`https://maps.google.com/?q=${encodeURIComponent(BUSINESS_FULL_ADDRESS)}`}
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
                <p className="mb-3">
                  Escribinos y te respondemos a la brevedad con toda la información que necesitás.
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
                <span className="text-white fw-semibold">Cómo llegar a RepuestosYA</span>
                <a
                  href={`https://maps.google.com/?q=${encodeURIComponent(BUSINESS_FULL_ADDRESS)}`}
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
              <div className="map-container" style={{ borderRadius: 0, height: '420px' }}>
                <iframe
                  src={GOOGLE_MAPS_EMBED_URL}
                  title="Ubicación de RepuestosYA en Google Maps"
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </div>

              {/* Dirección debajo del mapa */}
              <div className="card-footer bg-light border-0 py-3 px-4">
                <div className="d-flex align-items-center gap-2 text-secondary small">
                  <i className="bi bi-pin-map-fill text-warning"></i>
                  <span>{BUSINESS_FULL_ADDRESS}</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
