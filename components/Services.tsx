import React from 'react';
import { SERVICES_LIST } from '../constants';
import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

const Services: React.FC = () => {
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
        staggerChildren: 0.1
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] }
    }
  };

  return (
    <section id="servicios" className="py-12 md:py-16 lg:py-20 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={headerVariants}
          className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 md:mb-12 lg:mb-16 gap-6"
        >
          <div className="max-w-2xl">
            <span className="text-brand-red font-bold tracking-widest uppercase text-xs mb-2 block font-sans">Nuestros Servicios</span>
            <h2 className="font-display text-2xl md:text-3xl lg:text-4xl font-black text-brand-dark tracking-tight leading-tight">
              Fumigación y Sanitización <br /> Profesional
            </h2>
          </div>
          <p className="text-gray-500 max-w-sm text-left mb-2 font-medium leading-relaxed">
            Especialistas en protección residencial en León, Gto. Brindamos también cobertura certificada y preventiva para locales comerciales, oficinas y pequeños negocios.
          </p>
        </motion.div>

        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={containerVariants}
          className="flex flex-wrap justify-center gap-6"
        >
          {SERVICES_LIST.map((pest, index) => (
            <motion.div 
              variants={cardVariants}
              whileHover={{ y: -8, scale: 1.02 }}
              whileTap={{ scale: 0.99 }}
              key={index}
              className={`
                group relative rounded-[2rem] p-6 lg:p-8 overflow-hidden cursor-default 
                w-full md:w-[calc(50%-12px)] lg:w-[calc(33.33%-16px)] max-w-sm h-80
                flex flex-col justify-end shadow-card hover:shadow-soft
                ${!pest.image ? 'bg-brand-dark' : ''}
                before:absolute before:inset-0 before:w-full before:h-full
                before:bg-gradient-to-b before:from-black/20 before:to-black/85 before:z-0
                hover:before:from-black/45 hover:before:to-black/90
                before:transition-all before:duration-300 transition-all duration-300
              `}
              style={{
                backgroundImage: pest.image ? `url("${pest.image}")` : undefined,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                backgroundRepeat: 'no-repeat',
              }}
            >
              {/* Content Container */}
              <div className="relative z-10 transition-transform duration-500 transform translate-y-2 group-hover:translate-y-0">
                <div className="bg-brand-red text-white p-2.5 rounded-2xl w-fit mb-4">
                  {React.createElement(pest.icon, { size: 24 })}
                </div>
                <h3 className="font-display font-bold text-2xl text-white mb-2">{pest.name}</h3>
                <p className="text-sm text-gray-200 opacity-90 leading-relaxed font-light">
                  {pest.description}
                </p>
              </div>
            </motion.div>
          ))}
          
          {/* Custom Card for CTA */}
          <motion.div 
            variants={cardVariants}
            whileHover={{ y: -8, scale: 1.02 }}
            whileTap={{ scale: 0.99 }}
            className="bg-brand-red rounded-[2rem] p-6 lg:p-8 flex flex-col justify-center items-center text-white w-full md:w-[calc(50%-12px)] lg:w-[calc(33.33%-16px)] max-w-sm h-80 group hover:bg-brand-redHover transition-all duration-300 cursor-pointer text-center relative overflow-hidden shadow-card" 
            onClick={() => window.location.href='#contacto'}
          >
             <div className="relative z-10">
                <h3 className="font-display font-bold text-2xl mb-4">¿Plaga Especial?</h3>
                <p className="text-red-50 text-sm mb-6 max-w-xs mx-auto font-light">Contáctanos para una inspección y cotización 100% personalizada de tu caso con Joel Flores.</p>
                
                <div className="inline-flex bg-white/20 p-3.5 rounded-full group-hover:bg-brand-blue group-hover:text-white transition-colors duration-300">
                    <ArrowRight size={24} />
                </div>
             </div>
             
             {/* Decorative pattern for CTA */}
             <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle, #ffffff 10%, transparent 10%)', backgroundSize: '20px 20px' }}></div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Services;