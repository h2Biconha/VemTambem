"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Compass } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useModal } from "@/context/ModalContext";

export default function Header() {
  const pathname = usePathname();
  const { openRoteiroModal } = useModal();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Início", path: "/" },
    { name: "Sobre Nós", path: "/quem-somos" },
    { name: "Experiências", path: "/experiencias" },
    { name: "Guias Locais", path: "/guias" },
    { name: "Blog", path: "/blog" },
    { name: "Contato", path: "/contato" },
  ];

  const activeLinkClass = "text-accent border-b-2 border-accent font-semibold pb-1";
  const inactiveLinkClass = "text-slate-800 hover:text-primary transition-all pb-1 border-b-2 border-transparent";

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled
            ? "glass-panel py-3 shadow-md border-b border-white/20"
            : "bg-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 group">
              <div className="bg-primary text-accent p-2 rounded-xl group-hover:scale-105 transition duration-300">
                <Compass className="h-6 w-6" />
              </div>
              <div className="flex flex-col">
                <span className="font-serif font-bold text-lg leading-tight tracking-wider text-primary">
                  VEM TAMBÉM
                </span>
                <span className="font-sans text-xs tracking-[0.2em] font-semibold text-accent leading-none">
                  TURISMO
                </span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-8 font-sans text-sm font-medium">
              {navLinks.map((link) => {
                const isActive =
                  pathname === link.path ||
                  (link.path !== "/" && pathname.startsWith(link.path));
                return (
                  <Link
                    key={link.path}
                    href={link.path}
                    className={isActive ? activeLinkClass : inactiveLinkClass}
                  >
                    {link.name}
                  </Link>
                );
              })}
            </nav>

            {/* Desktop CTA */}
            <div className="hidden md:flex items-center gap-4">
              <button
                onClick={openRoteiroModal}
                className="bg-primary hover:bg-primary-light text-white hover:text-accent font-bold py-2.5 px-5 rounded-xl text-sm transition-all duration-300 shadow-sm hover:shadow-md cursor-pointer"
              >
                Roteiro Personalizado
              </button>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="text-primary hover:text-accent p-1 transition"
              >
                {isMobileMenuOpen ? (
                  <X className="h-6 w-6" />
                ) : (
                  <Menu className="h-6 w-6" />
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile menu drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <div className="fixed inset-0 z-40 md:hidden">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 bg-primary/20 backdrop-blur-sm"
            />

            {/* Drawer */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", duration: 0.3 }}
              className="fixed top-0 right-0 bottom-0 w-4/5 max-w-sm bg-white shadow-2xl flex flex-col p-6 z-10"
            >
              <div className="flex items-center justify-between pb-6 border-b border-slate-100">
                <span className="font-serif font-bold text-lg text-primary">
                  Menu Principal
                </span>
                <button
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-primary hover:text-accent p-1"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>

              <nav className="flex flex-col gap-6 py-8 font-sans text-base font-medium">
                {navLinks.map((link) => {
                  const isActive =
                    pathname === link.path ||
                    (link.path !== "/" && pathname.startsWith(link.path));
                  return (
                    <Link
                      key={link.path}
                      href={link.path}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className={
                        isActive
                          ? "text-accent font-semibold pl-2 border-l-4 border-accent"
                          : "text-slate-800 hover:text-primary pl-2 border-l-4 border-transparent transition"
                      }
                    >
                      {link.name}
                    </Link>
                  );
                })}
              </nav>

              <div className="mt-auto">
                <button
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    openRoteiroModal();
                  }}
                  className="w-full bg-primary hover:bg-primary-light text-white hover:text-accent font-bold py-3 px-6 rounded-xl transition text-center shadow-md cursor-pointer"
                >
                  Roteiro Personalizado
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
