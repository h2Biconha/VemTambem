import React from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Metadata } from "next";
import { Calendar, Clock, ChevronLeft, ArrowRight, MessageSquare, Send } from "lucide-react";
import { getGuideBySlug, getGuides, getCompanyConfig, getExperiences } from "@/lib/content";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const resolvedParams = await params;
  const guide = getGuideBySlug(resolvedParams.slug);
  
  if (!guide) return {};
  
  return {
    title: guide.title,
    description: guide.excerpt,
    keywords: guide.keywords,
    openGraph: {
      title: guide.title,
      description: guide.excerpt,
      type: "article",
      images: [
        {
          url: `https://vemtambemturismo.com.br${guide.image}`,
          alt: guide.title
        }
      ]
    }
  };
}

export async function generateStaticParams() {
  const guides = getGuides();
  return guides.map((guide) => ({
    slug: guide.slug,
  }));
}

export default async function GuiaDetailPage({ params }: PageProps) {
  const resolvedParams = await params;
  const guide = getGuideBySlug(resolvedParams.slug);

  if (!guide) {
    notFound();
  }

  const company = getCompanyConfig();
  const allRoutes = getExperiences();

  // Busca passeio relacionado
  const relatedRoute = allRoutes.find((r) => r.slug === guide.relatedRouteSlug);

  // Mensagens WhatsApp
  const wppTextInicio = `Olá Vem Também! Estou lendo o Guia Regional "${guide.title}" e gostaria de planejar minha viagem.`;
  const wppLinkInicio = `https://wa.me/${company.whatsappNumber}?text=${encodeURIComponent(wppTextInicio)}`;

  const wppTextFim = `Olá Vem Também! Li o Guia Regional "${guide.title}" e gostaria de solicitar uma proposta de Roteiro Personalizado.`;
  const wppLinkFim = `https://wa.me/${company.whatsappNumber}?text=${encodeURIComponent(wppTextFim)}`;

  // Schema.org Article JSON-LD
  const guideSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": guide.title,
    "image": `https://vemtambemturismo.com.br${guide.image}`,
    "author": {
      "@type": "Organization",
      "name": company.name,
      "url": "https://vemtambemturismo.com.br"
    },
    "publisher": {
      "@type": "Organization",
      "name": company.name,
      "logo": {
        "@type": "ImageObject",
        "url": "https://vemtambemturismo.com.br/logo.png"
      }
    },
    "description": guide.excerpt
  };

  return (
    <article className="bg-beige-light min-h-screen py-12 font-sans">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(guideSchema) }}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Voltar */}
        <div className="text-left">
          <Link
            href="/guias"
            className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:text-accent transition"
          >
            <ChevronLeft className="h-4 w-4" /> Voltar para Guias Locais
          </Link>
        </div>

        {/* Cabeçalho */}
        <div className="space-y-6 text-left border-b border-slate-200/60 pb-8">
          <span className="text-[10px] font-bold text-accent bg-accent/15 border border-accent/20 px-3 py-1 rounded-full uppercase tracking-wider">
            Guia de Destino
          </span>
          
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-primary tracking-tight leading-tight">
            {guide.title}
          </h1>

          <div className="flex items-center gap-4 text-xs text-slate-500 font-semibold uppercase">
            <span className="flex items-center gap-1">
              <Calendar className="h-3.5 w-3.5 text-accent" /> Atualizado em 2026
            </span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <Clock className="h-3.5 w-3.5 text-accent" /> {guide.readTime}
            </span>
          </div>
        </div>

        {/* CTA do Início */}
        <div className="bg-primary/5 border border-primary/10 rounded-2xl p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-left">
          <p className="text-xs text-slate-700 leading-relaxed max-w-xl">
            📌 <strong>Ajuda Local Gratuita:</strong> Tem dúvidas sobre hotéis ou pontos turísticos deste guia? Nossa equipe oferece suporte local completo de planejamento.
          </p>
          <a
            href={wppLinkInicio}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-primary hover:bg-primary-light text-white text-xs font-bold py-2.5 px-4 rounded-xl flex items-center gap-1.5 transition shrink-0 cursor-pointer"
          >
            <MessageSquare className="h-3.5 w-3.5" /> Tirar Dúvidas no WhatsApp
          </a>
        </div>

        {/* Conteúdo Principal */}
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-100 shadow-sm">
          <div
            className="prose prose-slate max-w-none text-slate-600 text-sm sm:text-base leading-relaxed space-y-6 text-left
              prose-headings:font-serif prose-headings:font-bold prose-headings:text-primary
              prose-h2:text-2xl prose-h2:border-b prose-h2:border-slate-100 prose-h2:pb-2 prose-h2:pt-4
              prose-h3:text-lg prose-h3:font-semibold prose-h3:pt-2
              prose-ul:list-disc prose-ul:pl-6 prose-ul:space-y-2
              prose-strong:text-slate-800 prose-strong:font-semibold"
            dangerouslySetInnerHTML={{ __html: guide.contentHtml }}
          />

          {/* CTA do Meio (Vinculado a um Roteiro) */}
          {relatedRoute && (
            <div className="my-10 bg-primary text-white p-6 sm:p-8 rounded-2xl border border-primary-light shadow-md relative overflow-hidden text-left">
              <div className="absolute top-0 right-0 w-24 h-24 bg-white/5 rounded-bl-[100px] z-0" />
              <div className="relative z-10 space-y-4">
                <span className="text-[10px] font-bold text-accent uppercase tracking-widest block">
                  Experiência Recomendada para este Destino
                </span>
                <h3 className="font-serif text-xl sm:text-2xl font-bold text-white">
                  {relatedRoute.title}
                </h3>
                <p className="text-white/80 text-xs sm:text-sm leading-relaxed max-w-2xl">
                  {relatedRoute.shortDescription}
                </p>
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
                  <Link
                    href={`/experiencias/${relatedRoute.slug}`}
                    className="bg-accent hover:bg-accent-dark text-primary font-bold py-2.5 px-5 rounded-xl text-xs flex items-center justify-center gap-1.5 transition shadow-sm"
                  >
                    Conhecer Experiência <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                  <a
                    href={`https://wa.me/${company.whatsappNumber}?text=${encodeURIComponent(`Olá Vem Também! Estou lendo o Guia "${guide.title}" e gostaria de planejar o passeio "${relatedRoute.title}".`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-white/10 hover:bg-white/15 border border-white/25 text-white font-bold py-2.5 px-5 rounded-xl text-xs flex items-center justify-center gap-1.5 transition"
                  >
                    <MessageSquare className="h-3.5 w-3.5" /> Consultar no WhatsApp
                  </a>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* CTA do Final */}
        <section className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-100 shadow-sm text-left">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            <div className="md:col-span-8 space-y-3">
              <h3 className="font-serif text-xl sm:text-2xl font-bold text-primary">
                Deseja um Roteiro Sob Medida na Região?
              </h3>
              <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                Nossos guias planejam a logística, recomendam hotéis, reservam restaurantes e organizam passeios privativos para você simplesmente chegar e aproveitar.
              </p>
            </div>
            
            <div className="md:col-span-4">
              <a
                href={wppLinkFim}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-accent hover:bg-accent-dark text-primary font-bold py-3 px-6 rounded-xl text-xs flex items-center justify-center gap-2 transition-all shadow-md cursor-pointer"
              >
                Falar com Especialista <Send className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </section>

      </div>
    </article>
  );
}
