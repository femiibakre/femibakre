import type { Metadata } from "next";
import { Inter, Fraunces } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { BackBar } from "@/components/BackBar";
import { Footer } from "@/components/Footer";
import { DynamicIsland } from "@/components/DynamicIsland";
import { MediaGuard } from "@/components/ProtectedMedia";
import { content } from "@/lib/content";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
  style: ["normal", "italic"],
});

// EDIT ME: site-wide metadata (browser tab title, search/social previews).
export const metadata: Metadata = {
  metadataBase: new URL(content.siteUrl),
  title: `${content.name} — ${content.title}`,
  description: content.description,
  openGraph: {
    title: `${content.name} — ${content.title}`,
    description: content.description,
    siteName: content.name,
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${content.name} — ${content.title}`,
    description: content.description,
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${fraunces.variable} h-full`}
    >
      <body className="flex min-h-full flex-col overflow-x-clip">
        <MediaGuard />
        <DynamicIsland />
        <div className="relative z-10 mx-auto w-full max-w-[1180px] px-4 sm:px-8">
          <Header />
          <BackBar />
          {children}
          <Footer />
        </div>
      </body>
    </html>
  );
}
