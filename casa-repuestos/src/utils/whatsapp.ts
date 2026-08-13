// ============================================================
// Utilidades para WhatsApp
// ============================================================

const WHATSAPP_NUMBER = '5491112345678'; // Reemplazar con número real (código país + código área + número)

/**
 * Genera un enlace de WhatsApp con un mensaje predefinido.
 * @param customMessage - Mensaje opcional personalizado
 */
export function getWhatsAppLink(customMessage?: string): string {
  const message = encodeURIComponent(
    customMessage ?? 'Hola! Quisiera consultar por un repuesto...'
  );
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;
}

/**
 * Abre WhatsApp con un mensaje predefinido en una nueva pestaña.
 */
export function openWhatsApp(customMessage?: string): void {
  window.open(getWhatsAppLink(customMessage), '_blank', 'noopener,noreferrer');
}

export { WHATSAPP_NUMBER };
