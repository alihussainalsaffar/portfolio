import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import SmoothScroll from "@/components/providers/SmoothScroll";
import LoadingScreen from "@/components/chrome/LoadingScreen";
import CursorGlow from "@/components/chrome/CursorGlow";
import Navbar from "@/components/chrome/Navbar";
import Minimap from "@/components/chrome/Minimap";
import AchievementToasts from "@/components/chrome/AchievementToasts";
import { siteConfig } from "@/lib/config";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

const TAGLINE = "Software Engineer — Game, Web & iOS Developer";
const SUMMARY =
  "Ali Hussain Alsaffar — software engineer from Bahrain building full-stack web, iOS and game projects. Final-year B.ICT student at Bahrain Polytechnic and developer at Reboot 01, and a proven team leader across Swift, C#, Go, JavaScript and .NET.";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} — ${TAGLINE}`,
    template: `%s — ${siteConfig.name}`,
  },
  description: SUMMARY,
  keywords: [
    "Ali Alsaffar",
    "Ali Hussain Alsaffar",
    "Software Engineer",
    "Full-Stack Developer",
    "iOS Developer",
    "Game Developer",
    "Unity Developer",
    "Swift",
    "C#",
    "Go",
    "JavaScript",
    "Bahrain",
    "Bahrain Polytechnic",
    "Reboot 01",
    "internship",
  ],
  authors: [{ name: siteConfig.name }],
  creator: siteConfig.name,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.url,
    title: `${siteConfig.name} — ${TAGLINE}`,
    description: SUMMARY,
    siteName: siteConfig.name,
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} — ${TAGLINE}`,
    description: SUMMARY,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#0a0a0b",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
    >
      <body className="bg-void font-sans text-zinc-300 antialiased">
        <SmoothScroll>
          <LoadingScreen />
          <CursorGlow />
          <Navbar />
          <Minimap />
          <AchievementToasts />
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}
