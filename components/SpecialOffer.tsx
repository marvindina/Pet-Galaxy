
import React from 'react';

const SpecialOffer: React.FC = () => {
  return (
    <section className="py-24 px-4 bg-[#EEEAFF]/30">
      <div className="container mx-auto max-w-6xl">
        <div className="bg-[#29159D] rounded-[4rem] p-12 md:p-24 relative overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#FFDC01] rounded-full blur-[150px] opacity-10 -mr-48 -mt-48"></div>
          
          <div className="text-center mb-16 relative z-10">
            <h2 className="text-4xl md:text-6xl font-black text-white mb-4 italic">Condiciones para comenzar</h2>
            <p className="text-blue-100/70 font-bold text-lg">Transparencia y apoyo total para tu crecimiento.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 relative z-10">
            {[
              "Hasta 15% de margen para reventa (según canal)",
              "Envío nacional con entrega a la puerta",
              "Acompañamiento para reposición de stock",
              "Asesoría para tu primer pedido (mix recomendado)"
            ].map((text, i) => (
              <div key={i} className="bg-white/10 backdrop-blur-md border border-white/10 p-6 rounded-2xl flex items-center space-x-4">
                <div className="w-8 h-8 bg-[#FFDC01] rounded-full flex items-center justify-center shrink-0">
                  <i className="fas fa-check text-[#29159D] text-xs"></i>
                </div>
                <span className="text-white font-black text-lg">{text}</span>
              </div>
            ))}
          </div>

          <div className="mt-16 text-center relative z-10">
             <a href="#form" className="bg-[#FFDC01] text-[#29159D] px-12 py-6 rounded-2xl font-black text-2xl hover:scale-105 transition-all shadow-2xl shadow-[#FFDC01]/30 active:scale-95">
                ¡Quiero el catálogo!
             </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SpecialOffer;
