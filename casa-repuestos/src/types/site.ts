// ============================================================
// Tipos globales del sitio institucional
// ============================================================

export interface TeamMember {
  id: number;
  name: string;
  role: string;
  photo?: string;
  initials: string;
}

export interface SaleChannel {
  id: string;
  name: string;
  url: string;
  icon: string;
  description: string;
  color: string;
  gradient: string;
}

export interface BusinessHour {
  days: string;
  morning: string;
  afternoon: string;
}

export interface SocialLink {
  name: string;
  url: string;
  icon: string;
}

export interface NavLink {
  label: string;
  href: string;
}

export interface Specialty {
  icon: string;
  title: string;
  description: string;
}
