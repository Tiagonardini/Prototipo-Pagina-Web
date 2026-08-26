// ============================================================
// WhatsappFloat — Botón flotante de WhatsApp persistente
// ============================================================
import { WHATSAPP_LINK } from '../../config/constants';

export default function WhatsappFloat() {
  return (
    <a
      href={WHATSAPP_LINK}
      target="_blank"
      rel="noopener noreferrer"
      className="whatsapp-float d-none d-md-block"
      aria-label="Consultar por WhatsApp"
      id="whatsapp-float-btn"
    >
      <div className="whatsapp-float-tooltip">
        Consultanos ahora
      </div>
      <div className="whatsapp-float-btn">
        <i className="bi bi-whatsapp"></i>
      </div>
    </a>
  );
}
