"use client";

import React from "react";
import { Compass, Award, ShieldCheck, Heart, Sparkles, ArrowRight } from "lucide-react";
import { companyConfig } from "@/config/company";
import { useModal } from "@/context/ModalContext";

export default function QuemSomosPage() {
  const { openRoteiroModal } = useModal();

  return (
    <div className="bg-beige-light min-h-screen py-12 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Hero Section Quem Somos */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6 text-left">
            <span className="inline-flex items-center gap-1.5 bg-accent/15 border border-accent/20 px-3.5 py-1.5 rounded-full text-xs font-bold text-accent tracking-wider uppercase">
              <Sparkles className="h-3.5 w-3.5" /> Quem Somos
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl font-bold text-primary tracking-tight leading-tight">
              Apaixonados por revelar os segredos do Campo das Vertentes
            </h1>
            <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
              A <strong>Vem Também Turismo</strong> nasceu do desejo de transformar visitas comuns em viagens repletas de conexão, encantamento e tranquilidade total. Somos uma equipe formada por historiadores, condutores de ecoturismo e especialistas locais profundamente integrados à vida de São João del Rei e da Serra de São José.
            </p>
            <p className="text-slate-600 text-base leading-relaxed">
              Nosso propósito vai muito além de indicar direções. Nós guiamos olhares para a arte invisível nas igrejas barrocas, abrimos caminhos seguros pelas trilhas de quartzito e desenhamos brincadeiras que ensinam história real para as crianças. Cuidamos de cada detalhe para que você possa simplesmente relaxar e aproveitar.
            </p>
          </div>
          
          {/* Ilustração Visual Decorativa */}
          <div className="lg:col-span-5 relative flex justify-center">
            <div className="bg-primary text-white p-8 rounded-3xl border border-primary-light shadow-xl relative max-w-sm">
              <div className="absolute -top-6 -right-6 bg-accent text-primary p-4 rounded-2xl shadow-lg">
                <Compass className="h-6 w-6 animate-pulse" />
              </div>
              <h3 className="font-serif text-xl font-bold mb-4 text-accent">Nossos Valores</h3>
              <ul className="space-y-4 text-sm text-left">
                <li className="flex items-start gap-2.5">
                  <Heart className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-white">Atendimento Humanizado:</strong>
                    <span className="text-white/70 text-xs">Conversamos de pessoa para pessoa, adaptando o roteiro ao seu ritmo.</span>
                  </div>
                </li>
                <li className="flex items-start gap-2.5">
                  <Award className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-white">Rigor Cultural e Científico:</strong>
                    <span className="text-white/70 text-xs">Informações aprofundadas com guias que estudam e amam a nossa história.</span>
                  </div>
                </li>
                <li className="flex items-start gap-2.5">
                  <ShieldCheck className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-white">Segurança Absoluta:</strong>
                    <span className="text-white/70 text-xs">Trilhas seguras e mapeadas com equipamentos de suporte e seguros ativos.</span>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Missão e Visão */}
        <section className="bg-white rounded-3xl p-8 md:p-12 border border-slate-100 shadow-sm grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
          <div className="space-y-4">
            <h3 className="font-serif text-2xl font-bold text-primary">Nossa Missão</h3>
            <p className="text-slate-600 text-sm leading-relaxed">
              Proporcionar ao turista uma imersão inesquecível, segura e rica em cultura nas cidades históricas e ecossistemas da Serra de São José. Queremos que cada viajante sinta que possui um amigo e especialista local ao seu lado durante toda a jornada, eliminando as preocupações de logística.
            </p>
          </div>
          <div className="space-y-4">
            <h3 className="font-serif text-2xl font-bold text-primary">Visão de Futuro</h3>
            <p className="text-slate-600 text-sm leading-relaxed">
              Consolidar-se como a principal referência digital e presencial em turismo de experiência personalizada no Campo das Vertentes, reconhecida pelo acolhimento familiar de alto padrão, rigor conceitual e turismo ecológico sustentável.
            </p>
          </div>
        </section>

        {/* CTA final Quem Somos */}
        <section className="bg-primary text-white rounded-3xl p-8 md:p-12 text-center space-y-6 relative overflow-hidden shadow-xl border border-primary-light">
          <div className="absolute inset-0 bg-gradient-to-r from-primary to-primary-light opacity-80 z-0" />
          <div className="relative z-10 max-w-2xl mx-auto space-y-6">
            <h2 className="font-serif text-3xl font-bold tracking-tight text-white">
              Deixe-nos guiar sua próxima descoberta
            </h2>
            <p className="text-white/80 text-sm leading-relaxed">
              Entre em contato hoje mesmo. Nossos especialistas estão prontos para montar um plano de roteiro que combina perfeitamente com o seu perfil.
            </p>
            <button
              onClick={openRoteiroModal}
              className="bg-accent hover:bg-accent-dark text-primary font-bold py-3.5 px-8 rounded-xl text-sm transition-all shadow-md inline-flex items-center gap-2 cursor-pointer"
            >
              Criar Meu Roteiro Personalizado <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </section>

      </div>
    </div>
  );
}
