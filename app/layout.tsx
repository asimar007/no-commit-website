import "@/styles/globals.css";

import { callingCode, GeistMono, GeistSans } from "@/styles/fonts";

import { cn } from "@/styles/utils";

import { siteConfig } from "@/config/site";

import type { Metadata, Viewport } from "next";

export const metadata: Metadata = {
  title: {
    template: `%s · ${siteConfig.title}`,
    default: siteConfig.title,
  },
  description: siteConfig.description,
  creator: siteConfig.creator,
  keywords: siteConfig.keywords,
  authors: siteConfig.authors,
  verification: {
    google: "wS38Q2FRylTJj1_vZiYypshksOWTdqHBHAn42tU0-K4",
  },
  openGraph: {
    title: siteConfig.title,
    siteName: siteConfig.title,
    description: siteConfig.description,
    url: siteConfig.url,
    type: "website",
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: siteConfig.title,
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description,
    site: siteConfig.url,
    creator: siteConfig.creator,
    images: [siteConfig.ogImage],
  },
};

export const viewport: Viewport = {
  colorScheme: "only light",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={cn(
          callingCode.variable,
          GeistSans.variable,
          GeistMono.variable,
        )}
      >
        {children}
      </body>
    </html>
  );
}
