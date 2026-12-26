import "./globals.css";
import type { Metadata, Viewport } from "next";
import type { CSSProperties, ReactNode } from "react";
import { Toaster } from "react-hot-toast";
import { siteConfig, cssVariables, googleFontsUrl } from "../site.config";

const { brand, colors } = siteConfig;

function resolveSiteUrl(): string {
  const raw =
    process.env.NEXT_PUBLIC_SITE_URL?.trim() ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL.trim()}`
      : "https://eslam-elkholy.vercel.app");

  const withProtocol = /^https?:\/\//i.test(raw) ? raw : `https://${raw}`;
  return withProtocol.replace(/\/+$/, "");
}

const siteUrl = resolveSiteUrl();

const siteName = brand.name;
const description = brand.description;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${brand.name} | ${brand.englishName}`,
    template: `%s | ${brand.shortName}`,
  },
  description,
  applicationName: brand.shortName,
  keywords: [
    "إسلام الخولي",
    "إسلام الخولي للأثاث",
    "إسلام الخولي للأثاث الفاخر",
    "Eslam Elkholy",
    "Eslam Elkholy Luxury Furniture",
    "أثاث دمياط",
    "معرض أثاث دمياط الشعراء",
    "غرف نوم فاخرة",
    "غرف سفرة",
    "صالونات وركنات",
  ],
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    locale: brand.locale,
    url: "/",
    siteName,
    title: `${brand.name} — ${brand.tagline}`,
    description,
    images: [
      {
        url: brand.ogImage,
        width: 1000,
        height: 1000,
        alt: siteName,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${brand.name} — ${brand.tagline}`,
    description,
    images: [brand.twitterImage],
  },
};

export const viewport: Viewport = {
  themeColor: colors.charcoal,
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang={brand.lang}
      dir={brand.dir}
      className="dark"
      style={cssVariables() as CSSProperties}
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="stylesheet" href={googleFontsUrl} />
      </head>
      <body className="bg-background text-alabaster font-sans antialiased selection:bg-champagne selection:text-charcoal">
        <Toaster
          position="top-center"
          toastOptions={{
            duration: 3500,
            style: {
              direction: brand.dir,
              fontFamily: '"Cairo", "Montserrat", sans-serif',
              background: colors.panel,
              color: colors.alabaster,
              border: "1px solid rgba(184, 155, 114, 0.35)",
              borderRadius: "0px",
              padding: "12px 18px",
              fontSize: "14px",
            },
            success: {
              iconTheme: { primary: colors.champagne, secondary: colors.charcoal },
            },
            error: {
              iconTheme: { primary: colors.danger, secondary: colors.charcoal },
            },
          }}
        />
        {children}
      </body>
    </html>
  );
}
