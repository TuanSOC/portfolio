import React from "react";
import type { Metadata } from "next";
import { Barlow_Condensed, Geist, Geist_Mono } from "next/font/google";
import { CommandPalette } from "@/components/command-palette";
import { ChatWidget } from "@/components/chat-widget";
import "./globals.css";

const barlowCondensed = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-barlow-condensed",
});

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://portfolio.tinyly90891.workers.dev"),
  title: "Pham Minh Tuan — Cybersecurity, Systems & Infrastructure Engineer",
  description:
    "Cybersecurity, Systems & Infrastructure Engineer with hands-on experience in production Linux/Proxmox/Kafka infrastructure, OSI networking, SOC & Incident Response, AI automation & scripting, and security R&D.",
  openGraph: {
    title: "Pham Minh Tuan — Cybersecurity, Systems & Infrastructure Engineer",
    description:
      "Production Linux/Proxmox/Kafka infrastructure, OSI networking, SOC & Incident Response, AI automation & scripting, and security R&D.",
    images: [{ url: "/images/work-ai-detection.jpg", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Pham Minh Tuan — Cybersecurity, Systems & Infrastructure Engineer",
    images: ["/images/work-ai-detection.jpg"],
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Pham Minh Tuan",
  jobTitle: "Cybersecurity, Systems & Infrastructure Engineer",
  url: "https://portfolio.tinyly90891.workers.dev",
  email: "mailto:tinyly90891@gmail.com",
  telephone: "+84981052217",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Ho Chi Minh City",
    addressCountry: "VN",
  },
  sameAs: [
    "https://github.com/TuanSOC",
    "https://www.linkedin.com/in/tuan-pham-8abb3a335/",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${barlowCondensed.variable} ${geist.variable} ${geistMono.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </head>
      <body className="font-sans bg-background text-foreground antialiased">
        {children}
        <CommandPalette />
        <ChatWidget />
      </body>
    </html>
  );
}
