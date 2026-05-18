import React, { useEffect } from 'react';
import { X, MapPin, MessageCircle, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { BRANCHES } from '../constants';
import { supabase } from '../src/lib/supabase';

interface LocationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const LocationModal: React.FC<LocationModalProps> = ({ isOpen, onClose }) => {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'; // Prevent scrolling when modal is open
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const handleBranchClick = async (branch: typeof BRANCHES[0]) => {
    // 1. Open WhatsApp immediately (Fire and forget from user perspective)
    const whatsappUrl = `https://wa.me/52${branch.phone}?text=${encodeURIComponent(`Hola, busco información para ${branch.name}`)}`;
    window.open(whatsappUrl, '_blank');

    // 2. Log attempt to Supabase transparently
    try {
      const { error } = await supabase
        .from('contact_attempts')
        .insert([
          {
            branch_id: branch.id,
            branch_name: branch.name,
            device_info: {
              userAgent: navigator.userAgent,
              screen: { width: window.screen.width, height: window.screen.height }
            }
          }
        ]);

      if (error) {
        console.error('Error logging contact attempt:', error);
      }
    } catch (err) {
      console.error('Unexpected error logging contact:', err);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
          {/* Dark Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="absolute inset-0 bg-brand-dark/80 backdrop-blur-sm"
            onClick={onClose}
          ></motion.div>

          {/* Modal Content */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="relative bg-white w-full max-w-md rounded-[2rem] shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
          >
            {/* Header */}
            <div className="bg-brand-gray px-6 py-6 border-b border-gray-100 flex justify-between items-center shrink-0">
              <div>
                <h3 className="font-display font-extrabold text-xl text-brand-dark flex items-center gap-2">
                  <MessageCircle className="text-brand-red fill-brand-red/20 animate-pulse" />
                  Líneas de Atención
                </h3>
                <p className="text-xs text-gray-500 mt-1 ml-8 font-medium">Te atenderá Joel Flores o un especialista</p>
              </div>
              <button
                onClick={onClose}
                className="p-2 text-gray-400 hover:text-brand-dark hover:bg-gray-100 rounded-full transition-colors"
                aria-label="Cerrar"
              >
                <X size={24} />
              </button>
            </div>

            {/* Branch List - Scrollable */}
            <div className="p-6 space-y-3 overflow-y-auto overscroll-contain">
              {BRANCHES.map((branch, index) => (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  key={branch.id}
                  onClick={() => handleBranchClick(branch)}
                  className="group flex items-center justify-between p-4 rounded-2xl border-2 border-gray-50 hover:border-brand-red/30 hover:bg-red-50/50 transition-all duration-300 cursor-pointer shadow-sm hover:shadow-md active:scale-[0.98]"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-brand-red/10 flex items-center justify-center text-brand-red group-hover:bg-brand-red group-hover:text-white transition-colors duration-300 shrink-0">
                      <MapPin size={22} />
                    </div>
                    <div className="text-left">
                      <span className="block font-bold text-brand-dark text-lg group-hover:text-brand-red transition-colors">{branch.name}</span>
                      <span className="text-xs text-gray-500 font-medium bg-gray-150 px-2 py-0.5 rounded-full group-hover:bg-white group-hover:text-brand-red transition-colors">Disponible Ahora</span>
                    </div>
                  </div>
                  <ChevronRight className="text-gray-300 group-hover:text-brand-red group-hover:translate-x-1 transition-all duration-300" size={20} />
                </motion.div>
              ))}
            </div>

            {/* Footer */}
            <div className="bg-gray-50 px-6 py-4 text-center border-t border-gray-100 shrink-0">
              <p className="text-[10px] text-gray-400 font-bold tracking-widest uppercase">Fumigaciones Florán — León, Gto.</p>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default LocationModal;