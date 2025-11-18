import { motion } from 'motion/react';
import { useInView } from './hooks/useInView';
import { Ruler, Truck, CheckCircle } from 'lucide-react';

export function WhyChooseUs() {
  const [ref, isInView] = useInView({ threshold: 0.2 });

  const reasons = [
    {
      icon: Ruler,
      title: 'Diseño a tu medida',
      description: 'Creamos espacios personalizados que combinan funcionalidad y estilo, adaptados a tus necesidades.',
      color: 'from-teal-500 to-teal-600',
    },
    {
      icon: Truck,
      title: 'Servicio integral',
      description: 'Incluimos el servicio a domicilio en el costo final para tu total comodidad.',
      color: 'from-sky-500 to-sky-600',
    },
    {
      icon: CheckCircle,
      title: 'Transformación garantizada',
      description: 'Logramos cambios que realzan la estética y optimizan el uso de cada espacio.',
      color: 'from-cyan-500 to-cyan-600',
    },
  ];

  return (
    <section ref={ref} className="py-20 bg-black relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <motion.div 
          className="absolute bottom-0 left-0 w-96 h-96 bg-teal-600 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.4, 1],
            x: [0, 100, 0],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{ duration: 8, repeat: Infinity }}
        />
      </div>

      {/* Floating Orbs */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(10)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-teal-500 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -50, 0],
              opacity: [0, 1, 0],
              scale: [0, 1.5, 0],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 3,
            }}
          />
        ))}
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
            Ventajas
          </motion.span>
          <h2 className="mb-4">
            <motion.span 
              className="text-white inline-block"
              whileHover={{ scale: 1.05 }}
            >
              ¿Por qué{' '}
            </motion.span>
            <motion.span 
              className="text-teal-400 inline-block"
              whileHover={{ scale: 1.05 }}
              animate={{
                textShadow: [
                  '0 0 20px rgba(20, 184, 166, 0.5)',
                  '0 0 40px rgba(20, 184, 166, 1)',
                  '0 0 20px rgba(20, 184, 166, 0.5)',
                ],
              }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              elegirnos
            </motion.span>
            <motion.span 
              className="text-white inline-block"
              whileHover={{ scale: 1.05 }}
            >
              ?
            </motion.span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {reasons.map((reason, index) => {
            const Icon = reason.icon;
            return (
              <motion.div
                key={reason.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: index * 0.2 }}
                className="group"
              >
                <motion.div 
                  className="relative h-full p-8 bg-gradient-to-b from-gray-900 to-black rounded-2xl border border-gray-800 overflow-hidden"
                  whileHover={{ 
                    y: -10,
                    borderColor: 'rgba(20, 184, 166, 0.6)',
                  }}
                  animate={{
                    boxShadow: [
                      '0 0 0 rgba(20, 184, 166, 0)',
                      '0 0 30px rgba(20, 184, 166, 0.2)',
                      '0 0 0 rgba(20, 184, 166, 0)',
                    ],
                  }}
                  transition={{ 
                    boxShadow: { duration: 3, repeat: Infinity, delay: index * 0.5 },
                    y: { duration: 0.3 },
                  }}
                >
                  {/* Gradient Background on Hover */}
                  <motion.div 
                    className="absolute inset-0 bg-gradient-to-br from-teal-600/0 to-teal-600/0"
                    whileHover={{ 
                      background: 'linear-gradient(135deg, rgba(20, 184, 166, 0.1) 0%, rgba(20, 184, 166, 0.05) 100%)',
                    }}
                    transition={{ duration: 0.5 }}
                  />
                  
                  <div className="relative z-10">
                    {/* Icon */}
                    <motion.div 
                      className={`inline-flex w-16 h-16 mb-6 rounded-xl bg-gradient-to-br ${reason.color} items-center justify-center`}
                      whileHover={{ 
                        scale: 1.2, 
                        rotate: [0, -10, 10, -10, 0],
                      }}
                      animate={{
                        boxShadow: [
                          '0 0 20px rgba(20, 184, 166, 0.5)',
                          '0 0 40px rgba(20, 184, 166, 0.8)',
                          '0 0 20px rgba(20, 184, 166, 0.5)',
                        ],
                      }}
                      transition={{ 
                        boxShadow: { duration: 2, repeat: Infinity },
                        scale: { duration: 0.3 },
                      }}
                    >
                      <Icon className="text-white" size={32} />
                    </motion.div>

                    {/* Title */}
                    <motion.h3 
                      className="mb-4 text-teal-400"
                      whileHover={{ 
                        scale: 1.05,
                        x: 5,
                        textShadow: '0 0 20px rgba(20, 184, 166, 0.8)',
                      }}
                    >
                      {reason.title}
                    </motion.h3>

                    {/* Description */}
                    <motion.p 
                      className="text-gray-400"
                      whileHover={{ color: '#d1d5db' }}
                    >
                      {reason.description}
                    </motion.p>
                  </div>

                  {/* Decorative Corner */}
                  <motion.div 
                    className="absolute top-0 right-0 w-32 h-32 bg-teal-600/5 rounded-bl-full"
                    initial={{ x: 64, y: -64 }}
                    whileHover={{ x: 48, y: -48 }}
                    transition={{ duration: 0.5 }}
                  />

                  {/* Animated Border */}
                  <motion.div
                    className="absolute inset-0 rounded-2xl"
                    style={{
                      background: 'linear-gradient(90deg, transparent, rgba(20, 184, 166, 0.5), transparent)',
                    }}
                    animate={{
                      x: ['-100%', '100%'],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      repeatDelay: 2,
                    }}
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