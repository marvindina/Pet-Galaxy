
import React, { useState } from 'react';

interface HeroProps {
  id?: string;
}

const Hero: React.FC<HeroProps> = ({ id }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    whatsapp: '',
    company: '',
    businessType: 'Tienda de mascotas',
    city: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    window.location.hash = 'gracias-whatsapp';
  };

  return (
    <section id={id} className="relative pt-12 pb-20 px-4">
      <div className="container mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <div className="inline-block bg-[#29159D] text-[#FFDC01] px-4 py-2 rounded-lg text-xs font-black tracking-[0.2em] uppercase shadow-xl">
              Programa de Socios 2025
            </div>
            <h1 className="text-4xl md:text-7xl font-black leading-[1.1] text-[#29159D]">
              Vende calidad con un margen <span className="text-[#FFDC01] drop-shadow-sm" style={{ WebkitTextStroke: '2px #29159D' }}>competitivo.</span>
            </h1>
            
            <p className="text-xl text-slate-600 font-medium leading-relaxed max-w-xl">
              Únete a la red de proveedores de Pet Galaxy. Productos premium de alta rotación para tiendas, veterinarias, e-commerce y distribuidores.
            </p>
            
            <div className="space-y-5">
              {[
                { icon: 'fa-percentage', text: 'Hasta 15% de margen para reventa' },
                { icon: 'fa-truck-fast', text: 'Envío nacional con entrega a la puerta (bodega, tienda o domicilio)' },
                { icon: 'fa-user-tie', text: 'Asesor de producto para armar tu primer pedido' }
              ].map((item, i) => (
                <div key={i} className="flex items-start space-x-4">
                  <div className="bg-[#FFDC01] w-8 h-8 rounded-lg flex items-center justify-center shrink-0 shadow-md">
                    <i className={`fas ${item.icon} text-[#29159D] text-xs`}></i>
                  </div>
                  <span className="text-[#29159D] font-extrabold text-lg leading-snug">{item.text}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <a href="#form-card" className="bg-[#29159D] text-white px-8 py-5 rounded-2xl font-black text-center transition-all shadow-2xl shadow-[#29159D]/30 hover:-translate-y-1 active:scale-95">
                Convertirme en proveedor
              </a>
              <a href="https://wa.me/5214423814027" className="bg-white border-2 border-[#29159D] px-8 py-5 rounded-2xl font-black text-center transition-all text-[#29159D] hover:bg-[#EEEAFF]">
                <i className="fab fa-whatsapp mr-2"></i> WhatsApp (Asesor)
              </a>
            </div>
            <p className="text-xs text-slate-400 font-bold uppercase tracking-widest italic">
              Respuesta rápida. Validamos tu perfil y compartimos catálogo.
            </p>
          </div>

          <div id="form-card" className="relative">
            <div className="bg-white p-10 rounded-[3rem] shadow-[0_25px_80px_-15px_rgba(41,21,157,0.15)] relative z-10 border border-[#29159D]/5">
              <div className="mb-8">
                <h2 className="text-3xl font-black text-[#29159D] mb-2 tracking-tight">Empieza hoy</h2>
                <p className="text-slate-500 font-semibold">Recibe el catálogo oficial y condiciones de proveedor.</p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 gap-4">
                  <input 
                    type="text" 
                    placeholder="Nombre completo" 
                    required 
                    className="w-full bg-[#EEEAFF]/40 border border-[#29159D]/10 rounded-xl px-5 py-4 focus:outline-none focus:border-[#29159D] transition-colors font-bold text-[#29159D]"
                    value={formData.name}
                    onChange={e => setFormData({...formData, name: e.target.value})}
                  />
                  <input 
                    type="email" 
                    placeholder="Email corporativo" 
                    required 
                    className="w-full bg-[#EEEAFF]/40 border border-[#29159D]/10 rounded-xl px-5 py-4 focus:outline-none focus:border-[#29159D] transition-colors font-bold text-[#29159D]"
                    value={formData.email}
                    onChange={e => setFormData({...formData, email: e.target.value})}
                  />
                  <input 
                    type="tel" 
                    placeholder="WhatsApp" 
                    required 
                    className="w-full bg-[#EEEAFF]/40 border border-[#29159D]/10 rounded-xl px-5 py-4 focus:outline-none focus:border-[#29159D] transition-colors font-bold text-[#29159D]"
                    value={formData.whatsapp}
                    onChange={e => setFormData({...formData, whatsapp: e.target.value})}
                  />
                  <input 
                    type="text" 
                    placeholder="Nombre de la Empresa" 
                    required 
                    className="w-full bg-[#EEEAFF]/40 border border-[#29159D]/10 rounded-xl px-5 py-4 focus:outline-none focus:border-[#29159D] transition-colors font-bold text-[#29159D]"
                    value={formData.company}
                    onChange={e => setFormData({...formData, company: e.target.value})}
                  />
                  <select 
                    className="w-full bg-[#EEEAFF]/40 border border-[#29159D]/10 rounded-xl px-5 py-4 focus:outline-none focus:border-[#29159D] transition-colors font-bold text-[#29159D] appearance-none"
                    value={formData.businessType}
                    onChange={e => setFormData({...formData, businessType: e.target.value})}
                  >
                    <option>Tienda de mascotas</option>
                    <option>Veterinaria</option>
                    <option>Distribuidor</option>
                    <option>E-commerce</option>
                    <option>Otro</option>
                  </select>
                  <input 
                    type="text" 
                    placeholder="Ciudad y Estado (opcional)" 
                    className="w-full bg-[#EEEAFF]/40 border border-[#29159D]/10 rounded-xl px-5 py-4 focus:outline-none focus:border-[#29159D] transition-colors font-bold text-[#29159D]"
                    value={formData.city}
                    onChange={e => setFormData({...formData, city: e.target.value})}
                  />
                </div>
                <button 
                  type="submit" 
                  className="w-full bg-[#FFDC01] text-[#29159D] hover:scale-[1.02] py-5 rounded-2xl font-black text-xl shadow-xl transition-all active:scale-95 border-b-4 border-[#29159D]/20 mt-4"
                >
                  Convertirme en proveedor
                </button>
                <p className="text-[10px] text-center text-slate-400 font-bold uppercase mt-4">
                  Al enviar, aceptas ser contactado para asesoría de producto.
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
