import React from 'react';
import { motion } from 'framer-motion';

interface PestItem {
  id: string;
  name: string;
  scientificName: string;
  dangerLevel: 'Bajo' | 'Medio' | 'Alto' | 'Crítico';
  dangerColor: string;
  description: string;
  behavior: string;
  svgIcon: React.ReactNode;
}

const PESTS_DATA: PestItem[] = [
  {
    id: 'cucarachas',
    name: 'Cucarachas',
    scientificName: 'Blattodea',
    dangerLevel: 'Alto',
    dangerColor: 'bg-red-100 text-red-700 border-red-200',
    description: 'Propagan bacterias como Salmonela, contaminan alimentos y desencadenan alergias graves y asma.',
    behavior: 'Habitan en cocinas, baños y cañerías. Se reproducen de forma exponencial en la oscuridad.',
    svgIcon: (
      <svg className="w-12 h-12 stroke-current" viewBox="0 0 24 24" fill="none" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        {/* Antennas */}
        <path d="M7 6c-1-2.5-3-3.5-5-4" />
        <path d="M17 6c1-2.5 3-3.5 5-4" />
        {/* Main Body */}
        <ellipse cx="12" cy="14" rx="5" ry="7" />
        {/* Wings lines */}
        <path d="M12 7v14" />
        <path d="M12 7c-2 3-3 6-3 10" />
        <path d="M12 7c2 3 3 6 3 10" />
        {/* Legs - Left */}
        <path d="M8 11H4M7 14H3M8 17H4" />
        {/* Legs - Right */}
        <path d="M16 11h4M17 14h5M16 17h4" />
        {/* Head */}
        <circle cx="12" cy="6" r="1.5" />
      </svg>
    )
  },
  {
    id: 'roedores',
    name: 'Roedores (Ratas y Ratones)',
    scientificName: 'Rattus / Mus musculus',
    dangerLevel: 'Crítico',
    dangerColor: 'bg-rose-100 text-rose-800 border-rose-200',
    description: 'Vectores de peste hantavirus, leptospirosis. Destruyen cableados eléctricos y estructuras de madera.',
    behavior: 'Anidan en falsos techos, bodegas y jardines. Tienen la necesidad constante de roer materiales.',
    svgIcon: (
      <svg className="w-12 h-12 stroke-current" viewBox="0 0 24 24" fill="none" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        {/* Ears */}
        <circle cx="9" cy="8" r="3.5" />
        <circle cx="15" cy="8" r="3.5" />
        {/* Face/Body */}
        <path d="M12 18c-3.5 0-6.5-2.5-6.5-6s3-4.5 6.5-4.5 6.5 1 6.5 4.5-3 6-6.5 6Z" />
        {/* Eyes */}
        <circle cx="9.5" cy="11.5" r="1" fill="currentColor" />
        <circle cx="14.5" cy="11.5" r="1" fill="currentColor" />
        {/* Nose */}
        <polygon points="12,13.5 10.5,15.5 13.5,15.5" fill="currentColor" />
        {/* Whiskers */}
        <path d="M5 13h-3M5 14.5l-2.5 1.5M19 13h3M19 14.5l2.5 1.5" />
        {/* Tail */}
        <path d="M12 18c0 2 2 3.5 4.5 3.5s4-1.5 4-3.5-1.5-2.5-3-2" />
      </svg>
    )
  },
  {
    id: 'hormigas',
    name: 'Hormigas',
    scientificName: 'Formicidae',
    dangerLevel: 'Medio',
    dangerColor: 'bg-blue-100 text-blue-700 border-blue-200',
    description: 'Invaden despensas completas en minutos, contaminan alimentos y debilitan cimientos terrosos.',
    behavior: 'Se desplazan en senderos organizados buscando fuentes de azúcar o proteínas.',
    svgIcon: (
      <svg className="w-12 h-12 stroke-current" viewBox="0 0 24 24" fill="none" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        {/* Head */}
        <ellipse cx="6" cy="12" rx="2" ry="2.5" />
        {/* Thorax */}
        <ellipse cx="11.5" cy="12" rx="2" ry="1.8" />
        {/* Abdomen */}
        <ellipse cx="17.5" cy="12" rx="3" ry="2.2" />
        {/* Connections */}
        <path d="M8 12h1.5M13.5 12h1" />
        {/* Antennas */}
        <path d="M4.5 10.5c-.5-1.5-1.5-2-2.5-2" />
        <path d="M4.5 13.5c-.5 1.5-1.5 2-2.5 2" />
        {/* Legs Front */}
        <path d="M7 10c0-2-1-3-2.5-3.5" />
        <path d="M7 14c0 2-1 3-2.5 3.5" />
        {/* Legs Middle */}
        <path d="M11 10c0-2.5.5-3.5 1.5-4" />
        <path d="M11 14c0 2.5.5 3.5 1.5 4" />
        {/* Legs Back */}
        <path d="M17 10c0-2 1.5-3.5 3-4" />
        <path d="M17 14c0 2 1.5 3.5 3 4" />
      </svg>
    )
  },
  {
    id: 'alacranes',
    name: 'Alacranes (Escorpiones)',
    scientificName: 'Centruroides',
    dangerLevel: 'Crítico',
    dangerColor: 'bg-rose-100 text-rose-800 border-rose-200',
    description: 'Su picadura es altamente tóxica. Representan un riesgo mortal para niños, adultos mayores y mascotas.',
    behavior: 'Plaga de altísima presencia en León y Guanajuato. Se ocultan en calzado, grietas de muros y escombros.',
    svgIcon: (
      <svg className="w-12 h-12 stroke-current" viewBox="0 0 24 24" fill="none" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        {/* Segmented Body */}
        <ellipse cx="12" cy="13" rx="2.5" ry="4.5" />
        <path d="M12 9V8" />
        {/* Left Pincer */}
        <path d="M10 11.5C8 10.5 7 8.5 7.5 7" />
        <path d="M7.5 7c.5.5 1.5.2 2-.5" />
        <path d="M7.5 7c-.5.5-1.2 0-1.5-.5" />
        {/* Right Pincer */}
        <path d="M14 11.5C16 10.5 17 8.5 16.5 7" />
        <path d="M16.5 7c-.5.5-1.5.2-2-.5" />
        <path d="M16.5 7c.5.5 1.2 0 1.5-.5" />
        {/* Segmented Tail */}
        <path d="M12 17.5c0 2.5 1.5 3.5 3.5 3.5" />
        <path d="M15.5 21c1.5 0 2.5-1.5 2.5-3" />
        {/* Stinger */}
        <path d="M18 18c0-1.5-1-2.5-2.5-2.5" />
        <path d="M15.5 15.5l1-1" />
        {/* Lateral Legs - Left */}
        <path d="M10 13c-2 .5-3 1.5-3.5 3" />
        <path d="M9.8 15c-1.5.5-2 1.8-2.3 3" />
        {/* Lateral Legs - Right */}
        <path d="M14 13c2 .5 3 1.5 3.5 3" />
        <path d="M14.2 15c1.5.5 2 1.8 2.3 3" />
      </svg>
    )
  },
  {
    id: 'termitas',
    name: 'Termitas',
    scientificName: 'Isoptera',
    dangerLevel: 'Alto',
    dangerColor: 'bg-red-100 text-red-700 border-red-200',
    description: 'Devoran estructuras de madera de forma silenciosa e invisible desde el interior.',
    behavior: 'Se alimentan de celulosa. Construyen túneles de lodo en paredes y pisos para desplazarse sin luz.',
    svgIcon: (
      <svg className="w-12 h-12 stroke-current" viewBox="0 0 24 24" fill="none" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        {/* Head */}
        <circle cx="12" cy="6" r="2.2" />
        {/* Thorax */}
        <ellipse cx="12" cy="11.2" rx="1.8" ry="2.8" />
        {/* Long Abdomen */}
        <ellipse cx="12" cy="18" rx="2.5" ry="4" />
        {/* Antennas */}
        <path d="M11 4.5C9.5 3.8 8.8 3 8.5 2" />
        <path d="M13 4.5C14.5 3.8 15.2 3 15.5 2" />
        {/* Legs - Left */}
        <path d="M10.2 10H6.5M10.2 12H7M10 16.5H6" />
        {/* Legs - Right */}
        <path d="M13.8 10h3.7M13.8 12h3.2M14 16.5h4" />
      </svg>
    )
  },
  {
    id: 'chinches',
    name: 'Chinches de Cama',
    scientificName: 'Cimex lectularius',
    dangerLevel: 'Alto',
    dangerColor: 'bg-red-100 text-red-700 border-red-200',
    description: 'Se alimentan de sangre humana de noche. Causan ronchas dolorosas, insomnio y estrés agudo.',
    behavior: 'Se alojan en costuras de colchones, bases de madera, cabeceras y grietas cercanas.',
    svgIcon: (
      <svg className="w-12 h-12 stroke-current" viewBox="0 0 24 24" fill="none" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        {/* Head */}
        <circle cx="12" cy="5" r="1.5" />
        {/* Body Segments */}
        <path d="M9 8h6a3 3 0 0 1 3 3v2a6 6 0 0 1-12 0v-2a3 3 0 0 1 3-3z" />
        <path d="M6 14.5c0 4 2.5 5.5 6 5.5s6-1.5 6-5.5" />
        {/* Body segments horizontal lines */}
        <path d="M7 12h10M6.5 15h11M7.5 17.5h9" />
        {/* Antennas */}
        <path d="M10.5 4L9 2.5M13.5 4l1.5-1.5" />
        {/* Legs */}
        <path d="M5.5 9.5L3 8M18.5 9.5L21 8M5 13H2M19 13h3M6 17.5l-3 1.5M18 17.5l3 1.5" />
      </svg>
    )
  }
];

