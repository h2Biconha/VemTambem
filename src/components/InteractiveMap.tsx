"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, Compass, ArrowRight, X } from "lucide-react";
import { companyConfig } from "@/config/company";

export default function InteractiveMap() {
  const [selectedRegion, setSelectedRegion] = useState<typeof companyConfig.regions[0] | null>(null);
  const [hoveredRegion, setHoveredRegion] = useState<string | null>(null);

  // Mapeamento de roteiros vinculados a cada região para a CTA do popover
  const regionTours: { [key: string]: { title: string; link: string; type: string } } = {
    "São João del Rei": {
      title: "Caça ao Tesouro & City Tour",
      link: "/experiencias/caca-ao-tesouro",
      type: "Histórico & Familiar"
    },
    "Serra do Lenheiro": {
      title: "Experiência Serra do Lenheiro",
      link: "/experiencias/serra-do-lenheiro",
      type: "Ecoturismo e Arqueologia"
    },
    "Serra de São José": {
      title: "Experiência Serra de São José",
      link: "/experiencias/serra-de-sao-jose",
      type: "Ecoturismo e Trilhas"
    },
    "Tiradentes": {
      title: "Roteiro Personalizado Concierge",
      link: "/experiencias/roteiro-personalizado",
      type: "Premium / Multidia"
    },
    "Bichinho": {
      title: "Roteiro de Arte & Lazer",
      link: "/experiencias/turismo-familias",
      type: "Familiar e Artesanato"
    },
    "Prados": {
      title: "Expedição de Artesanato e Música",
      link: "/experiencias/roteiro-personalizado",
      type: "Cultural"
    },
    "Resende Costa": {
      title: "Roteiro de Tear & Artesanato",
      link: "/experiencias/roteiro-personalizado",
      type: "Cultural & Compras"
    },
    "Campo das Vertentes": {
      title: "Roteiro Personalizado Completo",
      link: "/experiencias/roteiro-personalizado",
      type: "Planejamento Integral"
    }
  };

  return (
    <div className="bg-white/40 backdrop-blur-md rounded-3xl p-6 md:p-8 border border-white/20 shadow-xl font-sans">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        
        {/* Lado Esquerdo: O Mapa SVG */}
        <div className="lg:col-span-7 relative bg-primary/5 rounded-2xl p-4 md:p-8 border border-primary/5 flex items-center justify-center overflow-hidden min-h-[380px]">
          
          {/* Fundo do Mapa (Vetor do relevo/estrada simbólica) */}
          <svg
            viewBox="0 0 100 100"
            className="w-full max-w-[420px] aspect-square text-primary/10 stroke-primary/10 fill-none stroke-dasharray-[2,2] stroke-width-[0.5]"
          >
            {/* Serra de São José (Linha ondulada central) */}
            <path
              d="M 20,45 Q 40,30 55,42 T 90,35"
              fill="none"
              stroke="rgba(45, 106, 79, 0.25)"
              strokeWidth="4"
              strokeLinecap="round"
            />
            {/* Rio das Mortes (Linha sinuosa azulada) */}
            <path
              d="M 10,75 Q 35,68 45,55 T 85,62"
              fill="none"
              stroke="rgba(64, 145, 108, 0.15)"
              strokeWidth="3"
              strokeLinecap="round"
            />
            {/* Estrada Real (Caminho Histórico) */}
            <path
              id="estrada-real"
              d="M 18,25 C 22,35 28,45 35,55 C 45,62 58,54 65,45 C 70,38 68,34 70,32 C 72,30 76,28 82,23"
              fill="none"
              stroke="rgba(180, 83, 9, 0.25)"
              strokeWidth="1.2"
              strokeDasharray="2,3"
              strokeLinecap="round"
            />
            {/* Rótulo da Estrada Real */}
            <text fill="rgba(180, 83, 9, 0.4)" fontSize="2" fontWeight="bold" letterSpacing="0.1em" className="font-serif italic">
              <textPath href="#estrada-real" startOffset="30%">
                ESTRADA REAL
              </textPath>
            </text>

            {/* Estradas de ligação simbólicas */}
            <line x1="35" y1="55" x2="26" y2="49" stroke="rgba(27, 67, 50, 0.1)" strokeWidth="0.5" />
            <line x1="35" y1="55" x2="50" y2="40" stroke="rgba(27, 67, 50, 0.1)" strokeWidth="0.5" />
            <line x1="50" y1="40" x2="65" y2="45" stroke="rgba(27, 67, 50, 0.1)" strokeWidth="0.5" />
            <line x1="65" y1="45" x2="70" y2="32" stroke="rgba(27, 67, 50, 0.1)" strokeWidth="0.5" />
            <line x1="70" y1="32" x2="80" y2="25" stroke="rgba(27, 67, 50, 0.1)" strokeWidth="0.5" />
            <line x1="35" y1="55" x2="20" y2="28" stroke="rgba(27, 67, 50, 0.1)" strokeWidth="0.5" />
            <line x1="35" y1="55" x2="50" y2="80" stroke="rgba(27, 67, 50, 0.1)" strokeWidth="0.5" />
          </svg>

          {/* Logo da Empresa como Marca d'Água no Mapa */}
          <div className="absolute bottom-4 right-4 pointer-events-none opacity-15 select-none transition duration-300">
            <img
              src="/logo.png"
              alt="Vem Também Turismo"
              className="h-10 md:h-12 w-auto object-contain"
            />
          </div>

          {/* Pins Interativos */}
          {companyConfig.regions.map((region) => {
            const isSelected = selectedRegion?.name === region.name;
            const isHovered = hoveredRegion === region.name;
            const isActive = isSelected || isHovered;

            return (
              <button
                key={region.name}
                onClick={() => setSelectedRegion(region)}
                onMouseEnter={() => setHoveredRegion(region.name)}
                onMouseLeave={() => setHoveredRegion(null)}
                className="absolute flex flex-col items-center group cursor-pointer z-10"
                style={{
                  left: `${region.coordinates.x}%`,
                  top: `${region.coordinates.y}%`,
                  transform: "translate(-50%, -50%)"
                }}
              >
                {/* Efeito Glow / Pulsação atrás do Pin ativo */}
                {isActive && (
                  <motion.div
                    layoutId={`glow-${region.name}`}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 0.4, scale: 1.5 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    transition={{
                      repeat: Infinity,
                      repeatType: "reverse",
                      duration: 1.2
                    }}
                    className="absolute w-8 h-8 rounded-full bg-accent -z-10"
                  />
                )}

                {/* Pin Icon */}
                <motion.div
                  animate={{
                    scale: isActive ? 1.25 : 1,
                    y: isActive ? -3 : 0
                  }}
                  className={`p-2 rounded-full shadow-lg transition duration-200 ${
                    isSelected
                      ? "bg-accent text-primary"
                      : "bg-primary text-white group-hover:bg-primary-light group-hover:text-accent"
                  }`}
                >
                  <MapPin className="h-4 w-4" />
                </motion.div>

                {/* Nome do Pin */}
                <span
                  className={`mt-1 text-[10px] md:text-xs font-semibold px-2 py-0.5 rounded-md shadow-sm border whitespace-nowrap transition-all duration-200 ${
                    isActive
                      ? "bg-primary text-white border-primary scale-105"
                      : "bg-white text-slate-800 border-slate-100 opacity-70 group-hover:opacity-100"
                  }`}
                >
                  {region.name}
                </span>
              </button>
            );
          })}
        </div>

        {/* Lado Direito: Caixa de Detalhes Dinâmica */}
        <div className="lg:col-span-5 h-full flex flex-col justify-center">
          <AnimatePresence mode="wait">
            {selectedRegion ? (
              <motion.div
                key={selectedRegion.name}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="bg-primary text-white p-6 rounded-2xl shadow-xl border border-primary-light flex flex-col justify-between h-full min-h-[300px]"
              >
                <div>
                  <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-4">
                    <span className="text-xs font-bold text-accent tracking-widest uppercase flex items-center gap-1.5">
                      <Compass className="h-3.5 w-3.5 animate-spin" style={{ animationDuration: "10s" }} /> Região de Atuação
                    </span>
                    <button
                      onClick={() => setSelectedRegion(null)}
                      className="text-white/60 hover:text-white bg-white/5 p-1 rounded-full hover:bg-white/10"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>

                  <h3 className="font-serif text-2xl font-bold tracking-wide text-white mb-2">
                    {selectedRegion.name}
                  </h3>
                  <p className="text-white/80 text-sm leading-relaxed mb-6 font-sans">
                    {selectedRegion.description}
                  </p>
                </div>

                <div className="mt-auto space-y-4">
                  {regionTours[selectedRegion.name] && (
                    <div className="bg-white/5 rounded-xl p-3 border border-white/10 text-xs">
                      <span className="text-accent font-semibold block mb-0.5">
                        Experiência Destaque:
                      </span>
                      <span className="text-white/95 font-bold block text-sm">
                        {regionTours[selectedRegion.name].title}
                      </span>
                      <span className="text-white/60 block mt-0.5">
                        Foco: {regionTours[selectedRegion.name].type}
                      </span>
                    </div>
                  )}

                  <a
                    href={regionTours[selectedRegion.name]?.link || "/experiencias"}
                    className="w-full bg-accent hover:bg-accent-dark text-primary font-bold py-2.5 px-4 rounded-xl text-xs flex items-center justify-center gap-2 transition-all shadow-md"
                  >
                    Ver Roteiros Disponíveis <ArrowRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="default"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="bg-slate-50 text-slate-800 p-6 rounded-2xl border border-slate-100 flex flex-col justify-center items-center text-center h-full min-h-[300px]"
              >
                {/* Logo oficial da Vem Também como elemento principal de marca */}
                <div className="mb-4">
                  <img
                    src="/logo.png"
                    alt="Vem Também Turismo Logo"
                    className="h-16 md:h-20 w-auto object-contain filter drop-shadow-md hover:scale-105 transition duration-300"
                  />
                </div>
                
                <h4 className="font-serif text-xl font-bold tracking-wide text-primary mb-2">
                  Região do Campo das Vertentes
                </h4>
                <p className="text-slate-600 text-sm leading-relaxed max-w-sm mb-4">
                  Nossa equipe atua de ponta a ponta na região. Clique nos pins do mapa interativo para explorar as atrações e ver os roteiros sugeridos para cada localidade.
                </p>
                <span className="text-xs font-semibold text-primary/70 bg-primary/5 px-3 py-1 rounded-full">
                  💡 Passe o mouse ou toque nos pins para interagir
                </span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </div>
  );
}
