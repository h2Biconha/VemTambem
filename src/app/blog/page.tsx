import React from "react";
import { Sparkles, BookOpen } from "lucide-react";
import { getBlogPosts, getCompanyConfig } from "@/lib/content";
import BlogFilter from "@/components/BlogFilter";

export default async function BlogIndexPage() {
  const posts = getBlogPosts();
  const company = getCompanyConfig();

  return (
    <div className="bg-beige-light min-h-screen py-12 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Header da Página */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="inline-flex items-center gap-1.5 bg-accent/15 border border-accent/20 px-3.5 py-1.5 rounded-full text-xs font-bold text-accent tracking-wider uppercase">
            <Sparkles className="h-3.5 w-3.5" /> Blog da Vem Também
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold text-primary tracking-tight">
            Guias, Dicas e Segredos do Campo das Vertentes
          </h1>
          <p className="text-slate-600 text-base sm:text-lg">
            Descubra o melhor da nossa região colonial e natural com artigos escritos por quem vive e respira a história e ecologia local.
          </p>
        </div>

        {/* Componente de Filtro e Grade de Artigos */}
        <BlogFilter posts={posts} />

        {/* Isca Digital Banner no Blog */}
        <section className="bg-primary text-white rounded-3xl p-8 md:p-12 relative overflow-hidden shadow-xl border border-primary-light">
          <div className="absolute inset-0 bg-gradient-to-r from-primary to-primary-light opacity-80 z-0" />
          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-8 text-left">
            <div className="space-y-4 max-w-xl">
              <span className="text-xs font-bold text-accent tracking-widest uppercase block">
                🎁 Presente Exclusivo
              </span>
              <h2 className="font-serif text-3xl font-bold text-white tracking-tight">
                Planejando viajar para São João del Rei e Tiradentes?
              </h2>
              <p className="text-white/80 text-sm leading-relaxed">
                Baixe gratuitamente o nosso <strong>Guia Secreto Regional (PDF)</strong> com recomendações de hospedagem, mirantes escondidos e as melhores experiências da região.
              </p>
            </div>
            
            <a
              href={`https://wa.me/${company.whatsappNumber}?text=${encodeURIComponent("Olá! Gostaria de receber o Guia Secreto de São João del Rei e Região.")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-accent hover:bg-accent-dark text-primary font-bold py-4 px-8 rounded-xl text-sm transition-all shadow-lg hover:shadow-xl shrink-0 flex items-center gap-2 cursor-pointer w-full lg:w-auto justify-center"
            >
              <BookOpen className="h-5 w-5" /> Receber Guia Gratuito no WhatsApp
            </a>
          </div>
        </section>

      </div>
    </div>
  );
}
