"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Calendar, Clock, ArrowRight, Compass } from "lucide-react";
import { MarkdownItem } from "@/lib/content";

export default function BlogFilter({ posts }: { posts: MarkdownItem[] }) {
  const [activeCategory, setActiveCategory] = useState<string>("todos");

  const categories = [
    { id: "todos", name: "Todos" },
    { id: "sao-joao-del-rei", name: "São João del Rei" },
    { id: "tiradentes", name: "Tiradentes" },
    { id: "serra-de-sao-jose", name: "Serra de São José" },
    { id: "familiar", name: "Dicas para Famílias" }
  ];

  const filteredPosts = activeCategory === "todos"
    ? posts
    : posts.filter(post => post.category === activeCategory);

  return (
    <div className="space-y-12">
      {/* Categoria Filters */}
      <div className="flex flex-wrap justify-center gap-2 border-b border-slate-200/60 pb-6">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setActiveCategory(cat.id)}
            className={`px-5 py-2.5 rounded-xl text-xs font-semibold cursor-pointer transition ${
              activeCategory === cat.id
                ? "bg-primary text-white shadow-sm"
                : "bg-white text-slate-600 hover:bg-slate-50 border border-slate-200/60"
            }`}
          >
            {cat.name}
          </button>
        ))}
      </div>

      {/* Grid de Artigos */}
      {filteredPosts.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPosts.map((post) => (
            <article
              key={post.slug}
              className="bg-white border border-slate-100 rounded-3xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between group"
            >
              <div className="h-52 bg-primary/10 relative flex items-center justify-center overflow-hidden border-b border-slate-100">
                <div className="absolute inset-0 bg-gradient-to-t from-primary/30 to-transparent z-0" />
                <Compass className="h-12 w-12 text-primary/30 group-hover:scale-110 group-hover:rotate-12 transition duration-300 relative z-10" />
              </div>

              <div className="p-6 space-y-4 flex-grow text-left">
                <div className="flex items-center gap-3 text-[10px] text-slate-500 font-semibold uppercase">
                  <span className="flex items-center gap-1">
                    <Calendar className="h-3 w-3" /> {post.date}
                  </span>
                  <span>•</span>
                  <span className="flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" /> {post.readTime}
                  </span>
                </div>

                <h2 className="font-serif text-xl font-bold text-primary group-hover:text-primary-light transition-colors line-clamp-2 leading-snug">
                  {post.title}
                </h2>

                <p className="text-slate-600 text-sm leading-relaxed line-clamp-3">
                  {post.excerpt}
                </p>
              </div>

              <div className="px-6 pb-6 pt-2 text-left">
                <Link
                  href={`/blog/${post.slug}`}
                  className="w-full bg-white hover:bg-primary border border-slate-200 hover:border-primary text-primary hover:text-white font-bold py-2.5 px-4 rounded-xl text-xs flex items-center justify-center gap-1.5 transition-all duration-300"
                >
                  Ler Artigo Completo <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="text-center py-16 bg-white rounded-3xl border border-slate-100">
          <p className="text-slate-500 font-medium">Nenhum artigo encontrado nesta categoria.</p>
        </div>
      )}
    </div>
  );
}
