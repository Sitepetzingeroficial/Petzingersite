import React from 'react';
import { MapPin, Mail, Phone, Clock, MessageCircle } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-[#02203c] mb-4">
            Entre em Contato
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Estamos prontos para atender sua empresa com soluções jurídicas especializadas
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div className="space-y-8">
            <div className="bg-gradient-to-br from-[#064566] to-[#02203c] rounded-2xl p-8 text-white">
              <h3 className="text-2xl font-bold mb-6">Informações de Contato</h3>
              
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="bg-white/20 p-3 rounded-xl">
                    <MapPin size={24} className="text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Endereço</h4>
                    <p className="text-gray-200 leading-relaxed">
                      Rua 7 de Setembro, 15º andar<br />
                      Centro, Rio de Janeiro – RJ<br />
                      CEP: 20050-006
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="bg-white/20 p-3 rounded-xl">
                    <Phone size={24} className="text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Telefone</h4>
                    <a
                      href="https://wa.me/5521982425887?text=Olá! Entrei em contato através do site da Petzinger Advogados."
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gray-200 hover:text-white transition-colors"
                    >
                      +55 21 98242-5887
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="bg-white/20 p-3 rounded-xl">
                    <Mail size={24} className="text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">E-mail</h4>
                    <a
                      href="mailto:contato@petzingeradvogados.com.br"
                      className="text-gray-200 hover:text-white transition-colors"
                    >
                      contato@petzingeradvogados.com.br
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="bg-white/20 p-3 rounded-xl">
                    <Clock size={24} className="text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Horário de Atendimento</h4>
                    <p className="text-gray-200">
                      Segunda a Sexta: 9h às 18h<br />
                      Sábado: 9h às 12h
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* WhatsApp CTA */}
            <div className="bg-gray-50 rounded-2xl p-6 text-center">
              <MessageCircle size={48} className="text-[#064566] mx-auto mb-4" />
              <h4 className="text-xl font-bold text-[#02203c] mb-3">
                Atendimento Imediato
              </h4>
              <p className="text-gray-600 mb-4">
                Fale conosco agora pelo WhatsApp para uma consulta inicial gratuita
              </p>
              <a
                href="https://wa.me/5521982425887?text=Olá! Gostaria de uma consulta inicial gratuita para minha empresa."
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gradient-to-r from-[#064566] to-[#02203c] hover:from-[#02203c] hover:to-[#064566] text-white px-8 py-3 rounded-full font-semibold transition-all duration-300 transform hover:scale-105 inline-flex items-center space-x-2"
              >
                <MessageCircle size={20} />
                <span>Iniciar Conversa</span>
              </a>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white border border-gray-100 rounded-2xl p-8 shadow-lg">
            <h3 className="text-2xl font-bold text-[#02203c] mb-6">
              Envie sua Mensagem
            </h3>
            
            <form 
              action="mailto:contato@petzingeradvogados.com.br"
              method="post"
              encType="text/plain"
              className="space-y-6"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Nome Completo
                  </label>
                  <input
                    type="text"
                    name="nome"
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#064566] focus:border-transparent transition-all"
                    placeholder="Seu nome"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    E-mail
                  </label>
                  <input
                    type="email"
                    name="email"
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#064566] focus:border-transparent transition-all"
                    placeholder="seu@email.com"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Telefone
                  </label>
                  <input
                    type="tel"
                    name="telefone"
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#064566] focus:border-transparent transition-all"
                    placeholder="(21) 99999-9999"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Empresa
                  </label>
                  <input
                    type="text"
                    name="empresa"
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#064566] focus:border-transparent transition-all"
                    placeholder="Nome da empresa"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Área de Interesse
                </label>
                <select 
                  name="area_interesse"
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#064566] focus:border-transparent transition-all">
                  <option value="">Selecione uma área</option>
                  <option value="trabalhista">Assessoria Trabalhista</option>
                  <option value="civel">Defesa Cível</option>
                  <option value="tributario">Otimização Tributária</option>
                  <option value="contratos">Revisão de Contratos</option>
                  <option value="monitoramento">Monitoramento de CNPJ</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Mensagem
                </label>
                <textarea
                  rows={4}
                  name="mensagem"
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#064566] focus:border-transparent transition-all resize-none"
                  placeholder="Descreva brevemente sua necessidade jurídica..."
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-[#064566] to-[#02203c] hover:from-[#02203c] hover:to-[#064566] text-white py-4 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg"
              >
                Enviar Mensagem
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;