import React from "react";
import { Sparkles } from "lucide-react";
import { getExperiences } from "@/lib/content";
import ExperiencesFilter from "@/components/ExperiencesFilter";

export default async function ExperienciasIndexPage() {
  const experiences = getExperiences();

  return (
    <div className="bg-beige-light min-h-screen py-12 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="inline-flex items-center gap-1.5 bg-accent/15 border border-accent/20 px-3.5 py-1.5 rounded-full text-xs font-bold text-accent tracking-wider uppercase">
            <Sparkles className="h-3.5 w-3.5" /> Nossos Roteiros
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold text-primary tracking-tight">
            Passeios Exclusivos e Experiências Autênticas
          </h1>
          <p className="text-slate-600 text-base sm:text-lg">
            Escolha a experiência ideal para você, seu parceiro ou sua família. Oferecemos guias credenciados locais e suporte total de logística e dicas.
          </p>
        </div>

        {/* Componente Cliente de Filtros e Listagem */}
        <ExperiencesFilter experiences={experiences} />

      </div>
    </div>
  );
}
