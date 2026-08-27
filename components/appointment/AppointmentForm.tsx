"use client";

import React, { useState } from "react";
import { CheckCircle2, AlertCircle, Calendar, Clock, User, Phone, Mail, FileText, Sparkles } from "lucide-react";

interface AppointmentFormProps {
  defaultService?: string;
  defaultTherapy?: string;
  onSuccess?: () => void;
}

export default function AppointmentForm({ defaultService = "", defaultTherapy = "", onSuccess }: AppointmentFormProps) {
  const [formData, setFormData] = useState({
    parentName: "",
    childName: "",
    phone: "",
    email: "",
    childAge: "",
    service: defaultService || "Child Care (0-20 Years)",
    therapy: defaultTherapy || "Speech & Language Therapy",
    preferredDate: "",
    preferredTime: "Morning (9:00 AM - 12:00 PM)",
    message: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.parentName.trim()) {
      newErrors.parentName = "Please enter your name.";
    }
    if (!formData.childName.trim()) {
      newErrors.childName = "Please enter child's / patient's name.";
    }
    if (!formData.phone.trim()) {
      newErrors.phone = "Please enter a valid contact phone number.";
    } else if (!/^[0-9+\s-]{8,15}$/.test(formData.phone.trim())) {
      newErrors.phone = "Please enter a valid phone number.";
    }
    if (!formData.email.trim()) {
      newErrors.email = "Please enter your email address.";
    } else if (!/\S+@\S+\.\S+/.test(formData.email.trim())) {
      newErrors.email = "Please enter a valid email address.";
    }
    if (!formData.preferredDate) {
      newErrors.preferredDate = "Please choose a preferred appointment date.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    // Simulate async submission (structured cleanly for CRM / WhatsApp / Email / Database)
    await new Promise((resolve) => setTimeout(resolve, 800));
    setIsSubmitting(false);
    setIsSubmitted(true);
    if (onSuccess) onSuccess();
  };

  if (isSubmitted) {
    return (
      <div className="text-center py-8 px-4 flex flex-col items-center animate-in fade-in zoom-in-95 duration-500">
        <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center text-primary mb-4">
          <CheckCircle2 className="w-10 h-10 text-primary animate-bounce" style={{ animationDuration: '2s' }} />
        </div>
        <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-secondary-container text-on-secondary-container rounded-full text-xs font-bold uppercase tracking-wider mb-2">
          <Sparkles className="w-3.5 h-3.5 text-primary" /> Request Confirmed
        </span>
        <h3 className="text-2xl font-bold text-primary mb-2">
          Thank you!
        </h3>
        <p className="text-on-surface-variant max-w-md mx-auto mb-6 text-sm md:text-base leading-relaxed">
          Your appointment request has been received. Our clinical intake coordinator will call or WhatsApp you shortly at <span className="font-semibold text-primary">{formData.phone}</span> to confirm your slot.
        </p>

        <div className="bg-surface-container-low rounded-xl p-4 w-full max-w-md text-left text-xs md:text-sm text-on-surface-variant mb-6 border border-outline-variant/30 space-y-1.5">
          <div><span className="font-semibold text-on-surface">Patient:</span> {formData.childName} ({formData.childAge || "Age not specified"})</div>
          <div><span className="font-semibold text-on-surface">Service / Therapy:</span> {formData.service} — {formData.therapy}</div>
          <div><span className="font-semibold text-on-surface">Preferred Slot:</span> {formData.preferredDate} ({formData.preferredTime})</div>
        </div>

        <button
          onClick={() => {
            setIsSubmitted(false);
            setFormData({
              parentName: "",
              childName: "",
              phone: "",
              email: "",
              childAge: "",
              service: "Child Care (0-20 Years)",
              therapy: "Speech & Language Therapy",
              preferredDate: "",
              preferredTime: "Morning (9:00 AM - 12:00 PM)",
              message: "",
            });
          }}
          className="text-primary hover:underline text-sm font-semibold"
        >
          Book another consultation
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 text-left">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Parent / Guardian Name */}
        <div>
          <label className="block text-xs font-bold text-on-surface mb-1 uppercase tracking-wider">
            Parent / Guardian Name <span className="text-error">*</span>
          </label>
          <div className="relative">
            <User className="w-4 h-4 text-outline absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              placeholder="e.g. Dr. Rajesh Kumar"
              value={formData.parentName}
              onChange={(e) => setFormData({ ...formData, parentName: e.target.value })}
              className={`w-full pl-10 pr-3 py-2.5 rounded-lg border text-sm bg-surface-container-lowest focus:outline-none focus:ring-1 transition-all ${
                errors.parentName ? "border-error focus:ring-error" : "border-outline-variant focus:border-primary focus:ring-primary"
              }`}
            />
          </div>
          {errors.parentName && <p className="text-error text-xs mt-1 flex items-center gap-1"><AlertCircle className="w-3 h-3" /> {errors.parentName}</p>}
        </div>

        {/* Child's Name */}
        <div>
          <label className="block text-xs font-bold text-on-surface mb-1 uppercase tracking-wider">
            Child's / Patient's Name <span className="text-error">*</span>
          </label>
          <div className="relative">
            <User className="w-4 h-4 text-outline absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              placeholder="e.g. Aarav Kumar"
              value={formData.childName}
              onChange={(e) => setFormData({ ...formData, childName: e.target.value })}
              className={`w-full pl-10 pr-3 py-2.5 rounded-lg border text-sm bg-surface-container-lowest focus:outline-none focus:ring-1 transition-all ${
                errors.childName ? "border-error focus:ring-error" : "border-outline-variant focus:border-primary focus:ring-primary"
              }`}
            />
          </div>
          {errors.childName && <p className="text-error text-xs mt-1 flex items-center gap-1"><AlertCircle className="w-3 h-3" /> {errors.childName}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Phone Number */}
        <div>
          <label className="block text-xs font-bold text-on-surface mb-1 uppercase tracking-wider">
            Phone / WhatsApp <span className="text-error">*</span>
          </label>
          <div className="relative">
            <Phone className="w-4 h-4 text-outline absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="tel"
              placeholder="+91 98765 43210"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              className={`w-full pl-10 pr-3 py-2.5 rounded-lg border text-sm bg-surface-container-lowest focus:outline-none focus:ring-1 transition-all ${
                errors.phone ? "border-error focus:ring-error" : "border-outline-variant focus:border-primary focus:ring-primary"
              }`}
            />
          </div>
          {errors.phone && <p className="text-error text-xs mt-1 flex items-center gap-1"><AlertCircle className="w-3 h-3" /> {errors.phone}</p>}
        </div>

        {/* Email */}
        <div>
          <label className="block text-xs font-bold text-on-surface mb-1 uppercase tracking-wider">
            Email Address <span className="text-error">*</span>
          </label>
          <div className="relative">
            <Mail className="w-4 h-4 text-outline absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="email"
              placeholder="rajesh@example.com"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className={`w-full pl-10 pr-3 py-2.5 rounded-lg border text-sm bg-surface-container-lowest focus:outline-none focus:ring-1 transition-all ${
                errors.email ? "border-error focus:ring-error" : "border-outline-variant focus:border-primary focus:ring-primary"
              }`}
            />
          </div>
          {errors.email && <p className="text-error text-xs mt-1 flex items-center gap-1"><AlertCircle className="w-3 h-3" /> {errors.email}</p>}
        </div>

        {/* Age */}
        <div>
          <label className="block text-xs font-bold text-on-surface mb-1 uppercase tracking-wider">
            Age / DOB
          </label>
          <input
            type="text"
            placeholder="e.g. 5 Years"
            value={formData.childAge}
            onChange={(e) => setFormData({ ...formData, childAge: e.target.value })}
            className="w-full px-3 py-2.5 rounded-lg border border-outline-variant text-sm bg-surface-container-lowest focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Select Service */}
        <div>
          <label className="block text-xs font-bold text-on-surface mb-1 uppercase tracking-wider">
            Select Division / Service
          </label>
          <select
            value={formData.service}
            onChange={(e) => setFormData({ ...formData, service: e.target.value })}
            className="w-full px-3 py-2.5 rounded-lg border border-outline-variant text-sm bg-surface-container-lowest focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
          >
            <option value="Child Care (0-20 Years)">CUBBE Child Care (0-20 Years)</option>
            <option value="Rehab Care (Adults 20+)">CUBBE Rehab Care (Adults 20+)</option>
            <option value="CUBBE Outreach (Schools)">CUBBE Schools Program</option>
            <option value="CUBBE Outreach (Corporate)">CUBBE Corporate Wellness</option>
            <option value="Virtual / Teletherapy">Virtual / Online Consultation</option>
          </select>
        </div>

        {/* Select Therapy */}
        <div>
          <label className="block text-xs font-bold text-on-surface mb-1 uppercase tracking-wider">
            Select Therapy / Program
          </label>
          <select
            value={formData.therapy}
            onChange={(e) => setFormData({ ...formData, therapy: e.target.value })}
            className="w-full px-3 py-2.5 rounded-lg border border-outline-variant text-sm bg-surface-container-lowest focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
          >
            <option value="Comprehensive Diagnostic Assessment">Comprehensive Diagnostic Assessment</option>
            <option value="Speech & Language Therapy">Speech & Language Therapy</option>
            <option value="Occupational & Sensory Integration">Occupational & Sensory Integration</option>
            <option value="INTER-NEEDS Unified Program">INTER-NEEDS Unified Program</option>
            <option value="Applied Behavior Analysis (ABA)">Applied Behavior Analysis (ABA)</option>
            <option value="Special Education / Remedial">Special Education / Remedial</option>
            <option value="Cognitive Behavior Therapy (CBT)">Cognitive Behavior Therapy (CBT)</option>
            <option value="Mindfulness (ACT & MBCT)">Mindfulness (ACT & MBCT)</option>
            <option value="Couples / Family Counseling">Couples / Family Counseling</option>
            <option value="General Clinical Consultation">General Clinical Consultation</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Preferred Date */}
        <div>
          <label className="block text-xs font-bold text-on-surface mb-1 uppercase tracking-wider">
            Preferred Date <span className="text-error">*</span>
          </label>
          <div className="relative">
            <Calendar className="w-4 h-4 text-outline absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="date"
              value={formData.preferredDate}
              onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
              className={`w-full pl-10 pr-3 py-2.5 rounded-lg border text-sm bg-surface-container-lowest focus:outline-none focus:ring-1 transition-all ${
                errors.preferredDate ? "border-error focus:ring-error" : "border-outline-variant focus:border-primary focus:ring-primary"
              }`}
            />
          </div>
          {errors.preferredDate && <p className="text-error text-xs mt-1 flex items-center gap-1"><AlertCircle className="w-3 h-3" /> {errors.preferredDate}</p>}
        </div>

        {/* Preferred Time */}
        <div>
          <label className="block text-xs font-bold text-on-surface mb-1 uppercase tracking-wider">
            Preferred Time Window
          </label>
          <div className="relative">
            <Clock className="w-4 h-4 text-outline absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <select
              value={formData.preferredTime}
              onChange={(e) => setFormData({ ...formData, preferredTime: e.target.value })}
              className="w-full pl-10 pr-3 py-2.5 rounded-lg border border-outline-variant text-sm bg-surface-container-lowest focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
            >
              <option value="Morning (9:00 AM - 12:00 PM)">Morning (9:00 AM - 12:00 PM)</option>
              <option value="Afternoon (12:00 PM - 4:00 PM)">Afternoon (12:00 PM - 4:00 PM)</option>
              <option value="Evening (4:00 PM - 7:00 PM)">Evening (4:00 PM - 7:00 PM)</option>
            </select>
          </div>
        </div>
      </div>

      {/* Message / Concern */}
      <div>
        <label className="block text-xs font-bold text-on-surface mb-1 uppercase tracking-wider">
          Primary Concern / Message (Optional)
        </label>
        <div className="relative">
          <FileText className="w-4 h-4 text-outline absolute left-3.5 top-3 pointer-events-none" />
          <textarea
            rows={3}
            placeholder="Tell us briefly about developmental milestones, current challenges, or therapy history..."
            value={formData.message}
            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
            className="w-full pl-10 pr-3 py-2.5 rounded-lg border border-outline-variant text-sm bg-surface-container-lowest focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all resize-none"
          />
        </div>
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full bg-primary hover:bg-primary-container text-on-primary font-bold text-sm py-3.5 px-6 rounded-full transition-all duration-300 shadow-md hover:shadow-lg hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
      >
        {isSubmitting ? (
          <>
            <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
            <span>Processing Request...</span>
          </>
        ) : (
          <span>Confirm Appointment Request</span>
        )}
      </button>

      <p className="text-[11px] text-outline text-center">
        🔒 Confidential clinical request. Our care coordinator will contact you to confirm timing.
      </p>
    </form>
  );
}
