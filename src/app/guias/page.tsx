import React from "react";
import Link from "next/link";
import { Compass, BookOpen, Clock, ArrowRight, Sparkles } from "lucide-react";
import { getGuides, getCompanyConfig } from "@/lib/content";

export default async function GuiasIndexPage() {
  const guides = getGuides();
  const company = getCompanyConfig();

  return (
    <div className="bg-beige-light min-h-screen py-12 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="inline-flex items-center gap-1.5 bg-accent/15 border border-accent/20 px-3.5 py-1.5 rounded-full text-xs font-bold text-accent tracking-wider uppercase">
            <Sparkles className="h-3.5 w-3.5" /> Guias de SEO Local
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold text-primary tracking-tight">
            Descubra o Campo das Vertentes
          </h1>
          <p className="text-slate-600 text-base sm:text-lg">
            Nossos especialistas locais compilaram guias completos sobre destinos, atrações, trilhas e segredos de São João del Rei, Tiradentes e região.
          </p>
        </div>

        {/* Grid de Guias */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {guides.map((guide) => (
            <div
              key={guide.slug}
              className="bg-white border border-slate-100 rounded-3xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between group"
            >
              <div className="h-52 bg-primary/10 relative flex items-center justify-center overflow-hidden border-b border-slate-100">
                <div className="absolute inset-0 bg-gradient-to-t from-primary/30 to-transparent z-0" />
                <Compass className="h-12 w-12 text-primary/30 group-hover:scale-110 group-hover:rotate-12 transition duration-300 relative z-10" />
              </div>

              <div className="p-6 space-y-4 text-left flex-grow">
                <div className="flex items-center gap-2 text-[10px] text-slate-500 font-semibold uppercase">
                  <span className="flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5 text-accent" /> {guide.readTime}
                  </span>
                  <span>•</span>
                  <span>Guia Regional</span>
                </div>

                <h2 className="font-serif text-xl font-bold text-primary group-hover:text-primary-light transition-colors leading-snug">
                  {guide.title}
                </h2>

                <p className="text-slate-600 text-sm leading-relaxed line-clamp-3">
                  {guide.excerpt}
                </p>
              </div>

              <div className="px-6 pb-6 pt-2 text-left">
                <Link
                  href={`/guias/${guide.slug}`}
                  className="w-full bg-white hover:bg-primary border border-slate-200 hover:border-primary text-primary hover:text-white font-bold py-2.5 px-4 rounded-xl text-xs flex items-center justify-center gap-1.5 transition-all duration-300"
                >
                  Acessar Guia Completo <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Isca Digital Banner nos Guias */}
        <section className="bg-primary text-white rounded-3xl p-8 md:p-12 relative overflow-hidden shadow-xl border border-primary-light text-left">
          <div className="absolute inset-0 bg-gradient-to-r from-primary to-primary-light opacity-85 z-0" />
          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="space-y-4 max-w-xl">
              <span className="text-xs font-bold text-accent tracking-widest uppercase block">
                🎁 Material Recomendado
              </span>
              <h2 className="font-serif text-3xl font-bold text-white tracking-tight">
                Receba o Guia Secreto completo no seu celular
              </h2>
              <p className="text-white/80 text-sm leading-relaxed">
                Reunimos locais secretos fora do circuito comercial, mirantes e rotas de culinária para você ler em PDF no seu WhatsApp. Custo zero!
              </p>
            </div>
            
            <a
              href={`https://wa.me/${company.whatsappNumber}?text=${encodeURIComponent("Olá! Gostaria de receber o Guia Secreto de São João del Rei e Região.")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-accent hover:bg-accent-dark text-primary font-bold py-4 px-8 rounded-xl text-sm transition-all shadow-lg hover:shadow-xl shrink-0 flex items-center gap-2 cursor-pointer w-full lg:w-auto justify-center"
            >
              <BookOpen className="h-5 w-5" /> Baixar Guia no WhatsApp
            </a>
          </div>
        </section>

      </div>
    </div>
  );
}
