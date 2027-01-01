import type { Metadata, Viewport } from "next";
import { Arima, Hind_Madurai } from "next/font/google";
import { notFound } from "next/navigation";
import { EnquiryProvider } from "@/components/enquiry/enquiry-provider";
import { FloatingWhatsAppButton } from "@/components/layout/floating-whatsapp-button";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { WeddingWatermarkBackdrop } from "@/components/layout/wedding-watermark-backdrop";
import { siteConfig } from "@/content/site-config";
import { getDictionary, isValidLocale, locales } from "@/lib/i18n";
import "../globals.css";

const hindMadurai = Hind_Madurai({
  subsets: ["tamil", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-tamil-sans",
  display: "swap",
});

const arima = Arima({
  subsets: ["tamil", "latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display-tamil",
  display: "swap",
});

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export const viewport: Viewport = {
  themeColor: "#330002",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isValidLocale(locale)) {
    return {};
  }

  const dictionary = getDictionary(locale);
  const canonicalUrl = `${siteConfig.siteUrl}/${locale}`;

  return {
    metadataBase: new URL(siteConfig.siteUrl),
    title: dictionary.metadata.title,
    description: dictionary.metadata.description,
    alternates: {
      canonical: canonicalUrl,
      languages: {
        ta: `${siteConfig.siteUrl}/ta`,
        en: `${siteConfig.siteUrl}/en`,
        "x-default": `${siteConfig.siteUrl}/ta`,
      },
    },
    openGraph: {
      type: "website",
      locale: locale === "ta" ? "ta_LK" : "en_US",
      url: canonicalUrl,
      siteName: "NK Function Hall",
      title: dictionary.metadata.title,
      description: dictionary.metadata.description,
      images: [
        {
          url: siteConfig.media.heroPosterSrc,
          width: 1600,
          height: 900,
          alt: "NK Function Hall, Jaffna",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: dictionary.metadata.title,
      description: dictionary.metadata.description,
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!isValidLocale(locale)) {
    notFound();
  }

  const dictionary = getDictionary(locale);

  return (
    <html
      lang={locale}
      className={`${hindMadurai.variable} ${arima.variable}`}
    >
      <body className="relative min-h-screen bg-ivory-100 text-ink-900 antialiased">
        <WeddingWatermarkBackdrop />
        <EnquiryProvider>
          <div className="relative z-10 flex min-h-screen flex-col">
            <SiteHeader locale={locale} dictionary={dictionary} />
            <main id="main-content" className="flex-1">{children}</main>
            <SiteFooter locale={locale} dictionary={dictionary} />
            <FloatingWhatsAppButton label={dictionary.nav.enquireWhatsApp} />
          </div>
        </EnquiryProvider>
      </body>
    </html>
  );
}
