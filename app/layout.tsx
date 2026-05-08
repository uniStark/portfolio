import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";

export const metadata: Metadata = {
  title: "Stark — AI Engineer & Founder",
  description:
    "High-leverage solo builder on the path to an AI-native company. Building AI-native products and creative tools.",
  metadataBase: new URL("https://portfolio-unistark.vercel.app"),
  openGraph: {
    title: "Stark — AI Engineer & Founder",
    description: "Building AI-native products and creative tools.",
    type: "website",
    siteName: "Stark",
  },
  twitter: {
    card: "summary_large_image",
    creator: "@0xuniStark",
    title: "Stark — AI Engineer & Founder",
    description: "Building AI-native products and creative tools.",
  },
  themeColor: "#000000",
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
    ],
  },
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
