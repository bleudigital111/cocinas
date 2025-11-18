import { motion } from 'motion/react';
import { useInView } from './hooks/useInView';
import { Sparkles, Users, Award, Lightbulb } from 'lucide-react';

export function About() {
  const [ref, isInView] = useInView({ threshold: 0.2 });

  const features = [
    {
      icon: Award,
      title: 'Calidad',
      color: 'from-teal-500 to-teal-600',
    },
    {
      icon: Sparkles,
      title: 'Personalización',
      color: 'from-sky-500 to-sky-600',
    },
    {
      icon: Users,
      title: 'Compromiso',
      color: 'from-cyan-500 to-cyan-600',
    },
    {
      icon: Lightbulb,
      title: 'Innovación',
      color: 'from-teal-600 to-teal-700',
    },
  ];

  return (
    <section id="nosotros" ref={ref} className="py-20 bg-gradient-to-b from-black to-gray-900 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-5">
        <motion.div 
          className="absolute top-0 right-0 w-96 h-96 bg-teal-600 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{ duration: 5, repeat: Infinity }}
        />
      </div>

      {/* Animated Lines */}
      <div className="absolute inset-0 overflow-hidden opacity-10">
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute h-px bg-gradient-to-r from-transparent via-teal-500 to-transparent"
            style={{ 
              width: '100%', 
              top: `${20 + i * 20}%`,
            }}
            animate={{
              x: ['-100%', '100%'],
            }}
            transition={{
              duration: 10 + i * 2,
              repeat: Infinity,
              delay: i * 0.5,
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Side - Image/Visual */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative aspect-square rounded-2xl overflow-hidden">
              <motion.div 
                className="absolute inset-0 bg-gradient-to-br from-teal-600/20 to-black/40 z-10"
                animate={{
                  background: [
                    'linear-gradient(135deg, rgba(20, 184, 166, 0.2) 0%, rgba(0, 0, 0, 0.4) 100%)',
                    'linear-gradient(135deg, rgba(20, 184, 166, 0.3) 0%, rgba(0, 0, 0, 0.3) 100%)',
                    'linear-gradient(135deg, rgba(20, 184, 166, 0.2) 0%, rgba(0, 0, 0, 0.4) 100%)',
                  ],
                }}
                transition={{ duration: 3, repeat: Infinity }}
              />
              <motion.img
                src="https://images.unsplash.com/photo-1556911220-bff31c812dba?w=800&h=800&fit=crop"
                alt="Cocina moderna"
                className="w-full h-full object-cover"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.6 }}
              />
              
              {/* Floating Card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.5, duration: 0.8 }}
                className="absolute bottom-8 left-8 right-8 bg-black/80 backdrop-blur-md p-6 rounded-xl border border-teal-600/30"
                whileHover={{ scale: 1.02, borderColor: 'rgba(20, 184, 166, 0.6)' }}
              >
                <div className="flex items-center gap-4">
                  <motion.div 
                    className="w-16 h-16 bg-teal-600 rounded-lg flex items-center justify-center"
                    animate={{
                      boxShadow: [
                        '0 0 20px rgba(20, 184, 166, 0.5)',
                        '0 0 40px rgba(20, 184, 166, 0.8)',
                        '0 0 20px rgba(20, 184, 166, 0.5)',
                      ],
                    }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <Sparkles className="text-white" size={32} />
                  </motion.div>
                  <div>
                    <motion.div 
                      className="text-teal-400"
                      animate={{
                        textShadow: [
                          '0 0 10px rgba(20, 184, 166, 0.5)',
                          '0 0 20px rgba(20, 184, 166, 0.8)',
                          '0 0 10px rgba(20, 184, 166, 0.5)',
                        ],
                      }}
                      transition={{ duration: 2, repeat: Infinity }}
                    >
                      15+ Años
                    </motion.div>
                    <div className="text-white">De Experiencia</div>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Right Side - Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2 }}
              className="inline-block mb-4"
            >
              <motion.span 
                className="px-4 py-2 bg-teal-600/20 border border-teal-600/30 rounded-full text-teal-400"
                whileHover={{ scale: 1.05 }}
                animate={{
                  boxShadow: [
                    '0 0 20px rgba(20, 184, 166, 0.3)',
                    '0 0 30px rgba(20, 184, 166, 0.5)',
                    '0 0 20px rgba(20, 184, 166, 0.3)',
                  ],
                }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                Sobre Nosotros
              </motion.span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3 }}
              className="mb-6"
            >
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
                Pasión
              </motion.span>
              <motion.span 
                className="text-white inline-block"
                whileHover={{ scale: 1.05 }}
              >
                {' '}por cada detalle
              </motion.span>
            </motion.h2>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.4 }}
              className="space-y-4 text-gray-300 mb-8"
            >
              <motion.p
                whileHover={{ x: 5, color: '#fff' }}
                transition={{ duration: 0.3 }}
              >
                En <span className="text-white">Kúbika Cocinas</span> nos especializamos en diseñar 
                y fabricar espacios únicos, adaptados a las necesidades de cada cliente.
              </motion.p>
              <motion.p
                whileHover={{ x: 5, color: '#fff' }}
                transition={{ duration: 0.3 }}
              >
                Trabajamos para transformar hogares, negocios e industrias, creando ambientes 
                funcionales y estéticamente impecables.
              </motion.p>
              <motion.p
                whileHover={{ x: 5, color: '#fff' }}
                transition={{ duration: 0.3 }}
              >
                Nuestro servicio a domicilio, incluido en el costo final, garantiza comodidad y confianza. 
                Nos enorgullece lograr cambios que superan expectativas y mejoran cada entorno.
              </motion.p>
            </motion.div>

            {/* Feature Icons */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {features.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <motion.div
                    key={feature.title}
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.5 + index * 0.1 }}
                    className="group"
                  >
                    <div className="text-center">
                      <motion.div 
                        className={`w-20 h-20 mx-auto mb-3 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center`}
                        whileHover={{ 
                          scale: 1.1, 
                          rotate: [0, -5, 5, -5, 0],
                        }}
                        animate={{
                          boxShadow: [
                            '0 0 20px rgba(20, 184, 166, 0.3)',
                            '0 0 30px rgba(20, 184, 166, 0.6)',
                            '0 0 20px rgba(20, 184, 166, 0.3)',
                          ],
                        }}
                        transition={{ 
                          boxShadow: { duration: 2, repeat: Infinity },
                          scale: { duration: 0.3 },
                        }}
                      >
                        <Icon className="text-white" size={32} />
                      </motion.div>
                      <motion.div 
                        className="text-white"
                        whileHover={{ scale: 1.1, color: '#2dd4bf' }}
                      >
                        {feature.title}
                      </motion.div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}