
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Benefits from './components/Benefits';
import ForWhom from './components/ForWhom';
import HowItWorks from './components/HowItWorks';
import SpecialOffer from './components/SpecialOffer';
import FAQ from './components/FAQ';
import Footer from './components/Footer';
import WhatsAppModal from './components/WhatsAppModal';
import ThankYouPage from './components/ThankYouPage';
import WhatsAppFloatingButton from './components/WhatsAppFloatingButton';
import BrandShowcase from './components/BrandShowcase';

const App: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showThankYou, setShowThankYou] = useState(false);

  useEffect(() => {
    const handleHash = () => {
      if (window.location.hash === '#gracias-whatsapp') {
        setShowThankYou(true);
      } else {
        setShowThankYou(false);
      }
    };
    window.addEventListener('hashchange', handleHash);
    handleHash();
    return () => window.removeEventListener('hashchange', handleHash);
  }, []);

  if (showThankYou) {
    return <ThankYouPage />;
  }

  return (
    <div className="min-h-screen text-slate-900 bg-[#EEEAFF] selection:bg-[#FFDC01] selection:text-[#29159D]">
      <Header 
        onOpenWhatsApp={() => setIsModalOpen(true)} 
      />
      <main>
        <Hero id="form" />
        <Benefits id="beneficios" />
        <section className="py-24 bg-white border-y border-[#29159D]/5">
           <div className="container mx-auto px-4 text-center">
              <h2 className="text-4xl md:text-6xl font-black text-[#29159D] mb-8">Somos Pet Galaxy.</h2>
              <p className="text-xl text-slate-600 font-bold max-w-3xl mx-auto leading-relaxed">
                Construimos marcas con productos de calidad superior para una nueva generación de pet parents. Crecemos con integridad, respeto y relaciones duraderas con clientes y socios.
              </p>
           </div>
        </section>
        <BrandShowcase id="marcas" />
        <ForWhom />
        <HowItWorks id="como-funciona" />
        <SpecialOffer />
        <FAQ id="preguntas" />
      </main>
      <Footer id="contacto" onOpenWhatsApp={() => setIsModalOpen(true)} />
      
      <WhatsAppFloatingButton onClick={() => setIsModalOpen(true)} />

      <WhatsAppModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onSuccess={() => {
          setIsModalOpen(false);
          window.location.hash = 'gracias-whatsapp';
        }}
      />
    </div>
  );
};

export default App;
