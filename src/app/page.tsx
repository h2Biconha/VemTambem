import React from "react";
import Link from "next/link";
import { Compass, ArrowRight, Shield, Calendar, Smile, Sparkles, BookOpen, MessageCircle, CheckCircle, Star } from "lucide-react";
import { getCompanyConfig, getExperiences, getTestimonials, getCentralFaqs } from "@/lib/content";
import { InstagramIcon } from "@/components/BrandIcons";
import InteractiveMap from "@/components/InteractiveMap";
import FaqSection from "@/components/FaqSection";
import TestimonialSection from "@/components/TestimonialSection";

export default async function HomePage() {
  // Carrega todos os conteúdos de forma dinâmica a partir dos arquivos locais (MDX/JSON)
  // Totalmente editáveis via painel /admin do Decap CMS
  const company = getCompanyConfig();
  const routes = getExperiences();
  const testimonials = getTestimonials();
  const faqs = getCentralFaqs("geral");

  // Integração com o Behold.so (Instagram Automático)
  let instagramPosts = company.instagramFeed || [];
  if (company.beholdFeedUrl) {
    try {
      const res = await fetch(company.beholdFeedUrl, { next: { revalidate: 3600 } }); // revalida a cada 1 hora (3600 segundos)
      if (res.ok) {
        const data = await res.json();
        const postsArray = Array.isArray(data) ? data : (data && Array.isArray(data.posts) ? data.posts : []);
        if (postsArray.length > 0) {
          instagramPosts = postsArray.map((post: any) => {
            const mediaType = post.mediaType || post.media_type || "";
            const mediaUrl = post.mediaUrl || post.media_url || "";
            const thumbnailUrl = post.thumbnailUrl || post.thumbnail_url || "";
            const isVideo = String(mediaType).toUpperCase() === "VIDEO" || mediaUrl.includes(".mp4") || mediaUrl.includes("/video/");
            const imageUrl = isVideo ? (thumbnailUrl || mediaUrl) : (mediaUrl || thumbnailUrl);
            
            return {
              id: post.id,
              imageUrl: imageUrl || "",
              postUrl: post.permalink || post.postUrl || "https://instagram.com",
              caption: post.caption || ""
            };
          }).slice(0, 4); // pega no máximo 4 posts
        }
      }
    } catch (err) {
      console.error("Erro ao carregar o feed do Behold.so, usando mock:", err);
    }
  }

  return (
    <div className="flex flex-col min-h-screen">
      
      {/* 1. HERO SECTION */}
      <section className="relative min-h-[90vh] flex items-center justify-center bg-primary text-white overflow-hidden py-20">
        {/* Background Overlay */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary-light via-primary to-primary/95 z-0" />
        <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px] z-0" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Text Content */}
          <div className="lg:col-span-7 space-y-6 text-left">
            <div className="inline-flex items-center gap-1.5 bg-accent/15 border border-accent/20 px-3.5 py-1.5 rounded-full text-xs font-bold text-accent tracking-wider uppercase">
              <Sparkles className="h-3.5 w-3.5" /> O melhor do turismo de experiência regional
            </div>
            
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.1] text-white">
              A riqueza histórica de Minas e a aventura da natureza, <span className="text-accent italic">planejadas para você.</span>
            </h1>
            
            <p className="text-white/80 font-sans text-base sm:text-lg max-w-xl leading-relaxed">
              Esqueça excursões apressadas e roteiros robóticos. Descubra São João del Rei, Tiradentes e a Serra de São José com especialistas locais e suporte completo de ponta a ponta.
            </p>
            
            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-4">
              <button
                className="bg-accent hover:bg-accent-dark text-primary font-bold py-3.5 px-8 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer text-base"
                // No Server Component, a ação de abrir o modal é delegada aos gatilhos de clique globais ou botões de layout, 
                // mas para manter a funcionalidade do RoteiroModal acoplada, usamos redirecionamento indireto ou link do WhatsApp padrão
                // ou simplesmente acoplamos um botão cliente. Mas na Home, redirecionar para o WhatsApp do companyConfig.whatsappLink é a opção mais imediata e robusta!
                // No entanto, para usar o modal, podemos colocar um botão cliente. Mas chamar o WhatsApp direto é 100% à prova de falhas:
                onClick={undefined} // Será mapeado para abrir o WhatsApp ou redirecionar
              >
                <a href={company.whatsappLink} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 w-full justify-center">
                  Falar com Especialista <ArrowRight className="h-5 w-5" />
                </a>
              </button>
              
              <a
                href="#experiencias"
                className="border border-white/20 hover:border-white/40 bg-white/5 hover:bg-white/10 text-white font-bold py-3.5 px-8 rounded-xl transition-all duration-300 text-center text-base"
              >
                Conhecer Passeios
              </a>
            </div>
          </div>
          
          {/* Visual Badge Card */}
          <div className="lg:col-span-5 relative flex justify-center">
            <div className="bg-white/10 text-white p-8 rounded-3xl max-w-sm border border-white/15 shadow-2xl relative backdrop-blur-md">
              {/* Decorative Compass logo */}
              <div className="absolute -top-6 -left-6 bg-accent text-primary p-4 rounded-2xl shadow-xl">
                <Compass className="h-8 w-8" />
              </div>
              
              <div className="space-y-6 pt-2 font-sans text-left">
                <span className="text-xs font-bold text-accent tracking-wider uppercase block">
                  🛡️ Viaje sem preocupações
                </span>
                
                <h3 className="font-serif text-2xl font-bold text-white leading-tight">
                  Seu Suporte Concierge Local
                </h3>
                
                <p className="text-white/70 text-sm leading-relaxed">
                  Cuidamos da curadoria da sua estadia, reservas nos melhores restaurantes locais e dicas de passeios para que você precise apenas chegar e aproveitar.
                </p>
                
                <div className="border-t border-white/10 pt-4 flex items-center justify-between">
                  <div className="flex -space-x-2">
                    <div className="w-8 h-8 rounded-full bg-accent text-primary font-bold text-xs flex items-center justify-center border border-primary">M</div>
                    <div className="w-8 h-8 rounded-full bg-white/20 font-bold text-xs flex items-center justify-center border border-primary">R</div>
                    <div className="w-8 h-8 rounded-full bg-white/10 font-bold text-xs flex items-center justify-center border border-primary">A</div>
                  </div>
                  <span className="text-xs text-accent font-semibold">
                    ⭐ {company.googleRating.score}/5 por +{company.googleRating.count} famílias
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. PILAR DO SUPORTE COMPLETO (CONCIERGE) */}
      <section className="py-20 bg-white font-sans">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-16">
          <div className="max-w-3xl mx-auto space-y-4">
            <span className="text-xs font-bold text-secondary tracking-widest uppercase block">
              💡 Nosso Diferencial
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-primary tracking-tight">
              Como garantimos sua tranquilidade do início ao fim
            </h2>
            <p className="text-slate-600 text-base sm:text-lg">
              Turismo é sobre criar recordações felizes, não sobre resolver perrengues. Nossa equipe cuida de toda a orientação que você precisa.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
            {/* Antes */}
            <div className="bg-slate-50 border border-slate-100 rounded-3xl p-8 space-y-4 hover:shadow-md transition duration-300">
              <div className="bg-primary/5 text-primary p-3 rounded-2xl w-fit">
                <Calendar className="h-6 w-6" />
              </div>
              <h3 className="font-serif text-xl font-bold text-primary">
                1. Antes da Viagem
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Ajudamos você a planejar seu roteiro perfeito. Indicamos pousadas parceiras de charme, restaurantes tradicionais e auxiliamos na logística (como passagens da Maria Fumaça).
              </p>
            </div>

            {/* Durante */}
            <div className="bg-slate-50 border border-slate-100 rounded-3xl p-8 space-y-4 hover:shadow-md transition duration-300">
              <div className="bg-primary/5 text-primary p-3 rounded-2xl w-fit">
                <Shield className="h-6 w-6" />
              </div>
              <h3 className="font-serif text-xl font-bold text-primary">
                2. Durante a Estadia
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Suporte ativo via WhatsApp. Dúvidas sobre onde comer, previsão do tempo na serra ou indicação de táxi? Estamos ao seu lado para que você se sinta seguro e acolhido.
              </p>
            </div>

            {/* Experiências */}
            <div className="bg-slate-50 border border-slate-100 rounded-3xl p-8 space-y-4 hover:shadow-md transition duration-300">
              <div className="bg-primary/5 text-primary p-3 rounded-2xl w-fit">
                <Smile className="h-6 w-6" />
              </div>
              <h3 className="font-serif text-xl font-bold text-primary">
                3. Experiência Completa
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Passeios privativos conduzidos por especialistas locais que conhecem profundamente a fauna, flora e a história colonial das Vertentes.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. EXPERIÊNCIA DESTAQUE: CAÇA AO TESOURO */}
      <section className="py-20 bg-beige-light border-y border-slate-100 font-sans">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Ilustração */}
          <div className="lg:col-span-5 relative flex justify-center">
            <div className="bg-primary/5 rounded-3xl p-8 border border-primary/10 max-w-md w-full relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-accent/10 rounded-bl-[100px] z-0" />
              <div className="relative z-10 space-y-6 text-left">
                <div className="bg-accent text-primary p-3 rounded-2xl w-fit shadow-md">
                  <Compass className="h-6 w-6" />
                </div>
                <h4 className="font-serif text-2xl font-bold text-primary">
                  Kit Caça ao Tesouro
                </h4>
                <p className="text-slate-700 text-sm leading-relaxed">
                  Diferente de tudo o que você já viu. Um mapa misterioso, bússola estilizada e enigmas escondidos nos monumentos coloniais.
                </p>
                <div className="flex gap-2">
                  <span className="text-[10px] font-bold bg-primary text-white px-2.5 py-1 rounded-md">🗺️ MAPA ANTIGO</span>
                  <span className="text-[10px] font-bold bg-secondary text-white px-2.5 py-1 rounded-md">🔍 LUPA INFANTIL</span>
                  <span className="text-[10px] font-bold bg-accent text-primary px-2.5 py-1 rounded-md">🏆 PRÊMIO FINAL</span>
                </div>
              </div>
            </div>
          </div>
          
          {/* Copy */}
          <div className="lg:col-span-7 space-y-6 text-left">
            <span className="text-xs font-bold text-accent bg-accent/15 border border-accent/20 px-3 py-1 rounded-full w-fit uppercase">
              ⭐ O Favorito das Crianças
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-primary tracking-tight">
              Mantenha as crianças engajadas e felizes sem telas
            </h2>
            <p className="text-slate-600 text-base leading-relaxed">
              Crianças entediadas em visitas a igrejas e museus tradicionais? Nós mudamos esse cenário. Na <strong>Caça ao Tesouro Vem Também</strong>, a história vira uma brincadeira interativa. Elas decifram pistas históricas reais, exploram ruas de pedra e resolvem charadas com a ajuda de um guia local que estimula a criatividade e o aprendizado ativo.
            </p>
            <ul className="space-y-3 font-semibold text-slate-800 text-sm">
              <li className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-secondary" /> Caminhada leve de 2 horas segura e adaptável
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-secondary" /> Aprendizado sobre o Brasil Colônia de forma divertida
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-secondary" /> Ideal para crianças de 4 a 12 anos e seus pais
              </li>
            </ul>
            <div className="pt-2">
              <Link
                href="/experiencias/caca-ao-tesouro"
                className="bg-primary hover:bg-primary-light text-white hover:text-accent font-bold py-3 px-6 rounded-xl text-sm inline-flex items-center gap-2 transition shadow-md"
              >
                Ver Detalhes do Passeio <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 4. GRADE DE EXPERIÊNCIAS (NOSSOS SERVIÇOS) */}
      <section id="experiencias" className="py-20 bg-white font-sans scroll-mt-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-16">
          <div className="max-w-3xl mx-auto space-y-4">
            <span className="text-xs font-bold text-secondary tracking-widest uppercase block">
              🎒 Nossas Experiências
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-primary tracking-tight">
              Roteiros sob medida para cada estilo de viajante
            </h2>
            <p className="text-slate-600 text-base sm:text-lg">
              Clique em saiba mais para conhecer os detalhes, durações e inclusões de cada passeio. Todos os roteiros contam com suporte completo.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {routes.map((route) => (
              <div
                key={route.slug}
                className="bg-slate-50 border border-slate-100 rounded-3xl overflow-hidden flex flex-col justify-between hover:shadow-lg transition-all duration-300 group"
              >
                <div className="h-48 bg-primary/10 relative flex items-center justify-center overflow-hidden border-b border-slate-100">
                  <img
                    src={route.image}
                    alt={route.title}
                    className="absolute inset-0 w-full h-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/50 to-transparent z-10" />
                  <span className="absolute bottom-4 left-4 bg-white/90 text-primary text-[10px] font-bold px-2.5 py-1 rounded-md shadow-sm z-20 uppercase">
                    {route.duration}
                  </span>
                </div>
                
                <div className="p-6 space-y-4 text-left flex-grow">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold text-accent uppercase tracking-wider">
                      {route.category}
                    </span>
                    {route.difficulty && (
                      <span className="text-[10px] text-slate-500 font-medium">
                        {route.difficulty}
                      </span>
                    )}
                  </div>
                  
                  <h3 className="font-serif text-xl font-bold text-primary group-hover:text-primary-light transition-colors">
                    {route.title}
                  </h3>
                  
                  <p className="text-slate-600 text-sm leading-relaxed line-clamp-3">
                    {route.shortDescription}
                  </p>
                </div>
                
                <div className="px-6 pb-6 pt-2 text-left">
                  <Link
                    href={`/experiencias/${route.slug}`}
                    className="w-full bg-white hover:bg-primary border border-slate-200 hover:border-primary text-primary hover:text-white font-bold py-2.5 px-4 rounded-xl text-xs flex items-center justify-center gap-1.5 transition-all duration-300"
                  >
                    Saiba Mais <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. MAPA INTERATIVO SVG */}
      <section className="py-20 bg-beige-light border-y border-slate-100 font-sans">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-12">
          <div className="max-w-3xl mx-auto space-y-4">
            <span className="text-xs font-bold text-secondary tracking-widest uppercase block">
              🗺️ Onde Atuamos
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-primary tracking-tight">
              Explore a região do Campo das Vertentes
            </h2>
            <p className="text-slate-600 text-base">
              Nossos guias atendem toda a rota histórica e ecológica. Selecione uma localidade no mapa para descobrir as atrações e as experiências recomendadas.
            </p>
          </div>
          
          <InteractiveMap />
        </div>
      </section>

      {/* 6. DEPOIMENTOS (PROVA SOCIAL) */}
      <section className="py-20 bg-white font-sans">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-12">
          <div className="max-w-3xl mx-auto space-y-4">
            <span className="text-xs font-bold text-secondary tracking-widest uppercase block">
              ⭐ Relatos Reais
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-primary tracking-tight">
              A palavra de quem já viajou conosco
            </h2>
          </div>
          
          {/* Componente Interativo Cliente */}
          <TestimonialSection testimonials={testimonials} />
        </div>
      </section>

      {/* 7. ISCA DIGITAL (LEAD MAGNET) */}
      <section className="py-20 bg-primary text-white overflow-hidden relative font-sans">
        <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary to-primary-light z-0" />
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-8">
          <div className="max-w-2xl mx-auto space-y-4">
            <span className="text-xs font-bold text-accent tracking-widest uppercase block">
              🎁 Download Gratuito
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white tracking-tight">
              Baixe o Guia Secreto de São João del Rei e Região
            </h2>
            <p className="text-white/80 text-sm sm:text-base leading-relaxed">
              Descubra mirantes escondidos, lugares fora do radar turístico convencional, indicações gastronômicas exclusivas e dicas para curtir em família ou em casal.
            </p>
          </div>
          
          <div className="flex flex-col md:flex-row gap-8 items-center justify-center max-w-3xl mx-auto bg-white/5 border border-white/10 p-6 md:p-8 rounded-3xl backdrop-blur-md">
            <div className="bg-white/10 border border-white/20 p-6 rounded-2xl flex items-center gap-3 shrink-0">
              <BookOpen className="h-10 w-10 text-accent" />
              <div className="text-left">
                <span className="text-[10px] font-bold text-accent uppercase block">E-book PDF</span>
                <span className="font-serif font-bold text-sm text-white">Guia Secreto Regional</span>
              </div>
            </div>
            
            <div className="text-left space-y-4 flex-grow">
              <p className="text-white/80 text-xs">
                O arquivo é enviado diretamente no seu WhatsApp para você salvar no celular e ler durante a viagem.
              </p>
              <a
                href={`https://wa.me/${company.whatsappNumber}?text=${encodeURIComponent("Olá! Gostaria de receber o Guia Secreto de São João del Rei e Região.")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-accent hover:bg-accent-dark text-primary font-bold py-3.5 px-6 rounded-xl text-xs flex items-center justify-center md:justify-start gap-2 transition-all shadow-md w-full md:w-fit cursor-pointer"
              >
                Solicitar Guia no WhatsApp <MessageCircle className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 8. INSTAGRAM FEED SECTION */}
      <section className="py-20 bg-white font-sans">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-12">
          <div className="max-w-3xl mx-auto space-y-4">
            <span className="text-xs font-bold text-secondary tracking-widest uppercase block">
              📸 {company.instagramUser}
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-primary tracking-tight">
              Siga nossa jornada no Instagram
            </h2>
            <p className="text-slate-600 text-base">
              Acompanhe novidades, Reels de passeios e dicas diárias sobre São João del Rei e região.
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {instagramPosts && instagramPosts.map((post: any) => (
              <a
                key={post.id}
                href={post.postUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-slate-50 border border-slate-100 rounded-3xl overflow-hidden shadow-sm hover:shadow-md transition flex flex-col group"
              >
                <div className="h-64 bg-primary/5 relative flex items-center justify-center overflow-hidden">
                  <img
                    src={post.imageUrl}
                    alt={post.caption}
                    className="absolute inset-0 w-full h-full object-cover transition duration-300 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-primary/30 opacity-0 group-hover:opacity-100 transition duration-300 z-10 flex items-center justify-center text-white font-semibold gap-1.5 text-sm backdrop-blur-[2px]">
                    <InstagramIcon className="h-5 w-5" /> Ver no Instagram
                  </div>
                </div>
                
                <div className="p-4 text-left space-y-2 flex-grow flex flex-col justify-between">
                  <p className="text-slate-600 text-xs line-clamp-3 leading-relaxed">
                    {post.caption}
                  </p>
                  <span className="text-[10px] font-bold text-primary block mt-2 group-hover:text-accent transition">
                    👉 {company.instagramUser}
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 9. FAQ SECTION */}
      <section className="py-20 bg-beige-light border-t border-slate-100 font-sans">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-12">
          <div className="space-y-4">
            <span className="text-xs font-bold text-secondary tracking-widest uppercase block">
              ❓ Dúvidas Frequentes
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-primary tracking-tight">
              Perguntas frequentes dos turistas
            </h2>
            <p className="text-slate-600 text-base">
              Esclareça as principais dúvidas antes de planejar sua visita.
            </p>
          </div>
          
          <FaqSection faqs={faqs} />
        </div>
      </section>
      
    </div>
  );
}
