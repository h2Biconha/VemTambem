"use client";

import React, { useState, useEffect } from "react";
import { MessageSquare, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { companyConfig } from "@/config/company";

export default function WhatsAppButton() {
  const [isVisible, setIsVisible] = useState(false);
  const [showTooltip, setShowTooltip] = useState(false);

  useEffect(() => {
    // Mostra o botão após 2 segundos da página carregada
    const buttonTimer = setTimeout(() => setIsVisible(true), 2000);
    // Mostra o balão de ajuda após 4 segundos e esconde após 10 segundos
    const tooltipShowTimer = setTimeout(() => setShowTooltip(true), 4000);
    const tooltipHideTimer = setTimeout(() => setShowTooltip(false), 12000);

    return () => {
      clearTimeout(buttonTimer);
      clearTimeout(tooltipShowTimer);
      clearTimeout(tooltipHideTimer);
    };
  }, []);

  const whatsappMessageUrl = `https://wa.me/${companyConfig.whatsappNumber}?text=${encodeURIComponent(companyConfig.whatsappMessageDefault)}`;

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end font-sans">
      <AnimatePresence>
        {/* Tooltip de convite */}
        {showTooltip && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            className="mb-3 mr-2 bg-white text-slate-800 text-xs px-4 py-2.5 rounded-2xl shadow-xl border border-slate-100 flex items-center gap-2 max-w-xs"
          >
            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-ping shrink-0" />
            <p className="font-semibold leading-snug">
              Olá! Como posso ajudar no seu planejamento?
            </p>
            <button
              onClick={() => setShowTooltip(false)}
              className="text-slate-400 hover:text-slate-600 ml-1"
            >
              <X className="h-3 w-3" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isVisible && (
          <motion.a
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.7 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href={whatsappMessageUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#25D366] hover:bg-[#20ba5a] text-white p-4 rounded-full shadow-2xl flex items-center justify-center transition-all duration-300 relative group cursor-pointer"
            aria-label="Fale conosco no WhatsApp"
          >
            {/* Pulsing ring animation */}
            <span className="absolute inset-0 rounded-full bg-[#25D366]/30 animate-ping group-hover:animate-none" />
            
            <MessageSquare className="h-7 w-7 relative z-10 fill-white text-[#25D366]" />
          </motion.a>
        )}
      </AnimatePresence>
    </div>
  );
}
