import React from 'react';
import { METHODS } from '../constants';
import { motion } from 'framer-motion';

const Methods: React.FC = () => {
  // Animation variants
  const headerVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' }
    }
  };

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.08
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] }
    }
  };

  return (
    <section id="metodo" className="py-12 md:py-16 lg:py-20 bg-brand-dark text-white relative overflow-hidden">
        {/* Abstract Background Element */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-red/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
        <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-brand-blue/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row items-center lg:items-start gap-8 md:gap-12 lg:gap-20">
          {/* Text and Grid Content */}
          <div className="w-full lg:w-1/2 lg:pt-8">
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={headerVariants}
              className="mb-8 md:mb-12 border-b border-white/10 pb-8"
            >
              <span className="text-brand-red font-bold tracking-widest uppercase text-xs mb-3 block font-sans">Metodología Avanzada</span>
              <div className="flex flex-col gap-6">
                <h2 className="font-sans text-2xl md:text-3xl lg:text-4xl font-bold tracking-tight leading-tight">
                    Ciencia Aplicada a la Seguridad
                </h2>
                <p className="text-gray-400 text-lg font-light leading-relaxed">
                    Seleccionamos el método exacto tras una inspección rigurosa. Eficiencia máxima, riesgo cero para tu salud y ambiente.
                </p>
              </div>
            </motion.div>

            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              variants={containerVariants}
              className="grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-8 lg:gap-10"
            >
              {METHODS.map((method, index) => (
                <motion.div 
                  variants={itemVariants}
                  whileHover={{ x: 4 }}
                  key={index} 
                  className="group w-full"
                >
                  <div className="border-l-2 border-white/20 pl-6 py-2 group-hover:border-brand-red transition-all duration-300 h-full flex flex-col">
                    <div className="mb-4 opacity-60 group-hover:opacity-100 transition-opacity duration-300">
                       <method.icon size={28} className="text-brand-red group-hover:text-brand-blue transition-colors duration-300" />
                    </div>
                    <h3 className="font-sans font-bold text-xl mb-2 group-hover:translate-x-2 transition-transform duration-300">{method.title}</h3>
                    <p className="text-gray-400 leading-relaxed text-sm group-hover:text-gray-200 transition-colors duration-300 font-light">
                      {method.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Image Side */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0, transition: { duration: 0.8, ease: 'easeOut', delay: 0.2 } }}
            viewport={{ once: true, margin: "-100px" }}
            className="w-full lg:w-1/2 flex justify-center items-center"
          >
            <div className="relative w-full max-w-lg">
              <div className="absolute inset-0 bg-brand-red/10 rounded-full blur-3xl transform scale-90"></div>
              <img 
                src="/fumigation-transparent.png" 
                alt="Profesional de fumigación" 
                className="w-full h-auto object-contain relative z-10 drop-shadow-2xl"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Methods;