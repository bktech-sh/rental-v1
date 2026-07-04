import type { Metadata } from "next";
import { Outfit, Work_Sans } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const workSans = Work_Sans({
  variable: "--font-work-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const SITE_URL = "https://rantaudrive.example.com";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "RantauDrive — Self-Drive Cars & Scooters in West Sumatra",
    template: "%s · RantauDrive",
  },
  description:
    "Reliable self-drive cars, chauffeur trips, and scooters for exploring the Minangkabau highlands — Harau Valley, Lake Maninjau, Sianok Canyon. Transparent IDR pricing, clean vehicles, and genuine local know-how, based in Bukittinggi.",
  keywords: [
    "car rental Bukittinggi",
    "motorbike rental West Sumatra",
    "self drive Sumatera Barat",
    "scooter rental Padang",
    "Harau Valley trip",
    "Minangkabau airport transfer",
  ],
  authors: [{ name: "RantauDrive" }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: "RantauDrive",
    title: "RantauDrive — Self-Drive Cars & Scooters in West Sumatra",
    description:
      "Explore the Minangkabau highlands on your own terms. Clean, well-maintained cars and scooters with transparent pricing and local knowledge — from Bukittinggi to Harau, Maninjau, and Padang.",
  },
  twitter: {
    card: "summary_large_image",
    title: "RantauDrive — Self-Drive Cars & Scooters in West Sumatra",
    description:
      "Clean cars and scooters for the Minangkabau highlands. Transparent IDR pricing, 24/7 support, free delivery in Bukittinggi.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${outfit.variable} ${workSans.variable} h-full`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
