"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/lib/siteConfig";
import { useAppointmentModal } from "../appointment/AppointmentModalContext";
import { X, ChevronDown, Phone, MapPin, Calendar, MessageCircle, ExternalLink } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  const pathname = usePathname();
  const { openModal } = useAppointmentModal();
  const [expandedDropdown, setExpandedDropdown] = useState<string | null>(null);

  const toggleDropdown = (label: string) => {
    setExpandedDropdown(expandedDropdown === label ? null : label);
  };

  const handleBookAppointment = () => {
    onClose();
    openModal();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed inset-y-0 right-0 w-full max-w-sm bg-surface-container-lowest shadow-2xl border-l border-outline-variant/30 flex flex-col z-10"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-surface-variant bg-surface-container-low/60">
              <Link href="/" onClick={onClose} className="flex items-center gap-2">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={siteConfig.logo} alt="CUBBE Logo" className="h-9 w-auto object-contain" />
              </Link>
              <button
                onClick={onClose}
                className="w-9 h-9 rounded-full flex items-center justify-center text-outline hover:text-on-surface hover:bg-surface-container-high transition-colors"
                aria-label="Close menu"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Navigation List */}
            <div className="flex-1 overflow-y-auto px-6 py-6 space-y-2 hide-scrollbar">
              {siteConfig.navigation.map((item) => {
                const isActive = pathname === item.href || (item.dropdown && item.dropdown.some(d => pathname === d.href));
                const hasDropdown = Boolean(item.dropdown);
                const isExpanded = expandedDropdown === item.label;

                return (
                  <div key={item.label} className="border-b border-surface-variant/40 pb-2">
                    {hasDropdown ? (
                      <div>
                        <button
                          onClick={() => toggleDropdown(item.label)}
                          className={`w-full flex items-center justify-between py-2 text-base font-bold transition-colors ${
                            isActive ? "text-primary" : "text-on-surface hover:text-primary"
                          }`}
                        >
                          <span>{item.label}</span>
                          <ChevronDown
                            className={`w-4 h-4 transition-transform duration-300 ${
                              isExpanded ? "rotate-180 text-primary" : "text-outline"
                            }`}
                          />
                        </button>

                        <AnimatePresence>
                          {isExpanded && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              className="pl-4 space-y-1.5 pt-1 overflow-hidden"
                            >
                              {item.dropdown?.map((subItem) => {
                                const isSubActive = pathname === subItem.href;
                                return (
                                  <Link
                                    key={subItem.href}
                                    href={subItem.href}
                                    onClick={onClose}
                                    className={`block py-1.5 text-sm transition-colors ${
                                      isSubActive
                                        ? "text-primary font-bold pl-2 border-l-2 border-primary"
                                        : "text-on-surface-variant hover:text-primary"
                                    }`}
                                  >
                                    {subItem.label}
                                  </Link>
                                );
                              })}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    ) : (
                      <Link
                        href={item.href}
                        onClick={onClose}
                        className={`block py-2 text-base font-bold transition-colors ${
                          isActive ? "text-primary" : "text-on-surface hover:text-primary"
                        }`}
                      >
                        {item.label}
                      </Link>
                    )}
                  </div>
                );
              })}

              {/* Action Buttons */}
              <div className="pt-4 space-y-3">
                <button
                  onClick={handleBookAppointment}
                  className="w-full bg-primary hover:bg-primary-container text-on-primary font-bold py-3.5 px-6 rounded-full transition-all duration-300 flex items-center justify-center gap-2 shadow-md"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Book Appointment</span>
                </button>

                <a
                  href={siteConfig.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-secondary-container text-on-secondary-container hover:bg-secondary-fixed-dim font-bold py-3 px-6 rounded-full transition-all duration-300 flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-4 h-4 text-primary" />
                  <span>WhatsApp Chat</span>
                </a>
              </div>

              {/* Clinic Info Footer in Drawer */}
              <div className="pt-6 mt-6 border-t border-surface-variant text-xs text-on-surface-variant space-y-2">
                <div className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                  <span>{siteConfig.address.full}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-primary shrink-0" />
                  <a href={`tel:${siteConfig.phoneRaw}`} className="hover:text-primary">{siteConfig.phone}</a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
