
import React from 'react';

interface HeaderProps {
  onOpenWhatsApp: () => void;
}

const Header: React.FC<HeaderProps> = ({ onOpenWhatsApp }) => {
  return (
    <header className="sticky top-0 z-50 bg-[#29159D] border-b border-white/10 shadow-lg">
      <div className="container mx-auto px-4 h-20 flex items-center justify-between">
        <a href="/" className="flex-shrink-0">
          <img 
            src="https://petgalaxymx.com/wp-content/uploads/2025/06/Screenshot_2025-07-29_170216-removebg-preview.png" 
            alt="Pet Galaxy Logo" 
            className="h-10 w-auto brightness-0 invert" 
          />
        </a>

        <nav className="hidden lg:flex items-center space-x-6 text-[10px] xl:text-xs font-black uppercase tracking-widest text-white/90">
          <a href="#beneficios" className="hover:text-[#FFDC01] transition-colors">Beneficios</a>
          <a href="#como-funciona" className="hover:text-[#FFDC01] transition-colors">Cómo funciona</a>
          <a href="#marcas" className="hover:text-[#FFDC01] transition-colors">Marcas y productos</a>
          <a href="#preguntas" className="hover:text-[#FFDC01] transition-colors">Preguntas</a>
          <a href="#contacto" className="hover:text-[#FFDC01] transition-colors">Contacto</a>
        </nav>

        <div className="flex items-center space-x-4">
          <button 
            onClick={onOpenWhatsApp}
            className="hidden sm:block text-xs font-black text-white hover:text-[#FFDC01] transition-colors uppercase tracking-wider"
          >
            WhatsApp
          </button>
          <a 
            href="#form"
            className="bg-[#FFDC01] text-[#29159D] px-5 py-2.5 rounded-full text-xs font-black transition-all hover:shadow-[0_0_20px_rgba(255,220,1,0.4)] active:scale-95 uppercase"
          >
            Ser proveedor
          </a>
        </div>
      </div>
    </header>
  );
};

export default Header;
