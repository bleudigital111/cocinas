import { motion } from 'motion/react';
import { Cookie, X } from 'lucide-react';

interface CookieConsentProps {
  onAccept: () => void;
}

export function CookieConsent({ onAccept }: CookieConsentProps) {
  return (
    <motion.div
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="fixed bottom-6 right-6 z-50 max-w-md"
    >
      <div className="bg-gradient-to-br from-gray-900 to-black border border-gray-800 rounded-2xl p-6 shadow-2xl">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 bg-teal-600/20 rounded-lg flex items-center justify-center flex-shrink-0">
            <Cookie className="text-teal-400" size={24} />
          </div>
          
          <div className="flex-1">
            <div className="text-white mb-2">Política de Cookies</div>
            <p className="text-gray-400 text-sm mb-4">
              Utilizamos cookies para brindarle una mejor experiencia en línea. 
              Al visitar nuestro sitio usted acepta nuestro Aviso de Privacidad.
            </p>
            
            <div className="flex gap-3">
              <button
                onClick={onAccept}
                className="flex-1 px-4 py-2 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-colors"
              >
                Aceptar
              </button>
              <button
                onClick={onAccept}
                className="px-4 py-2 bg-gray-800 text-gray-300 rounded-lg hover:bg-gray-700 transition-colors"
              >
                Rechazar
              </button>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}