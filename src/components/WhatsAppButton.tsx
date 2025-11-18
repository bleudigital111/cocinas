import { motion } from 'motion/react';
import { MessageCircle } from 'lucide-react';

interface WhatsAppButtonProps {
  phoneNumber: string;
}

export function WhatsAppButton({ phoneNumber }: WhatsAppButtonProps) {
  const handleClick = () => {
    const message = encodeURIComponent('Hola, me gustaría obtener más información sobre sus servicios.');
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, '_blank');
  };

  return (
    <motion.button
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1 }}
      whileHover={{ scale: 1.15, rotate: 5 }}
      whileTap={{ scale: 0.9 }}
      onClick={handleClick}
      className="fixed bottom-6 left-6 z-40 w-14 h-14 bg-green-500 rounded-full flex items-center justify-center text-white shadow-lg group"
      title="Contactar por WhatsApp"
    >
      <MessageCircle size={28} className="transform group-hover:scale-110 transition-transform relative z-10" />
      
      {/* Multiple Pulse Rings */}
      <motion.span 
        className="absolute inset-0 rounded-full bg-green-500"
        animate={{
          scale: [1, 1.5, 1],
          opacity: [0.7, 0, 0.7],
        }}
        transition={{ duration: 2, repeat: Infinity }}
      />
      <motion.span 
        className="absolute inset-0 rounded-full bg-green-400"
        animate={{
          scale: [1, 2, 1],
          opacity: [0.5, 0, 0.5],
        }}
        transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
      />
      
      {/* Glow Effect */}
      <motion.div
        className="absolute inset-0 rounded-full"
        animate={{
          boxShadow: [
            '0 0 20px rgba(34, 197, 94, 0.5)',
            '0 0 40px rgba(34, 197, 94, 0.8)',
            '0 0 20px rgba(34, 197, 94, 0.5)',
          ],
        }}
        transition={{ duration: 2, repeat: Infinity }}
      />
      
      {/* Tooltip */}
      <motion.div 
        className="absolute left-full ml-4 px-4 py-2 bg-gray-900 text-white rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none"
        initial={{ x: -10, opacity: 0 }}
        whileHover={{ x: 0, opacity: 1 }}
        animate={{
          boxShadow: [
            '0 0 10px rgba(34, 197, 94, 0.3)',
            '0 0 20px rgba(34, 197, 94, 0.6)',
            '0 0 10px rgba(34, 197, 94, 0.3)',
          ],
        }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        Chatea con nosotros
        <div className="absolute right-full top-1/2 -translate-y-1/2 border-8 border-transparent border-r-gray-900" />
      </motion.div>
    </motion.button>
  );
}