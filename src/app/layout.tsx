import type { Metadata } from "next";
import { Familjen_Grotesk, Instrument_Serif, Inter, JetBrains_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";

const familjen = Familjen_Grotesk({
  variable: "--f-display",
  subsets: ["latin"],
  weight: ["500", "700"],
});

const instrumentSerif = Instrument_Serif({
  variable: "--f-serif",
  subsets: ["latin"],
  weight: "400",
  style: "italic",
});

const inter = Inter({
  variable: "--f-body",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--f-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

const description =
  "Lilainie Adjei-Addo works where research, design and AI meet. She studies why people engage or walk away, and designs programs, services and products around how they actually behave.";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.lilainie.com"),
  title: {
    default: "Lilainie Adjei-Addo | Research, service design and AI",
    template: "%s | Lilainie Adjei-Addo",
  },
  description,
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Lilainie Adjei-Addo",
    title: "Lilainie Adjei-Addo | Research, service design and AI",
    description,
    locale: "en_CA",
  },
  twitter: {
    card: "summary_large_image",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      data-scroll-behavior="smooth"
      className={`${familjen.variable} ${instrumentSerif.variable} ${inter.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body className="min-h-full flex flex-col bg-white text-ink font-body">
        <a className="skip" href="#top">
          Skip to content
        </a>
        <Nav />
        <main id="top" className="flex-1">
          {children}
        </main>
        <Footer />
        <Reveal />
        <Analytics />
      </body>
    </html>
  );
}
