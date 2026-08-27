import type { Metadata } from "next";
import "./globals.css";
import { siteConfig } from "@/lib/siteConfig";
import { AppointmentModalProvider } from "@/components/appointment/AppointmentModalContext";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import AppointmentModal from "@/components/appointment/AppointmentModal";
import FloatingActions from "@/components/layout/FloatingActions";

export const metadata: Metadata = {
  title: {
    default: "CUBBE - Center for Brain Behavior Emotion | Delhi-NCR",
    template: "%s | CUBBE Developmental Health"
  },
  description: siteConfig.description,
  keywords: [
    "CUBBE",
    "Developmental Health",
    "Speech Therapy Delhi",
    "Occupational Therapy Delhi",
    "Child Psychology Delhi-NCR",
    "ADHD Assessment Delhi",
    "Autism Therapy Delhi",
    "Cognitive Behavior Therapy Delhi",
    "South Extension Therapy Clinic"
  ],
  authors: [{ name: "CUBBE Developmental Health" }],
  creator: "CUBBE Developmental Health",
  metadataBase: new URL("https://cubbe.org"),
  openGraph: {
    type: "website",
    locale: "en_IE",
    url: "https://cubbe.org",
    title: "CUBBE - Center for Brain Behavior Emotion",
    description: siteConfig.description,
    siteName: siteConfig.clinicName,
    images: [
      {
        url: siteConfig.logo,
        width: 1200,
        height: 630,
        alt: "CUBBE Developmental Health Center"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "CUBBE - Center for Brain Behavior Emotion",
    description: siteConfig.description,
    images: [siteConfig.logo]
  },
  robots: {
    index: true,
    follow: true
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen flex flex-col antialiased bg-background text-on-background">
        <AppointmentModalProvider>
          <Header />
          <main className="flex-grow">{children}</main>
          <Footer />
          <AppointmentModal />
          <FloatingActions />
        </AppointmentModalProvider>
      </body>
    </html>
  );
}
