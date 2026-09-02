// ============================================================
// App.tsx — Componente raíz
// ============================================================
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import WhatsappFloat from './components/layout/WhatsappFloat';
import MobileActionBar from './components/layout/MobileActionBar';
import OfflineBanner from './components/layout/OfflineBanner';
import CookieBanner from './components/layout/CookieBanner';
import HeroSection from './components/sections/HeroSection';
import AboutSection from './components/sections/AboutSection';
import SpecialtySection from './components/sections/SpecialtySection';
import ChannelsSection from './components/sections/ChannelsSection';
import ContactSection from './components/sections/ContactSection';

function App() {
  return (
    <>
      {/* ── Banner sin conexión (aparece automáticamente si no hay red) ── */}
      <OfflineBanner />

      {/* ── Navegación ── */}
      <Navbar />

      {/* ── Contenido principal ── */}
      <main>
        <HeroSection />
        <AboutSection />
        <SpecialtySection />
        <ChannelsSection />
        <ContactSection />
      </main>

      {/* ── Pie de página ── */}
      <Footer />

      {/* ── Botón flotante WhatsApp (solo desktop, d-none d-md-flex) ── */}
      <WhatsappFloat />

      {/* ── Barra de acción fija inferior (solo mobile) ── */}
      <MobileActionBar />

      {/* ── Banner de cookies (Ley 25.326 / primera visita) ── */}
      <CookieBanner />
    </>
  );
}

export default App;
