"use client";

import React, { createContext, useContext, useState, ReactNode } from "react";

interface ModalOptions {
  defaultService?: string;
  defaultTherapy?: string;
}

interface AppointmentModalContextType {
  isOpen: boolean;
  options: ModalOptions;
  openModal: (options?: ModalOptions) => void;
  closeModal: () => void;
}

const AppointmentModalContext = createContext<AppointmentModalContextType | undefined>(undefined);

export function AppointmentModalProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [options, setOptions] = useState<ModalOptions>({});

  const openModal = (opts?: ModalOptions) => {
    if (opts) setOptions(opts);
    else setOptions({});
    setIsOpen(true);
    // Prevent body scrolling when modal is open
    document.body.style.overflow = "hidden";
  };

  const closeModal = () => {
    setIsOpen(false);
    document.body.style.overflow = "auto";
  };

  return (
    <AppointmentModalContext.Provider value={{ isOpen, options, openModal, closeModal }}>
      {children}
    </AppointmentModalContext.Provider>
  );
}

export function useAppointmentModal() {
  const context = useContext(AppointmentModalContext);
  if (!context) {
    throw new Error("useAppointmentModal must be used within an AppointmentModalProvider");
  }
  return context;
}
