
import React, { useEffect } from 'react';

const ThankYouPage: React.FC = () => {
  const WHATSAPP_URL = "https://wa.me/5214423814027";

  useEffect(() => {
    const timer = setTimeout(() => {
      window.location.href = WHATSAPP_URL;
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen bg-[#EEEAFF] flex items-center justify-center p-4 text-[#29159D] text-center">
      <div className="max-w-md w-full bg-white p-12 rounded-[3rem] shadow-2xl border border-white">
        <div className="w-24 h-24 bg-[#29159D] rounded-3xl flex items-center justify-center mx-auto mb-8 shadow-2xl animate-float">
          <i className="fas fa-rocket text-4xl text-[#FFDC01]"></i>
        </div>
        <h1 className="text-3xl font-black mb-4">¡Todo listo! Te llevamos a WhatsApp.</h1>
        <p className="text-slate-500 text-lg mb-8 leading-relaxed font-medium">
          Estamos preparando tu atención personalizada para que seas proveedor Pet Galaxy.
        </p>
        
        <div className="p-6 bg-[#EEEAFF]/50 rounded-2xl border border-[#29159D]/5 mb-8">
          <p className="text-xs text-[#29159D]/40 mb-2 font-black uppercase tracking-widest">Enlace Directo</p>
          <p className="text-sm text-slate-400 mb-3 font-medium">Si no redirige automáticamente:</p>
          <a href={WHATSAPP_URL} className="text-[#29159D] font-black break-all hover:underline">
            {WHATSAPP_URL}
          </a>
        </div>

        <div className="flex justify-center space-x-2">
          <div className="w-2 h-2 bg-[#29159D] rounded-full animate-bounce"></div>
          <div className="w-2 h-2 bg-[#29159D] rounded-full animate-bounce delay-150"></div>
          <div className="w-2 h-2 bg-[#29159D] rounded-full animate-bounce delay-300"></div>
        </div>
      </div>
    </div>
  );
};

export default ThankYouPage;
