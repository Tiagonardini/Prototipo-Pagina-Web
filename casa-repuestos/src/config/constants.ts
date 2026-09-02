// ============================================================
// Constantes centralizadas del negocio — Scalesi Hnos. SA
// ============================================================
import type { TeamMember, SaleChannel, BusinessHour, SocialLink, NavLink, Specialty } from '../types/site';
import { getWhatsAppLink } from '../utils/whatsapp';

// ── Negocio ─────────────────────────────────────────────────
export const BUSINESS_NAME = 'Scalesi Hnos.';
export const BUSINESS_LEGAL_NAME = 'Scalesi Hnos. SA';
export const BUSINESS_TAGLINE = 'Repuestos y Autopartes';
export const BUSINESS_DESCRIPTION =
  'Más de 20 años brindando soluciones en repuestos automotores en Viedma y la región. Calidad garantizada, atención personalizada y los mejores precios del mercado.';
export const FOUNDED_YEAR = 1999;

// ── Ubicación ────────────────────────────────────────────────
export const BUSINESS_ADDRESS = 'Tucumán 43';
export const BUSINESS_CITY = 'Viedma, Río Negro';
export const BUSINESS_POSTAL = 'R8500BEA';
export const BUSINESS_FULL_ADDRESS = `Tucumán 43, R8500BEA Viedma, Río Negro`;

// Google Maps embed — Tucumán 43, Viedma, Río Negro
export const GOOGLE_MAPS_EMBED_URL =
  'https://maps.google.com/maps?q=Tucumán+43,+Viedma,+Río+Negro,+Argentina&output=embed';

// ── Horarios ─────────────────────────────────────────────────
export const BUSINESS_HOURS: BusinessHour[] = [
  {
    days: 'Lunes a Viernes',
    morning: '08:30 – 12:30 hs',
    afternoon: '16:00 – 20:00 hs',
  },
  {
    days: 'Sábados',
    morning: '08:30 – 12:30 hs',
    afternoon: '',
  },
];
export const SATURDAY_HOURS = 'Sábados: 08:30 – 12:30 hs';
export const CLOSED_DAYS = 'Feriados: Consultar disponibilidad';

// ── WhatsApp ─────────────────────────────────────────────────
export const WHATSAPP_LINK = getWhatsAppLink();
export const WHATSAPP_LINK_QUERY = getWhatsAppLink('Hola! Quisiera consultar el stock de un repuesto...');
export const WHATSAPP_DISPLAY = '+54 (2920) 419-019';
export const BUSINESS_PHONE_FIXED = '(2920) 429-157'; // Teléfono fijo

// ── Redes Sociales ───────────────────────────────────────────
export const SOCIAL_LINKS: SocialLink[] = [
  {
    name: 'Instagram',
    url: 'https://www.instagram.com/scalesihnos/',
    icon: 'bi-instagram',
  },
  {
    name: 'Facebook',
    url: 'https://www.facebook.com/p/Scalesi-Hnos-100062343592425/?locale=es_LA',
    icon: 'bi-facebook',
  },
];

// ── Canales de Venta ─────────────────────────────────────────
export const SALE_CHANNELS: SaleChannel[] = [
  {
    id: 'instagram',
    name: 'Instagram',
    url: 'https://www.instagram.com/scalesihnos/',
    icon: 'bi-instagram',
    description: 'Seguinos para ver novedades, promociones exclusivas y tips de mantenimiento para tu vehículo.',
    color: '#E1306C',
    gradient: 'linear-gradient(135deg, #833AB4 0%, #E1306C 50%, #F77737 100%)',
  },
  {
    id: 'facebook',
    name: 'Facebook',
    url: 'https://www.facebook.com/p/Scalesi-Hnos-100062343592425/?locale=es_LA',
    icon: 'bi-facebook',
    description: 'Unite a nuestra comunidad. Consultas, reseñas de clientes y las últimas novedades de Scalesi Hnos.',
    color: '#1877F2',
    gradient: 'linear-gradient(135deg, #1877F2 0%, #42A5F5 100%)',
  },
  {
    id: 'whatsapp',
    name: 'WhatsApp',
    url: getWhatsAppLink(),
    icon: 'bi-whatsapp',
    description: 'Consultanos directamente por WhatsApp. Respondemos a la brevedad con asesoramiento personalizado.',
    color: '#25D366',
    gradient: 'linear-gradient(135deg, #25D366 0%, #128C7E 100%)',
  },
];

// ── Navegación ───────────────────────────────────────────────
export const NAV_LINKS: NavLink[] = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Nosotros', href: '#nosotros' },
  { label: 'Especialidades', href: '#especialidades' },
  { label: 'Canales de Venta', href: '#canales' },
  { label: 'Contacto', href: '#contacto' },
];

// ── Equipo ───────────────────────────────────────────────────
export const TEAM_MEMBERS: TeamMember[] = [
  { id: 1, name: 'Martín Elbert', role: 'Dirección & Asesoramiento Técnico', initials: 'ME' },
  { id: 2, name: 'Martín Scalesi', role: 'Socio — Atención al Cliente', initials: 'MS' },
  { id: 3, name: 'Juan Manuel Scalesi', role: 'Socio — Ventas y Logística', initials: 'JM' },
  { id: 4, name: 'Santiago Scalesi', role: 'Socio — Depósito y Stock', initials: 'SS' },
];

// ── Especialidades ───────────────────────────────────────────
export const SPECIALTIES: Specialty[] = [
  {
    icon: 'bi-gear-wide-connected',
    title: 'Sistema de Distribución',
    description: 'Kits de distribución, tensores, guías y bombas de agua para todas las marcas.',
  },
  {
    icon: 'bi-shield-fill-check',
    title: 'Sistema de Frenos',
    description: 'Pastillas, discos, tambores, cilindros y bombas de freno originales y alternativos.',
  },
  {
    icon: 'bi-droplet-fill',
    title: 'Mangueras & Radiadores',
    description: 'Mangueras de agua, nafta, freno y aceite. Radiadores y accesorios de refrigeración.',
  },
  {
    icon: 'bi-funnel-fill',
    title: 'Filtros',
    description: 'Filtros de aceite, aire, combustible y habitáculo. Originales y de primera marca.',
  },
  {
    icon: 'bi-lightning-fill',
    title: 'Sistema Eléctrico',
    description: 'Bujías, bobinas, sensores, alternadores, arranques y fusibles para todas las marcas.',
  },
  {
    icon: 'bi-wrench-adjustable',
    title: 'Suspensión & Dirección',
    description: 'Amortiguadores, bujes, rótulas, cañas de dirección y todos los componentes de tren delantero.',
  },
];

// ── Marcas que trabajamos ────────────────────────────────────
export const BRANDS = [
  'Ford', 'Chevrolet', 'Volkswagen', 'Fiat', 'Renault',
  'Peugeot', 'Toyota', 'Honda', 'Citroën', 'Nissan',
  'Hyundai', 'Kia', 'Jeep', 'Dodge', 'RAM',
];
