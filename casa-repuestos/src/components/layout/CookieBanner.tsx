// ============================================================
// CookieBanner — Banner de consentimiento de cookies (Ley 25.326)
// Se muestra una sola vez; la elección queda guardada en localStorage
// ============================================================
import { useState, useEffect } from 'react';

export default function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Mostrar solo si el usuario no respondió antes
    const choice = localStorage.getItem('cookie-consent');
    if (!choice) {
      // Pequeño delay para que no compita con la carga inicial
      const timer = setTimeout(() => setVisible(true), 1200);
      return () => clearTimeout(timer);
    }
  }, []);

  const accept = () => {
    localStorage.setItem('cookie-consent', 'accepted');
    setVisible(false);
  };

  const decline = () => {
    localStorage.setItem('cookie-consent', 'declined');
    setVisible(false);
    // Si rechaza, desactivar GA4 para esta sesión
    (window as any)['ga-disable-G-JMVHSZ1QVQ'] = true;
  };

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-label="Aviso de cookies"
      aria-live="polite"
      style={{
        position: 'fixed',
        bottom: 0,
        left: 0,
        right: 0,
        zIndex: 9998,
        background: 'rgba(20,20,20,0.97)',
        borderTop: '1px solid rgba(255,193,7,0.25)',
        backdropFilter: 'blur(10px)',
        padding: '1rem 1.5rem',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '0.75rem',
        animation: 'slideUp 0.35s ease both',
      }}
    >
      {/* Texto */}
      <p
        style={{
          margin: 0,
          color: 'rgba(255,255,255,0.75)',
          fontSize: '0.83rem',
          lineHeight: 1.6,
          flex: '1 1 300px',
          fontFamily: "'Outfit', system-ui, sans-serif",
        }}
      >
        🍪 Usamos <strong style={{ color: '#fff' }}>Google Analytics</strong> para medir visitas de forma anónima.
        No recolectamos datos personales.{' '}
        <a
          href="/privacidad.html"
          style={{ color: '#FFC107', textDecoration: 'underline' }}
        >
          Ver Política de Privacidad
        </a>
      </p>

      {/* Botones */}
      <div style={{ display: 'flex', gap: '0.5rem', flexShrink: 0 }}>
        <button
          onClick={decline}
          id="cookie-decline-btn"
          style={{
            background: 'transparent',
            border: '1px solid rgba(255,255,255,0.2)',
            color: 'rgba(255,255,255,0.6)',
            borderRadius: '50px',
            padding: '0.45rem 1.1rem',
            fontSize: '0.8rem',
            fontFamily: "'Outfit', system-ui, sans-serif",
            fontWeight: 600,
            cursor: 'pointer',
            transition: 'border-color 0.2s',
          }}
        >
          Rechazar
        </button>
        <button
          onClick={accept}
          id="cookie-accept-btn"
          style={{
            background: '#FFC107',
            border: 'none',
            color: '#1A1A1A',
            borderRadius: '50px',
            padding: '0.45rem 1.1rem',
            fontSize: '0.8rem',
            fontFamily: "'Outfit', system-ui, sans-serif",
            fontWeight: 700,
            cursor: 'pointer',
            transition: 'opacity 0.2s',
          }}
        >
          Aceptar
        </button>
      </div>
    </div>
  );
}
