import React from 'react';
import { 
  Users, 
  Scale, 
  Calculator, 
  FileCheck, 
  Search,
  ArrowRight
} from 'lucide-react';

const Services: React.FC = () => {
  const services = [
    {
      icon: Users,
      title: 'Assessoria Trabalhista Avançada',
      description: 'Gestão completa das relações trabalhistas, incluindo contratos, políticas internas, compliance e defesa em processos.',
      features: ['Contratos de Trabalho', 'Compliance Trabalhista', 'Defesa Processual']
    },
    {
      icon: Scale,
      title: 'Defesa Cível',
      description: 'Representação em litígios cíveis, contratos comerciais, recuperação de créditos e proteção patrimonial.',
      features: ['Contratos Comerciais', 'Cobrança Judicial', 'Proteção Patrimonial']
    },
    {
      icon: Calculator,
      title: 'Otimização Tributária',
      description: 'Planejamento fiscal estratégico, revisão de tributos e estruturação societária para redução de custos.',
      features: ['Planejamento Fiscal', 'Revisão Tributária', 'Estruturação Societária']
    },
    {
      icon: FileCheck,
      title: 'Revisão de Contratos e Código de Conduta',
      description: 'Análise e elaboração de contratos empresariais, políticas internas e códigos de conduta corporativa.',
      features: ['Elaboração Contratual', 'Políticas Internas', 'Compliance Corporativo']
    },
    {
      icon: Search,
      title: 'Monitoramento de CNPJ e Processos',
      description: 'Acompanhamento contínuo de processos judiciais e administrativos, além de monitoramento de situação fiscal.',
      features: ['Monitoramento Processual', 'Acompanhamento Fiscal', 'Alertas Automáticos']
    }
  ];

  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-[#02203c] mb-4">
            Áreas de Atuação
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Soluções jurídicas especializadas para proteger e fortalecer seu negócio
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {services.map((service, index) => {
            if (index === 4) return null; // Skip the monitoring service for now
            const IconComponent = service.icon;
            return (
              <div
                key={index}
                className="bg-white border border-gray-100 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 group hover:transform hover:scale-[1.02]"
              >
                <div className="flex items-start space-x-4">
                  <div className="bg-gradient-to-br from-[#064566] to-[#02203c] w-16 h-16 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                    <IconComponent size={28} className="text-white" />
                  </div>
                  
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-[#02203c] mb-3">
                      {service.title}
                    </h3>
                    <p className="text-gray-600 mb-4 leading-relaxed">
                      {service.description}
                    </p>
                    
                    <ul className="space-y-2 mb-6">
                      {service.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center text-sm text-gray-500">
                          <div className="w-2 h-2 bg-[#064566] rounded-full mr-3"></div>
                          {feature}
                        </li>
                      ))}
                    </ul>
                    
                    <a
                      href={`https://wa.me/5521982425887?text=Olá! Gostaria de saber mais sobre ${service.title.toLowerCase()} para minha empresa. Vi no site da Petzinger Advogados e tenho interesse em uma consulta.`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#064566] hover:text-[#02203c] font-semibold flex items-center space-x-2 group-hover:transform group-hover:translate-x-2 transition-all duration-200"
                    >
                      <span>Saiba Mais</span>
                      <ArrowRight size={16} />
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        
        {/* Centered Monitoring Service */}
        <div className="flex justify-center">
          <div className="bg-white border border-gray-100 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 group hover:transform hover:scale-[1.02] max-w-lg">
            <div className="flex items-start space-x-4">
              <div className="bg-gradient-to-br from-[#064566] to-[#02203c] w-16 h-16 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                <Search size={28} className="text-white" />
              </div>
              
              <div className="flex-1">
                <h3 className="text-xl font-bold text-[#02203c] mb-3">
                  Monitoramento de CNPJ e Processos
                </h3>
                <p className="text-gray-600 mb-4 leading-relaxed">
                  Acompanhamento contínuo de processos judiciais e administrativos, além de monitoramento de situação fiscal.
                </p>
                
                <ul className="space-y-2 mb-6">
                  {['Monitoramento Processual', 'Acompanhamento Fiscal', 'Alertas Automáticos'].map((feature, idx) => (
                    <li key={idx} className="flex items-center text-sm text-gray-500">
                      <div className="w-2 h-2 bg-[#064566] rounded-full mr-3"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
                
                <a
                  href={`https://wa.me/5521982425887?text=Olá! Gostaria de saber mais sobre ${services[4].title.toLowerCase()} para minha empresa. Vi no site da Petzinger Advogados e tenho interesse em uma consulta.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#064566] hover:text-[#02203c] font-semibold flex items-center space-x-2 group-hover:transform group-hover:translate-x-2 transition-all duration-200"
                >
                  <span>Saiba Mais</span>
                  <ArrowRight size={16} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;