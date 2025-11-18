import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Facebook, Instagram } from 'lucide-react';

interface FooterProps {
  onContactClick: () => void;
}

export function Footer({ onContactClick }: FooterProps) {
  return (
    <footer className="bg-black border-t border-gray-800">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-teal-600 to-sky-600 rounded-lg flex items-center justify-center">
                <span className="text-white">K</span>
              </div>
              <span className="ml-3 text-white">Kúbika Cocinas</span>
            </div>
            <p className="text-gray-400 mb-4">
              Transformamos espacios, creamos historias. Diseño y fabricación de cocinas de alta calidad.
            </p>
            <div className="flex gap-4">
              <a
                href="#"
                className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center text-gray-400 hover:bg-teal-600 hover:text-white transition-colors"
              >
                <Facebook size={20} />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center text-gray-400 hover:bg-teal-600 hover:text-white transition-colors"
              >
                <Instagram size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <div className="text-white mb-4">Enlaces Rápidos</div>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => document.getElementById('hero')?.scrollIntoView({ behavior: 'smooth' })}
                  className="text-gray-400 hover:text-teal-400 transition-colors"
                >
                  Inicio
                </button>
              </li>
              <li>
                <button
                  onClick={() => document.getElementById('nosotros')?.scrollIntoView({ behavior: 'smooth' })}
                  className="text-gray-400 hover:text-teal-400 transition-colors"
                >
                  Nosotros
                </button>
              </li>
              <li>
                <button
                  onClick={() => document.getElementById('ofrecemos')?.scrollIntoView({ behavior: 'smooth' })}
                  className="text-gray-400 hover:text-teal-400 transition-colors"
                >
                  Servicios
                </button>
              </li>
              <li>
                <button
                  onClick={onContactClick}
                  className="text-gray-400 hover:text-teal-400 transition-colors"
                >
                  Contacto
                </button>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <div className="text-white mb-4">Contacto</div>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-gray-400">
                <Phone size={20} className="text-teal-400 mt-1 flex-shrink-0" />
                <span>7229086008</span>
              </li>
              <li className="flex items-start gap-3 text-gray-400">
                <Mail size={20} className="text-teal-400 mt-1 flex-shrink-0" />
                <span>contacto@kubika.com.mx</span>
              </li>
              <li className="flex items-start gap-3 text-gray-400">
                <MapPin size={20} className="text-teal-400 mt-1 flex-shrink-0" />
                <span>México</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-gray-400 text-sm">
            © 2025 Kúbika Cocinas. Todos los derechos reservados.
          </div>
          <button
            onClick={onContactClick}
            className="text-gray-400 hover:text-teal-400 transition-colors text-sm"
          >
            Aviso de Privacidad
          </button>
        </div>
      </div>
    </footer>
  );
}