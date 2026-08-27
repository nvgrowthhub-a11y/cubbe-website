"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/lib/siteConfig";
import { useAppointmentModal } from "../appointment/AppointmentModalContext";
import MobileMenu from "./MobileMenu";
import { Menu, ChevronDown, Phone, MessageCircle } from "lucide-react";

export default function Header() {
  const pathname = usePathname();
  const { openModal } = useAppointmentModal();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* Top Banner with Quick Contact */}
      <div className="bg-primary text-on-primary text-xs py-1.5 px-4 hidden lg:block border-b border-primary-container">
        <div className="max-w-container-max mx-auto flex justify-between items-center px-gutter">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1.5 opacity-90">
              <span className="w-2 h-2 rounded-full bg-cube-green inline-block animate-pulse"></span>
              Delhi-NCR&apos;s Center for Brain, Behavior & Emotion
            </span>
            <span className="opacity-80">|</span>
            <span className="opacity-90">{siteConfig.workingHours}</span>
          </div>
          <div className="flex items-center gap-5">
            <a
              href={`tel:${siteConfig.phoneRaw}`}
              className="flex items-center gap-1.5 hover:underline opacity-90 hover:opacity-100 transition-opacity"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>{siteConfig.phone}</span>
            </a>
            <a
              href={siteConfig.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-on-tertiary-container hover:text-white transition-colors"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>WhatsApp Chat</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Frosted Glass Navbar */}
      <header
        className={`sticky top-0 w-full z-40 transition-all duration-300 ${
          scrolled ? "bg-surface-container-lowest/90 backdrop-blur-md shadow-sm border-b border-outline-variant/30" : "bg-surface-glass backdrop-blur-md border-b border-outline-variant/20"
        }`}
      >
        <div className="flex justify-between items-center px-gutter py-3.5 max-w-container-max mx-auto">
          {/* Brand Logo */}
          <Link href="/" className="flex items-center gap-2 shrink-0 group">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={siteConfig.logo}
              alt="CUBBE Logo"
              className="h-9 md:h-11 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
            />
          </Link>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-1 lg:gap-2">
            {siteConfig.navigation.map((item) => {
              const isActive = pathname === item.href || (item.dropdown && item.dropdown.some(d => pathname === d.href));
              const hasDropdown = Boolean(item.dropdown);

              if (hasDropdown) {
                return (
                  <div
                    key={item.label}
                    className="relative group"
                    onMouseEnter={() => setOpenDropdown(item.label)}
                    onMouseLeave={() => setOpenDropdown(null)}
                  >
                    <Link
                      href={item.href}
                      className={`flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-bold transition-all ${
                        isActive
                          ? "text-primary bg-primary/5 border-b-2 border-primary"
                          : "text-on-surface-variant hover:text-primary hover:bg-primary/5"
                      }`}
                    >
                      <span>{item.label}</span>
                      <ChevronDown className="w-3.5 h-3.5 text-outline group-hover:rotate-180 transition-transform duration-200" />
                    </Link>

                    {/* Dropdown Menu */}
                    <div
                      className={`absolute top-full left-0 w-56 pt-2 transition-all duration-200 ${
                        openDropdown === item.label
                          ? "opacity-100 translate-y-0 pointer-events-auto"
                          : "opacity-0 -translate-y-2 pointer-events-none"
                      }`}
                    >
                      <div className="bg-surface-container-lowest rounded-xl shadow-xl border border-outline-variant/30 p-2 space-y-1">
                        {item.dropdown?.map((subItem) => {
                          const isSubActive = pathname === subItem.href;
                          return (
                            <Link
                              key={subItem.href}
                              href={subItem.href}
                              className={`block px-3 py-2 rounded-lg text-xs font-semibold transition-colors ${
                                isSubActive
                                  ? "bg-primary text-on-primary"
                                  : "text-on-surface hover:bg-secondary-container hover:text-on-secondary-container"
                              }`}
                            >
                              {subItem.label}
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                );
              }

              return (
                <Link
                  key={item.label}
                  href={item.href}
                  className={`px-3 py-2 rounded-lg text-sm font-bold transition-all ${
                    isActive
                      ? "text-primary bg-primary/5 border-b-2 border-primary"
                      : "text-on-surface-variant hover:text-primary hover:bg-primary/5"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Action CTA & Mobile Trigger */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => openModal()}
              className="hidden md:inline-flex bg-primary hover:bg-primary-container text-on-primary font-bold text-xs lg:text-sm px-5 lg:px-6 py-2.5 rounded-full transition-all duration-300 ease-in-out shadow-sm hover:shadow-md hover:-translate-y-0.5"
            >
              Book Appointment
            </button>

            <button
              onClick={() => setMobileMenuOpen(true)}
              className="md:hidden text-primary p-2 focus:outline-none rounded-lg hover:bg-primary/5 transition-colors"
              aria-label="Open navigation menu"
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Drawer */}
      <MobileMenu isOpen={mobileMenuOpen} onClose={() => setMobileMenuOpen(false)} />
    </>
  );
}
