import React from 'react';
import { Award, Users, Building, TrendingUp } from 'lucide-react';

const About: React.FC = () => {
  const stats = [
    {
      icon: Award,
      number: '10+',
      label: 'Anos de Experiência'
    },
    {
      icon: Users,
      number: '500+',
      label: 'Clientes Atendidos'
    },
    {
      icon: Building,
      number: '300+',
      label: 'Empresas Assessoradas'
    },
    {
      icon: TrendingUp,
      number: '95%',
      label: 'Taxa de Sucesso'
    }
  ];

  return (
    <section id="about" className="py-20 bg-gradient-to-br from-[#f4f8fb] to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-[#02203c] mb-6">
              Excelência Jurídica que 
              <span className="text-[#064566]"> Transforma Negócios</span>
            </h2>
            
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Fundado com o propósito de oferecer assessoria jurídica de excelência,
              o escritório Petzinger Advogados se consolidou como referência em soluções 
              jurídicas para empresas de todos os portes.
            </p>
            
            <p className="text-gray-600 mb-8 leading-relaxed">
              Nossa abordagem preventiva e estratégica garante segurança jurídica
              aos nossos clientes, permitindo que foquem no crescimento de seus negócios 
              enquanto cuidamos de todos os aspectos legais.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="https://wa.me/5521982425887?text=Olá! Gostaria de agendar uma consulta para assessoria jurídica empresarial."
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#064566] hover:bg-[#02203c] text-white px-8 py-3 rounded-full font-semibold transition-all duration-300 transform hover:scale-105 text-center"
              >
                Agende uma Consulta
              </a>
              <button 
                onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
                className="border-2 border-[#064566] text-[#064566] hover:bg-[#064566] hover:text-white px-8 py-3 rounded-full font-semibold transition-all duration-300 text-center"
              >
                Conheça Nossos Serviços
              </button>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-6">
            {stats.map((stat, index) => {
              const IconComponent = stat.icon;
              return (
                <div
                  key={index}
                  className="bg-white p-6 rounded-2xl shadow-lg text-center hover:shadow-xl transition-shadow duration-300"
                >
                  <div className="bg-gradient-to-br from-[#064566] to-[#02203c] w-16 h-16 rounded-xl flex items-center justify-center mx-auto mb-4">
                    <IconComponent size={24} className="text-white" />
                  </div>
                  <h3 className="text-3xl font-bold text-[#02203c] mb-2">
                    {stat.number}
                  </h3>
                  <p className="text-gray-600 font-medium">
                    {stat.label}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;