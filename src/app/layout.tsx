import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "MR.TRENDY — Wear Your Attitude",
    template: "%s — MR.TRENDY",
  },
  description: "Youth-centric fashion brand: bold styles, seasonal drops, and trending fits.",
  metadataBase: new URL("https://mrtrendy.example.com"),
  openGraph: {
    title: "MR.TRENDY — Wear Your Attitude",
    description: "Explore the latest youth fashion, fresh fits, and bold styles.",
    url: "/",
    siteName: "MR.TRENDY",
    images: [
      { url: "/logo.jpg", width: 1200, height: 630, alt: "MR.TRENDY" },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "MR.TRENDY — Wear Your Attitude",
    description: "Explore the latest youth fashion, fresh fits, and bold styles.",
    images: ["/logo.jpg"],
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
