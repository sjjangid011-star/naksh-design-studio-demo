import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import Script from "next/script";
import "./globals.css";
import { siteConfig, withBasePath } from "@/lib/siteConfig";
import { LenisDesktopProvider } from "@/lib/lenis";
import { Wordmark } from "@/components/brand/Wordmark";
import { Header } from "@/components/layout/Header";
import { MobileActionBar } from "@/components/layout/MobileActionBar";
import { Footer } from "@/components/layout/Footer";
import { MotionProvider } from "@/components/ui/MotionProvider";

const newsreader = localFont({
  src: [
    {
      path: "./fonts/newsreader/Newsreader-Variable.woff2",
      weight: "400 600",
      style: "normal",
    },
  ],
  display: "swap",
  adjustFontFallback: "Times New Roman",
  variable: "--font-newsreader",
});

const plusJakartaSans = localFont({
  src: [
    {
      path: "./fonts/plus-jakarta-sans/PlusJakartaSans-Variable.woff2",
      weight: "400 700",
      style: "normal",
    },
  ],
  display: "swap",
  adjustFontFallback: "Arial",
  variable: "--font-plus-jakarta",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#F4F2EE",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.origin),
  title: {
    default: "Naksh Design Studio — Interior Design and Construction",
    template: "%s — Naksh Design Studio",
  },
  description: siteConfig.description,
  alternates: {
    canonical: withBasePath("/"),
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: siteConfig.brandName,
    title: "Naksh Design Studio — Interior Design and Construction",
    description: siteConfig.description,
    images: [
      {
        url: withBasePath("/images/og/og-image.png"),
        width: 1200,
        height: 630,
        alt: "Naksh Design Studio — 2D plans, 3D visuals and interior construction",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Naksh Design Studio — Interior Design and Construction",
    description: siteConfig.description,
    images: [withBasePath("/images/og/og-image.png")],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const gaId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    name: siteConfig.brandName,
    description: siteConfig.description,
    url: siteConfig.url,
    areaServed: "IN",
  };

  return (
    <html
      lang="en-IN"
      className={`${newsreader.variable} ${plusJakartaSans.variable}`}
    >
      <body className="font-body bg-paper text-ink antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[60] focus:rounded-control focus:bg-ink focus:px-4 focus:py-3 focus:text-[16px] focus:font-medium focus:text-paper"
        >
          Skip to content
        </a>

        <MotionProvider>
          <Header
            shortWordmark={
              <Wordmark
                variant="short"
                responsiveWidths={{ mobile: 114, desktop: 148 }}
              />
            }
            fullWordmark={<Wordmark variant="full" width={232} />}
            emailPlaceholderActive={siteConfig.email.isPlaceholder}
          />

          <main id="main-content" className="min-h-screen">
            {children}
          </main>

          <Footer />
          <MobileActionBar />
        </MotionProvider>
        <LenisDesktopProvider />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />

        {gaId ? (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
              strategy="afterInteractive"
            />
            <Script id="ga-init" strategy="afterInteractive">
              {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${gaId}');`}
            </Script>
          </>
        ) : null}
      </body>
    </html>
  );
}
