import React from 'react';
import { MessageCircle, ChevronDown } from 'lucide-react';

const Hero: React.FC = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Video Background */}
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover opacity-60"
        >
          <source src="https://res.cloudinary.com/dis2easfx/video/upload/v1756581622/video_para_background_pf0ddy.mp4" type="video/mp4" />
        </video>
      </div>

      {/* Dark Blue Overlay */}
      <div className="absolute inset-0 z-10 bg-[#02203c]/40"></div>

      {/* Content */}
      <div className="relative z-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white pt-32 pb-24">
        <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
          Assessoria Jurídica
          <span className="block text-white">Especializada para Empresas</span>
        </h1>
        
        <p className="text-lg md:text-xl mb-8 max-w-3xl mx-auto leading-relaxed opacity-90">
          A Petzinger Advogados oferece soluções jurídicas modernas, objetivas e preventivas,
          com mais de 10 anos de experiência atendendo empresas em todo o Brasil. Nossa missão 
          é proteger o seu negócio e fortalecer sua atuação com segurança jurídica.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <a
            href="https://wa.me/5521982425887?text=Olá! Gostaria de saber mais sobre os serviços jurídicos da Petzinger Advogados para minha empresa."
            target="_blank"
            rel="noopener noreferrer"
            className="bg-gradient-to-r from-[#064566] to-[#02203c] hover:from-[#02203c] hover:to-[#064566] text-white px-8 py-4 rounded-full flex items-center space-x-3 transition-all duration-300 transform hover:scale-105 shadow-xl"
          >
            <MessageCircle size={20} />
            <span className="font-semibold">Fale Conosco</span>
          </a>
          
          <button
            onClick={() => scrollToSection('services')}
            className="bg-transparent border-2 border-white hover:bg-white hover:text-[#064566] text-white px-8 py-4 rounded-full font-semibold transition-all duration-300 transform hover:scale-105"
          >
            Áreas de Atuação
          </button>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-12 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ChevronDown size={24} className="text-white/70" />
        </div>
      </div>
    </section>
  );
};

export default Hero;