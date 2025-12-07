import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { LanguageProvider } from "@/contexts/LanguageContext";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Fluturat - Festivali i Këngës për Fëmijë | Kumanovë",
    template: "%s | Fluturat Festival",
  },
  description: "Festivali i Këngës për Fëmijë \"Fluturat\" - Një traditë e gjatë e muzikës dhe kulturës për fëmijë në Kumanovë",
  keywords: ["Fluturat", "festival", "fëmijë", "këngë", "Kumanovë", "muzikë", "kulturë", "North Macedonia"],
  authors: [{ name: "Fluturat Festival" }],
  creator: "Fluturat Festival",
  openGraph: {
    type: "website",
    locale: "sq_AL",
    url: "https://fluturat.kumanovo.mk",
    siteName: "Fluturat Festival",
    title: "Fluturat - Festivali i Këngës për Fëmijë",
    description: "Festivali vjetor i muzikës për fëmijë në Kumanovë",
  },
  twitter: {
    card: "summary_large_image",
    title: "Fluturat - Festivali i Këngës për Fëmijë",
    description: "Festivali vjetor i muzikës për fëmijë në Kumanovë",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="sq" className="scroll-smooth">
      <body className={`${inter.variable} font-sans antialiased`}>
        <LanguageProvider>
          <Header />
          {children}
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}
