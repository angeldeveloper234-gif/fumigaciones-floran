import React, { useState, useEffect } from 'react';
import { Menu, X, MessageCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import { CONTACT_INFO } from '../constants';
import LocationModal from './LocationModal';

const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Inicio', href: '/' },
    { label: 'Servicios', href: '/#servicios' },
    { label: 'Método', href: '/#metodo' },
    { label: 'Reseñas', href: '/reseñas' },
    { label: 'Contacto', href: '/#contacto' },
  ];

  return (
    <>
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className={`fixed top-0 left-0 w-full z-40 transition-all duration-300 ease-in-out ${scrolled ? 'bg-white shadow-md py-3' : 'bg-white py-5 lg:py-6'}`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            {/* Logo Florán */}
            <a
              href="/"
              className="flex items-center gap-2.5 cursor-pointer select-none group"
            >
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-darkGreen to-brand-green flex items-center justify-center shadow-soft transform group-hover:scale-105 transition-transform duration-300">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <div className="flex flex-col">
                <span className="font-display font-extrabold text-xl leading-none text-brand-dark tracking-tight group-hover:text-brand-green transition-colors duration-300">
                  FLORÁN
                </span>
                <span className="font-sans text-[10px] font-bold tracking-widest text-brand-green uppercase leading-none mt-0.5">
                  FUMIGACIONES
                </span>
              </div>
            </a>

            {/* Desktop Nav */}
            <nav className={`hidden md:flex space-x-1 items-center px-2 py-1.5 rounded-full mx-4 transition-all duration-300 ${scrolled ? '' : 'bg-gray-50 border border-gray-100'}`}>
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className={`text-sm font-semibold px-4 py-2 rounded-full transition-all duration-300 ${scrolled
                    ? 'text-gray-800 hover:text-brand-green hover:bg-gray-50'
                    : 'text-gray-700 hover:text-brand-green hover:bg-gray-100'
                    }`}
                >
                  {link.label}
                </a>
              ))}
            </nav>

            {/* CTA Button Desktop */}
            <div className="hidden md:flex">
              <button
                onClick={() => setIsModalOpen(true)}
                className={`px-6 py-2.5 rounded-full font-bold transition-all transform hover:scale-105 flex items-center gap-2 text-sm shadow-md ${scrolled
                  ? 'bg-brand-dark text-white hover:bg-brand-red'
                  : 'bg-brand-dark text-white hover:bg-brand-red shadow-soft'
                  }`}
              >
                <MessageCircle size={18} />
                Contacto WhatsApp
              </button>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="p-2 rounded-lg transition-colors text-brand-dark"
              >
                {isOpen ? <X size={28} /> : <Menu size={28} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Nav */}
        {isOpen && (
          <div className="md:hidden bg-white absolute w-full shadow-2xl rounded-b-3xl overflow-hidden animate-in slide-in-from-top-10 fade-in duration-300">
            <div className="px-4 pt-4 pb-6 space-y-2">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="block px-4 py-3 rounded-xl text-base font-medium text-gray-700 hover:text-brand-red hover:bg-red-50 transition-colors"
                  onClick={() => setIsOpen(false)}
                >
                  {link.label}
                </a>
              ))}
              <button
                onClick={() => {
                  setIsOpen(false);
                  setIsModalOpen(true);
                }}
                className="block w-full text-center mt-4 bg-brand-red text-white px-4 py-4 rounded-xl font-bold"
              >
                Contacto WhatsApp
              </button>
            </div>
          </div>
        )}
      </motion.header>

      <LocationModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  );
};

export default Header;