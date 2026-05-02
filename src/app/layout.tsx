import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import DentistSchema from "@/components/seo/DentistSchema";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.dentcraftdentalclinic.com"),
  title: {
    default: "Best Dental Clinic in Noida Sector-104 | Dentcraft Multispeciality Dental",
    template: "%s | Dentcraft Dental Clinic Noida",
  },
  description:
    "Dentcraft Multispeciality Dental Clinic in Noida Sector-104 offers dental implants, painless RCT, braces, clear aligners, smile design & 13+ specialties. 4.9★ rated. Call +91-8448262006.",
  keywords: [
    "dental clinic Noida", "dentist Noida Sector-104", "dental implants Noida",
    "root canal treatment Noida", "teeth whitening Noida", "braces Noida",
    "clear aligners Noida", "smile design Noida", "best dentist Noida NCR",
  ],
  authors: [{ name: "Dentcraft Multispeciality Dental Clinic" }],
  creator: "Dentcraft Dental Clinic",
  publisher: "Dentcraft Dental Clinic",
  robots: { index: true, follow: true, googleBot: { index: true, follow: true } },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://www.dentcraftdentalclinic.com",
    siteName: "Dentcraft Multispeciality Dental Clinic",
    title: "Best Dental Clinic in Noida Sector-104 | Dentcraft",
    description:
      "Award-winning multispeciality dental clinic in Noida. Implants, RCT, aligners, smile design & more. 4.9★ Google rating. Book your appointment today.",
    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Dentcraft Multispeciality Dental Clinic Noida",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Best Dental Clinic in Noida | Dentcraft",
    description: "Award-winning dental clinic in Noida Sector-104. Book online.",
    images: ["/images/og-image.jpg"],
  },
  alternates: {
    canonical: "https://www.dentcraftdentalclinic.com",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <head>
        <DentistSchema />
        <meta name="theme-color" content="#0d9488" />
        <meta name="geo.region" content="IN-UP" />
        <meta name="geo.placename" content="Noida, Uttar Pradesh" />
        <meta name="geo.position" content="28.5402812;77.3677367" />
        <meta name="ICBM" content="28.5402812, 77.3677367" />
      </head>
      <body className="antialiased">
        <Header />
        <main>{children}</main>
        <Footer />
        <a
          href="https://wa.me/918448262006?text=Hi%2C%20I%20would%20like%20to%20book%20an%20appointment%20at%20Dentcraft%20Dental%20Clinic"
          className="whatsapp-float"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
        >
          <svg width="28" height="28" viewBox="0 0 24 24" fill="white">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
          </svg>
        </a>
      </body>
    </html>
  );
}
