
import React from 'react';

interface WhatsAppFloatingButtonProps {
  onClick: () => void;
}

const WhatsAppFloatingButton: React.FC<WhatsAppFloatingButtonProps> = ({ onClick }) => {
  return (
    <button
      onClick={onClick}
      aria-label="Contactar por WhatsApp"
      className="fixed bottom-6 right-6 z-40 bg-[#25D366] text-white w-16 h-16 rounded-full flex items-center justify-center shadow-2xl shadow-[#25D366]/40 hover:scale-110 active:scale-90 transition-all duration-300 group animate-bounce-subtle"
    >
      <i className="fab fa-whatsapp text-3xl group-hover:rotate-12 transition-transform"></i>
      
      {/* Tooltip */}
      <span className="absolute right-20 bg-white text-[#0f0a2e] px-4 py-2 rounded-lg text-sm font-bold opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity whitespace-nowrap shadow-xl">
        ¿Hablamos por WhatsApp?
        <span className="absolute top-1/2 -right-1 -translate-y-1/2 w-2 h-2 bg-white rotate-45"></span>
      </span>
    </button>
  );
};

export default WhatsAppFloatingButton;
