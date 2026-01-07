
import React from 'react';

interface HowItWorksProps {
  id?: string;
}

const HowItWorks: React.FC<HowItWorksProps> = ({ id }) => {
  const steps = [
    { 
      title: "1. Regístrate", 
      desc: "Completa el formulario para iniciar tu alta como proveedor." 
    },
    { 
      title: "2. Asesoría de producto", 
      desc: "Validamos tu perfil y te ayudamos a elegir el mix ideal para tu tipo de cliente." 
    },
    { 
      title: "3. Activamos tu cuenta", 
      desc: "Recibes catálogo, precios y quedas listo para hacer tu primer pedido." 
    }
  ];

  return (
    <section id={id} className="py-24 bg-white border-y border-[#29159D]/5">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-black text-center mb-20 text-[#29159D]">3 Pasos para Activar tu Cuenta</h2>
        <div className="flex flex-col md:flex-row justify-between items-stretch space-y-12 md:space-y-0 md:space-x-8">
          {steps.map((step, i) => (
            <div key={i} className="flex-1 text-center flex flex-col items-center group">
              <div className="w-16 h-16 bg-[#FFDC01] text-[#29159D] rounded-2xl flex items-center justify-center text-2xl font-black mx-auto mb-6 shadow-xl group-hover:rotate-6 transition-transform">
                {i + 1}
              </div>
              <h3 className="text-xl font-black mb-3 text-[#29159D]">{step.title}</h3>
              <p className="text-slate-500 font-bold text-sm leading-relaxed max-w-[250px]">{step.desc}</p>
            </div>
          ))}
        </div>
        <div className="mt-20 flex flex-col sm:flex-row justify-center items-center gap-4">
          <a href="#form" className="bg-[#29159D] text-white hover:opacity-90 px-10 py-5 rounded-2xl font-black text-lg transition-all shadow-xl shadow-[#29159D]/20">
            Comenzar registro
          </a>
          <a href="https://wa.me/5214423814027" className="bg-white border-2 border-[#29159D] text-[#29159D] px-10 py-5 rounded-2xl font-black text-lg transition-all">
            <i className="fab fa-whatsapp mr-2"></i> WhatsApp (Asesor)
          </a>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
