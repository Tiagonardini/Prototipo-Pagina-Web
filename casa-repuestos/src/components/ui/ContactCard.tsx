// ============================================================
// ContactCard — Tarjeta de información de contacto reutilizable
// ============================================================
interface ContactCardProps {
  icon: string;
  title: string;
  children: React.ReactNode;
  iconBg?: string;
  className?: string;
}

export default function ContactCard({
  icon,
  title,
  children,
  iconBg = 'rgba(255, 193, 7, 0.12)',
  className = '',
}: ContactCardProps) {
  return (
    <div className={`contact-card card shadow-sm p-4 h-100 ${className}`}>
      <div className="d-flex align-items-start gap-3">
        <div
          className="rounded-3 d-flex align-items-center justify-content-center flex-shrink-0"
          style={{
            width: 52,
            height: 52,
            background: iconBg,
            border: '1px solid rgba(255, 193, 7, 0.25)',
          }}
        >
          <i className={`bi ${icon} fs-4 text-warning`}></i>
        </div>
        <div className="flex-grow-1">
          <h6 className="fw-bold text-dark mb-2">{title}</h6>
          <div className="text-secondary" style={{ fontSize: '0.9rem', lineHeight: 1.7 }}>
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}
