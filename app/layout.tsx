import type { Metadata, Viewport } from "next";
import "./globals.css";

const SITE_URL = "https://www.phoenixtaxaccountancy.co.uk";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Tax Return & Accountants in London | Phoenix Tax",
    template: "%s | Phoenix Tax Accountancy",
  },
  description: "Accountants for tax returns, self assessment, VAT, payroll and pension filing in London, West London and the West Midlands. Free consultation.",
  keywords: ["tax return London", "accountant West London", "self assessment", "VAT returns", "payroll services", "pension filing", "HMRC enquiry defence", "Romanian accountant UK"],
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
      <body>{children}</body>
    </html>
  );
}
