
import React from 'react';

interface BrandShowcaseProps {
  id?: string;
}

const BrandShowcase: React.FC<BrandShowcaseProps> = ({ id }) => {
  return (
    <section id={id} className="py-24 bg-[#EEEAFF]/50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-black text-[#29159D] mb-4">Marcas Pet Galaxy</h2>
          <p className="text-slate-500 font-bold text-lg max-w-2xl mx-auto">
            Dos líneas para ampliar tu oferta y aumentar ticket promedio con productos premium.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* PANXO */}
          <div className="bg-white p-10 rounded-[3rem] shadow-xl border-t-8 border-[#29159D]">
            <div className="flex items-center space-x-4 mb-8">
              <div className="bg-[#29159D] text-[#FFDC01] px-6 py-2 rounded-full font-black text-2xl tracking-tighter">PANXO</div>
              <h3 className="text-xl font-black text-[#29159D]">Premios masticables 100% naturales</h3>
            </div>
            <p className="text-slate-600 font-bold mb-8">Transparencia en ingredientes, alta aceptación y enfoque premium.</p>
            <div className="bg-[#EEEAFF]/50 p-6 rounded-2xl mb-8">
              <h4 className="text-[#29159D] font-black uppercase text-xs tracking-widest mb-4">Productos Destacados</h4>
              <ul className="grid grid-cols-2 gap-3 text-sm font-bold text-slate-700">
                <li><i className="fas fa-bone mr-2 text-[#29159D]"></i> Orejas de cerdo</li>
                <li><i className="fas fa-bone mr-2 text-[#29159D]"></i> Patitas de pollo</li>
                <li><i className="fas fa-bone mr-2 text-[#29159D]"></i> Espadines de pescado</li>
                <li><i className="fas fa-bone mr-2 text-[#29159D]"></i> Corazón de res</li>
                <li><i className="fas fa-bone mr-2 text-[#29159D]"></i> Hígado de res</li>
                <li><i className="fas fa-bone mr-2 text-[#29159D]"></i> Pulmón de res</li>
              </ul>
            </div>
          </div>

          {/* TENTEMPIÉ */}
          <div className="bg-white p-10 rounded-[3rem] shadow-xl border-t-8 border-[#FFDC01]">
            <div className="flex items-center space-x-4 mb-8">
              <div className="bg-[#FFDC01] text-[#29159D] px-6 py-2 rounded-full font-black text-2xl tracking-tighter">TENTEMPIÉ</div>
              <h3 className="text-xl font-black text-[#29159D]">Premios suculentos para perro</h3>
            </div>
            <p className="text-slate-600 font-bold mb-8">Variedad pensada para recompra, premios rápidos y packs de valor.</p>
            <div className="bg-[#EEEAFF]/50 p-6 rounded-2xl mb-8">
              <h4 className="text-[#29159D] font-black uppercase text-xs tracking-widest mb-4">Próximamente / Variedad</h4>
              <ul className="grid grid-cols-2 gap-3 text-sm font-bold text-slate-700">
                <li><i className="fas fa-star mr-2 text-[#FFDC01]"></i> Premios suaves</li>
                <li><i className="fas fa-star mr-2 text-[#FFDC01]"></i> Rodajas de camote</li>
                <li><i className="fas fa-star mr-2 text-[#FFDC01]"></i> Mix de entrenamiento</li>
                <li><i className="fas fa-star mr-2 text-[#FFDC01]"></i> Packs de ahorro</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-16 text-center">
          <a href="#form" className="bg-[#FFDC01] text-[#29159D] px-12 py-5 rounded-2xl font-black text-xl shadow-xl hover:scale-105 transition-transform inline-block">
            Quiero el catálogo
          </a>
        </div>
      </div>
    </section>
  );
};

export default BrandShowcase;
