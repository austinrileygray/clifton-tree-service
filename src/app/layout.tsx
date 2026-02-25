import type { Metadata } from "next";
import { Barlow, Rubik } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { BUSINESS } from "@/lib/constants";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

const barlow = Barlow({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-barlow",
  display: "swap",
});

const rubik = Rubik({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-rubik",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default:
      "Tree Service Leavenworth WA | Tree Removal & Pruning | Clifton Tree Service",
    template: "%s | Clifton Tree Service",
  },
  description:
    "We offer arborist services in Leavenworth, Lake Wenatchee, Plain, and Cashmere. Tree removal, pruning, stump grinding, and wildfire mitigation.",
  metadataBase: new URL(BUSINESS.url),
  openGraph: {
    type: "website",
    locale: "en_US",
    url: BUSINESS.url,
    siteName: BUSINESS.name,
    title:
      "Tree Service Leavenworth WA | Tree Removal & Pruning | Clifton Tree Service",
    description:
      "We offer arborist services in Leavenworth, Lake Wenatchee, Plain, and Cashmere.",
  },
  twitter: {
    card: "summary_large_image",
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: BUSINESS.url,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "TreeService",
  name: BUSINESS.name,
  url: BUSINESS.url,
  telephone: BUSINESS.phoneFormatted,
  email: BUSINESS.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: BUSINESS.address.street,
    addressLocality: BUSINESS.address.city,
    addressRegion: BUSINESS.address.state,
    postalCode: BUSINESS.address.zip,
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 47.5962,
    longitude: -120.6615,
  },
  areaServed: BUSINESS.serviceAreas,
  openingHoursSpecification: {
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    opens: "09:00",
    closes: "17:00",
  },
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: String(BUSINESS.googleRating),
    reviewCount: String(BUSINESS.googleReviewCount),
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/images/favicon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/images/webclip.svg" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={`${barlow.variable} ${rubik.variable} font-barlow`}>
        <Header />
        <main>{children}</main>
        <Footer />

        {/* Google Analytics */}
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${BUSINESS.gaId}`}
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${BUSINESS.gaId}');
          `}
        </Script>
      </body>
    </html>
  );
}
