import React from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Metadata } from "next";
import { Clock, ChevronLeft, ArrowRight, ShieldCheck, CheckCircle, HelpCircle } from "lucide-react";
import { getExperienceBySlug, getExperiences, getCompanyConfig, getCentralFaqs } from "@/lib/content";
import ExperienceGallery from "@/components/ExperienceGallery";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const resolvedParams = await params;
  const route = getExperienceBySlug(resolvedParams.slug);

  if (!route) return {};

  return {
    title: `${route.title} - Passeios em São João del Rei`,
    description: route.shortDescription,
    openGraph: {
      title: `${route.title} - Vem Também Turismo`,
      description: route.shortDescription,
      images: [
        {
          url: `https://vemtambemturismo.com.br${route.image}`,
          alt: route.title
        }
      ]
    }
  };
}

export async function generateStaticParams() {
  const experiences = getExperiences();
  return experiences.map((route) => ({
    slug: route.slug,
  }));
}

export default async function ExperienciaDetailPage({ params }: PageProps) {
  const resolvedParams = await params;
  const route = getExperienceBySlug(resolvedParams.slug);

  if (!route) {
    notFound();
  }

  const company = getCompanyConfig();
  
  // Reutiliza FAQs centrais (Requisito 16: Sistema de FAQ Global)
  const faqs = getCentralFaqs(route.faqCategory);

  // Prepara o link direto para o WhatsApp para tirar dúvidas deste roteiro
  const wppText = `Olá! Gostaria de consultar preços e datas para o passeio: "${route.title}".`;
  const wppLink = `https://wa.me/${company.whatsappNumber}?text=${encodeURIComponent(wppText)}`;

  // FAQ Schema.org JSON-LD para o roteiro
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map((f) => ({
      "@type": "Question",
      "name": f.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": f.answer
      }
    }))
  };

  // Breadcrumb Schema.org
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": "https://vemtambemturismo.com.br"
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Experiências",
        "item": "https://vemtambemturismo.com.br/experiencias"
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": route.title,
        "item": `https://vemtambemturismo.com.br/experiencias/${route.slug}`
      }
    ]
  };

  return (
    <div className="bg-beige-light min-h-screen py-12 font-sans">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Back Link */}
        <div className="text-left">
          <Link
            href="/experiencias"
            className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:text-accent transition"
          >
            <ChevronLeft className="h-4 w-4" /> Voltar para Experiências
          </Link>
        </div>

        {/* Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Lado Esquerdo: Conteúdo Principal */}
          <div className="lg:col-span-8 space-y-8 text-left">
            <div className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-100 shadow-sm space-y-6">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[10px] font-bold text-accent bg-accent/15 border border-accent/20 px-3 py-1 rounded-full uppercase tracking-wider">
                  {route.category}
                </span>
                <span className="text-[10px] font-semibold text-slate-500 bg-slate-100 px-3 py-1 rounded-full flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5 text-accent" /> {route.duration}
                </span>
                {route.difficulty && (
                  <span className="text-[10px] font-semibold text-slate-500 bg-slate-100 px-3 py-1 rounded-full">
                    Dificuldade: {route.difficulty}
                  </span>
                )}
                {route.price && (
                  <span className="text-[10px] font-bold text-slate-600 bg-slate-100 px-3 py-1 rounded-full">
                    Valor: {route.price}
                  </span>
                )}
              </div>
              
              <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-primary tracking-tight leading-tight">
                {route.title}
              </h1>

              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                {route.description}
              </p>
            </div>

            {/* Galeria de Fotos */}
            <ExperienceGallery gallery={route.gallery} />

            {/* O que está incluso */}
            <div className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-100 shadow-sm space-y-6">
              <h3 className="font-serif text-xl sm:text-2xl font-bold text-primary tracking-wide border-b border-slate-50 pb-2">
                O que está incluso na experiência?
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {route.included.map((inc, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-slate-600 text-sm leading-snug">
                    <CheckCircle className="h-5 w-5 text-secondary mt-0.5 shrink-0" />
                    <span>{inc}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Perguntas Frequentes (FAQ Centralizado Reutilizado) */}
            <div className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-100 shadow-sm space-y-6">
              <h3 className="font-serif text-xl sm:text-2xl font-bold text-primary tracking-wide border-b border-slate-50 pb-2">
                Perguntas Frequentes (FAQ Geral)
              </h3>
              <div className="space-y-4">
                {faqs.map((faq, i) => (
                  <div key={i} className="space-y-1.5">
                    <h4 className="font-serif font-bold text-base text-primary flex items-start gap-2">
                      <HelpCircle className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                      <span>{faq.question}</span>
                    </h4>
                    <p className="text-slate-600 text-sm leading-relaxed pl-7">
                      {faq.answer}
                    </p>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Lado Direito: Conversão */}
          <div className="lg:col-span-4 lg:sticky lg:top-24 space-y-6 text-left">
            <div className="bg-primary text-white p-6 sm:p-8 rounded-3xl border border-primary-light shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-20 h-20 bg-white/5 rounded-bl-[100px] z-0" />
              
              <div className="relative z-10 space-y-6">
                <span className="text-[10px] font-bold text-accent tracking-widest uppercase block">
                  🛡️ Roteiro Privativo
                </span>
                
                <h3 className="font-serif text-2xl font-bold leading-tight">
                  Agende sua Experiência
                </h3>
                
                <p className="text-white/80 text-xs sm:text-sm leading-relaxed">
                  Para garantir total personalização e atenção, atendemos em grupos exclusivos. Clique abaixo para consultar vagas e preços sob consulta.
                </p>
                
                <ul className="space-y-2.5 text-xs text-white/80 border-t border-white/10 pt-4 font-semibold">
                  <li className="flex items-center gap-2">
                    <ShieldCheck className="h-4.5 w-4.5 text-accent" /> Cancelamento flexível em caso de chuva
                  </li>
                  <li className="flex items-center gap-2">
                    <ShieldCheck className="h-4.5 w-4.5 text-accent" /> Suporte completo local (concierge)
                  </li>
                  <li className="flex items-center gap-2">
                    <ShieldCheck className="h-4.5 w-4.5 text-accent" /> Condutores certificados
                  </li>
                </ul>

                <a
                  href={wppLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-accent hover:bg-accent-dark text-primary font-bold py-3.5 px-6 rounded-xl text-xs flex items-center justify-center gap-2 transition-all shadow-md mt-6 cursor-pointer"
                >
                  Consultar Disponibilidade <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </div>

            {/* Suporte Concierge Box */}
            <div className="bg-white border border-slate-100 rounded-3xl p-6 shadow-sm space-y-4">
              <h4 className="font-serif font-bold text-primary text-base">
                Dúvidas sobre Hospedagem ou Restaurantes?
              </h4>
              <p className="text-slate-600 text-xs leading-relaxed">
                Nossos clientes contam com consultoria gratuita de indicação dos melhores pontos e dicas locais antes e durante a estadia.
              </p>
              <Link
                href="/contato"
                className="text-xs font-bold text-primary hover:text-accent flex items-center gap-1.5 transition"
              >
                Fale com nossos especialistas <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
