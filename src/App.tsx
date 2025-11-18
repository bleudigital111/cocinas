import { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { WhyChooseUs } from './components/WhyChooseUs';
import { Gallery } from './components/Gallery';
import { Services } from './components/Services';
import { Footer } from './components/Footer';
import { ContactModal } from './components/ContactModal';
import { WhatsAppButton } from './components/WhatsAppButton';
import { CookieConsent } from './components/CookieConsent';

export default function App() {
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [showCookie, setShowCookie] = useState(false);

  // --- Loader ---
  const [loading, setLoading] = useState(true);
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    // Inicia el fade-out
    const fadeTimer = setTimeout(() => {
      setFadeOut(true);
    }, 1500);

    // Oculta loader completamente
    const removeTimer = setTimeout(() => {
      setLoading(false);
    }, 2000);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(removeTimer);
    };
  }, []);

  // --- Cookies ---
  useEffect(() => {
    const cookieAccepted = localStorage.getItem('cookieAccepted');
    if (!cookieAccepted) {
      setShowCookie(true);
    }
  }, []);

  const handleCookieAccept = () => {
    localStorage.setItem('cookieAccepted', 'true');
    setShowCookie(false);
  };

  return (
    <div className="min-h-screen bg-black">

      {/* --- LOADER CON PARPADEO + TEXTO --- */}
      {loading && (
        <div
          className={`fixed inset-0 flex flex-col items-center justify-center bg-black z-50 transition-opacity duration-700 ${
            fadeOut ? "opacity-0" : "opacity-100"
          }`}
        >
          <img
            src="/img/kubica.JPG"
            alt="Loader"
            className="w-40 h-40 rounded-full object-cover animate-pulse"
          />

          <p className="text-white mt-5 text-xl animate-pulse">
            Cargando...
          </p>
        </div>
      )}

      {/* --- CONTENIDO DEL SITIO --- */}
      {!loading && (
        <>
          <Header onContactClick={() => setIsContactOpen(true)} />
          <Hero onContactClick={() => setIsContactOpen(true)} />
          <About />
          <WhyChooseUs />
          <Gallery />
          <Services />
          <Footer onContactClick={() => setIsContactOpen(true)} />
          <ContactModal isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} />
          <WhatsAppButton phoneNumber="527203630101" />
          {showCookie && <CookieConsent onAccept={handleCookieAccept} />}
        </>
      )}
    </div>
  );
}
