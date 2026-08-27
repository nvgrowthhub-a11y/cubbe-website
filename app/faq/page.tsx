"use client";

import React, { useState } from "react";
import PageHero from "@/components/common/PageHero";
import Accordion from "@/components/common/Accordion";
import FindUsMap from "@/components/home/FindUsMap";
import AppointmentCTAButton from "@/components/common/AppointmentCTAButton";
import { faqData, FAQItem } from "@/lib/faqData";
import { siteConfig } from "@/lib/siteConfig";
import { Search, HelpCircle, MessageCircle, Phone, ArrowRight } from "lucide-react";
import Link from "next/link";

const categories = ["All", "General", "Child Care", "Adult Rehab", "Insurance & Billing", "Appointments"] as const;

export default function FAQPage() {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const filteredFaqs = faqData.filter((faq) => {
    const matchesCategory = activeCategory === "All" || faq.category === activeCategory;
    const matchesSearch =
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <>
      <PageHero
        badge="Patient & Family Resources"
        title="Frequently Asked Questions"
        subtitle="Find clear answers to common questions regarding developmental evaluations, adult therapies, session logistics, and billing."
        breadcrumbs={[{ label: "FAQ" }]}
      >
        {/* Search Bar */}
        <div className="relative max-w-xl mx-auto mt-4 shadow-sm group">
          <span className="absolute inset-y-0 left-0 flex items-center pl-4 text-outline group-focus-within:text-primary transition-colors">
            <Search className="w-5 h-5" />
          </span>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search for questions (e.g., insurance, duration, autism)..."
            className="w-full pl-12 pr-4 py-3.5 rounded-full border border-outline-variant/50 bg-surface-container-lowest focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all duration-300 text-sm md:text-base text-on-surface shadow-sm"
          />
        </div>
      </PageHero>

      {/* Categories & Main FAQ Layout (Matching Stitch code.html (5)) */}
      <section className="pb-20 px-gutter max-w-container-max mx-auto">
        {/* Category Filter Pills */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2 rounded-full text-xs md:text-sm font-bold transition-all duration-300 ${
                activeCategory === cat
                  ? "bg-primary text-white shadow-sm"
                  : "bg-surface-container-low text-on-surface hover:bg-secondary-container hover:text-on-secondary-container"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Bento Grid: Accordion (Col 8) + Help Side Card (Col 4) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* FAQ Accordion List (Main Column) */}
          <div className="lg:col-span-8">
            {filteredFaqs.length > 0 ? (
              <Accordion items={filteredFaqs} defaultOpenId="faq-1" />
            ) : (
              <div className="glass-card rounded-3xl p-10 text-center">
                <p className="font-bold text-base text-primary mb-2">No matching questions found</p>
                <p className="text-xs text-on-surface-variant mb-4">
                  Please try another search keyword or contact our care coordinators directly.
                </p>
                <button
                  onClick={() => {
                    setActiveCategory("All");
                    setSearchQuery("");
                  }}
                  className="text-xs font-bold text-primary underline"
                >
                  Reset filters
                </button>
              </div>
            )}
          </div>

          {/* Supportive Side Cards (Side Column) */}
          <div className="lg:col-span-4 space-y-6">
            {/* Image card */}
            <div className="rounded-3xl overflow-hidden aspect-square relative shadow-md border border-outline-variant/30 hidden lg:block">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBCceIEayfY7wn9QfOAuLBoEIQTSyjUI45iR8NU2L-T4BXqw4H_-RpCrNNvy1Ppi1S6Pw37MTuOa7ih8uMZD00CRi03ahUgQsq4em9hLQS6KFZIJljDFTymFSSbYaMQam08Yir6pYlr_b5K74slsASvQDbwEOlhzf5WMc_nduXDT1tnaLVB4u8pE_tICtnwUutwAGZ3CNGo8Zur9UyX3wQYYWIIgreORZRRyNg52LQp8RIi7PSTXR0O"
                alt="Therapist interacting with child"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Need Direct Help Card */}
            <div className="glass-card p-6 rounded-3xl bg-secondary-container/40 border border-outline-variant/30 space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                  <HelpCircle className="w-5 h-5" />
                </div>
                <h4 className="text-base font-bold font-manrope text-primary">
                  Need direct help?
                </h4>
              </div>
              <p className="text-xs text-on-surface-variant leading-relaxed">
                Our care coordinators are available Monday through Saturday to answer specific questions about your child&apos;s or personal situation.
              </p>
              <div className="pt-2 space-y-2">
                <a
                  href={siteConfig.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-primary hover:bg-primary-container text-white font-bold text-xs py-2.5 px-4 rounded-full transition-all flex items-center justify-center gap-1.5 shadow-sm"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>Chat on WhatsApp</span>
                </a>
                <Link
                  href="/contact"
                  className="w-full bg-surface-container-lowest text-primary hover:bg-surface-container-low font-bold text-xs py-2.5 px-4 rounded-full transition-all flex items-center justify-center border border-outline-variant/30 text-center"
                >
                  Send us a Message
                </Link>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* CTA Box matching Stitch */}
      <section className="pb-20 px-gutter">
        <div className="max-w-4xl mx-auto text-center glass-card p-10 sm:p-14 rounded-3xl bg-gradient-to-br from-surface to-secondary-container/30 border border-outline-variant/30 shadow-lg">
          <h2 className="text-2xl sm:text-4xl font-bold font-manrope text-primary mb-3">
            Still have questions?
          </h2>
          <p className="text-sm md:text-base text-on-surface-variant max-w-lg mx-auto mb-6 leading-relaxed">
            If you couldn&apos;t find the answer you were looking for, our clinical team is ready to assist you personally.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <AppointmentCTAButton
              text="Contact Our Care Team"
              className="bg-primary hover:bg-primary-container text-white font-bold text-sm px-8 py-3.5 rounded-full shadow-md transition-all"
            />
          </div>
        </div>
      </section>

      {/* Map */}
      <FindUsMap />
    </>
  );
}
