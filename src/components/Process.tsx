import React from 'react';
import { MessageCircle, Search, FileCheck, FileText, Shield, BarChart3 } from 'lucide-react';

const Process: React.FC = () => {
  const steps = [
    {
      number: '01',
      icon: MessageCircle,
      title: 'Contato & Qualificação',
      description: 'Fale com um especialista pelo WhatsApp ou formulário. Triagem gratuita e imediata.'
    },
    {
      number: '02',
      icon: Search,
      title: 'Reunião de Diagnóstico',
      description: 'Videoconferência para mapear riscos, prazos e objetivos. NDA opcional para segurança.'
    },
    {
      number: '03',
      icon: FileCheck,
      title: 'Checklist & Documentos',
      description: 'Envio de checklist inteligente: contratos, dados do CNPJ e processos. Tudo seguro (LGPD).'
    },
    {
      number: '04',
      icon: FileText,
      title: 'Proposta & Contrato Digital',
      description: 'Escopo claro, honorários transparentes e assinatura eletrônica.'
    },
    {
      number: '05',
      icon: Shield,
      title: 'Onboarding Jurídico',
      description: 'Canal direto com a equipe, monitoramento de CNPJ e rotinas preventivas configuradas.'
    },
    {
      number: '06',
      icon: BarChart3,
      title: 'Execução & Relatórios',
      description: 'Atuação consultiva e contenciosa com relatórios mensais e acompanhamento em tempo real.'
    }
  ];

  const badges = [
    { icon: Shield, text: 'LGPD Primeiro' },
    { icon: BarChart3, text: 'Prazos e SLA Claros' },
    { icon: FileText, text: 'Honorários Transparentes' }
  ];

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="processo" className="py-20 bg-gradient-to-b from-[#02203c] to-[#064566]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Como funciona nossa contratação
          </h2>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            Processo transparente em 6 etapas, simples, rápido e sem burocracia.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {steps.map((step, index) => {
            const IconComponent = step.icon;
            return (
              <div
                key={index}
                className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 group hover:transform hover:scale-105 border border-[#064566]/20"
              >
                <div className="flex items-center mb-6">
                  <div className="bg-gradient-to-br from-[#064566] to-[#02203c] w-12 h-12 rounded-xl flex items-center justify-center mr-4">
                    <span className="text-white font-bold text-lg">{step.number}</span>
                  </div>
                  <div className="w-12 h-12 border-2 border-[#064566] rounded-xl flex items-center justify-center">
                    <IconComponent size={24} className="text-[#064566]" />
                  </div>
                </div>
                
                <h3 className="text-xl font-bold text-[#02203c] mb-4">
                  {step.title}
                </h3>
                
                <p className="text-gray-600 leading-relaxed">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Trust Badges */}
        <div className="flex flex-wrap justify-center gap-6 mb-12">
          {badges.map((badge, index) => {
            const IconComponent = badge.icon;
            return (
              <div
                key={index}
                className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-6 py-3 flex items-center space-x-3"
              >
                <IconComponent size={20} className="text-white" />
                <span className="text-white font-medium">{badge.text}</span>
              </div>
            );
          })}
        </div>

        {/* CTA */}
        <div className="text-center">
          <h3 className="text-2xl font-bold text-white mb-6">
            Pronto para proteger sua empresa com assessoria preventiva?
          </h3>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://wa.me/5521982425887?text=Olá! Gostaria de falar com um especialista sobre assessoria jurídica para minha empresa."
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white text-[#064566] hover:bg-gray-100 px-8 py-4 rounded-full font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              Fale com um especialista agora
            </a>
            
            <button
              onClick={() => scrollToSection('contact')}
              className="border-2 border-white text-white hover:bg-white hover:text-[#064566] px-8 py-4 rounded-full font-semibold transition-all duration-300 transform hover:scale-105"
            >
              Solicitar Proposta
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Process;