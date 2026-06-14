import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import { Calendar, Clock, ChevronLeft, ArrowRight, MessageSquare, Compass, Send } from "lucide-react";
import { getBlogPostBySlug, getBlogPosts, getCompanyConfig, getExperiences } from "@/lib/content";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const resolvedParams = await params;
  const post = getBlogPostBySlug(resolvedParams.slug);
  const company = getCompanyConfig();
  
  if (!post) return {};
  
  return {
    title: post.title,
    description: post.excerpt,
    keywords: post.keywords,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
      publishedTime: post.date,
      authors: [company.name],
      images: [
        {
          url: `https://vemtambemturismo.com.br${post.image}`,
          alt: post.title
        }
      ]
    }
  };
}

export async function generateStaticParams() {
  const posts = getBlogPosts();
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export default async function BlogPostPage({ params }: PageProps) {
  const resolvedParams = await params;
  const post = getBlogPostBySlug(resolvedParams.slug);

  if (!post) {
    notFound();
  }

  const company = getCompanyConfig();
  const allRoutes = getExperiences();
  const allPosts = getBlogPosts();

  // Busca o roteiro relacionado
  const relatedRoute = allRoutes.find((r) => r.slug === post.relatedRouteSlug);

  // Hub de Conteúdo (Requisito 12): Sugere artigos relacionados (mesma categoria)
  const relatedPosts = allPosts
    .filter((p) => p.category === post.category && p.slug !== post.slug)
    .slice(0, 2);

  // URLs de conversão para o WhatsApp
  const wppTextInicio = `Olá Vem Também! Estou lendo o artigo "${post.title}" e gostaria de planejar minha viagem.`;
  const wppLinkInicio = `https://wa.me/${company.whatsappNumber}?text=${encodeURIComponent(wppTextInicio)}`;

  const wppTextFim = `Olá Vem Também! Li o artigo "${post.title}" e gostaria de solicitar um Roteiro Personalizado.`;
  const wppLinkFim = `https://wa.me/${company.whatsappNumber}?text=${encodeURIComponent(wppTextFim)}`;

  // Schema.org Article
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "headline": post.title,
    "image": `https://vemtambemturismo.com.br${post.image}`,
    "datePublished": "2026-06-14",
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
    "description": post.excerpt
  };

  return (
    <article className="bg-beige-light min-h-screen py-12 font-sans">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Voltar ao Blog */}
        <div className="text-left">
          <Link
            href="/blog"
            className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:text-accent transition"
          >
            <ChevronLeft className="h-4 w-4" /> Voltar para o Blog
          </Link>
        </div>

        {/* Cabeçalho do Artigo */}
        <div className="space-y-6 text-left border-b border-slate-200/60 pb-8">
          <span className="text-[10px] font-bold text-accent bg-accent/15 border border-accent/20 px-3 py-1 rounded-full uppercase tracking-wider">
            {post.category.replace("-", " ")}
          </span>
          
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-primary tracking-tight leading-tight">
            {post.title}
          </h1>

          <div className="flex items-center gap-4 text-xs text-slate-500 font-semibold uppercase">
            <span className="flex items-center gap-1">
              <Calendar className="h-3.5 w-3.5 text-accent" /> {post.date}
            </span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <Clock className="h-3.5 w-3.5 text-accent" /> {post.readTime}
            </span>
            <span>•</span>
            <span className="text-primary">Por {company.name}</span>
          </div>
        </div>

        {/* 1. CTA DO INÍCIO */}
        <div className="bg-primary/5 border border-primary/10 rounded-2xl p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-left">
          <p className="text-xs text-slate-700 leading-relaxed max-w-xl">
            💡 <strong>Dica de Planejamento:</strong> Quer explorar a nossa região histórica e ecológica com o suporte de especialistas locais? Deixe a logística conosco!
          </p>
          <a
            href={wppLinkInicio}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-primary hover:bg-primary-light text-white text-xs font-bold py-2.5 px-4 rounded-xl flex items-center gap-1.5 transition shrink-0 cursor-pointer"
          >
            <MessageSquare className="h-3.5 w-3.5" /> Falar no WhatsApp
          </a>
        </div>

        {/* Corpo Principal */}
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-100 shadow-sm">
          <div
            className="prose prose-slate max-w-none text-slate-600 text-sm sm:text-base leading-relaxed space-y-6 text-left
              prose-headings:font-serif prose-headings:font-bold prose-headings:text-primary
              prose-h2:text-2xl prose-h2:border-b prose-h2:border-slate-100 prose-h2:pb-2 prose-h2:pt-4
              prose-h3:text-lg prose-h3:font-semibold prose-h3:pt-2
              prose-ul:list-disc prose-ul:pl-6 prose-ul:space-y-2
              prose-ol:list-decimal prose-ol:pl-6 prose-ol:space-y-2
              prose-strong:text-slate-800 prose-strong:font-semibold
              prose-em:text-slate-700"
            dangerouslySetInnerHTML={{ __html: post.contentHtml }}
          />

          {/* 2. CTA DO MEIO (Vinculado ao Roteiro) */}
          {relatedRoute && (
            <div className="my-10 bg-primary text-white p-6 sm:p-8 rounded-2xl border border-primary-light shadow-md relative overflow-hidden text-left">
              <div className="absolute top-0 right-0 w-24 h-24 bg-white/5 rounded-bl-[100px] z-0" />
              <div className="relative z-10 space-y-4">
                <span className="text-[10px] font-bold text-accent uppercase tracking-widest block">
                  Passeio Recomendado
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
                    Ver Detalhes do Roteiro <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                  <a
                    href={`https://wa.me/${company.whatsappNumber}?text=${encodeURIComponent(`Olá! Estou lendo o artigo "${post.title}" e gostaria de agendar o passeio "${relatedRoute.title}".`)}`}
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

        {/* Hub de Conteúdo (Requisito 12): Artigos Relacionados */}
        {relatedPosts.length > 0 && (
          <div className="space-y-6 text-left">
            <h3 className="font-serif text-xl sm:text-2xl font-bold text-primary tracking-wide">
              Continue Lendo (Artigos Relacionados)
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {relatedPosts.map((rPost) => (
                <Link
                  key={rPost.slug}
                  href={`/blog/${rPost.slug}`}
                  className="bg-white p-5 rounded-2xl border border-slate-100 hover:border-primary/25 transition shadow-sm hover:shadow flex flex-col justify-between"
                >
                  <div className="space-y-2">
                    <span className="text-[9px] font-bold text-accent uppercase tracking-wider block">
                      {rPost.category.replace("-", " ")}
                    </span>
                    <h4 className="font-serif font-bold text-primary text-sm leading-snug line-clamp-2">
                      {rPost.title}
                    </h4>
                  </div>
                  <span className="text-primary hover:text-accent font-bold text-xs inline-flex items-center gap-1 mt-4">
                    Ler Artigo <ArrowRight className="h-3 w-3" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* 3. CTA DO FINAL */}
        <section className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-100 shadow-sm text-left">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            <div className="md:col-span-8 space-y-3">
              <h3 className="font-serif text-xl sm:text-2xl font-bold text-primary">
                Gostou deste artigo? Planeje sua vinda!
              </h3>
              <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                Temos condutores e historiadores locais prontos para lhe acompanhar em atividades seguras, lúdicas e ricas em cultura. Solicite um orçamento personalizado sem compromisso.
              </p>
            </div>
            
            <div className="md:col-span-4">
              <a
                href={wppLinkFim}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-accent hover:bg-accent-dark text-primary font-bold py-3 px-6 rounded-xl text-xs flex items-center justify-center gap-2 transition-all shadow-md cursor-pointer"
              >
                Solicitar Roteiro <Send className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </section>

      </div>
    </article>
  );
}
