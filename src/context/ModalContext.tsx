"use client";

import React, { createContext, useContext, useState } from "react";

interface ModalContextType {
  isRoteiroModalOpen: boolean;
  openRoteiroModal: () => void;
  closeRoteiroModal: () => void;
}

const ModalContext = createContext<ModalContextType | undefined>(undefined);

export function ModalProvider({ children }: { children: React.ReactNode }) {
  const [isRoteiroModalOpen, setIsRoteiroModalOpen] = useState(false);

  const openRoteiroModal = () => setIsRoteiroModalOpen(true);
  const closeRoteiroModal = () => setIsRoteiroModalOpen(false);

  return (
    <ModalContext.Provider value={{ isRoteiroModalOpen, openRoteiroModal, closeRoteiroModal }}>
      {children}
    </ModalContext.Provider>
  );
}

export function useModal() {
  const context = useContext(ModalContext);
  if (context === undefined) {
    throw new Error("useModal must be used within a ModalProvider");
  }
  return context;
}
