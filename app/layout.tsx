import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";

export const metadata: Metadata = {
  title: "Adrian Stark — AI Engineer & Founder",
  description:
    "Adrian Stark is an AI engineer and founder building AI-native products and creative tools.",
  metadataBase: new URL("https://portfolio-unistark.vercel.app"),
  openGraph: {
    title: "Adrian Stark — AI Engineer & Founder",
    description: "AI-native products, developer tools, and creative systems.",
    type: "website",
    siteName: "Stark",
  },
  twitter: {
    card: "summary_large_image",
    creator: "@0xuniStark",
    title: "Adrian Stark — AI Engineer & Founder",
    description: "AI-native products, developer tools, and creative systems.",
  },
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
    ],
  },
};

export const viewport: Viewport = {
  themeColor: "#030403",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${GeistSans.variable} ${GeistMono.variable}`}
      suppressHydrationWarning
    >
      <body className="font-sans grain">{children}</body>
    </html>
  );
}
