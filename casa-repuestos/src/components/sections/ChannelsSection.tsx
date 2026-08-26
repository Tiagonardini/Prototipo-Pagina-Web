// ============================================================
// ChannelsSection — Tarjetas de canales de venta digital
// ============================================================
import SectionTitle from '../ui/SectionTitle';
import { SALE_CHANNELS } from '../../config/constants';

export default function ChannelsSection() {
  return (
    <section id="canales" className="channels-section py-5">
      <div className="container py-4">

        {/* ── Título ── */}
        <SectionTitle
          eyebrow="Dónde encontrarnos"
          title="Canales de "
          accentWord="Venta Digital"
          subtitle="Comprá de forma rápida y segura a través de nuestros canales oficiales. Stock actualizado, precios competitivos y atención personalizada."
        />

        {/* ── Cards de canales ── */}
        <div className="row gy-4 justify-content-center">
          {SALE_CHANNELS.map((channel) => (
            <div className="col-12 col-md-4" key={channel.id}>
              <a
                href={channel.url}
                target="_blank"
                rel="noopener noreferrer"
                className="channel-card card shadow h-100 text-decoration-none"
                id={`channel-${channel.id}`}
              >
                {/* Barra superior con gradiente */}
                <div
                  className="channel-card-header"
                  style={{ background: channel.gradient }}
                ></div>

                <div className="card-body p-4">
                  {/* Ícono + título */}
                  <div className="d-flex align-items-center gap-3 mb-3">
                    <div
                      className="channel-icon-wrapper"
                      style={{ background: channel.gradient }}
                    >
                      <i className={`bi ${channel.icon}`}></i>
                    </div>
                    <div>
                      <h3 className="h5 fw-bold text-dark mb-0">{channel.name}</h3>
                      <span
                        className="badge"
                        style={{
                          background: `${channel.color}20`,
                          color: channel.color,
                          fontSize: '0.7rem',
                          borderRadius: '50px',
                          padding: '3px 10px',
                          fontWeight: 700,
                        }}
                      >
                        Canal Oficial
                      </span>
                    </div>
                  </div>

                  {/* Descripción */}
                  <p className="text-secondary mb-4" style={{ fontSize: '0.9rem', lineHeight: 1.7 }}>
                    {channel.description}
                  </p>

                  {/* Botón de acción */}
                  <div
                    className="d-flex align-items-center gap-2 fw-bold"
                    style={{ color: channel.color, fontSize: '0.9rem' }}
                  >
                    <span>Visitar {channel.name}</span>
                    <i className="bi bi-arrow-right channel-arrow fs-5"></i>
                  </div>
                </div>
              </a>
            </div>
          ))}
        </div>

        {/* ── Feature highlights ── */}
        <div className="row gy-3 mt-4">
          {[
            { icon: 'bi-shield-lock-fill', text: 'Compra 100% segura' },
            { icon: 'bi-clock-history', text: 'Respuesta rápida' },
            { icon: 'bi-whatsapp', text: 'Atención por WhatsApp' },
            { icon: 'bi-star-fill', text: '+20 años de trayectoria' },
          ].map((feature) => (
            <div className="col-6 col-md-3" key={feature.text}>
              <div className="d-flex align-items-center gap-2 justify-content-center text-secondary">
                <i className={`bi ${feature.icon} text-warning fs-5`}></i>
                <span className="fw-medium" style={{ fontSize: '0.875rem' }}>{feature.text}</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
