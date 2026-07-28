import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const siteUrl = new URL("https://screenscribble.app");

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: "ScreenScribble | Draw Anywhere. Leave Nothing Behind.",
  description:
    "ScreenScribble is a lightweight Windows desktop utility that lets you draw over any application. Your annotations automatically disappear when you're done.",
  applicationName: "ScreenScribble",
  keywords: [
    "screen annotation",
    "Windows app",
    "presentations",
    "screen sharing",
    "code review",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: "/",
    title: "ScreenScribble | Draw Anywhere. Leave Nothing Behind.",
    description:
      "ScreenScribble is a lightweight Windows desktop utility that lets you draw over any application. Your annotations automatically disappear when you're done.",
    siteName: "ScreenScribble",
    images: [
      {
        url: "/og-image.svg",
        width: 1200,
        height: 630,
        alt: "ScreenScribble marketing preview",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "ScreenScribble | Draw Anywhere. Leave Nothing Behind.",
    description:
      "ScreenScribble is a lightweight Windows desktop utility that lets you draw over any application. Your annotations automatically disappear when you're done.",
    images: ["/og-image.svg"],
  },
  icons: {
    icon: "/logo-mark.svg",
    shortcut: "/logo-mark.svg",
    apple: "/logo-mark.svg",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#fbfbf8] text-zinc-950">
        {children}
      </body>
    </html>
  );
}
