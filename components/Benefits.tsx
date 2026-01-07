
import React from 'react';

interface BenefitsProps {
  id?: string;
}

const Benefits: React.FC<BenefitsProps> = ({ id }) => {
  const cards = [
    {
      title: "Margen competitivo",
      text: "Hasta 15% de margen para reventa, definido según tu canal y el mix de productos.",
      icon: "fa-chart-pie"
    },
    {
      title: "Productos que se mueven",
      text: "Portafolio pensado para compra rápida y recompra. Ideal para anaquel y mostrador.",
      icon: "fa-boxes-packing"
    },
    {
      title: "Sin quiebres de stock",
      text: "Soporte directo para reposición y recomendaciones de surtido para mantener rotación.",
      icon: "fa-warehouse"
    },
    {
      title: "Envío nacional a la puerta",
      text: "Entregamos en tu bodega, tienda o domicilio, donde indiques en todo México.",
      icon: "fa-truck-fast"
    },
    {
      title: "Respaldo y confianza",
      text: "Elaboración bajo altos estándares apegados a la normativa aplicable de SENASICA.",
      icon: "fa-shield-dog"
    }
  ];

  return (
    <section id={id} className="py-24 bg-white">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-4xl md:text-5xl font-black text-[#29159D] mb-6">Revende con utilidad real.</h2>
        <p className="text-slate-500 font-bold text-lg mb-16 max-w-2xl mx-auto">
          Accede a condiciones claras, productos de rotación y acompañamiento para tu negocio.
        </p>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {cards.map((card, i) => (
            <div key={i} className="bg-[#EEEAFF]/40 p-8 rounded-[2rem] border border-[#29159D]/5 hover:border-[#29159D]/20 transition-all group">
              <div className="w-14 h-14 bg-[#29159D] rounded-2xl flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform">
                <i className={`fas ${card.icon} text-xl text-[#FFDC01]`}></i>
              </div>
              <h3 className="text-xl font-black mb-4 text-[#29159D] text-left">{card.title}</h3>
              <p className="text-slate-600 font-bold leading-relaxed text-left text-sm">{card.text}</p>
            </div>
          ))}
        </div>
        <div className="mt-16">
          <a href="#form" className="inline-block bg-[#29159D] text-white px-10 py-4 rounded-xl font-black text-lg hover:shadow-xl transition-all">
            Quiero ser proveedor
          </a>
        </div>
      </div>
    </section>
  );
};

export default Benefits;
