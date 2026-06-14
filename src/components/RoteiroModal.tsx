"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Send, Calendar, Users, MapPin, Smile, HelpCircle } from "lucide-react";
import { useModal } from "@/context/ModalContext";
import { companyConfig } from "@/config/company";

export default function RoteiroModal() {
  const { isRoteiroModalOpen, closeRoteiroModal } = useModal();
  const [formData, setFormData] = useState({
    nome: "",
    origem: "",
    data: "",
    pessoas: "2",
    criancas: "nao",
    tipo: "Completo (Histórico + Ecoturismo + Lazer)",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Formata o texto para o WhatsApp
    const message = `Olá Vem Também! Solicito Roteiro Personalizado:
- Nome: ${formData.nome}
- Origem: ${formData.origem}
- Data de Viagem: ${formData.data}
- N° de Pessoas: ${formData.pessoas}
- Crianças no Grupo: ${formData.criancas === "sim" ? "Sim" : "Não"}
- Experiência Desejada: ${formData.tipo}`;

    const encodedText = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${companyConfig.whatsappNumber}?text=${encodedText}`;

    // Abre o WhatsApp em uma nova aba
    window.open(whatsappUrl, "_blank");
    closeRoteiroModal();
  };

  return (
    <AnimatePresence>
      {isRoteiroModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeRoteiroModal}
            className="fixed inset-0 bg-primary/40 backdrop-blur-sm"
          />

          {/* Modal Content */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: "spring", duration: 0.4 }}
            className="relative w-full max-w-lg overflow-hidden rounded-3xl bg-white shadow-2xl z-10 border border-slate-100"
          >
            {/* Header com tom dourado barroco */}
            <div className="bg-primary px-6 py-5 text-white relative">
              <h3 className="font-serif text-2xl font-bold tracking-wide">
                Solicitar Roteiro Personalizado
              </h3>
              <p className="text-white/80 text-sm mt-1 font-sans">
                Em poucos segundos, inicie o planejamento de sua viagem sem preocupações.
              </p>
              <button
                onClick={closeRoteiroModal}
                className="absolute top-5 right-5 text-white/80 hover:text-white hover:bg-white/10 p-1.5 rounded-full transition-all"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="p-6 space-y-4 max-h-[80vh] overflow-y-auto font-sans">
              {/* Nome */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1 flex items-center gap-1.5">
                  <Smile className="h-4 w-4 text-accent" /> Seu Nome
                </label>
                <input
                  type="text"
                  name="nome"
                  required
                  placeholder="Ex: Ana Silva"
                  value={formData.nome}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition"
                />
              </div>

              {/* Cidade de Origem */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1 flex items-center gap-1.5">
                  <MapPin className="h-4 w-4 text-accent" /> Cidade de Origem
                </label>
                <input
                  type="text"
                  name="origem"
                  required
                  placeholder="Ex: São Paulo - SP"
                  value={formData.origem}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition"
                />
              </div>

              {/* Data da Viagem e Pessoas (Lado a Lado) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1 flex items-center gap-1.5">
                    <Calendar className="h-4 w-4 text-accent" /> Data Estimada
                  </label>
                  <input
                    type="date"
                    name="data"
                    required
                    value={formData.data}
                    onChange={handleChange}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1 flex items-center gap-1.5">
                    <Users className="h-4 w-4 text-accent" /> N° de Viajantes
                  </label>
                  <select
                    name="pessoas"
                    value={formData.pessoas}
                    onChange={handleChange}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition bg-white"
                  >
                    <option value="1">1 pessoa</option>
                    <option value="2">2 pessoas</option>
                    <option value="3">3 pessoas</option>
                    <option value="4">4 pessoas</option>
                    <option value="5">5+ pessoas</option>
                  </select>
                </div>
              </div>

              {/* Crianças no Grupo? */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Possui crianças no grupo?
                </label>
                <div className="grid grid-cols-2 gap-4">
                  <label className="flex items-center gap-2 p-2.5 rounded-xl border border-slate-200 cursor-pointer hover:bg-slate-50 transition">
                    <input
                      type="radio"
                      name="criancas"
                      value="sim"
                      checked={formData.criancas === "sim"}
                      onChange={handleChange}
                      className="text-primary focus:ring-primary"
                    />
                    <span className="text-sm text-slate-700">Sim (Caça ao Tesouro!)</span>
                  </label>
                  <label className="flex items-center gap-2 p-2.5 rounded-xl border border-slate-200 cursor-pointer hover:bg-slate-50 transition">
                    <input
                      type="radio"
                      name="criancas"
                      value="nao"
                      checked={formData.criancas === "nao"}
                      onChange={handleChange}
                      className="text-primary focus:ring-primary"
                    />
                    <span className="text-sm text-slate-700">Não</span>
                  </label>
                </div>
              </div>

              {/* Tipo de Roteiro */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1 flex items-center gap-1.5">
                  <HelpCircle className="h-4 w-4 text-accent" /> Foco da Experiência
                </label>
                <select
                  name="tipo"
                  value={formData.tipo}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition bg-white"
                >
                  <option value="Completo (Histórico + Ecoturismo + Lazer)">Completo (Histórico + Ecoturismo + Lazer)</option>
                  <option value="Turismo Histórico e Religioso">Turismo Histórico e Religioso</option>
                  <option value="Aventura e Ecoturismo na Serra">Aventura e Ecoturismo na Serra</option>
                  <option value="Exclusivo Família (com Caça ao Tesouro)">Exclusivo Família (com Caça ao Tesouro)</option>
                  <option value="Romântico / Casal">Romântico / Casal</option>
                </select>
              </div>

              {/* Button */}
              <button
                type="submit"
                className="w-full bg-accent hover:bg-accent-dark text-primary font-bold py-3 px-6 rounded-xl flex items-center justify-center gap-2 transition-all mt-6 shadow-md hover:shadow-lg"
              >
                Enviar e falar no WhatsApp <Send className="h-4 w-4" />
              </button>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
