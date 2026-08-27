"use client";

import React from "react";
import Link from "next/link";
import { siteConfig } from "@/lib/siteConfig";
import { useAppointmentModal } from "../appointment/AppointmentModalContext";
import { MapPin, Phone, Mail, Clock, ArrowRight, Calendar } from "lucide-react";
import { InstagramIcon, FacebookIcon, LinkedinIcon, TwitterIcon } from "@/components/common/SocialIcons";

export default function Footer() {
  const { openModal } = useAppointmentModal();

  return (
    <footer className="bg-surface-container-lowest dark:bg-on-surface border-t border-outline-variant/30 text-on-surface">
      {/* Top Pre-Footer Banner CTA */}
      <div className="bg-gradient-to-r from-primary to-primary-container text-on-primary py-12 px-gutter">
        <div className="max-w-container-max mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          <div className="max-w-xl">
            <span className="px-3 py-1 bg-white/15 rounded-full text-xs font-bold uppercase tracking-wider mb-2 inline-block">
              Dedicated Support for Families & Individuals
            </span>
            <h3 className="text-2xl md:text-3xl font-bold font-manrope">
              Ready to begin your journey with CUBBE?
            </h3>
            <p className="text-on-primary-container text-sm mt-1">
              Speak with our compassionate intake team to schedule a comprehensive evaluation or therapy session.
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              onClick={() => openModal()}
              className="bg-white text-primary hover:bg-secondary-container font-bold text-sm px-6 py-3.5 rounded-full transition-all duration-300 shadow-md hover:shadow-lg hover:-translate-y-0.5 flex items-center gap-2"
            >
              <Calendar className="w-4 h-4" />
              <span>Book Appointment</span>
            </button>
            <a
              href={siteConfig.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-primary-container/80 hover:bg-primary-container text-white border border-white/30 font-bold text-sm px-6 py-3.5 rounded-full transition-all duration-300"
            >
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-container-max mx-auto px-gutter py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
        {/* Brand Column */}
        <div className="lg:col-span-2 space-y-4">
          <Link href="/" className="inline-block">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={siteConfig.logo} alt="CUBBE Logo" className="h-10 w-auto object-contain" />
          </Link>
          <p className="text-sm text-on-surface-variant leading-relaxed max-w-sm">
            {siteConfig.description}
          </p>
          
          {/* Social Links */}
          <div className="flex items-center gap-3 pt-2">
            <a
              href={siteConfig.socials.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-full bg-surface-container-high flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-colors"
              aria-label="Instagram"
            >
              <InstagramIcon className="w-4 h-4" />
            </a>
            <a
              href={siteConfig.socials.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-full bg-surface-container-high flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-colors"
              aria-label="Facebook"
            >
              <FacebookIcon className="w-4 h-4" />
            </a>
            <a
              href={siteConfig.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-full bg-surface-container-high flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-colors"
              aria-label="LinkedIn"
            >
              <LinkedinIcon className="w-4 h-4" />
            </a>
            <a
              href={siteConfig.socials.twitter}
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-full bg-surface-container-high flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-colors"
              aria-label="Twitter / X"
            >
              <TwitterIcon className="w-4 h-4" />
            </a>
          </div>

          <div className="pt-2 text-xs text-outline space-y-1">
            <p>Center for Brain Behavior Emotion LLP</p>
            <p>Registration & Clinical Practice Compliant</p>
          </div>
        </div>

        {/* Column 1: Services */}
        <div>
          <h4 className="text-xs font-bold uppercase tracking-wider text-primary mb-4 font-jakarta">
            Divisions & Services
          </h4>
          <ul className="space-y-2.5 text-sm text-on-surface-variant">
            <li>
              <Link href="/services/child-care" className="hover:text-primary hover:translate-x-1 inline-block transition-transform duration-200">
                Child Care (0-20 yrs)
              </Link>
            </li>
            <li>
              <Link href="/services/rehab-care" className="hover:text-primary hover:translate-x-1 inline-block transition-transform duration-200">
                Rehab Care (Adults)
              </Link>
            </li>
            <li>
              <Link href="/services/outreach" className="hover:text-primary hover:translate-x-1 inline-block transition-transform duration-200">
                Schools & Corporate
              </Link>
            </li>
            <li>
              <Link href="/therapies/speech-therapy" className="hover:text-primary hover:translate-x-1 inline-block transition-transform duration-200">
                Speech Therapy
              </Link>
            </li>
            <li>
              <Link href="/therapies/occupational-therapy" className="hover:text-primary hover:translate-x-1 inline-block transition-transform duration-200">
                Occupational Therapy
              </Link>
            </li>
            <li>
              <Link href="/therapies/inter-needs" className="hover:text-primary hover:translate-x-1 inline-block transition-transform duration-200">
                INTER-NEEDS Program
              </Link>
            </li>
          </ul>
        </div>

        {/* Column 2: Quick Links */}
        <div>
          <h4 className="text-xs font-bold uppercase tracking-wider text-primary mb-4 font-jakarta">
            Explore CUBBE
          </h4>
          <ul className="space-y-2.5 text-sm text-on-surface-variant">
            <li>
              <Link href="/about" className="hover:text-primary hover:translate-x-1 inline-block transition-transform duration-200">
                Who We Are
              </Link>
            </li>
            <li>
              <Link href="/clinicians" className="hover:text-primary hover:translate-x-1 inline-block transition-transform duration-200">
                Our Clinicians
              </Link>
            </li>
            <li>
              <Link href="/gallery" className="hover:text-primary hover:translate-x-1 inline-block transition-transform duration-200">
                Clinic Facility Gallery
              </Link>
            </li>
            <li>
              <Link href="/videos" className="hover:text-primary hover:translate-x-1 inline-block transition-transform duration-200">
                Videos & Reels
              </Link>
            </li>
            <li>
              <Link href="/blog" className="hover:text-primary hover:translate-x-1 inline-block transition-transform duration-200">
                Blogs & Clinical Insights
              </Link>
            </li>
            <li>
              <Link href="/faq" className="hover:text-primary hover:translate-x-1 inline-block transition-transform duration-200">
                Frequently Asked Questions
              </Link>
            </li>
          </ul>
        </div>

        {/* Column 3: Contact & Visit */}
        <div>
          <h4 className="text-xs font-bold uppercase tracking-wider text-primary mb-4 font-jakarta">
            Visit & Contact
          </h4>
          <ul className="space-y-3 text-sm text-on-surface-variant">
            <li className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-primary shrink-0 mt-1" />
              <span>{siteConfig.address.full}</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 text-primary shrink-0" />
              <a href={`tel:${siteConfig.phoneRaw}`} className="hover:text-primary">{siteConfig.phone}</a>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail className="w-4 h-4 text-primary shrink-0" />
              <a href={`mailto:${siteConfig.email}`} className="hover:text-primary break-all">{siteConfig.email}</a>
            </li>
            <li className="flex items-start gap-2.5">
              <Clock className="w-4 h-4 text-primary shrink-0 mt-0.5" />
              <span className="text-xs">{siteConfig.workingHours}</span>
            </li>
            <li className="pt-1">
              <a
                href={siteConfig.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-bold text-primary hover:underline inline-flex items-center gap-1"
              >
                <span>Get Directions on Google Maps</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="border-t border-outline-variant/20 bg-surface-container-low/50 py-6 px-gutter">
        <div className="max-w-container-max mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-on-surface-variant">
          <p>© {new Date().getFullYear()} CUBBE Developmental Health. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="/privacy-policy" className="hover:text-primary transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-primary transition-colors">
              Terms of Service
            </Link>
            <Link href="/contact" className="hover:text-primary transition-colors">
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
