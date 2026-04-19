import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://busybeever.com"),
  title: {
    default: "BB Realty & Auctions | Estate Auction Company in Kansas City",
    template: "%s",
  },
  description:
    "BB Realty & Auctions is a licensed, bonded, and insured auction company serving Kansas City, Eastern Kansas, and Western Missouri. Estate auctions, farm auctions, business liquidations, vehicle auctions, and real estate auctions.",
  keywords: [
    "auction company Kansas City",
    "estate auction Kansas City",
    "farm auction Missouri",
    "business liquidation Kansas City",
    "estate sale Kansas City",
    "BB Realty and Auctions",
    "Kansas City auctioneer",
    "Missouri auctioneer",
    "Kansas auctioneer",
    "estate liquidation",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://busybeever.com",
    siteName: "BB Realty & Auctions",
    title: "BB Realty & Auctions | Estate Auction Company in Kansas City",
    description:
      "Licensed, Bonded, and Insured Auction Company serving Kansas City, Eastern Kansas, and Western Missouri with trusted Business, Farm, and Estate Auctions.",
    images: [
      {
        url: "/images/logo.svg",
        width: 1024,
        height: 1024,
        alt: "BB Realty & Auctions Logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "BB Realty & Auctions | Estate Auction Company in Kansas City",
    description:
      "Licensed, Bonded, and Insured Auction Company serving Kansas City, Eastern Kansas, and Western Missouri.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: "https://busybeever.com",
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
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&family=Inter:wght@300;400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className={`${inter.className} bg-[#0a0a0a] text-white antialiased`}>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
