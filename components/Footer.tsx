
import React from 'react';

interface FooterProps {
  id?: string;
  onOpenWhatsApp: () => void;
}

const Footer: React.FC<FooterProps> = ({ id, onOpenWhatsApp }) => {
  return (
    <footer id={id} className="bg-white">
      {/* Final CTA Section */}
      <section className="py-24 px-4 bg-[#29159D] text-white">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-4xl md:text-6xl font-black mb-8">No compres a ciegas.</h2>
          <p className="text-xl text-blue-100/80 mb-12 font-bold leading-relaxed">
            Habla con un asesor de producto y arma un primer pedido con el mix ideal para tu tipo de negocio.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a 
              href="https://wa.me/5214423814027" 
              className="bg-[#25D366] text-white px-10 py-5 rounded-2xl font-black text-lg flex items-center justify-center hover:brightness-105 transition-all shadow-xl shadow-black/20"
            >
              <i className="fab fa-whatsapp text-2xl mr-3"></i> Hablar con asesor
            </a>
            <a 
              href="#form" 
              className="bg-[#FFDC01] text-[#29159D] px-10 py-5 rounded-2xl font-black text-lg hover:scale-105 transition-all shadow-xl shadow-black/20"
            >
              Convertirme en proveedor
            </a>
          </div>
        </div>
      </section>

      {/* Corporate Info */}
      <div className="py-20 border-t border-slate-100">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-12 mb-16">
            <div className="space-y-6">
              <img 
                src="https://petgalaxymx.com/wp-content/uploads/2025/06/Screenshot_2025-07-29_170216-removebg-preview.png" 
                alt="Pet Galaxy" 
                className="h-10"
              />
              <p className="text-slate-500 font-bold leading-relaxed">
                Transformando la nutrición y el cuidado de las mascotas con estándares premium y relaciones honestas.
              </p>
            </div>
            
            <div className="space-y-4">
              <h4 className="text-[#29159D] font-black uppercase tracking-widest text-sm">Atención vía WhatsApp</h4>
              <div className="space-y-3">
                <a href="https://wa.me/5214423814027" className="flex items-center space-x-3 text-slate-600 hover:text-[#29159D] font-bold group">
                  <i className="fab fa-whatsapp text-[#25D366] text-xl group-hover:scale-110 transition-transform"></i>
                  <span>WhatsApp Ventas</span>
                </a>
                <a href="https://wa.me/5214423814027" className="flex items-center space-x-3 text-slate-600 hover:text-[#29159D] font-bold group">
                  <i className="fab fa-whatsapp text-[#25D366] text-xl group-hover:scale-110 transition-transform"></i>
                  <span>Atención a Proveedores</span>
                </a>
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="text-[#29159D] font-black uppercase tracking-widest text-sm">Horario de Atención</h4>
              <p className="text-slate-600 font-bold">
                Lunes a Viernes<br />
                9:00 AM - 6:00 PM CST
              </p>
            </div>
          </div>

          <div className="pt-8 border-t border-slate-100 flex flex-col md:flex-row items-center justify-between gap-6">
            <p className="text-sm text-slate-400 font-bold italic">© 2025 Pet Galaxy. Todos los derechos reservados.</p>
            <div className="flex space-x-6">
              <a href="#" className="text-slate-300 hover:text-[#29159D] transition-colors"><i className="fab fa-facebook text-xl"></i></a>
              <a href="#" className="text-slate-300 hover:text-[#29159D] transition-colors"><i className="fab fa-instagram text-xl"></i></a>
              <a href="#" className="text-slate-300 hover:text-[#29159D] transition-colors"><i className="fab fa-linkedin text-xl"></i></a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
