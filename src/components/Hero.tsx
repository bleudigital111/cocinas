import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, MessageCircle, ChevronLeft, ChevronRight } from 'lucide-react';
import { useEffect, useState } from 'react';

interface HeroProps {
  onContactClick: () => void;
}

export function Hero({ onContactClick }: HeroProps) {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [currentSlide, setCurrentSlide] = useState(0);

  const heroImages = [
    'https://casaiktan.com.mx/wp-content/uploads/2024/11/foto-07_11zon-2-scaled.webp',
    'https://www.shutterstock.com/image-photo/minsk-belarus-may-2013-modern-600nw-1717034392.jpg',
    'https://cocinasdefrancia.com/wp-content/uploads/2022/06/cocina-integral-indez-1_opti.webp',
    'https://centrosantafe.com.mx/cdn/shop/articles/lo-que-no-puede-faltar-en-las-cocinas-modernas_70e8bdb9-9e01-4229-ae1c-5af697f33824.jpg?v=1748365925',
  ];

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [heroImages.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % heroImages.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + heroImages.length) % heroImages.length);
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image Carousel */}
      <div className="absolute inset-0">
        <AnimatePresence mode="wait">
          <motion.img
            key={currentSlide}
            src={heroImages[currentSlide]}
            alt="Cocina integral moderna"
            className="w-full h-full object-cover"
            initial={{ scale: 1.2, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            transition={{ duration: 1.2, ease: "easeInOut" }}
          />
        </AnimatePresence>
        
        {/* Dark Overlay with Gradient */}
        <motion.div 
          className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/60 to-black/90"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
        />
        
        {/* Animated Teal Overlay */}
        <motion.div 
          className="absolute inset-0 bg-gradient-to-br from-teal-600/20 via-transparent to-sky-600/20"
          animate={{
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{ duration: 4, repeat: Infinity }}
        />

        {/* Carousel Navigation Arrows */}
        <motion.button
          onClick={prevSlide}
          className="absolute left-8 top-1/2 -translate-y-1/2 z-20 w-14 h-14 bg-black/30 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-teal-600 transition-all group"
          whileHover={{ scale: 1.1, x: -5 }}
          whileTap={{ scale: 0.9 }}
        >
          <ChevronLeft size={28} />
        </motion.button>
        <motion.button
          onClick={nextSlide}
          className="absolute right-8 top-1/2 -translate-y-1/2 z-20 w-14 h-14 bg-black/30 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-teal-600 transition-all group"
          whileHover={{ scale: 1.1, x: 5 }}
          whileTap={{ scale: 0.9 }}
        >
          <ChevronRight size={28} />
        </motion.button>

        {/* Slide Indicators */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex gap-3">
          {heroImages.map((_, index) => (
            <motion.button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`h-2 rounded-full transition-all ${
                index === currentSlide ? 'w-12 bg-teal-500' : 'w-2 bg-white/50'
              }`}
              whileHover={{ scale: 1.2 }}
              animate={
                index === currentSlide
                  ? {
                      boxShadow: [
                        '0 0 10px rgba(20, 184, 166, 0.5)',
                        '0 0 20px rgba(20, 184, 166, 0.8)',
                        '0 0 10px rgba(20, 184, 166, 0.5)',
                      ],
                    }
                  : {}
              }
              transition={{ boxShadow: { duration: 2, repeat: Infinity } }}
            />
          ))}
        </div>
      </div>

      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMzLjMxNCAwIDYgMi42ODYgNiA2cy0yLjY4NiA2LTYgNi02LTIuNjg2LTYtNiAyLjY4Ni02IDYtNnptMCAxMmMzLjMxNCAwIDYgMi42ODYgNiA2cy0yLjY4NiA2LTYgNi02LTIuNjg2LTYtNiAyLjY4Ni02IDYtNnoiIHN0cm9rZT0iIzMzMyIgc3Ryb2tlLXdpZHRoPSIuNSIvPjwvZz48L3N2Zz4=')] opacity-5" />

      {/* Mouse Follow Light */}
      <motion.div
        className="absolute w-96 h-96 bg-teal-600 rounded-full blur-3xl opacity-10 pointer-events-none"
        animate={{
          x: mousePosition.x - 200,
          y: mousePosition.y - 200,
        }}
        transition={{ type: 'spring', damping: 30, stiffness: 200 }}
      />

      {/* Vignette Effect */}
      <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="inline-block mb-6"
            >
              <motion.span 
                className="px-6 py-2 bg-teal-600/20 border border-teal-600/30 rounded-full text-teal-400 backdrop-blur-sm inline-flex items-center gap-2"
                whileHover={{ scale: 1.05 }}
                animate={{
                  boxShadow: [
                    '0 0 20px rgba(20, 184, 166, 0.3)',
                    '0 0 40px rgba(20, 184, 166, 0.5)',
                    '0 0 20px rgba(20, 184, 166, 0.3)',
                  ],
                }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <MessageCircle size={16} className="animate-pulse" />
                Diseño y Fabricación de Cocinas
              </motion.span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="mb-6"
            >
              <motion.span 
                className="text-white inline-block"
                whileHover={{ scale: 1.05 }}
                style={{
                  textShadow: '0 0 40px rgba(255, 255, 255, 0.3)',
                }}
              >
                Transformamos espacios
              </motion.span>
              <motion.span 
                className="text-teal-400 inline-block"
                whileHover={{ scale: 1.05 }}
                animate={{
                  textShadow: [
                    '0 0 20px rgba(20, 184, 166, 0.5)',
                    '0 0 40px rgba(20, 184, 166, 0.8)',
                    '0 0 20px rgba(20, 184, 166, 0.5)',
                  ],
                }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                , creamos historias.
              </motion.span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="text-gray-300 mb-12 max-w-2xl mx-auto"
            >
              En Kúbika Cocinas diseñamos y fabricamos a medida, creando espacios únicos para tu hogar, 
              negocio o industria, con servicio a domicilio incluido y resultados que inspiran.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
            >
              <motion.button
                onClick={onContactClick}
                className="group relative px-8 py-4 bg-teal-600 text-white rounded-lg overflow-hidden"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                animate={{
                  boxShadow: [
                    '0 0 20px rgba(20, 184, 166, 0.5)',
                    '0 0 40px rgba(20, 184, 166, 0.8)',
                    '0 0 20px rgba(20, 184, 166, 0.5)',
                  ],
                }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <span className="relative z-10">Contáctanos ahora</span>
                <motion.div 
                  className="absolute inset-0 bg-gradient-to-r from-teal-600 via-sky-600 to-teal-600"
                  animate={{
                    backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
                  }}
                  transition={{ duration: 3, repeat: Infinity }}
                  style={{ backgroundSize: '200% 200%' }}
                />
                <motion.div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100"
                  animate={{
                    background: [
                      'radial-gradient(circle at 0% 0%, rgba(255,255,255,0.2) 0%, transparent 50%)',
                      'radial-gradient(circle at 100% 100%, rgba(255,255,255,0.2) 0%, transparent 50%)',
                      'radial-gradient(circle at 0% 0%, rgba(255,255,255,0.2) 0%, transparent 50%)',
                    ],
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
              </motion.button>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-20 left-1/2 transform -translate-x-1/2 z-20"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="text-white/50"
        >
          <ChevronDown size={32} />
        </motion.div>
      </motion.div>
    </section>
  );
}