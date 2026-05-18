import React, { useState } from 'react';
import { Tag, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import LocationModal from './LocationModal';

const Promotion: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <section id="promociones" className="py-20 px-4 sm:px-6 lg:px-8 bg-brand-gray">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="bg-gradient-to-br from-brand-red to-brand-redHover rounded-[3rem] p-8 md:p-16 relative overflow-hidden shadow-2xl"
        >
            
            {/* Background Texture */}
            <div className="absolute top-0 right-0 w-full h-full opacity-20 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
            
            <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-12">
                <div className="lg:w-3/5 text-left text-white space-y-6">
                    <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-1.5 rounded-full text-white text-xs font-bold tracking-wider uppercase border border-white/10 font-sans">
                        <Tag size={14} className="text-brand-blue fill-brand-blue/20" />
                        Oferta Especial de Temporada
                    </div>
                    <h2 className="font-display text-4xl md:text-6xl font-extrabold text-white leading-tight tracking-tight">
                        3 Sesiones <br/>
                        <span className="text-white/60 text-2xl md:text-4xl align-middle font-medium font-sans">al precio de</span> 2
                    </h2>
                    <p className="text-red-50 text-lg md:text-xl max-w-lg leading-relaxed font-light pl-4 border-l border-white/20">
                        Protección extendida para tu hogar, negocio o quinta. Incluye inspección inicial sin costo y garantía por escrito.
                    </p>
                </div>

                <div className="lg:w-2/5 flex flex-col items-center">
                    <motion.div 
                      whileHover={{ y: -8, scale: 1.03 }}
                      whileTap={{ scale: 0.98 }}
                      transition={{ duration: 0.3, ease: 'easeOut' }}
                      className="bg-white p-8 rounded-[2.5rem] shadow-xl w-full max-w-sm border border-gray-100"
                    >
                        <p className="text-gray-400 text-xs font-bold uppercase tracking-widest text-center mb-2 font-sans">Servicios Desde</p>
                        <div className="flex justify-center items-baseline mb-6">
                            <span className="font-display text-5xl font-extrabold text-brand-dark tracking-tight">$750</span>
                            <span className="text-xl text-gray-500 font-bold ml-1.5 font-sans">MXN</span>
                        </div>
                        <ul className="text-left space-y-3 mb-8 text-gray-600 text-sm font-semibold max-w-xs mx-auto">
                            <li className="flex items-center gap-3"><span className="text-brand-red font-bold text-lg">✓</span> Inspección Gratuita</li>
                            <li className="flex items-center gap-3"><span className="text-brand-red font-bold text-lg">✓</span> Productos Ecológicos EPA</li>
                            <li className="flex items-center gap-3"><span className="text-brand-red font-bold text-lg">✓</span> Certificado Digital y Físico</li>
                        </ul>
                        <motion.button 
                            whileHover={{ scale: 1.04 }}
                            whileTap={{ scale: 0.96 }}
                            onClick={() => setIsModalOpen(true)}
                            className="w-full bg-brand-blue text-white py-4.5 rounded-2xl font-bold text-center hover:bg-brand-blue/90 transition-all duration-200 shadow-md font-sans active:translate-y-0.5 text-base"
                        >
                            Agendar Inspección Gratis
                        </motion.button>
                    </motion.div>
                </div>
            </div>

        </motion.div>
      </div>
      <LocationModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </section>
  );
};

export default Promotion;