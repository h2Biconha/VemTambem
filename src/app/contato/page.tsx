"use client";

import React, { useState } from "react";
import { Compass, Mail, Phone, MapPin, Send, HelpCircle, ChevronDown, CheckCircle } from "lucide-react";
import { companyConfig } from "@/config/company";

export default function ContatoPage() {
  const [formData, setFormData] = useState({
    nome: "",
    email: "",
    mensagem: ""
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.nome.trim() === "" || formData.email.trim() === "") return;

    // Simulação de envio de lead de contato
    // Pronto para integrar com HubSpot, RD Station, ActiveCampaign ou Nodemailer
    console.log("Contact form submission:", formData);
    setIsSubmitted(true);
    setFormData({ nome: "", email: "", mensagem: "" });
  };

  const toggleFaq = (index: number) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index);
  };

  const contactFaqs = [
    {
      question: "Qual o horário de atendimento comercial?",
      answer: "Nosso atendimento comercial no WhatsApp ocorre de segunda a sábado, das 08:00 às 19:00. No entanto, para clientes que já estão realizando passeios, oferecemos suporte concierge 24 horas em caso de urgências."
    },
    {
      question: "Com quanto tempo de antecedência devo agendar?",
      answer: "Recomendamos agendar os passeios com pelo menos 7 a 15 dias de antecedência, especialmente se você deseja visitar a Maria Fumaça ou agendar a Caça ao Tesouro em finais de semana ou feriados prolongados, quando a procura é muito alta."
    },
    {
      question: "Como funcionam os pagamentos?",
      answer: "Atualmente aceitamos pagamentos via Pix e transferências bancárias. O pagamento é realizado de forma facilitada: uma porcentagem para garantia da reserva no agendamento e o restante ao final do passeio."
    },
    {
      question: "Onde ocorrem os pontos de encontro dos passeios?",
      answer: "Os pontos de encontro são definidos sob medida para sua comodidade. Podemos encontrá-lo na recepção do seu hotel ou pousada em São João del Rei ou Tiradentes, ou em marcos centrais fáceis do Centro Histórico."
    }
  ];

  // FAQ Schema JSON-LD para SEO local
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": contactFaqs.map((faq) => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer
      }
    }))
  };

  return (
    <div className="bg-beige-light min-h-screen py-12 font-sans">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <h1 className="font-serif text-4xl sm:text-5xl font-bold text-primary tracking-tight">
            Fale com nossos especialistas locais
          </h1>
          <p className="text-slate-600 text-base sm:text-lg">
            Estamos prontos para tirar dúvidas, desenhar roteiros ou dar recomendações para tornar sua vinda perfeita.
          </p>
        </div>

        {/* Informações e Formulário */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Lado Esquerdo: Dados de Contato */}
          <div className="lg:col-span-5 space-y-6 text-left">
            <div className="bg-primary text-white p-8 rounded-3xl border border-primary-light shadow-xl space-y-6 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-20 h-20 bg-white/5 rounded-bl-[100px]" />
              
              <h3 className="font-serif text-2xl font-bold tracking-wide">
                Contatos Diretos
              </h3>
              
              <ul className="space-y-6 text-sm">
                <li className="flex items-start gap-4">
                  <Phone className="h-6 w-6 text-accent shrink-0 mt-0.5" />
                  <div>
                    <span className="block text-white/60 text-xs uppercase font-semibold tracking-wider">WhatsApp</span>
                    <a href={companyConfig.whatsappLink} target="_blank" rel="noopener noreferrer" className="hover:text-accent font-bold text-lg transition">
                      {companyConfig.phone}
                    </a>
                  </div>
                </li>
                
                <li className="flex items-start gap-4">
                  <Mail className="h-6 w-6 text-accent shrink-0 mt-0.5" />
                  <div>
                    <span className="block text-white/60 text-xs uppercase font-semibold tracking-wider">E-mail</span>
                    <a href={`mailto:${companyConfig.email}`} className="hover:text-accent font-bold text-lg transition break-all">
                      {companyConfig.email}
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-4">
                  <MapPin className="h-6 w-6 text-accent shrink-0 mt-0.5" />
                  <div>
                    <span className="block text-white/60 text-xs uppercase font-semibold tracking-wider">Local de Saída</span>
                    <span className="text-white/80 block">
                      São João del Rei, Tiradentes, Ecopontos da Serra e arredores do Campo das Vertentes.
                    </span>
                  </div>
                </li>
              </ul>
            </div>
            
            {/* Box Acolhimento */}
            <div className="bg-white border border-slate-100 rounded-3xl p-6 shadow-sm space-y-3">
              <h4 className="font-serif font-bold text-primary text-base">
                💡 Viaje sem preocupações
              </h4>
              <p className="text-slate-600 text-xs leading-relaxed">
                Nossa proposta de valor é cuidar do seu agendamento de Maria Fumaça, indicar as melhores pousadas e sugerir restaurantes de verdade. Sinta-se acompanhado!
              </p>
            </div>
          </div>

          {/* Lado Direito: Formulário de Mensagem */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-100 shadow-sm text-left">
              <h3 className="font-serif text-2xl font-bold text-primary mb-6">
                Envie uma mensagem
              </h3>
              
              {isSubmitted ? (
                <div className="bg-emerald-50 border border-emerald-100 p-8 rounded-2xl text-center space-y-4">
                  <div className="bg-emerald-500 text-white p-3 rounded-full w-fit mx-auto">
                    <CheckCircle className="h-8 w-8" />
                  </div>
                  <h4 className="font-serif font-bold text-emerald-800 text-lg">Mensagem enviada com sucesso!</h4>
                  <p className="text-emerald-700 text-xs leading-relaxed max-w-sm mx-auto">
                    Agradecemos seu contato. Nossa equipe analisará sua mensagem e responderá por e-mail ou WhatsApp em até 24 horas úteis.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4 font-sans">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Seu Nome</label>
                    <input
                      type="text"
                      name="nome"
                      required
                      placeholder="Ex: Carlos Oliveira"
                      value={formData.nome}
                      onChange={handleChange}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">E-mail de Contato</label>
                    <input
                      type="email"
                      name="email"
                      required
                      placeholder="Ex: carlos@email.com"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Como podemos ajudar?</label>
                    <textarea
                      name="mensagem"
                      rows={4}
                      placeholder="Escreva sua dúvida ou detalhe sua viagem estimada..."
                      value={formData.mensagem}
                      onChange={handleChange}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-accent hover:bg-accent-dark text-primary font-bold py-3.5 px-6 rounded-xl flex items-center justify-center gap-2 transition-all shadow-md mt-6 cursor-pointer text-sm"
                  >
                    Enviar Mensagem <Send className="h-4 w-4" />
                  </button>
                </form>
              )}
            </div>
          </div>

        </div>

        {/* Bloco FAQ da Contato */}
        <div className="max-w-4xl mx-auto space-y-8">
          <div className="text-center space-y-2">
            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-primary">
              Informações Adicionais de Ajuda
            </h3>
            <p className="text-slate-600 text-sm">
              Consulte respostas rápidas para dúvidas organizacionais frequentes.
            </p>
          </div>

          <div className="space-y-4 text-left">
            {contactFaqs.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div
                  key={idx}
                  className="bg-white border border-slate-100 rounded-2xl overflow-hidden shadow-sm"
                >
                  <button
                    onClick={() => toggleFaq(idx)}
                    className="w-full py-4 px-6 flex items-center justify-between text-left font-serif font-bold text-base md:text-lg text-primary focus:outline-none transition cursor-pointer"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={`h-5 w-5 text-accent shrink-0 transition-transform duration-300 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  
                  {isOpen && (
                    <div className="px-6 pb-5 pt-1 text-slate-600 text-sm leading-relaxed border-t border-slate-50 font-sans">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </div>
  );
}
