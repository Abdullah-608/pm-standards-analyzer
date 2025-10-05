import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { QueryProvider } from "@/components/providers/QueryProvider";
import GlobalErrorHandler from "@/components/GlobalErrorHandler";
import PDFLoadingStatus from "@/components/PDFLoadingStatus";

const inter = Inter({ 
  subsets: ["latin"],
  display: 'swap',
  preload: true,
  variable: '--font-inter',
});

export const metadata: Metadata = {
  title: "PM Standards Hub",
  description: "Explore and compare project management standards with AI-powered insights. Browse PMBOK, PRINCE2, and ISO 21500.",
  keywords: ['project management', 'PMBOK', 'PRINCE2', 'ISO 21500', 'standards', 'comparison', 'AI'],
  authors: [{ name: 'PM Standards Hub' }],
  icons: {
    icon: '/favicon.svg',
    shortcut: '/favicon.svg',
    apple: '/favicon.svg',
  },
  openGraph: {
    title: 'PM Standards Hub',
    description: 'AI-powered project management standards repository',
    type: 'website',
  },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#fef3e2' },
    { media: '(prefers-color-scheme: dark)', color: '#fef3e2' }
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} dark`}>
      <body className={`${inter.className} antialiased`}>
        <GlobalErrorHandler />
        <QueryProvider>
          {children}
          <PDFLoadingStatus />
        </QueryProvider>
      </body>
    </html>
  );
}