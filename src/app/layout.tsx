import type { Metadata } from "next";
import { Playfair_Display, Outfit } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import RoteiroModal from "@/components/RoteiroModal";
import { ModalProvider } from "@/context/ModalContext";
import fs from "fs";
import path from "path";

// Carregamento síncrono do arquivo de configuração no build (SSG)
const companyPath = path.join(process.cwd(), "src/content/company.json");
const company = JSON.parse(fs.readFileSync(companyPath, "utf-8"));

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${company.name} - ${company.slogan}`,
    template: `%s | ${company.name}`
  },
  description: company.description,
  keywords: [
    "turismo são joão del rei",
    "serra de são josé",
    "roteiro personalizado minas gerais",
    "caça ao tesouro infantil",
    "ecoturismo são joão del rei",
    "guia de turismo são joão del rei",
    "turismo familiar minas gerais"
  ],
  authors: [{ name: company.name }],
  creator: company.name,
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "https://vemtambemturismo.com.br",
    title: `${company.name} - ${company.slogan}`,
    description: company.description,
    siteName: company.name,
    images: [
      {
        url: "https://vemtambemturismo.com.br/og-image.jpg",
        width: 1200,
        height: 630,
        alt: `${company.name} - Turismo de Experiência`
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: `${company.name} - ${company.slogan}`,
    description: company.description,
    images: ["https://vemtambemturismo.com.br/og-image.jpg"]
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1
    }
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Schema.org JSON-LD para LocalBusiness (SEO local avançado)
  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "TravelAgency",
    "name": company.name,
    "image": "https://vemtambemturismo.com.br/logo.png",
    "@id": "https://vemtambemturismo.com.br/#agency",
    "url": "https://vemtambemturismo.com.br",
    "telephone": company.phone,
    "email": company.email,
    "priceRange": "$$",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "São João del Rei",
      "addressRegion": "MG",
      "addressCountry": "BR"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": -21.1352,
      "longitude": -44.2618
    },
    "areaServed": [
      {
        "@type": "AdministrativeArea",
        "name": "São João del Rei"
      },
      {
        "@type": "AdministrativeArea",
        "name": "Tiradentes"
      },
      {
        "@type": "AdministrativeArea",
        "name": "Serra de São José"
      }
    ],
    "sameAs": [
      company.instagram
    ]
  };

  return (
    <html
      lang="pt-BR"
      className={`${playfair.variable} ${outfit.variable} h-full antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
        />
        
        {/* Requisito 17: Injeção de Scripts de Analytics Gratuitos (Search Console, GA, Microsoft Clarity) */}
        {/* Google Analytics 4 */}
        <script async src="https://www.googletagmanager.com/gtag/js?id=G-MOCKID123"></script>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-MOCKID123');
            `
          }}
        />
        {/* Microsoft Clarity */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function(c,l,a,r,i,t,y){
                  c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
                  t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
                  y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
              })(window,document,"clarity","script","mockid123");
            `
          }}
        />

        {/* Integração com o Google Translate */}
        <Script
          id="google-translate-init"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              function googleTranslateElementInit() {
                new google.translate.TranslateElement({
                  pageLanguage: 'pt',
                  includedLanguages: 'pt,en,es,fr',
                  layout: google.translate.TranslateElement.InlineLayout.SIMPLE,
                  autoDisplay: false
                }, 'google_translate_element');
              }
            `
          }}
        />
        <Script
          src="//translate.google.com/translate_a/element.js?cb=googleTranslateElementInit"
          strategy="afterInteractive"
        />
      </head>
      <body className="min-h-full flex flex-col font-sans bg-beige-light text-charcoal">
        {/* Div âncora oculta requerida pelo Google Translate */}
        <div id="google_translate_element" style={{ display: 'none' }} />
        
        <ModalProvider>
          <Header />
          <main className="flex-grow pt-20">
            {children}
          </main>
          <Footer company={company} />
          <RoteiroModal />
          <WhatsAppButton />
        </ModalProvider>
      </body>
    </html>
  );
}
