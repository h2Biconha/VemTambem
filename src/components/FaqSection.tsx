"use client";

import React, { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";

interface Faq {
  question: string;
  answer: string;
}

export default function FaqSection({ faqs }: { faqs: Faq[] }) {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index);
  };

  return (
    <div className="space-y-4 text-left">
      {faqs.map((faq, idx) => {
        const isOpen = openFaqIndex === idx;
        return (
          <div
            key={idx}
            className="bg-white border border-slate-100 rounded-2xl overflow-hidden shadow-sm"
          >
            <button
              onClick={() => toggleFaq(idx)}
              className="w-full py-4 px-6 flex items-center justify-between text-left font-serif font-bold text-base md:text-lg text-primary focus:outline-none transition cursor-pointer"
            >
              <span>{faq.question}</span>
              <ChevronDown
                className={`h-5 w-5 text-accent shrink-0 transition-transform duration-300 ${
                  isOpen ? "rotate-180" : ""
                }`}
              />
            </button>
            
            {isOpen && (
              <div className="px-6 pb-5 pt-1 text-slate-600 text-sm leading-relaxed border-t border-slate-50 font-sans">
                {faq.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