const Pests: React.FC = () => {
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

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] }
    }
  };

  return (
    <section id="plagas" className="py-12 md:py-16 lg:py-20 bg-brand-gray relative border-t border-gray-100 overflow-hidden">
      {/* Decorative gradient soft light for high visual quality */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-brand-blue/5 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-brand-red/5 rounded-full blur-[80px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Block */}
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={headerVariants}
          className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 md:mb-12 lg:mb-16 gap-6"
        >
          <div className="max-w-2xl">
            <span className="text-brand-red font-bold tracking-widest uppercase text-xs mb-2 block font-sans">Control Específico</span>
            <h2 className="font-display text-2xl md:text-3xl lg:text-4xl font-black text-brand-dark tracking-tight leading-tight">
              Plagas que Eliminamos <br /> de tu Entorno
            </h2>
          </div>
          <p className="text-gray-500 max-w-sm text-left mb-2 font-medium leading-relaxed">
            Identificamos y erradicamos de forma definitiva las amenazas más comunes en León, Guanajuato, protegiendo tu salud y patrimonio.
          </p>
        </motion.div>

        {/* Grid Container */}
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={containerVariants}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 lg:gap-10"
        >
          {PESTS_DATA.map((pest) => (
            <motion.div
              key={pest.id}
              variants={cardVariants}
              whileHover={{ y: -8, scale: 1.02 }}
              whileTap={{ scale: 0.99 }}
              className="bg-white rounded-[2.5rem] p-8 shadow-card hover:shadow-soft border border-gray-100 transition-all duration-300 flex flex-col justify-between group cursor-default relative overflow-hidden"
            >
              {/* Subtle top decoration */}
              <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-brand-blue to-brand-red opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

              <div>
                {/* Icon Badge & Danger Level */}
                <div className="flex justify-between items-start mb-6">
                  <div className="bg-brand-gray text-brand-blue p-4 rounded-3xl group-hover:bg-brand-blue group-hover:text-white transition-all duration-300 transform group-hover:scale-105 shadow-sm">
                    {pest.svgIcon}
                  </div>
                  <span className={`text-xs font-bold px-3 py-1 rounded-full border ${pest.dangerColor} font-sans uppercase tracking-wider`}>
                    Riesgo {pest.dangerLevel}
                  </span>
                </div>

                {/* Pest Names */}
                <div className="mb-4">
                  <h3 className="font-display font-black text-2xl text-brand-dark group-hover:text-brand-blue transition-colors duration-300">
                    {pest.name}
                  </h3>
                  <span className="text-xs font-serif italic text-gray-400 mt-1 block">
                    {pest.scientificName}
                  </span>
                </div>

                {/* Info Fields */}
                <div className="space-y-4 mb-6">
                  <div>
                    <p className="text-xs font-bold text-brand-red uppercase tracking-wider mb-1 font-sans">Impacto</p>
                    <p className="text-sm text-gray-600 leading-relaxed font-normal">
                      {pest.description}
                    </p>
                  </div>
                  <div className="border-t border-gray-100 pt-3">
                    <p className="text-xs font-bold text-brand-blue uppercase tracking-wider mb-1 font-sans">Comportamiento</p>
                    <p className="text-sm text-gray-500 leading-relaxed font-light">
                      {pest.behavior}
                    </p>
                  </div>
                </div>
              </div>

              {/* Action Link to Trigger Contact */}
              <div className="mt-2 border-t border-gray-100 pt-4 flex items-center justify-between">
                <a 
                  href="#contacto" 
                  className="text-sm font-bold text-brand-blue group-hover:text-brand-red transition-colors duration-300 inline-flex items-center gap-1.5 font-sans"
                >
                  Solicitar fumigación inmediata
                  <span className="transform translate-x-0 group-hover:translate-x-1 transition-transform duration-300">→</span>
                </a>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Dynamic footer quotes block inside grid */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="mt-16 bg-gradient-to-br from-brand-blue to-brand-blue/90 text-white rounded-[2.5rem] p-8 md:p-12 shadow-lg flex flex-col md:flex-row items-center justify-between gap-8 relative overflow-hidden"
        >
          {/* Background pattern */}
          <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
          
          <div className="relative z-10 max-w-xl text-left">
            <h4 className="font-display font-bold text-xl md:text-2xl mb-2 text-white">¿Tienes sospechas de una infestación activa?</h4>
            <p className="text-blue-100 text-sm font-light leading-relaxed">
              No esperes a que se convierta en una plaga visible. El 90% de la actividad de plagas ocurre fuera de la vista humana. Agenda una inspección gratis hoy.
            </p>
          </div>
          <a 
            href="#contacto" 
            className="relative z-10 whitespace-nowrap bg-brand-red hover:bg-brand-redHover text-white font-bold px-8 py-4 rounded-2xl shadow-md transition-all duration-300 hover:scale-105 w-full sm:w-auto text-center justify-center inline-block"
          >
            Agendar Inspección Gratis
          </a>
        </motion.div>

      </div>
    </section>
  );
};

export default Pests;
