import type { Metadata } from "next";
import { Oswald, Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { BackToTop } from "@/components/layout/BackToTop";
import { FloatingActions } from "@/components/layout/FloatingActions";
import { business } from "@/data/business";

const oswald = Oswald({
  variable: "--font-oswald",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const plex = Inter({
  variable: "--font-plex",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Pittsburg Tires And Wheels | New & Used Tires in Pittsburg, CA",
  description: business.description,
  openGraph: {
    title: "Pittsburg Tires And Wheels",
    description: business.description,
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${oswald.variable} ${plex.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-asphalt pb-14 text-chalk sm:pb-0">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <BackToTop />
        <FloatingActions />
      </body>
    </html>
  );
}
