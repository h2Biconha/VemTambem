"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Calendar, Clock, ArrowRight, Compass } from "lucide-react";
import { MarkdownItem } from "@/lib/content";

type BlogItem = MarkdownItem & { instagramUrl?: string };

export default function BlogFilter({ posts }: { posts: BlogItem[] }) {
  const [activeCategory, setActiveCategory] = useState<string>("todos");

  const categories = [
    { id: "todos", name: "Todos" },
    { id: "sao-joao-del-rei", name: "São João del Rei" },
    { id: "tiradentes", name: "Tiradentes" },
    { id: "serra-de-sao-jose", name: "Serra de São José" },
    { id: "familiar", name: "Dicas para Famílias" },
    { id: "instagram", name: "Instagram" }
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
              <div className="h-52 bg-slate-100 relative overflow-hidden border-b border-slate-100 flex items-center justify-center">
                {post.image ? (
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                ) : (
                  <div className="w-full h-full bg-primary/10 flex items-center justify-center relative">
                    <div className="absolute inset-0 bg-gradient-to-t from-primary/30 to-transparent z-0" />
                    <Compass className="h-12 w-12 text-primary/30 group-hover:scale-110 group-hover:rotate-12 transition duration-300 relative z-10" />
                  </div>
                )}
                {post.category === "instagram" && (
                  <span className="absolute top-4 right-4 bg-gradient-to-tr from-yellow-500 via-red-500 to-purple-600 text-white p-2 rounded-full shadow-md z-10">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="w-4 h-4"
                    >
                      <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                    </svg>
                  </span>
                )}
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
                {post.category === "instagram" ? (
                  <a
                    href={post.instagramUrl || "https://instagram.com"}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full bg-white hover:bg-gradient-to-tr hover:from-yellow-500 hover:via-red-500 hover:to-purple-600 border border-slate-200 hover:border-transparent text-slate-700 hover:text-white font-bold py-2.5 px-4 rounded-xl text-xs flex items-center justify-center gap-1.5 transition-all duration-300 cursor-pointer"
                  >
                    Ver no Instagram <ArrowRight className="h-3.5 w-3.5" />
                  </a>
                ) : (
                  <Link
                    href={`/blog/${post.slug}`}
                    className="w-full bg-white hover:bg-primary border border-slate-200 hover:border-primary text-primary hover:text-white font-bold py-2.5 px-4 rounded-xl text-xs flex items-center justify-center gap-1.5 transition-all duration-300"
                  >
                    Ler Artigo Completo <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                )}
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
