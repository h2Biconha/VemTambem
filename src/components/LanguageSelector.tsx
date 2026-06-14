"use client";

import React, { useState, useEffect, useRef } from "react";

interface Language {
  code: string;
  name: string;
  flag: string;
}

const languages: Language[] = [
  { code: "pt", name: "Português", flag: "🇧🇷" },
  { code: "en", name: "English", flag: "🇺🇸" },
  { code: "es", name: "Español", flag: "🇪🇸" },
  { code: "fr", name: "Français", flag: "🇫🇷" },
];

export default function LanguageSelector() {
  const [activeLang, setActiveLang] = useState<string>("pt");
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Helper para obter o idioma atual a partir dos cookies do navegador
  const getActiveLanguageFromCookie = (): string => {
    if (typeof window === "undefined") return "pt";
    const cookies = document.cookie.split(";");
    for (let i = 0; i < cookies.length; i++) {
      const cookie = cookies[i].trim();
      if (cookie.startsWith("googtrans=")) {
        const value = cookie.substring("googtrans=".length);
        const parts = value.split("/");
        const lang = parts[parts.length - 1];
        if (lang && ["en", "es", "fr", "pt"].includes(lang)) {
          return lang;
        }
      }
    }
    return "pt";
  };

  useEffect(() => {
    setActiveLang(getActiveLanguageFromCookie());

    // Fechar dropdown ao clicar fora
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLanguageChange = (langCode: string) => {
    if (typeof window === "undefined") return;

    const date = new Date();
    date.setTime(date.getTime() + 30 * 24 * 60 * 60 * 1000); // Expira em 30 dias
    const expires = "; expires=" + date.toUTCString();

    if (langCode === "pt") {
      // Limpa os cookies para retornar ao português original
      document.cookie = "googtrans=; path=/; expires=Thu, 01 Jan 1970 00:00:00 UTC;";
      document.cookie = `googtrans=; path=/; expires=Thu, 01 Jan 1970 00:00:00 UTC; domain=${window.location.hostname};`;
      document.cookie = `googtrans=; path=/; expires=Thu, 01 Jan 1970 00:00:00 UTC; domain=.${window.location.hostname.replace(/^www\./, "")};`;
    } else {
      // Define o cookie para tradução
      const cookieVal = `/pt/${langCode}`;
      document.cookie = `googtrans=${cookieVal}; path=/;${expires}`;
      document.cookie = `googtrans=${cookieVal}; path=/; domain=${window.location.hostname};${expires}`;
      document.cookie = `googtrans=${cookieVal}; path=/; domain=.${window.location.hostname.replace(/^www\./, "")};${expires}`;
    }

    setActiveLang(langCode);
    setIsOpen(false);
    
    // Recarrega a página para aplicar a tradução do Google Translate
    window.location.reload();
  };

  const currentLanguage = languages.find((l) => l.code === activeLang) || languages[0];

  return (
    <div className="relative font-sans text-sm" ref={dropdownRef}>
      {/* Botão de Idioma Ativo */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/40 hover:bg-white/80 border border-slate-200/50 hover:border-slate-300/60 shadow-sm transition-all duration-300 cursor-pointer font-medium text-slate-800"
        title="Selecione o Idioma"
      >
        <span className="text-base leading-none">{currentLanguage.flag}</span>
        <span className="uppercase tracking-wide font-semibold text-xs text-slate-700">
          {currentLanguage.code}
        </span>
        <svg
          className={`h-3 w-3 text-slate-500 transition-transform duration-300 ${
            isOpen ? "rotate-180" : ""
          }`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {/* Dropdown Menu */}
      {isOpen && (
        <div className="absolute right-0 mt-2 w-40 rounded-2xl bg-white border border-slate-100 shadow-xl py-1.5 z-50 animate-fade-in-up">
          {languages.map((lang) => {
            const isActive = lang.code === activeLang;
            return (
              <button
                key={lang.code}
                onClick={() => handleLanguageChange(lang.code)}
                className={`w-full flex items-center gap-3 px-4 py-2 text-left hover:bg-slate-50 transition-colors duration-250 cursor-pointer ${
                  isActive ? "text-primary font-semibold bg-slate-50/50" : "text-slate-600"
                }`}
              >
                <span className="text-lg leading-none">{lang.flag}</span>
                <span className="text-sm font-medium">{lang.name}</span>
                {isActive && (
                  <svg
                    className="ml-auto h-4 w-4 text-primary"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
