import React, { useState, useEffect } from 'react';
import { Menu, X, MessageCircle, Facebook, Instagram, Linkedin } from 'lucide-react';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled ? 'bg-white shadow-lg' : 'bg-white/95 backdrop-blur-sm'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex-shrink-0">
            <img 
              src="https://i.ibb.co/60XjXgcz/logo-menu.png" 
              alt="PETZINGER ADVOGADOS" 
              className="h-12 w-auto"
            />
          </div>

          {/* Desktop Menu */}
          <nav className="hidden lg:flex space-x-8">
            {[
              { label: 'O Escritório', id: 'about' },
              { label: 'Áreas de Atuação', id: 'services' },
              { label: 'Contratação', id: 'processo' },
              { label: 'Contato', id: 'contact' }
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="text-gray-700 hover:text-[#064566] transition-colors duration-200 font-medium text-sm tracking-wide hover:scale-105 transform"
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* WhatsApp Button */}
          <div className="hidden lg:flex">
            <a
              href="https://wa.me/5521966453091"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gradient-to-r from-[#064566] to-[#02203c] hover:from-[#02203c] hover:to-[#064566] text-white px-6 py-2 rounded-full flex items-center space-x-2 transition-all duration-200 transform hover:scale-105 shadow-lg"
            >
              <MessageCircle size={18} />
              <span className="font-medium text-sm">Fale Conosco</span>
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-700 hover:text-[#064566] transition-colors"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden bg-white border-t border-gray-100">
            <div className="px-2 pt-2 pb-3 space-y-1">
              {[
                { label: 'O Escritório', id: 'about' },
                { label: 'Áreas de Atuação', id: 'services' },
                { label: 'Contratação', id: 'processo' },
                { label: 'Contato', id: 'contact' }
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className="block w-full text-left px-3 py-2 text-gray-700 hover:text-[#064566] transition-colors"
                >
                  {item.label}
                </button>
              ))}
              <div className="pt-4 flex justify-center">
                <a
                  href="https://wa.me/5521966453091"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-gradient-to-r from-[#064566] to-[#02203c] hover:from-[#02203c] hover:to-[#064566] text-white px-6 py-2 rounded-full flex items-center space-x-2 transition-all"
                >
                  <MessageCircle size={18} />
                  <span className="font-medium">Fale Conosco</span>
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;