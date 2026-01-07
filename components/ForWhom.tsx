
import React from 'react';

const ForWhom: React.FC = () => {
  const sectors = [
    { type: "Distribuidor / Mayorista", desc: "amplía portafolio con una línea que rota y se recomienda fácil." },
    { type: "Tienda de mascotas", desc: "aumenta ticket promedio con productos de alta demanda." },
    { type: "Veterinaria", desc: "complementa tu atención con productos que el cliente compra al momento." },
    { type: "E-commerce especializado", desc: "catálogo ideal para recompra y paquetes." }
  ];

  return (
    <section className="py-24 px-4 relative overflow-hidden bg-[#EEEAFF]/30">
      <div className="container mx-auto max-w-6xl">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="order-2 lg:order-1">
            <h2 className="text-3xl md:text-5xl font-black mb-8 text-[#29159D]">
              Si vendes a dueños de mascotas, eres <span className="text-[#29159D] underline decoration-[#FFDC01] decoration-4">Pet Galaxy</span>.
            </h2>
            <div className="grid sm:grid-cols-1 gap-4">
              {sectors.map((s, i) => (
                <div key={i} className="flex space-x-4 items-start p-6 bg-white rounded-2xl border border-[#29159D]/5 hover:border-[#29159D]/20 transition-all shadow-sm">
                  <div className="mt-1 shrink-0">
                    <div className="w-3 h-3 rounded-full bg-[#FFDC01] mt-1.5 shadow-sm border border-[#29159D]/20"></div>
                  </div>
                  <p className="text-lg">
                    <span className="font-bold text-[#29159D]">{s.type}:</span>{" "}
                    <span className="text-slate-500 font-medium">{s.desc}</span>
                  </p>
                </div>
              ))}
            </div>
            <div className="mt-10">
              <a href="#form" className="bg-[#29159D] hover:opacity-90 text-white px-10 py-4 rounded-xl font-black inline-block shadow-xl shadow-[#29159D]/20 transition-transform active:scale-95">
                Convertirme en proveedor
              </a>
            </div>
          </div>
          
          <div className="order-1 lg:order-2 flex justify-center lg:justify-end">
            <div className="relative group">
              <div className="absolute inset-0 bg-[#29159D]/5 blur-3xl rounded-full"></div>
              <img 
                src="https://petgalaxymx.com/wp-content/uploads/2025/08/Diseno_sin_titulo__4___1_-removebg-preview.png" 
                alt="Perro y Gato felices" 
                className="relative z-10 w-full max-w-md lg:max-w-lg drop-shadow-xl transform group-hover:scale-105 transition-transform duration-700"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ForWhom;
