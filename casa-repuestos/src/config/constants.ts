// ============================================================
// Constantes centralizadas del negocio - REEMPLAZAR CON DATOS REALES
// ============================================================
import type { TeamMember, SaleChannel, BusinessHour, SocialLink, NavLink, Specialty } from '../types/site';
import { getWhatsAppLink } from '../utils/whatsapp';

// ── Negocio ─────────────────────────────────────────────────
export const BUSINESS_NAME = 'RepuestosYA';
export const BUSINESS_TAGLINE = 'Tu Casa de Repuestos de Confianza';
export const BUSINESS_DESCRIPTION =
  'Más de 20 años brindando soluciones en repuestos automotores. Calidad garantizada, atención personalizada y los mejores precios del mercado.';
export const FOUNDED_YEAR = 2004;

// ── Ubicación ────────────────────────────────────────────────
export const BUSINESS_ADDRESS = 'Av. San Martín 1234, Villa del Parque';
export const BUSINESS_CITY = 'Buenos Aires, Argentina';
export const BUSINESS_FULL_ADDRESS = `${BUSINESS_ADDRESS}, ${BUSINESS_CITY}`;

// Google Maps embed URL — reemplazar con el iframe real de Google Maps
export const GOOGLE_MAPS_EMBED_URL =
  'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3283.5!2d-58.5!3d-34.6!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzTCsDM2JzAwLjAiUyA1OMKwMzAnMDAuMCJX!5e0!3m2!1ses!2sar!4v1234567890';

// ── Horarios ─────────────────────────────────────────────────
export const BUSINESS_HOURS: BusinessHour[] = [
  {
    days: 'Lunes a Viernes',
    morning: '08:00 – 12:30 hs',
    afternoon: '16:00 – 20:30 hs',
  },
];
export const SATURDAY_HOURS = 'Sábados: Consultar disponibilidad';
export const CLOSED_DAYS = 'Domingos y feriados: Cerrado';

// ── WhatsApp ─────────────────────────────────────────────────
export const WHATSAPP_LINK = getWhatsAppLink();
export const WHATSAPP_LINK_QUERY = getWhatsAppLink('Hola! Quisiera consultar el stock de un repuesto...');

// ── Redes Sociales ───────────────────────────────────────────
export const SOCIAL_LINKS: SocialLink[] = [
  {
    name: 'Instagram',
    url: 'https://www.instagram.com/repuestosya', // Reemplazar
    icon: 'bi-instagram',
  },
  {
    name: 'Facebook',
    url: 'https://www.facebook.com/repuestosya', // Reemplazar
    icon: 'bi-facebook',
  },
  {
    name: 'Mercado Libre',
    url: 'https://www.mercadolibre.com.ar/tienda/repuestosya', // Reemplazar
    icon: 'bi-bag-fill',
  },
];

// ── Canales de Venta ─────────────────────────────────────────
export const SALE_CHANNELS: SaleChannel[] = [
  {
    id: 'mercadolibre',
    name: 'Mercado Libre',
    url: 'https://www.mercadolibre.com.ar/tienda/repuestosya',
    icon: 'bi-bag-heart-fill',
    description: 'Comprá online con envío a todo el país. Stock actualizado, precios competitivos y compra segura con garantía.',
    color: '#FFE600',
    gradient: 'linear-gradient(135deg, #FFE600 0%, #FFBD00 100%)',
  },
  {
    id: 'instagram',
    name: 'Instagram',
    url: 'https://www.instagram.com/repuestosya',
    icon: 'bi-instagram',
    description: 'Seguinos para ver novedades, promociones exclusivas y tips de mantenimiento para tu vehículo.',
    color: '#E1306C',
    gradient: 'linear-gradient(135deg, #833AB4 0%, #E1306C 50%, #F77737 100%)',
  },
  {
    id: 'facebook',
    name: 'Facebook',
    url: 'https://www.facebook.com/repuestosya',
    icon: 'bi-facebook',
    description: 'Unite a nuestra comunidad. Consultas, reseñas de clientes y las últimas novedades de RepuestosYA.',
    color: '#1877F2',
    gradient: 'linear-gradient(135deg, #1877F2 0%, #42A5F5 100%)',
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
  { id: 1, name: 'Carlos Rodríguez', role: 'Fundador & Asesor Técnico', initials: 'CR' },
  { id: 2, name: 'Marcela López', role: 'Atención al Cliente', initials: 'ML' },
  { id: 3, name: 'Diego Fernández', role: 'Logística & Depósito', initials: 'DF' },
  { id: 4, name: 'Valentina Torres', role: 'Ventas Online', initials: 'VT' },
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
  'Gates', 'NGK', 'Bosch', 'Monroe', 'Ferodo',
  'Mahle', 'FAG', 'SKF', 'Brembo', 'Valeo', 'Continental',
];
