import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useInView } from './hooks/useInView';
import { ChevronLeft, ChevronRight, X, Maximize2 } from 'lucide-react';

export function Gallery() {
  const [ref, isInView] = useInView({ threshold: 0.2 });
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const images = [
    'https://cocinasdefrancia.com/wp-content/uploads/2022/06/cocina-integral-indez-1_opti.webp',
    'https://www.univision.com/api/image/og/us/estilo-de-vida/asi-se-vive-mejor-hogar/diseno-de-cocinas-integrales',
    'https://www.creativekuchen.com.mx/wp-content/uploads/2013/06/cocinamoderna-negra-lujo-01.jpg',
    'https://static.wixstatic.com/media/bdb330_90a1facfbaba40129a0fc237d8e6cba8~mv2.jpg/v1/fill/w_640,h_660,fp_0.50_0.50,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/bdb330_90a1facfbaba40129a0fc237d8e6cba8~mv2.jpg',
    'https://paginaswebenguadalajara.com.mx/wp-content/uploads/2021/06/cocinas-integrales.jpeg',
    'https://cocinasintegrales.home.blog/wp-content/uploads/2020/11/cocinas-integrales-2021-226.jpg?w=1024',
  ];

  const nextImage = () => {
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };

  const prevImage = () => {
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <section ref={ref} className="py-20 bg-gradient-to-b from-gray-900 to-black relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 opacity-10">
        <motion.div
          className="absolute top-1/2 left-1/2 w-96 h-96 bg-teal-600 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.5, 1],
            x: [-100, 100, -100],
            y: [-50, 50, -50],
          }}
          transition={{ duration: 10, repeat: Infinity }}
        />
      </div>

      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <h2 className="mb-4">
            <motion.span 
              className="text-red-600 inline-block"
              whileHover={{ scale: 1.05 }}
              animate={{
                textShadow: [
                  '0 0 20px rgba(220, 38, 38, 0.5)',
                  '0 0 50px rgba(220, 38, 38, 1)',
                  '0 0 20px rgba(220, 38, 38, 0.5)',
                ],
              }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              Más que cocinas
            </motion.span>
            <motion.span 
              className="text-white inline-block"
              whileHover={{ scale: 1.05 }}
            >
              , creamos experiencias
            </motion.span>
          </h2>
        </motion.div>

        {/* Main Carousel */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2 }}
          className="relative max-w-5xl mx-auto"
        >
          <motion.div 
            className="relative aspect-video rounded-2xl overflow-hidden group cursor-pointer"
            whileHover={{ scale: 1.02 }}
            animate={{
              boxShadow: [
                '0 0 30px rgba(20, 184, 166, 0.3)',
                '0 0 60px rgba(20, 184, 166, 0.5)',
                '0 0 30px rgba(20, 184, 166, 0.3)',
              ],
            }}
            transition={{ 
              boxShadow: { duration: 3, repeat: Infinity },
              scale: { duration: 0.3 },
            }}
          >
            <AnimatePresence mode="wait">
              <motion.img
                key={currentIndex}
                src={images[currentIndex]}
                alt={`Cocina ${currentIndex + 1}`}
                initial={{ opacity: 0, scale: 1.1 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5 }}
                className="w-full h-full object-cover"
                onClick={() => setIsModalOpen(true)}
              />
            </AnimatePresence>

            {/* Hover Overlay */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center"
            >
              <motion.div
                initial={{ scale: 0 }}
                whileHover={{ scale: 1 }}
                className="w-16 h-16 bg-teal-600 rounded-full flex items-center justify-center"
              >
                <Maximize2 className="text-white" size={32} />
              </motion.div>
            </motion.div>

            {/* Navigation Arrows */}
            <motion.button
              onClick={(e) => { e.stopPropagation(); prevImage(); }}
              className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-black/50 backdrop-blur-sm rounded-full flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity hover:bg-teal-600"
              whileHover={{ scale: 1.1, x: -5 }}
              whileTap={{ scale: 0.9 }}
              animate={{
                boxShadow: [
                  '0 0 0 rgba(20, 184, 166, 0)',
                  '0 0 20px rgba(20, 184, 166, 0.5)',
                  '0 0 0 rgba(20, 184, 166, 0)',
                ],
              }}
              transition={{ boxShadow: { duration: 2, repeat: Infinity } }}
            >
              <ChevronLeft size={24} />
            </motion.button>
            <motion.button
              onClick={(e) => { e.stopPropagation(); nextImage(); }}
              className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-black/50 backdrop-blur-sm rounded-full flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity hover:bg-teal-600"
              whileHover={{ scale: 1.1, x: 5 }}
              whileTap={{ scale: 0.9 }}
              animate={{
                boxShadow: [
                  '0 0 0 rgba(20, 184, 166, 0)',
                  '0 0 20px rgba(20, 184, 166, 0.5)',
                  '0 0 0 rgba(20, 184, 166, 0)',
                ],
              }}
              transition={{ boxShadow: { duration: 2, repeat: Infinity, delay: 1 } }}
            >
              <ChevronRight size={24} />
            </motion.button>

            {/* Image Counter */}
            <motion.div 
              className="absolute bottom-4 right-4 px-4 py-2 bg-black/50 backdrop-blur-sm rounded-full text-white"
              animate={{
                boxShadow: [
                  '0 0 10px rgba(20, 184, 166, 0.3)',
                  '0 0 20px rgba(20, 184, 166, 0.6)',
                  '0 0 10px rgba(20, 184, 166, 0.3)',
                ],
              }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              {currentIndex + 1} / {images.length}
            </motion.div>
          </motion.div>

          {/* Thumbnails */}
          <div className="grid grid-cols-6 gap-4 mt-6">
            {images.map((image, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.3 + index * 0.05 }}
                onClick={() => setCurrentIndex(index)}
                whileHover={{ scale: 1.1, y: -5 }}
                className={`aspect-video rounded-lg overflow-hidden cursor-pointer transition-all ${
                  index === currentIndex
                    ? 'ring-2 ring-teal-600'
                    : 'opacity-60'
                }`}
              >
                <motion.img
                  src={image}
                  alt={`Thumbnail ${index + 1}`}
                  className="w-full h-full object-cover"
                  whileHover={{ scale: 1.1 }}
                  animate={
                    index === currentIndex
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
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Fullscreen Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-center justify-center p-4"
            onClick={() => setIsModalOpen(false)}
          >
            <motion.button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-4 right-4 w-12 h-12 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-teal-600 transition-colors"
              whileHover={{ scale: 1.1, rotate: 90 }}
              whileTap={{ scale: 0.9 }}
            >
              <X size={24} />
            </motion.button>

            <motion.img
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              src={images[currentIndex]}
              alt={`Cocina ${currentIndex + 1}`}
              className="max-w-full max-h-full object-contain"
              onClick={(e) => e.stopPropagation()}
            />

            <motion.button
              onClick={(e) => { e.stopPropagation(); prevImage(); }}
              className="absolute left-4 top-1/2 -translate-y-1/2 w-14 h-14 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-teal-600 transition-colors"
              whileHover={{ scale: 1.1, x: -5 }}
              whileTap={{ scale: 0.9 }}
            >
              <ChevronLeft size={28} />
            </motion.button>
            <motion.button
              onClick={(e) => { e.stopPropagation(); nextImage(); }}
              className="absolute right-4 top-1/2 -translate-y-1/2 w-14 h-14 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-teal-600 transition-colors"
              whileHover={{ scale: 1.1, x: 5 }}
              whileTap={{ scale: 0.9 }}
            >
              <ChevronRight size={28} />
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}