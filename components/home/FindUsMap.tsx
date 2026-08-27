"use client";

import React from "react";
import { siteConfig } from "@/lib/siteConfig";
import { MapPin, Navigation, Clock, Phone } from "lucide-react";
import MotionWrapper from "../common/MotionWrapper";

export default function FindUsMap() {
  return (
    <section className="py-20 bg-surface px-gutter max-w-container-max mx-auto">
      <div className="text-center max-w-2xl mx-auto mb-10">
        <span className="text-xs font-bold text-primary uppercase tracking-wider bg-primary/10 px-3.5 py-1.5 rounded-full inline-block mb-3 border border-primary/15">
          Visit Us
        </span>
        <h2 className="text-3xl md:text-4xl font-bold font-manrope text-primary mb-2">
          Find Our Center
        </h2>
        <p className="text-sm md:text-base text-on-surface-variant">
          Visit our state-of-the-art facility in the heart of New Delhi, designed to provide a calm, welcoming, and supportive environment for your family.
        </p>
      </div>

      {/* Map Card */}
      <MotionWrapper delay={0.15}>
        <div className="glass-card rounded-3xl overflow-hidden min-h-[380px] sm:min-h-[420px] relative group border border-outline-variant/40 shadow-md">
          {/* Stylized Map Visual Background */}
          <div className="absolute inset-0 bg-secondary-container/30 flex items-center justify-center">
            {/* Dot Grid texture */}
            <div
              className="absolute inset-0 opacity-20"
              style={{
                backgroundImage: "radial-gradient(#004349 1.5px, transparent 1.5px)",
                backgroundSize: "24px 24px",
              }}
            />

            {/* Center Pin & Info Card */}
            <div className="relative z-10 glass-card p-6 sm:p-8 rounded-2xl max-w-md mx-4 text-center shadow-xl border border-white/80">
              <div className="w-14 h-14 bg-primary text-white rounded-full flex items-center justify-center mx-auto mb-3 shadow-md">
                <MapPin className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold font-manrope text-primary mb-1">
                CUBBE Developmental Health
              </h3>
              <p className="text-sm text-on-surface-variant mb-2">
                {siteConfig.address.full}
              </p>
              <div className="flex items-center justify-center gap-1.5 text-xs text-outline font-semibold mb-4">
                <Clock className="w-3.5 h-3.5" />
                <span>{siteConfig.workingHours}</span>
              </div>
              <a
                href={siteConfig.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-primary hover:bg-primary-container text-white font-bold text-xs sm:text-sm px-6 py-3 rounded-full transition-all duration-300 inline-flex items-center gap-2 shadow-sm hover:shadow-md hover:-translate-y-0.5"
              >
                <Navigation className="w-4 h-4" />
                <span>Open in Google Maps</span>
              </a>
            </div>
          </div>

          {/* Bottom Right Floating Directions Link */}
          <div className="absolute bottom-5 right-5 z-20 hidden md:block">
            <a
              href={`tel:${siteConfig.phoneRaw}`}
              className="bg-surface-container-lowest/90 backdrop-blur-md text-primary font-bold text-xs px-4 py-2.5 rounded-full border border-outline-variant/40 shadow-sm hover:bg-primary hover:text-white transition-colors inline-flex items-center gap-1.5"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>Call Reception: {siteConfig.phone}</span>
            </a>
          </div>
        </div>
      </MotionWrapper>
    </section>
  );
}
