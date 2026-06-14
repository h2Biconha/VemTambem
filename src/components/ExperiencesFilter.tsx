"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Compass, CheckCircle, ArrowRight } from "lucide-react";
import { Experience } from "@/lib/content";

export default function ExperiencesFilter({ experiences }: { experiences: Experience[] }) {
  const [activeFilter, setActiveFilter] = useState<string>("todos");

  const categories = [
    { id: "todos", name: "Todas as Experiências" },
    { id: "familiar", name: "Família & Crianças" },
    { id: "historico", name: "Histórico & Cultural" },
    { id: "ecoturismo", name: "Ecoturismo & Aventura" },
    { id: "religioso", name: "Arte & Fé" }
  ];

  const filteredRoutes = activeFilter === "todos"
    ? experiences
    : experiences.filter(route => route.category === activeFilter);

  return (
    <div className="space-y-12">
      {/* Filter Tabs */}
      <div className="flex flex-wrap justify-center gap-2 border-b border-slate-200/60 pb-6">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setActiveFilter(cat.id)}
            className={`px-5 py-2.5 rounded-xl text-xs font-semibold cursor-pointer transition ${
              activeFilter === cat.id
                ? "bg-primary text-white shadow-sm"
                : "bg-white text-slate-600 hover:bg-slate-50 border border-slate-200/60"
            }`}
          >
            {cat.name}
          </button>
        ))}
      </div>

      {/* Listagem de Roteiros */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredRoutes.map((route) => (
          <div
            key={route.slug}
            className="bg-white border border-slate-100 rounded-3xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between group"
          >
            <div className="h-52 bg-primary/10 relative flex items-center justify-center overflow-hidden border-b border-slate-100">
              <img
                src={route.image}
                alt={route.title}
                className="absolute inset-0 w-full h-full object-cover transition duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/50 to-transparent z-10" />
              <span className="absolute bottom-4 left-4 bg-white/90 text-primary text-[10px] font-bold px-2.5 py-1 rounded-md shadow-sm z-20 uppercase flex items-center gap-1.5">
                <span>{route.duration}</span>
                {route.price && (
                  <>
                    <span className="text-slate-300">|</span>
                    <span className="text-secondary font-bold">{route.price}</span>
                  </>
                )}
              </span>
            </div>

            <div className="p-6 space-y-4 text-left flex-grow">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold text-accent uppercase tracking-wider">
                  {route.category.replace("-", " ")}
                </span>
                {route.difficulty && (
                  <span className="text-[10px] text-slate-500 font-medium">
                    {route.difficulty}
                  </span>
                )}
              </div>

              <h2 className="font-serif text-xl font-bold text-primary group-hover:text-primary-light transition-colors leading-snug">
                {route.title}
              </h2>

              <p className="text-slate-600 text-sm leading-relaxed line-clamp-3">
                {route.shortDescription}
              </p>

              <div className="space-y-1.5 pt-2 border-t border-slate-50 mt-4">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">Inclusões Destaque:</span>
                {route.included.slice(0, 2).map((inc, i) => (
                  <span key={i} className="text-xs text-slate-600 flex items-center gap-1.5 leading-snug">
                    <CheckCircle className="h-3.5 w-3.5 text-secondary shrink-0" /> {inc}
                  </span>
                ))}
              </div>
            </div>

            <div className="px-6 pb-6 pt-2 text-left">
              <Link
                href={`/experiencias/${route.slug}`}
                className="w-full bg-white hover:bg-primary border border-slate-200 hover:border-primary text-primary hover:text-white font-bold py-2.5 px-4 rounded-xl text-xs flex items-center justify-center gap-1.5 transition-all duration-300"
              >
                Ver Detalhes do Passeio <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
