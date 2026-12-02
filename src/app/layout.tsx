import type { Metadata, Viewport } from "next";
import { Inter, Rubik } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import AppShell from "@/components/layout/AppShell";
import { IS_MOBILE_BUILD } from "@/lib/is-mobile-build";

// Google Analytics Measurement ID
const GA_MEASUREMENT_ID = "G-57C0PG4LK6";

// Inter is self-hosted by next/font, so there is no render-blocking request to
// fonts.googleapis.com and the fallback is size-adjusted to avoid layout shift.
// (The old setup preloaded two Geist fonts nothing used AND blocked rendering on
// a Google Fonts stylesheet for Inter.)
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

// Android app face: rounded-corner geometric, chunky at 800. Not preloaded
// (loader options must be literals); the app splash loads it explicitly, and
// the website never references it, so it never downloads there.
const rubik = Rubik({
  variable: "--font-app",
  subsets: ["latin"],
  display: "swap",
  preload: false,
});

// Runs before first paint: a relaunch within the same session skips the intro,
// so the splash never flashes on reload.
const LAUNCH_GUARD = "try{if(sessionStorage.getItem('convertify_splash_shown'))document.documentElement.setAttribute('data-launched','')}catch(e){}";

// Website Schema — linked to the root Organization entity via @id.
// Note: SearchAction is omitted because Google retired Sitelinks Search Box
// and /all-tools does not execute ?q= queries.
const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": "https://convertify.work/#website",
  name: "Convertify",
  url: "https://convertify.work",
  inLanguage: "en",
  publisher: {
    "@id": "https://convertify.work/#organization",
  },
};

// Organization Schema — single authoritative entity node referenced across pages
const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": "https://convertify.work/#organization",
  name: "Convertify",
  url: "https://convertify.work",
  foundingDate: "2024-01-01",
  description:
    "Convertify builds free, privacy-first PDF, image, and data conversion tools that run locally in the browser with zero server uploads.",
  logo: {
    "@type": "ImageObject",
    "@id": "https://convertify.work/#logo",
    url: "https://convertify.work/images/Convertify.png",
    width: 512,
    height: 512
  },
  knowsAbout: [
    "PDF manipulation",
    "PDF compression",
    "Image conversion",
    "Document privacy",
    "Browser-based file processing",
    "Client-side cryptography",
  ],
  // Official listings, so search engines and AI answers can tell this
  // Convertify apart from unrelated apps with the same name.
  sameAs: [
    "https://play.google.com/store/apps/details?id=com.convertify.work",
    "https://chromewebstore.google.com/detail/bccnoegccgifcibpnmhaaehlpoaojpkb",
    "https://www.producthunt.com/products/convertify-3",
  ],
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "customer support",
    email: "support@convertify.work",
    url: "https://convertify.work/contact",
  }
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: IS_MOBILE_BUILD ? "#FFFFFF" : "#ffffff",
};

export const metadata: Metadata = {
  title: {
    default: IS_MOBILE_BUILD ? "Convertify" : "Convertify — Free Online PDF Tools (No Upload, No Sign-up)",
    // No " | Convertify" suffix. Google truncates titles around 60 characters
    // and the brand costs 13 of them on a domain nobody searches by name yet,
    // pushing the actual keywords out of the visible SERP snippet. Page titles
    // below carry the brand only where it earns its space. The Android shell
    // uses the short app name so recents never show website SEO strings.
    template: "%s",
  },
  description: "40+ free PDF tools: merge, compress, convert, edit & sign PDFs in your browser. Files never leave your device — no uploads, no sign-up, no watermarks. Works on Windows, Mac, iPhone & Android.",
  applicationName: "Convertify",
  authors: [{ name: "Convertify Team" }],
  icons: {
    icon: [
      { url: '/icon.png', sizes: '512x512', type: 'image/png' },
      { url: '/favicon.png', sizes: '512x512', type: 'image/png' },
      { url: '/images/Convertify.png', sizes: '512x512', type: 'image/png' },
    ],
    apple: '/images/Convertify.png',
    shortcut: '/icon.png',
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://convertify.work",
    siteName: "Convertify",
    title: "Convertify — Free Online PDF Tools (No Upload, No Sign-up)",
    description: "40+ free PDF tools: merge, compress, convert, edit & sign PDFs in your browser. Files never leave your device — no uploads, no sign-up, no watermarks.",
    images: [
      {
        url: "https://convertify.work/images/og-banner.png",
        width: 1200,
        height: 630,
        alt: "Convertify - Free Online PDF & File Converter Tools",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Convertify — Free PDF Tools (No Upload Required)",
    description: "Merge, compress, convert & edit PDFs in your browser. 100% private — files never leave your device. Free, no sign-up.",
    images: ["https://convertify.work/images/og-banner.png"],
    creator: "@convertify",
  },
  verification: {
    google: "ghwXtP5nTeKojcTtLh5jNBXQOHfhcwBGfwiLLO0_4Yc",
  },
  metadataBase: new URL("https://convertify.work"),
  // Additional SEO metadata
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning={IS_MOBILE_BUILD}>
      <head>
        {IS_MOBILE_BUILD && <script dangerouslySetInnerHTML={{ __html: LAUNCH_GUARD }} />}
        {/* Sitemap Link for Search Engines */}
        <link rel="sitemap" type="application/xml" href="/sitemap.xml" />

        {/* Structured Data - Website */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
        {/* Structured Data - Organization */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
      </head>
      {!IS_MOBILE_BUILD && (
        <>
      {/* Google Analytics: after load and idle, so gtag.js never competes with the page on slow phones. */}
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
        strategy="lazyOnload"
      />
      <Script id="google-analytics" strategy="lazyOnload">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${GA_MEASUREMENT_ID}', {\
            'send_page_view': true,\
            'anonymize_ip': true\
          });
        `}
      </Script>
        </>
      )}
      <body
        className={`${IS_MOBILE_BUILD ? rubik.variable : inter.variable} antialiased min-h-screen flex flex-col ${IS_MOBILE_BUILD ? "mobile-root" : "bg-slate-50"}`}
      >
        <AppShell>
          {children}
        </AppShell>
      </body>
    </html>
  );
}
