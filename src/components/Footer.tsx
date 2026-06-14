"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Compass, Mail, Phone, MapPin, Award, ShieldCheck, ArrowRight } from "lucide-react";
import { companyConfig } from "@/config/company";
import { InstagramIcon, YoutubeIcon } from "@/components/BrandIcons";

export default function Footer({ company }: { company?: any }) {
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);

  const data = company || companyConfig;

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail.trim() === "") return;
    
    // Simula envio de lead para newsletter
    // Pronto para integrar com RD Station, Mailchimp, ActiveCampaign ou banco de dados
    console.log(`Newsletter lead captured: ${newsletterEmail}`);
    setNewsletterSubscribed(true);
    setNewsletterEmail("");
  };

  return (
    <footer className="bg-primary text-white/90 pt-16 pb-12 border-t border-primary-light font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          
          {/* Coluna 1: Logo, Slogan e Selos */}
          <div className="space-y-6">
            <Link href="/" className="flex items-center gap-2 group">
              <div className="bg-white/10 text-accent p-2 rounded-xl group-hover:scale-105 transition duration-300">
                <Compass className="h-6 w-6" />
              </div>
              <div className="flex flex-col">
                <span className="font-serif font-bold text-lg leading-tight tracking-wider text-white">
                  VEM TAMBÉM
                </span>
                <span className="font-sans text-xs tracking-[0.2em] font-semibold text-accent leading-none">
                  TURISMO
                </span>
              </div>
            </Link>
            <p className="text-white/70 text-sm leading-relaxed">
              {data.slogan} Turismo de experiência autêntico e planejado sob medida no Campo das Vertentes.
            </p>
            {/* Selos de Credibilidade */}
            <div className="flex gap-4 pt-2">
              <div className="flex items-center gap-1.5 bg-white/5 border border-white/10 px-3 py-1.5 rounded-xl text-xs text-white/80">
                <ShieldCheck className="h-4 w-4 text-accent" />
                <span>Seguro Viagem</span>
              </div>
              <div className="flex items-center gap-1.5 bg-white/5 border border-white/10 px-3 py-1.5 rounded-xl text-xs text-white/80">
                <Award className="h-4 w-4 text-accent" />
                <span>Guia Cadastur</span>
              </div>
            </div>
          </div>

          {/* Coluna 2: Navegação Rápida */}
          <div>
            <h4 className="font-serif text-lg font-bold text-white mb-6 tracking-wide border-b border-white/10 pb-2">
              Explore o Site
            </h4>
            <ul className="space-y-3 text-sm font-medium">
              <li>
                <Link href="/quem-somos" className="hover:text-accent transition duration-200 block">
                  Quem Somos
                </Link>
              </li>
              <li>
                <Link href="/experiencias" className="hover:text-accent transition duration-200 block">
                  Nossas Experiências
                </Link>
              </li>
              <li>
                <Link href="/guias" className="hover:text-accent transition duration-200 block">
                  Guias Locais (SEO)
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-accent transition duration-200 block">
                  Blog & Notícias
                </Link>
              </li>
              <li>
                <Link href="/contato" className="hover:text-accent transition duration-200 block">
                  Contato e Ajuda
                </Link>
              </li>
            </ul>
          </div>

          {/* Coluna 3: Contatos e Região */}
          <div>
            <h4 className="font-serif text-lg font-bold text-white mb-6 tracking-wide border-b border-white/10 pb-2">
              Fale Conosco
            </h4>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <Phone className="h-5 w-5 text-accent mt-0.5 shrink-0" />
                <div>
                  <span className="block text-white/60 text-xs">WhatsApp / Telefone</span>
                  <a href={data.whatsappLink} target="_blank" rel="noopener noreferrer" className="hover:text-accent transition duration-200">
                    {data.phone}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="h-5 w-5 text-accent mt-0.5 shrink-0" />
                <div>
                  <span className="block text-white/60 text-xs">E-mail</span>
                  <a href={`mailto:${data.email}`} className="hover:text-accent transition duration-200">
                    {data.email}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-accent mt-0.5 shrink-0" />
                <div>
                  <span className="block text-white/60 text-xs">Área de Atuação</span>
                  <span className="text-white/80">São João del Rei, Tiradentes e Serra de São José</span>
                </div>
              </li>
            </ul>
          </div>

          {/* Coluna 4: Captura de Lead (Newsletter) */}
          <div className="space-y-6">
            <h4 className="font-serif text-lg font-bold text-white mb-6 tracking-wide border-b border-white/10 pb-2">
              Dicas de Viagem
            </h4>
            <p className="text-white/70 text-sm leading-relaxed">
              Assine nossa newsletter e receba roteiros secretos e novidades do Campo das Vertentes diretamente no seu e-mail.
            </p>
            {newsletterSubscribed ? (
              <div className="bg-white/10 border border-accent/20 px-4 py-3 rounded-xl text-center text-xs text-accent font-semibold">
                Inscrição realizada com sucesso! 🎉
              </div>
            ) : (
              <form onSubmit={handleNewsletterSubmit} className="flex gap-2">
                <input
                  type="email"
                  required
                  placeholder="Seu melhor e-mail"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  className="bg-white/5 border border-white/15 focus:border-accent rounded-xl px-3 py-2.5 text-xs text-white placeholder-white/40 focus:outline-none w-full transition"
                />
                <button
                  type="submit"
                  className="bg-accent hover:bg-accent-dark text-primary p-2.5 rounded-xl transition cursor-pointer flex items-center justify-center shrink-0"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </form>
            )}
            
            {/* Redes Sociais */}
            <div className="flex gap-4 pt-2">
              <a href={data.instagram} target="_blank" rel="noopener noreferrer" className="bg-white/5 hover:bg-white/10 hover:text-accent p-2 rounded-xl transition duration-200">
                <InstagramIcon className="h-5 w-5" />
              </a>
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="bg-white/5 hover:bg-white/10 hover:text-accent p-2 rounded-xl transition duration-200">
                <YoutubeIcon className="h-5 w-5" />
              </a>
            </div>
          </div>
          
        </div>

        <div className="border-t border-white/10 mt-16 pt-8 flex flex-col md:flex-row items-center justify-between text-xs text-white/55">
          <p>
            © {new Date().getFullYear()} {data.name}. Todos os direitos reservados.
          </p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <Link href="/termos" className="hover:text-white transition">
              Termos de Uso
            </Link>
            <Link href="/privacidade" className="hover:text-white transition">
              Políticas de Privacidade
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
