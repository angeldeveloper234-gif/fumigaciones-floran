import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';
import LocationModal from './LocationModal';

const Hero: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2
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

  const badgeVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.5, ease: 'easeOut' }
    }
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-brand-dark">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="/hero-image.jpg"
          alt="Professional disinfection"
          className="w-full h-full object-cover opacity-50"
        />
        {/* Gradient Overlay for text readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-brand-dark via-brand-dark/85 to-transparent"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-12 lg:py-0">
        <div className="flex flex-col lg:flex-row items-start lg:items-center gap-12 lg:gap-20">
          
          {/* Content Column */}
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="w-full lg:w-3/4 text-white space-y-8"
          >
            <motion.div 
              variants={badgeVariants}
              className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-3 py-1.5 sm:px-4 sm:py-2 rounded-full border border-white/20 w-fit max-w-full"
            >
              <span className="w-2.5 h-2.5 rounded-full bg-brand-red animate-pulse shadow-glow shrink-0"></span>
              <span className="text-white font-bold text-[10px] sm:text-xs uppercase tracking-wider sm:tracking-widest whitespace-normal sm:whitespace-nowrap text-left sm:text-center leading-tight">
                Joel Flores — Exterminador Autorizado
              </span>
            </motion.div>
            
            <motion.h1 
              variants={itemVariants}
              className="font-display text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black leading-[1.1] tracking-tight text-white"
              style={{ letterSpacing: '-0.02em' }}
            >
              Fumigación y Sanitización <br className="hidden sm:inline" />{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-red to-red-500">
                Profesional en León
              </span>
            </motion.h1>
            
            <motion.p 
              variants={itemVariants}
              className="text-lg text-gray-300 max-w-xl leading-relaxed font-light border-l-2 border-brand-red pl-6"
            >
              Especialistas en fumigación residencial en León, Gto. Brindamos también protección certificada para locales, oficinas y pequeños negocios.
            </motion.p>

            {/* Brand Slogan */}
            <motion.div 
              variants={itemVariants}
              className="bg-brand-red/10 border-l-4 border-brand-red px-6 py-4 rounded-r-2xl max-w-xl backdrop-blur-sm shadow-soft"
            >
              <p className="text-lg sm:text-xl md:text-2xl font-display font-extrabold text-white leading-snug italic tracking-tight">
                "Si de plaga se trata, <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-400 to-brand-red">FLORÁN</span> tiene la solución"
              </p>
            </motion.div>

            <motion.div 
              variants={itemVariants}
              className="flex flex-col sm:flex-row gap-3 pt-4 w-full sm:w-auto"
            >
              <motion.a
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.98 }}
                href="https://wa.me/524777643883?text=Hola,%20busco%20informaci%C3%B3n%20para%20un%20servicio%20de%20fumigaci%C3%B3n"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-brand-red text-white px-8 py-4 rounded-full font-bold hover:bg-brand-redHover transition-all flex items-center justify-center gap-2 shadow-soft w-full sm:w-auto text-center"
              >
                Solicita tu Cotización Gratis
              </motion.a>
              <motion.button
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setIsModalOpen(true)}
                className="group px-8 py-4 rounded-full font-bold text-white border border-white/30 hover:bg-white hover:text-brand-dark transition-all flex items-center justify-center gap-2 w-full sm:w-auto text-center"
              >
                Otras líneas de atención 
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </motion.button>
            </motion.div>

            <motion.div 
              variants={itemVariants}
              className="pt-8 flex flex-col sm:flex-row flex-wrap gap-6 sm:gap-8 border-t border-white/10"
            >
              <div className="flex items-center gap-3">
                <ShieldCheck className="text-brand-red h-8 w-8" />
                <div className="text-sm">
                    <p className="font-bold text-white">Licencia Sanitaria</p>
                    <p className="text-gray-400">19 AP 11 020 0003</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                 <CheckCircle2 className="text-brand-red h-8 w-8" />
                <div className="text-sm">
                    <p className="font-bold text-white">Marca GTO Guanajuato</p>
                    <p className="text-gray-400">Sello de Certificación</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-brand-red font-black text-2xl px-1">+15</span>
                <div className="text-sm">
                    <p className="font-bold text-white">Años de Experiencia</p>
                    <p className="text-gray-400">Garantizados por Joel Flores</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
          
        </div>
      </div>
      
      <LocationModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </section>
  );
};

export default Hero;