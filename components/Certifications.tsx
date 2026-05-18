import React from 'react';
import { ShieldCheck, FileCheck, Droplets, Award } from 'lucide-react';
import { motion } from 'framer-motion';

const Certifications: React.FC = () => {
  return (
    <section id="certificaciones" className="py-12 md:py-16 lg:py-20 bg-white border-b border-gray-100 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-8 md:gap-12 lg:gap-16 items-center">
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="w-full lg:w-1/2"
          >
             <div className="inline-block bg-red-50 text-brand-red px-4 py-1.5 rounded-full text-xs font-bold mb-6 tracking-wide font-sans">
                100% Certificados
             </div>
            <h2 className="font-display text-2xl md:text-3xl lg:text-4xl font-extrabold text-brand-dark mb-6 tracking-tight leading-tight">
              Cumplimiento Normativo y Seguridad Sanitaria
            </h2>
            <p className="text-gray-600 text-lg mb-10 leading-relaxed font-light">
              Operamos bajo los estándares más estrictos. Entregamos documentación oficial válida ante COFEPRIS y autoridades municipales.
            </p>
            
            <div className="grid sm:grid-cols-2 gap-6">
              <motion.div 
                whileHover={{ x: 4 }}
                className="flex gap-4 items-start p-4 rounded-xl hover:bg-gray-50 transition-all duration-200"
              >
                <div className="bg-brand-red/10 p-3 rounded-lg text-brand-red shrink-0">
                  <FileCheck size={24} />
                </div>
                <div>
                  <h4 className="font-display font-bold text-brand-dark">Licencia Sanitaria Oficial</h4>
                  <p className="text-sm text-gray-500 mt-1">Licencia 19 AP 11 020 0003 vigente.</p>
                </div>
              </motion.div>
              
              <motion.div 
                whileHover={{ x: 4 }}
                className="flex gap-4 items-start p-4 rounded-xl hover:bg-gray-50 transition-all duration-200"
              >
                <div className="bg-brand-red/10 p-3 rounded-lg text-brand-red shrink-0">
                  <Droplets size={24} />
                </div>
                <div>
                  <h4 className="font-display font-bold text-brand-dark">Productos Seguros</h4>
                  <p className="text-sm text-gray-500 mt-1">Eco-friendly, seguros para niños y mascotas.</p>
                </div>
              </motion.div>

              <motion.div 
                whileHover={{ x: 4 }}
                className="flex gap-4 items-start p-4 rounded-xl hover:bg-gray-50 transition-all duration-200"
              >
                <div className="bg-brand-red/10 p-3 rounded-lg text-brand-red shrink-0">
                  <Award size={24} />
                </div>
                <div>
                  <h4 className="font-display font-bold text-brand-dark">Cobertura Metropolitana</h4>
                  <p className="text-sm text-gray-500 mt-1">Atención rápida en todo León y Silao.</p>
                </div>
              </motion.div>

              <motion.div 
                whileHover={{ x: 4 }}
                className="flex gap-4 items-start p-4 rounded-xl hover:bg-gray-50 transition-all duration-200"
              >
                <div className="bg-brand-red/10 p-3 rounded-lg text-brand-red shrink-0">
                  <ShieldCheck size={24} />
                </div>
                <div>
                  <h4 className="font-display font-bold text-brand-dark">Cotización Gratis</h4>
                  <p className="text-sm text-gray-500 mt-1">Presupuestos a la medida sin compromiso.</p>
                </div>
              </motion.div>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="w-full lg:w-1/2 relative"
          >
             <motion.div 
               whileHover={{ y: -6 }}
               className="bg-brand-gray rounded-[2.5rem] p-8 lg:p-12 relative overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 border border-gray-100"
             >
                <div className="relative z-10 text-center">
                    <Award size={64} className="text-brand-blue mx-auto mb-6 fill-brand-blue/10" />
                    <h3 className="font-display text-2xl font-bold text-brand-dark mb-2">Garantía por Escrito</h3>
                    <p className="text-gray-600 mb-8 font-light">Si la plaga persiste dentro del periodo garantizado, regresamos sin costo adicional.</p>
                    <div className="h-1.5 w-24 bg-brand-red mx-auto rounded-full"></div>
                </div>
                
                {/* Decorative Pattern */}
                <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'radial-gradient(#212121 1px, transparent 1px)', backgroundSize: '16px 16px' }}></div>
             </motion.div>
             
             {/* Floating Badge */}
             <motion.div 
               initial={{ scale: 0.9, opacity: 0 }}
               whileInView={{ scale: 1, opacity: 1 }}
               viewport={{ once: true }}
               transition={{ delay: 0.3, duration: 0.4 }}
               className="absolute -bottom-6 -left-6 bg-brand-dark text-white p-6 rounded-2xl shadow-xl max-w-xs hidden md:block border border-white/5"
             >
                <div className="flex items-center gap-3">
                    <ShieldCheck size={32} className="text-brand-red" />
                    <div>
                        <p className="font-display font-bold text-sm">Garantía Asegurada</p>
                        <p className="text-xs text-gray-400 font-sans mt-0.5">Joel Flores avala cada servicio realizado</p>
                    </div>
                </div>
             </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Certifications;