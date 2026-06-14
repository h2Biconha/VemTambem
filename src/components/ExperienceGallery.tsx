"use client";

import React, { useState, useEffect } from "react";
import { X, ChevronLeft, ChevronRight, ZoomIn } from "lucide-react";

export default function ExperienceGallery({ gallery }: { gallery?: string[] }) {
  const [isOpen, setIsOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  const images = gallery || [];

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;
      if (e.key === "Escape") setIsOpen(false);
      if (e.key === "ArrowLeft") handlePrev();
      if (e.key === "ArrowRight") handleNext();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, currentIndex, images]);

  if (images.length === 0) return null;

  const handleOpen = (index: number) => {
    setCurrentIndex(index);
    setIsOpen(true);
  };

  const handleClose = () => {
    setIsOpen(false);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-100 shadow-sm space-y-6">
      <h3 className="font-serif text-xl sm:text-2xl font-bold text-primary tracking-wide border-b border-slate-50 pb-2">
        Galeria de Fotos do Passeio
      </h3>
      
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
        {images.map((imgUrl, i) => (
          <div 
            key={i} 
            onClick={() => handleOpen(i)}
            className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-sm group cursor-pointer hover:shadow-md transition duration-300"
          >
            <img 
              src={imgUrl} 
              alt={`Foto da Experiência ${i + 1}`} 
              className="w-full h-full object-cover transition duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-black/10 group-hover:bg-black/35 transition duration-300 flex items-center justify-center">
              <span className="text-white text-[10px] sm:text-xs font-semibold px-3 py-1.5 rounded-full bg-primary/95 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition duration-300 transform translate-y-2 group-hover:translate-y-0 flex items-center gap-1.5 shadow-lg border border-white/10">
                <ZoomIn className="w-3.5 h-3.5" /> Ampliar
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Lightbox Modal */}
      {isOpen && (
        <div className="fixed inset-0 z-[1000] flex items-center justify-center bg-black/95 backdrop-blur-md select-none">
          {/* Close Area */}
          <div className="absolute inset-0 cursor-default" onClick={handleClose} />

          {/* Top Panel */}
          <div className="absolute top-4 left-4 right-4 flex items-center justify-between text-white z-10">
            <span className="text-xs font-semibold tracking-widest uppercase bg-white/5 border border-white/10 px-3 py-1.5 rounded-full">
              Foto {currentIndex + 1} de {images.length}
            </span>
            <button 
              onClick={handleClose}
              className="p-2.5 bg-white/5 hover:bg-white/10 rounded-full transition border border-white/10 hover:text-accent shadow-md cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Navigation - Left */}
          {images.length > 1 && (
            <button 
              onClick={handlePrev}
              className="absolute left-4 p-3 bg-white/5 hover:bg-white/10 rounded-full text-white hover:text-accent transition border border-white/10 z-10 shadow-lg cursor-pointer"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
          )}

          {/* Image View */}
          <div className="relative max-w-5xl max-h-[80vh] px-12 flex items-center justify-center z-0">
            <img 
              src={images[currentIndex]} 
              alt={`Foto da Experiência ${currentIndex + 1}`} 
              className="max-w-full max-h-[80vh] object-contain rounded-2xl shadow-2xl border border-white/10 animate-fade-in transition duration-300"
            />
          </div>

          {/* Navigation - Right */}
          {images.length > 1 && (
            <button 
              onClick={handleNext}
              className="absolute right-4 p-3 bg-white/5 hover:bg-white/10 rounded-full text-white hover:text-accent transition border border-white/10 z-10 shadow-lg cursor-pointer"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          )}
        </div>
      )}
    </div>
  );
}
