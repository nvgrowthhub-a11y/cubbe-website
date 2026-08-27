"use client";

import React from "react";
import Link from "next/link";
import { ChevronRight, Sparkles } from "lucide-react";
import MotionWrapper from "./MotionWrapper";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface PageHeroProps {
  badge?: string;
  title: string;
  subtitle?: string;
  breadcrumbs?: BreadcrumbItem[];
  children?: React.ReactNode;
}

export default function PageHero({
  badge,
  title,
  subtitle,
  breadcrumbs = [],
  children,
}: PageHeroProps) {
  return (
    <section className="relative pt-12 pb-14 px-gutter max-w-container-max mx-auto overflow-hidden">
      {/* Decorative subtle background blobs */}
      <div className="absolute top-0 right-10 -mr-20 -mt-20 w-80 h-80 bg-primary-fixed rounded-full mix-blend-multiply filter blur-3xl opacity-25 pointer-events-none" />
      <div className="absolute bottom-0 left-10 -ml-20 -mb-20 w-72 h-72 bg-secondary-fixed rounded-full mix-blend-multiply filter blur-3xl opacity-30 pointer-events-none" />

      <div className="relative z-10 max-w-3xl mx-auto text-center">
        {/* Breadcrumbs */}
        {breadcrumbs.length > 0 && (
          <div className="flex items-center justify-center gap-1 text-xs text-outline mb-4 flex-wrap">
            <Link href="/" className="hover:text-primary transition-colors">
              Home
            </Link>
            {breadcrumbs.map((bc, idx) => (
              <React.Fragment key={idx}>
                <ChevronRight className="w-3 h-3 text-outline-variant" />
                {bc.href ? (
                  <Link href={bc.href} className="hover:text-primary transition-colors">
                    {bc.label}
                  </Link>
                ) : (
                  <span className="text-on-surface font-semibold">{bc.label}</span>
                )}
              </React.Fragment>
            ))}
          </div>
        )}

        {/* Badge */}
        {badge && (
          <MotionWrapper delay={0.05}>
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider mb-4 border border-primary/15">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{badge}</span>
            </div>
          </MotionWrapper>
        )}

        {/* Title */}
        <MotionWrapper delay={0.1}>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold font-manrope text-primary tracking-tight mb-4">
            {title}
          </h1>
        </MotionWrapper>

        {/* Subtitle */}
        {subtitle && (
          <MotionWrapper delay={0.2}>
            <p className="text-base sm:text-lg text-on-surface-variant leading-relaxed max-w-2xl mx-auto">
              {subtitle}
            </p>
          </MotionWrapper>
        )}

        {children && <div className="mt-6">{children}</div>}
      </div>
    </section>
  );
}
