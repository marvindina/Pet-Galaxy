
import React, { useState } from 'react';

interface WhatsAppModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

const WhatsAppModal: React.FC<WhatsAppModalProps> = ({ isOpen, onClose, onSuccess }) => {
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate API delay
    setTimeout(() => {
      setLoading(false);
      onSuccess();
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-[#29159D]/40 backdrop-blur-md" onClick={onClose}></div>
      
      <div className="relative bg-white w-full max-w-md rounded-[2.5rem] p-8 shadow-2xl border border-white animate-in fade-in zoom-in duration-300">
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 text-slate-400 hover:text-[#29159D] transition-colors text-2xl"
        >
          <i className="fas fa-times"></i>
        </button>

        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-[#25D366]/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <i className="fab fa-whatsapp text-3xl text-[#25D366]"></i>
          </div>
          <h2 className="text-2xl font-black mb-2 text-[#29159D]">Atención por WhatsApp</h2>
          <p className="text-slate-500 font-medium">Déjanos tus datos y te contactamos con el catálogo oficial.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input 
            type="text" 
            placeholder="Tu Nombre" 
            required 
            className="w-full bg-[#EEEAFF]/50 border border-[#29159D]/10 rounded-xl px-4 py-3 focus:outline-none focus:border-[#29159D] transition-colors font-medium text-[#29159D]"
          />
          <input 
            type="email" 
            placeholder="Correo electrónico" 
            required 
            className="w-full bg-[#EEEAFF]/50 border border-[#29159D]/10 rounded-xl px-4 py-3 focus:outline-none focus:border-[#29159D] transition-colors font-medium text-[#29159D]"
          />
          <input 
            type="tel" 
            placeholder="Teléfono WhatsApp" 
            required 
            className="w-full bg-[#EEEAFF]/50 border border-[#29159D]/10 rounded-xl px-4 py-3 focus:outline-none focus:border-[#29159D] transition-colors font-medium text-[#29159D]"
          />
          
          <button 
            type="submit" 
            disabled={loading}
            className={`w-full bg-[#25D366] hover:bg-[#20bd5a] text-white py-4 rounded-xl font-black text-lg transition-all shadow-lg shadow-[#25D366]/20 flex items-center justify-center ${loading ? 'opacity-70' : ''}`}
          >
            {loading ? (
              <i className="fas fa-circle-notch fa-spin mr-2"></i>
            ) : (
              'Enviar y abrir WhatsApp'
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

export default WhatsAppModal;
