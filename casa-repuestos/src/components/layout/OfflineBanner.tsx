// ============================================================
// OfflineBanner — Banner que aparece cuando se pierde la conexión
// Se muestra en la parte superior de la página, sobre todo el contenido
// ============================================================
import { useState, useEffect } from 'react';

export default function OfflineBanner() {
  const [isOffline, setIsOffline] = useState(!navigator.onLine);
  const [wasOffline, setWasOffline] = useState(false);
  const [showRestored, setShowRestored] = useState(false);

  useEffect(() => {
    const handleOffline = () => {
      setIsOffline(true);
      setWasOffline(true);
      setShowRestored(false);
    };

    const handleOnline = () => {
      setIsOffline(false);
      if (wasOffline) {
        setShowRestored(true);
        // Ocultar el mensaje de "conexión restaurada" después de 3 segundos
        setTimeout(() => setShowRestored(false), 3000);
      }
    };

    window.addEventListener('offline', handleOffline);
    window.addEventListener('online', handleOnline);
    return () => {
      window.removeEventListener('offline', handleOffline);
      window.removeEventListener('online', handleOnline);
    };
  }, [wasOffline]);

  if (!isOffline && !showRestored) return null;

  return (
    <div
      role="alert"
      aria-live="polite"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 9999,
        padding: '0.75rem 1.25rem',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '0.6rem',
        fontSize: '0.875rem',
        fontWeight: 600,
        fontFamily: "'Outfit', system-ui, sans-serif",
        background: isOffline ? '#1A1A1A' : '#198754',
        color: isOffline ? '#FFC107' : '#ffffff',
        borderBottom: isOffline
          ? '2px solid rgba(255,193,7,0.4)'
          : '2px solid rgba(255,255,255,0.2)',
        transition: 'background 0.3s ease',
        animation: 'slideDown 0.3s ease both',
      }}
    >
      <i
        className={`bi ${isOffline ? 'bi-wifi-off' : 'bi-wifi'}`}
        style={{ fontSize: '1rem' }}
      />
      {isOffline
        ? 'Sin conexión a internet — Revisá tu red para ver el contenido completo'
        : '✓ Conexión restaurada'}
    </div>
  );
}
