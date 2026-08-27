import type { Metadata, Viewport } from "next";
import "./globals.css";

const SITE_URL = "https://www.phoenixtaxaccountancy.co.uk";

const organisationSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "AccountingService",
      "@id": `${SITE_URL}/#accounting-service`,
      name: "Phoenix Tax Accountancy Ltd",
      url: SITE_URL,
      logo: "https://d2xsxph8kpxj0f.cloudfront.net/106322544/eLqpbjXgNmpJfFuyCS5D6E/phoenix_logo_official_745130d9.png",
      image: "https://d2xsxph8kpxj0f.cloudfront.net/106322544/eLqpbjXgNmpJfFuyCS5D6E/phoenix_logo_official_745130d9.png",
      telephone: "+447518075357",
      email: "info@phoenixtaxaccountancy.co.uk",
      areaServed: ["Hounslow", "West London", "Birmingham", "Dudley", "Wolverhampton", "United Kingdom"],
      sameAs: [
        "https://www.facebook.com/p/Viorica-Gabriela-Sferlea-100090446348957/",
        "https://www.instagram.com/gabrielasferlea?igsh=MXdnNWdlNGMzeW81bA==",
        "https://www.tiktok.com/@gabriela.sferlea?_r=1&_t=ZN-94sHOlQrST9",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "Phoenix Tax Accountancy",
      publisher: { "@id": `${SITE_URL}/#accounting-service` },
      inLanguage: "en-GB",
    },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Tax Return & Accountants in London | Phoenix Tax",
    template: "%s | Phoenix Tax Accountancy",
  },
  description: "Accountants for tax returns, self assessment, VAT, payroll and pension filing in London, West London and the West Midlands. Free consultation.",
  keywords: ["Romanian speaking accountant London", "self assessment accountant Hounslow", "CIS tax refund accountant London", "VAT return accountant West London", "payroll services Hounslow", "HMRC enquiry defence accountant", "MTD ITSA accountant London"],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: SITE_URL,
    siteName: "Phoenix Tax Accountancy",
    title: "Tax Return & Accountants in London | Phoenix Tax",
    description: "Tax returns, self assessment, VAT, payroll and HMRC support from qualified accountants.",
    images: [{ url: "https://d2xsxph8kpxj0f.cloudfront.net/106322544/eLqpbjXgNmpJfFuyCS5D6E/phoenix_logo_official_745130d9.png", alt: "Phoenix Tax Accountancy" }],
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-GB">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Cinzel:wght@400;500;600;700&family=Inter:wght@400;500;600;700;800&family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;0,800;1,600;1,700&display=swap" rel="stylesheet" />
      </head>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organisationSchema) }} />
        {children}
      </body>
    </html>
  );
}
