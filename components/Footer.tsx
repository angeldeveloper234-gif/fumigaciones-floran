import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white text-brand-dark pt-20 pb-10 border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center border-b border-gray-100 pb-12 mb-12">

          {/* Logo Florán */}
          <div className="flex flex-col mb-8 md:mb-0">
            <a href="/" className="flex items-center gap-2.5 select-none cursor-pointer group">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-redHover to-brand-red flex items-center justify-center shadow-soft transform group-hover:scale-105 transition-transform duration-300">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <div className="flex flex-col text-left">
                <span className="font-display font-extrabold text-xl leading-none text-brand-dark tracking-tight group-hover:text-brand-red transition-colors duration-300">
                  FLORÁN
                </span>
                <span className="font-sans text-[10px] font-bold tracking-widest text-brand-red uppercase leading-none mt-0.5">
                  FUMIGACIONES
                </span>
              </div>
            </a>
            <p className="text-xs font-semibold italic text-brand-red mt-3.5 max-w-xs leading-relaxed">
              "Si de plaga se trata, FLORÁN tiene la solución"
            </p>
          </div>

          <div className="flex flex-wrap gap-x-8 gap-y-4 text-sm font-semibold text-gray-500">
            {[
              { label: 'Inicio', href: '/' },
              { label: 'Servicios', href: '/#servicios' },
              { label: 'Método', href: '/#metodo' },
              { label: 'Reseñas', href: '/reseñas' },
              { label: 'Contacto', href: '/#contacto' },
            ].map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="hover:text-brand-red transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center text-xs text-gray-400 font-medium border-b border-gray-100 pb-8 mb-12">
          <p>&copy; {new Date().getFullYear()} Fumigaciones Florán — León, Gto. Todos los derechos reservados.</p>
        </div>

        <div className="flex justify-center">
          <p className="text-sm text-gray-400 font-medium">
            Desarrollo Web por{' '}
            <a 
              href="https://www.angelstudio.design/" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-brand-dark hover:text-brand-red transition-colors font-bold"
            >
              ANGEL DESIGN STUDIO
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;