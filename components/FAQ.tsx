
import React, { useState } from 'react';

interface FAQProps {
  id?: string;
}

const FAQ: React.FC<FAQProps> = ({ id }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    { q: "¿Quién puede comprar a precio de proveedor?", a: "Tiendas de mascotas, veterinarias, e-commerce especializados y distribuidores con operación de reventa." },
    { q: "¿Cómo se define el margen hasta 15%?", a: "Depende del canal, volumen y mix de productos. Confirmamos el margen aplicable al validar tu perfil." },
    { q: "¿Puedo iniciar con un pedido pequeño?", a: "Sí. Te recomendamos un mix inicial para probar rotación y después escalar según demanda." },
    { q: "¿Cómo funciona el stock y la reposición?", a: "Te acompañamos con sugerencias de reposición para evitar quiebres y mantener continuidad de venta." },
    { q: "¿Hacen envíos? ¿A dónde entregan?", a: "Sí. Envío nacional con entrega a la puerta de tu bodega, tienda o domicilio, donde indiques en todo el país." },
    { q: "¿Qué hay sobre SENASICA?", a: "Nuestros procesos y productos se elaboran bajo altos estándares y apegados a la normativa aplicable de SENASICA. Tu asesor te confirma el detalle por producto/categoría." }
  ];

  return (
    <section id={id} className="py-24 px-4 bg-white/70">
      <div className="container mx-auto max-w-3xl">
        <h2 className="text-4xl font-black text-center mb-16 text-[#29159D]">Preguntas frecuentes</h2>
        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <div key={i} className="bg-white rounded-3xl overflow-hidden border border-[#29159D]/5 shadow-sm">
              <button 
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full flex items-center justify-between p-7 text-left transition-colors hover:bg-[#EEEAFF]/30"
              >
                <span className="font-black text-lg text-[#29159D] pr-4 leading-tight">{faq.q}</span>
                <div className={`w-8 h-8 rounded-full bg-[#EEEAFF] flex items-center justify-center transition-transform ${openIndex === i ? 'rotate-180' : ''}`}>
                  <i className="fas fa-chevron-down text-[#29159D]/60 text-xs"></i>
                </div>
              </button>
              {openIndex === i && (
                <div className="px-7 pb-8 text-slate-600 font-bold border-t border-slate-50 pt-5 leading-relaxed">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
        <div className="mt-16 text-center">
          <a href="#form" className="bg-[#29159D] text-white px-10 py-5 rounded-2xl font-black text-xl hover:shadow-2xl transition-all inline-block">
            Convertirme en proveedor
          </a>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
