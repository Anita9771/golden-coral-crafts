import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import WhatsAppButton from "@/components/WhatsAppButton";
import Footer from "@/components/Footer";
import Header from "@/components/Header";

const inter = Inter({ 
  subsets: ["latin"],
  variable: "--font-inter",
});

const playfair = Playfair_Display({ 
  subsets: ["latin"],
  variable: "--font-playfair",
});

export const metadata: Metadata = {
  title: "Golden Coral Crafts - Premium Coral Beads & Luxury Coral Jewelry | Authentic Handcrafted Pieces",
  description: "Discover our exquisite collection of premium coral beads, coral jewelry with gold accents, and gemstone-decorated pieces. Authentic, handcrafted traditional jewelry for weddings and special occasions. Order via WhatsApp.",
  keywords: "coral beads, coral jewelry, traditional jewelry, wedding beads, coral with gold, premium coral, handcrafted jewelry, coral gemstones",
  openGraph: {
    title: "Golden Coral Crafts - Premium Coral Beads & Luxury Coral Jewelry",
    description: "Authentic, handcrafted coral beads and luxury jewelry",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className="antialiased">
        <Header />
        <main>{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}

