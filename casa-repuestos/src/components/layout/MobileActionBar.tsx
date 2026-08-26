// ============================================================
// MobileActionBar — Barra fija inferior solo en móvil
// Acceso directo a WhatsApp, Instagram y Facebook
// ============================================================
import { WHATSAPP_LINK, SOCIAL_LINKS } from '../../config/constants';

export default function MobileActionBar() {
  const instagram = SOCIAL_LINKS.find((s) => s.name === 'Instagram');
  const facebook  = SOCIAL_LINKS.find((s) => s.name === 'Facebook');

  const actions = [
    {
      label: 'WhatsApp',
      href: WHATSAPP_LINK,
      icon: 'bi-whatsapp',
      bg: '#25D366',
      color: '#fff',
    },
    {
      label: 'Instagram',
      href: instagram?.url ?? '#',
      icon: 'bi-instagram',
      bg: 'linear-gradient(135deg, #833AB4 0%, #E1306C 60%, #F77737 100%)',
      color: '#fff',
    },
    {
      label: 'Facebook',
      href: facebook?.url ?? '#',
      icon: 'bi-facebook',
      bg: '#1877F2',
      color: '#fff',
    },
  ];

  return (
    <>
      {/* Spacer para que el contenido no quede detrás de la barra */}
      <div className="d-md-none" style={{ height: 72 }} aria-hidden="true" />

      <nav
        className="d-md-none"
        style={{
          position: 'fixed',
          bottom: 0,
          left: 0,
          right: 0,
          zIndex: 1050,
          display: 'flex',
          height: 64,
          boxShadow: '0 -2px 20px rgba(0,0,0,0.18)',
          borderTop: '1px solid rgba(255,255,255,0.08)',
        }}
        aria-label="Acciones rápidas"
      >
        {actions.map((action) => (
          <a
            key={action.label}
            href={action.href}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              flex: 1,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 3,
              background: action.bg,
              color: action.color,
              textDecoration: 'none',
              fontSize: '0.68rem',
              fontWeight: 700,
              letterSpacing: '0.03em',
              transition: 'filter 0.15s ease',
            }}
            id={`mobile-action-${action.label.toLowerCase()}`}
            onTouchStart={(e) => (e.currentTarget.style.filter = 'brightness(0.88)')}
            onTouchEnd={(e) => (e.currentTarget.style.filter = 'brightness(1)')}
          >
            <i className={`bi ${action.icon}`} style={{ fontSize: '1.4rem' }} />
            {action.label}
          </a>
        ))}
      </nav>
    </>
  );
}
