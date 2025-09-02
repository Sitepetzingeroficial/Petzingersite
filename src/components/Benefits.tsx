import React from 'react';
import { FileText, Scale, TrendingUp } from 'lucide-react';

const Benefits: React.FC = () => {
  const benefits = [
    {
      icon: FileText,
      title: 'Assessoria Trabalhista Avançada',
      description: 'Proteção completa nas relações de trabalho, com estratégias preventivas e defesa especializada em todas as esferas.'
    },
    {
      icon: Scale,
      title: 'Defesa Eficiente no Cível',
      description: 'Representação jurídica assertiva em questões contratuais, comerciais e patrimoniais com foco em resultados.'
    },
    {
      icon: TrendingUp,
      title: 'Otimização Tributária',
      description: 'Planejamento fiscal estratégico para redução de custos e compliance tributário completo para sua empresa.'
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => {
            const IconComponent = benefit.icon;
            return (
              <div
                key={index}
                className="text-center group hover:transform hover:scale-105 transition-all duration-300"
              >
                <div className="bg-gradient-to-br from-[#064566] to-[#02203c] w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-xl group-hover:shadow-2xl transition-shadow duration-300">
                  <IconComponent size={32} className="text-white" />
                </div>
                <h3 className="text-xl font-bold text-[#02203c] mb-4">
                  {benefit.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {benefit.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Benefits;