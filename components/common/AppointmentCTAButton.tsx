"use client";

import React from "react";
import { useAppointmentModal } from "@/components/appointment/AppointmentModalContext";

interface AppointmentCTAButtonProps {
  serviceName?: string;
  therapyName?: string;
  text?: string;
  className?: string;
  children?: React.ReactNode;
}

export default function AppointmentCTAButton({
  serviceName,
  therapyName,
  text = "Book Appointment",
  className = "bg-primary hover:bg-primary-container text-white px-6 py-3 rounded-full font-bold text-sm transition-all shadow-sm",
  children,
}: AppointmentCTAButtonProps) {
  const { openModal } = useAppointmentModal();

  return (
    <button
      onClick={() =>
        openModal({
          defaultService: serviceName,
          defaultTherapy: therapyName,
        })
      }
      className={className}
    >
      {children || text}
    </button>
  );
}
