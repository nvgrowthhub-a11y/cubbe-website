"use client";

import React, { useState } from "react";
import PageHero from "@/components/common/PageHero";
import Accordion from "@/components/common/Accordion";
import { siteConfig } from "@/lib/siteConfig";
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2, AlertCircle, MessageCircle } from "lucide-react";
import { InstagramIcon, FacebookIcon, LinkedinIcon, TwitterIcon, WhatsAppIcon } from "@/components/common/SocialIcons";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "General Inquiry",
    message: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = "Please provide your full name.";
    if (!formData.email.trim()) {
      newErrors.email = "Please provide your email address.";
    } else if (!/\S+@\S+\.\S+/.test(formData.email.trim())) {
      newErrors.email = "Please provide a valid email.";
    }
    if (!formData.phone.trim()) newErrors.phone = "Please provide your phone number.";
    if (!formData.message.trim()) newErrors.message = "Please write a brief message.";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 800));
    setIsSubmitting(false);
    setIsSubmitted(true);
  };

  const contactFaqs = [
    {
      id: "c-faq-1",
      question: "What should I expect during the first consultation?",
      answer: "During your initial consultation, our specialists will comprehensively review your or your child's developmental history, observe interactions, and discuss primary goals to formulate an individualized assessment or therapy roadmap."
    },
    {
      id: "c-faq-2",
      question: "Do you accept insurance / provide reimbursement superbills?",
      answer: "Yes, we provide itemized clinical superbills containing official diagnostic codes and clinician credentials that can be submitted to private insurance providers for reimbursement."
    },
    {
      id: "c-faq-3",
      question: "How long is a typical therapy session?",
      answer: "A standard clinical therapy session lasts 45 to 50 minutes, with the remaining 10 minutes reserved for parent feedback, home practice guidelines, and clinical charting."
    }
  ];

  return (
    <>
      <PageHero
        badge="Reach Out Today"
        title="Get in Touch"
        subtitle="We're here to answer your questions and help you navigate your journey. Reach out to our dedicated clinical team in South Extension, New Delhi."
        breadcrumbs={[{ label: "Contact" }]}
      />

      {/* Two-Column Contact Layout (Matching Stitch code.html (1)) */}
      <section className="pb-16 px-gutter max-w-container-max mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column: Contact Information (Span 5) */}
          <div className="lg:col-span-5 glass-card rounded-3xl p-8 flex flex-col justify-between border border-outline-variant/30 bg-surface-container-lowest">
            <div>
              <h2 className="text-2xl font-bold font-manrope text-primary mb-6">
                Contact Information
              </h2>

              <div className="space-y-6">
                {/* Clinic Address */}
                <div className="flex items-start gap-4">
                  <div className="bg-secondary-container p-3 rounded-2xl text-primary-container shrink-0">
                    <MapPin className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-bold text-sm text-on-surface mb-0.5">Clinic Address</h3>
                    <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                      {siteConfig.address.full}
                    </p>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-start gap-4">
                  <div className="bg-secondary-container p-3 rounded-2xl text-primary-container shrink-0">
                    <Phone className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-bold text-sm text-on-surface mb-0.5">Phone Number</h3>
                    <p className="text-xs sm:text-sm text-on-surface-variant">
                      <a href={`tel:${siteConfig.phoneRaw}`} className="hover:text-primary font-semibold">{siteConfig.phone}</a>
                    </p>
                    <p className="text-[11px] text-outline mt-0.5">{siteConfig.workingHours}</p>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-4">
                  <div className="bg-secondary-container p-3 rounded-2xl text-primary-container shrink-0">
                    <Mail className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-bold text-sm text-on-surface mb-0.5">Email</h3>
                    <p className="text-xs sm:text-sm text-on-surface-variant">
                      <a href={`mailto:${siteConfig.email}`} className="hover:text-primary">{siteConfig.email}</a>
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Social & WhatsApp Connect */}
            <div className="pt-8 mt-8 border-t border-surface-variant">
              <h3 className="font-bold text-xs uppercase tracking-wider text-on-surface mb-3">
                Connect With Us
              </h3>
              <div className="flex items-center gap-3">
                <a
                  href={siteConfig.socials.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-surface-container-high flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-colors"
                  aria-label="Instagram"
                >
                  <InstagramIcon className="w-4 h-4" />
                </a>
                <a
                  href={siteConfig.socials.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-surface-container-high flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-colors"
                  aria-label="Facebook"
                >
                  <FacebookIcon className="w-4 h-4" />
                </a>
                <a
                  href={siteConfig.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-surface-container-high flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-colors"
                  aria-label="LinkedIn"
                >
                  <LinkedinIcon className="w-4 h-4" />
                </a>
                <a
                  href={siteConfig.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-[#25D366] flex items-center justify-center text-white hover:bg-[#20bd5a] transition-colors"
                  aria-label="WhatsApp"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Send Message Form (Span 7) */}
          <div className="lg:col-span-7 glass-card rounded-3xl p-8 border border-outline-variant/30 bg-surface-container-lowest">
            <h2 className="text-2xl font-bold font-manrope text-primary mb-2">
              Send us a Message
            </h2>
            <p className="text-xs sm:text-sm text-on-surface-variant mb-6">
              Fill out the form below and our care team will get back to you within 24 business hours.
            </p>

            {isSubmitted ? (
              <div className="py-10 text-center space-y-3 animate-in fade-in zoom-in-95 duration-300">
                <div className="w-14 h-14 rounded-full bg-primary/10 text-primary flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-primary font-manrope">Message Sent Successfully!</h3>
                <p className="text-xs sm:text-sm text-on-surface-variant max-w-sm mx-auto">
                  Thank you for reaching out. We have received your message and our clinic coordinator will contact you shortly.
                </p>
                <button
                  onClick={() => {
                    setIsSubmitted(false);
                    setFormData({ name: "", email: "", phone: "", subject: "General Inquiry", message: "" });
                  }}
                  className="text-xs font-bold text-primary hover:underline pt-2 block mx-auto"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-on-surface-variant mb-1 uppercase tracking-wider">
                      Full Name <span className="text-error">*</span>
                    </label>
                    <input
                      type="text"
                      placeholder="Jane Doe"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className={`w-full px-4 py-3 rounded-xl border text-sm bg-surface-bright outline-none transition-all ${
                        errors.name ? "border-error focus:ring-1 focus:ring-error" : "border-outline-variant focus:border-primary focus:ring-1 focus:ring-primary"
                      }`}
                    />
                    {errors.name && <p className="text-error text-[11px] mt-1">{errors.name}</p>}
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-on-surface-variant mb-1 uppercase tracking-wider">
                      Email Address <span className="text-error">*</span>
                    </label>
                    <input
                      type="email"
                      placeholder="jane@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className={`w-full px-4 py-3 rounded-xl border text-sm bg-surface-bright outline-none transition-all ${
                        errors.email ? "border-error focus:ring-1 focus:ring-error" : "border-outline-variant focus:border-primary focus:ring-1 focus:ring-primary"
                      }`}
                    />
                    {errors.email && <p className="text-error text-[11px] mt-1">{errors.email}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-on-surface-variant mb-1 uppercase tracking-wider">
                      Phone Number <span className="text-error">*</span>
                    </label>
                    <input
                      type="tel"
                      placeholder="+91 98765 43210"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className={`w-full px-4 py-3 rounded-xl border text-sm bg-surface-bright outline-none transition-all ${
                        errors.phone ? "border-error focus:ring-1 focus:ring-error" : "border-outline-variant focus:border-primary focus:ring-1 focus:ring-primary"
                      }`}
                    />
                    {errors.phone && <p className="text-error text-[11px] mt-1">{errors.phone}</p>}
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-on-surface-variant mb-1 uppercase tracking-wider">
                      Subject
                    </label>
                    <select
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-outline-variant text-sm bg-surface-bright outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                    >
                      <option>General Inquiry</option>
                      <option>Child Therapy Information</option>
                      <option>Adult Psychotherapy / CBT</option>
                      <option>Appointment Booking</option>
                      <option>School or Corporate Program</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-on-surface-variant mb-1 uppercase tracking-wider">
                    Message <span className="text-error">*</span>
                  </label>
                  <textarea
                    rows={4}
                    placeholder="How can our clinical team help you?"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className={`w-full px-4 py-3 rounded-xl border text-sm bg-surface-bright outline-none transition-all resize-none ${
                      errors.message ? "border-error focus:ring-1 focus:ring-error" : "border-outline-variant focus:border-primary focus:ring-1 focus:ring-primary"
                    }`}
                  />
                  {errors.message && <p className="text-error text-[11px] mt-1">{errors.message}</p>}
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full sm:w-auto bg-primary hover:bg-primary-container text-white font-bold text-xs sm:text-sm px-8 py-3.5 rounded-full transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5 disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    <span>Sending Message...</span>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Send Message</span>
                    </>
                  )}
                </button>
              </form>
            )}
          </div>

        </div>
      </section>

      {/* Map Section */}
      <section className="pb-16 px-gutter max-w-container-max mx-auto">
        <div className="glass-card rounded-3xl overflow-hidden shadow-sm border border-outline-variant/30 h-[380px] w-full relative">
          <div className="absolute inset-0 bg-surface-container-high flex items-center justify-center">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDf47pyyQDLUieTVib0GdnQc42FJO1X9wIf3Jm5ZDUOpmpudA1okAQSM9NyX1V60MlTOBsqeqngkXeu99XQInl0VuCT0cE_V5AwmtWk3p6Ewcc1l1OYcWRnPx3sSldPQuem5gmdimMWyxV3HOP9QoNvIu3FNWwW8lmaZDggRRLWrDaGhfB90UnTdFNY_7LgkQyg2V7-zlZv8_-R47tZPOiDX9TEd78gS96A0_KM9DyEf0aNB-JsdSeI"
              alt="Map view of CUBBE South Extension II"
              className="w-full h-full object-cover opacity-80"
            />
          </div>
          
          <div className="absolute bottom-6 left-6 glass-card rounded-2xl p-5 max-w-sm z-10 hidden sm:block border border-white/80 shadow-lg">
            <h3 className="font-bold text-sm text-primary mb-1">CUBBE Clinic Hub</h3>
            <p className="text-xs text-on-surface-variant leading-relaxed">
              Centrally located in South Extension II, New Delhi, with ample parking and wheelchair accessibility.
            </p>
          </div>
        </div>
      </section>

      {/* Mini FAQ Section (Matching Stitch code.html (1)) */}
      <section className="pb-20 px-gutter max-w-3xl mx-auto">
        <h2 className="text-2xl sm:text-3xl font-bold font-manrope text-primary mb-6 text-center">
          Frequently Asked Questions
        </h2>
        <Accordion items={contactFaqs} defaultOpenId="c-faq-1" />
      </section>
    </>
  );
}
