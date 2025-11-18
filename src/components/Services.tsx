import { motion } from 'motion/react';
import { useInView } from './hooks/useInView';
import { PenTool, Home } from 'lucide-react';

export function Services() {
  const [ref, isInView] = useInView({ threshold: 0.2 });

  const services = [
    {
      icon: PenTool,
      title: 'Diseño y fabricación personalizada',
      description: 'Creamos cocinas y mobiliario a medida para hogares, negocios e industrias, adaptando cada detalle a tus gustos y necesidades.',
      image: 'https://images.unsplash.com/photo-1565182999561-18d7dc61c393?w=800&h=600&fit=crop',
    },
    {
      icon: Home,
      title: 'Entrega e instalación a domicilio',
      description: 'Llevamos tu proyecto terminado hasta tu puerta e instalamos todo, con servicio incluido en el costo final para tu comodidad.',
      image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&h=600&fit=crop',
    },
  ];

  return (
    <section id="ofrecemos" ref={ref} className="py-20 bg-black relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-5">
        <motion.div 
          className="absolute top-1/2 right-0 w-96 h-96 bg-teal-600 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.6, 1],
            x: [0, -100, 0],
            y: [0, 50, 0],
          }}
          transition={{ duration: 10, repeat: Infinity }}
        />
      </div>

      {/* Animated Grid Lines */}
      <div className="absolute inset-0 overflow-hidden opacity-10">
        <svg className="w-full h-full">
          {[...Array(20)].map((_, i) => (
            <motion.line
              key={`v-${i}`}
              x1={`${i * 5}%`}
              y1="0"
              x2={`${i * 5}%`}
              y2="100%"
              stroke="rgb(20, 184, 166)"
              strokeWidth="1"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={isInView ? { pathLength: 1, opacity: 0.3 } : {}}
              transition={{ duration: 2, delay: i * 0.05 }}
            />
          ))}
          {[...Array(10)].map((_, i) => (
            <motion.line
              key={`h-${i}`}
              x1="0"
              y1={`${i * 10}%`}
              x2="100%"
              y2={`${i * 10}%`}
              stroke="rgb(20, 184, 166)"
              strokeWidth="1"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={isInView ? { pathLength: 1, opacity: 0.3 } : {}}
              transition={{ duration: 2, delay: i * 0.05 }}
            />
          ))}
        </svg>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <motion.span 
            className="inline-block px-4 py-2 bg-teal-600/20 border border-teal-600/30 rounded-full text-teal-400 mb-4"
            whileHover={{ scale: 1.05 }}
            animate={{
              boxShadow: [
                '0 0 20px rgba(20, 184, 166, 0.3)',
                '0 0 40px rgba(20, 184, 166, 0.6)',
                '0 0 20px rgba(20, 184, 166, 0.3)',
              ],
            }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            Servicios
          </motion.span>
          <h2 className="mb-4">
            <motion.span 
              className="text-white inline-block"
              whileHover={{ scale: 1.05 }}
            >
              Lo que{' '}
            </motion.span>
            <motion.span 
              className="text-teal-400 inline-block"
              whileHover={{ scale: 1.05 }}
              animate={{
                textShadow: [
                  '0 0 20px rgba(20, 184, 166, 0.5)',
                  '0 0 50px rgba(20, 184, 166, 1)',
                  '0 0 20px rgba(20, 184, 166, 0.5)',
                ],
              }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              hacemos
            </motion.span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: index * 0.2 }}
                className="group"
              >
                <motion.div 
                  className="relative h-full bg-gradient-to-b from-gray-900 to-black rounded-2xl overflow-hidden border border-gray-800"
                  whileHover={{ 
                    y: -10,
                    borderColor: 'rgba(20, 184, 166, 0.6)',
                  }}
                  animate={{
                    boxShadow: [
                      '0 0 0 rgba(20, 184, 166, 0)',
                      '0 0 40px rgba(20, 184, 166, 0.3)',
                      '0 0 0 rgba(20, 184, 166, 0)',
                    ],
                  }}
                  transition={{ 
                    boxShadow: { duration: 3, repeat: Infinity, delay: index * 1 },
                    y: { duration: 0.3 },
                  }}
                >
                  {/* Image */}
                  <div className="relative aspect-video overflow-hidden">
                    <motion.div 
                      className="absolute inset-0 bg-gradient-to-b from-transparent to-black/60 z-10"
                      whileHover={{ 
                        background: 'linear-gradient(to bottom, transparent, rgba(20, 184, 166, 0.3))',
                      }}
                    />
                    <motion.img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-full object-cover"
                      whileHover={{ scale: 1.1 }}
                      transition={{ duration: 0.6 }}
                    />
                    
                    {/* Icon Badge */}
                    <motion.div 
                      className="absolute top-6 left-6 z-20 w-16 h-16 bg-teal-600 rounded-xl flex items-center justify-center shadow-lg"
                      whileHover={{ 
                        scale: 1.2, 
                        rotate: [0, -10, 10, -10, 0],
                      }}
                      animate={{
                        boxShadow: [
                          '0 0 20px rgba(20, 184, 166, 0.5)',
                          '0 0 40px rgba(20, 184, 166, 1)',
                          '0 0 20px rgba(20, 184, 166, 0.5)',
                        ],
                      }}
                      transition={{ 
                        boxShadow: { duration: 2, repeat: Infinity },
                      }}
                    >
                      <Icon className="text-white" size={32} />
                    </motion.div>

                    {/* Scan Line Effect */}
                    <motion.div
                      className="absolute inset-0 z-10"
                      style={{
                        background: 'linear-gradient(to bottom, transparent 0%, rgba(20, 184, 166, 0.3) 50%, transparent 100%)',
                        height: '20%',
                      }}
                      animate={{
                        y: ['0%', '400%'],
                      }}
                      transition={{
                        duration: 3,
                        repeat: Infinity,
                        repeatDelay: 1,
                      }}
                    />
                  </div>

                  {/* Content */}
                  <div className="p-8">
                    <motion.h3 
                      className="mb-4 text-teal-400"
                      whileHover={{ 
                        scale: 1.05,
                        x: 5,
                        textShadow: '0 0 30px rgba(20, 184, 166, 1)',
                      }}
                    >
                      {service.title}
                    </motion.h3>
                    <motion.p 
                      className="text-gray-400"
                      whileHover={{ color: '#d1d5db' }}
                    >
                      {service.description}
                    </motion.p>
                  </div>

                  {/* Hover Effect Border */}
                  <motion.div 
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  >
                    <div className="absolute inset-0 bg-gradient-to-br from-teal-600/10 to-transparent" />
                  </motion.div>

                  {/* Corner Accent */}
                  <motion.div
                    className="absolute bottom-0 right-0 w-32 h-32 bg-teal-600/10 rounded-tl-full"
                    initial={{ x: 64, y: 64 }}
                    whileHover={{ x: 0, y: 0 }}
                    transition={{ duration: 0.5 }}
                  />
                </motion.div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}