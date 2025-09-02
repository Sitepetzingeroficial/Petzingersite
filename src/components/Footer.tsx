import React from 'react';
import { MapPin, Mail, Phone, Instagram } from 'lucide-react';

const Footer: React.FC = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer id="contact" className="relative bg-[#02203c] text-white py-16 overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 opacity-10 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: 'url(https://i.ibb.co/q64tkTQ/imagem-para-rodape.jpg)'
        }}
      ></div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo e Descrição */}
          <div className="md:col-span-2">
            <img 
              src="https://i.ibb.co/60XjXgcz/logo-menu.png" 
              alt="PETZINGER ADVOGADOS" 
              className="h-12 w-auto mb-6 filter brightness-0 invert"
            />
            <p className="text-gray-300 leading-relaxed mb-6">
              Escritório de advocacia especializado em soluções jurídicas para empresas,
              com mais de 10 anos de experiência e reconhecimento nacional.
            </p>
            <p className="text-sm text-gray-400">
              CNPJ: 58.292.714/0001-09
            </p>
          </div>

          {/* Links Rápidos */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Links Rápidos</h3>
            <ul className="space-y-3">
              {[
                { label: 'O Escritório', id: 'about' },
                { label: 'Áreas de Atuação', id: 'services' },
                { label: 'Processo', id: 'processo' },
                { label: 'Equipe', id: 'team' },
                { label: 'Contato', id: 'contact' }
              ].map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => scrollToSection(link.id)}
                    className="text-gray-300 hover:text-white transition-colors duration-200 hover:transform hover:translate-x-2"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contato */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Contato</h3>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <MapPin size={20} className="text-[#064566] mt-1 flex-shrink-0" />
                <p className="text-gray-300 text-sm leading-relaxed">
                  Rua 7 de Setembro, 15º andar<br />
                  Centro, Rio de Janeiro, RJ
                </p>
              </div>
              
              <div className="flex items-center space-x-3">
                <Mail size={20} className="text-[#064566] flex-shrink-0" />
                <a
                  href="mailto:contato@petzingeradvogados.com.br"
                  className="text-gray-300 hover:text-white transition-colors text-sm"
                >
                  contato@petzingeradvogados.com.br
                </a>
              </div>
              
              <div className="flex items-center space-x-3">
                <Phone size={20} className="text-[#064566] flex-shrink-0" />
                <a
                  href="https://wa.me/5521982425887?text=Olá! Entrei em contato através do site da Petzinger Advogados."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-300 hover:text-white transition-colors text-sm"
                >
                  +55 21 98242-5887
                </a>
              </div>
            </div>

            {/* Redes Sociais */}
            <div className="mt-8">
              <h4 className="text-sm font-semibold mb-4">Siga-nos no Instagram</h4>
              <div>
                <a 
                  href="https://www.instagram.com/petzinger_advogados" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-white transition-colors transform hover:scale-110 inline-block"
                >
                  <Instagram size={20} />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-12 pt-8 border-t border-gray-700 text-center">
          <p className="text-gray-400 text-sm">
            © 2025 PETZINGER ADVOGADOS. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;