// ============================================================
// SectionTitle — Título de sección reutilizable
// ============================================================
interface SectionTitleProps {
  eyebrow?: string;
  title: string;
  accentWord?: string;
  subtitle?: string;
  dark?: boolean;
  center?: boolean;
}

export default function SectionTitle({
  eyebrow,
  title,
  accentWord,
  subtitle,
  dark = false,
  center = true,
}: SectionTitleProps) {
  const textClass = dark ? 'text-white' : 'text-dark';
  const subtitleClass = dark ? 'text-white-50' : 'text-secondary';

  // Si accentWord está definido, reemplaza esa palabra en el título
  const renderTitle = () => {
    if (!accentWord) return title;
    const parts = title.split(accentWord);
    return (
      <>
        {parts[0]}
        <span className="text-accent">{accentWord}</span>
        {parts[1]}
      </>
    );
  };

  return (
    <div className={`mb-5 ${center ? 'text-center' : ''}`}>
      {eyebrow && (
        <span className="section-eyebrow">{eyebrow}</span>
      )}
      <h2 className={`section-heading display-5 ${textClass}`}>
        {renderTitle()}
      </h2>
      {subtitle && (
        <p className={`mt-3 lead ${subtitleClass}`} style={{ maxWidth: '600px', margin: center ? '0 auto' : undefined }}>
          {subtitle}
        </p>
      )}
    </div>
  );
}
