"use client";

import React, { useState } from "react";
import { Star } from "lucide-react";

interface Testimonial {
  name: string;
  type: string;
  rating: number;
  comment: string;
  date: string;
  avatarLetter: string;
}

export default function TestimonialSection({ testimonials }: { testimonials: Testimonial[] }) {
  const [activeType, setActiveType] = useState<string>("todos");

  const filteredTestimonials = activeType === "todos"
    ? testimonials
    : testimonials.filter(t => t.type === activeType);

  return (
    <div className="space-y-8">
      {/* Filtros */}
      <div className="flex flex-wrap justify-center gap-2">
        {[
          { id: "todos", label: "Todas" },
          { id: "familia", label: "Famílias" },
          { id: "casal", label: "Casais" },
          { id: "cultural", label: "Histórico & Cultural" }
        ].map(filter => (
          <button
            key={filter.id}
            onClick={() => setActiveType(filter.id)}
            className={`px-4 py-2 rounded-xl text-xs font-semibold cursor-pointer transition ${
              activeType === filter.id
                ? "bg-primary text-white shadow-sm"
                : "bg-slate-100 text-slate-600 hover:bg-slate-200"
            }`}
          >
            {filter.label}
          </button>
        ))}
      </div>

      {/* Grade de Depoimentos */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 text-left">
        {filteredTestimonials.map((t, idx) => (
          <div
            key={idx}
            className="bg-slate-50 border border-slate-100 rounded-3xl p-6 flex flex-col justify-between space-y-6 hover:shadow-md transition"
          >
            <div className="space-y-4">
              <div className="flex gap-1 text-accent">
                {[...Array(t.rating)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-accent stroke-accent" />
                ))}
              </div>
              
              <p className="text-slate-600 text-sm leading-relaxed italic">
                "{t.comment}"
              </p>
            </div>
            
            <div className="flex items-center gap-3 border-t border-slate-200/60 pt-4">
              <div className="w-10 h-10 rounded-full bg-primary text-accent font-bold flex items-center justify-center shrink-0">
                {t.avatarLetter}
              </div>
              <div>
                <h4 className="font-bold text-primary text-sm">{t.name}</h4>
                <span className="text-[10px] text-slate-500 block">
                  {t.date} • {t.type === "familia" ? "Família" : t.type === "casal" ? "Casal" : "Cultural"}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
