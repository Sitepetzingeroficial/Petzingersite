import React from 'react';
import { Star, Quote } from 'lucide-react';

const Credibility: React.FC = () => {
  const testimonials = [
    {
      name: 'Maria Silva',
      company: 'Silva & Cia Ltda',
      text: 'Excelente atendimento! A equipe da Petzinger me ajudou a resolver questões trabalhistas complexas com muita eficiência.',
      rating: 5
    },
    {
      name: 'João Santos',
      company: 'Construtora Santos',
      text: 'Profissionais extremamente competentes. Resolveram meus problemas tributários de forma rápida e eficaz.',
      rating: 5
    },
    {
      name: 'Ana Costa',
      company: 'TechStart Brasil',
      text: 'Assessoria jurídica de primeira qualidade. Recomendo sem hesitação para outras empresas.',
      rating: 5
    }
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-[#02203c] mb-4">
            Aprovação dos Nossos Clientes
          </h2>
          <div className="flex justify-center items-center space-x-2 mb-6">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-6 h-6 text-[#064566] fill-current" />
            ))}
            <span className="text-xl font-bold text-[#064566] ml-2">5 de 5 Estrelas</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 relative"
            >
              <Quote className="absolute top-4 right-4 text-[#064566]/20" size={32} />
              
              <div className="flex mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-[#064566] fill-current" />
                ))}
              </div>
              
              <p className="text-gray-600 mb-6 italic leading-relaxed">
                "{testimonial.text}"
              </p>
              
              <div className="border-t pt-4">
                <h4 className="font-bold text-[#02203c]">{testimonial.name}</h4>
                <p className="text-sm text-gray-500">{testimonial.company}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Credibility;