import type { Metadata, Viewport } from "next";
import {
  DM_Sans,
  DM_Serif_Display,
  IBM_Plex_Mono,
} from "next/font/google";
import { Analytics } from "@vercel/analytics/next";

import "./globals.css";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
});

const dmSerif = DM_Serif_Display({
  variable: "--font-dm-serif",
  weight: "400",
  subsets: ["latin"],
});

const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-ibm-mono",
  weight: ["400", "500"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Harikrishnan Mahesh | Research, Engineering & Music",
  description:
    "Personal website of Harikrishnan Mahesh — exploring speech signal processing, machine learning, auditory neuroscience and music cognition.",
  keywords: [
    "Harikrishnan Mahesh",
    "Speech Signal Processing",
    "Dysarthric Speech Recognition",
    "EEG",
    "Auditory Neuroscience",
    "Carnatic Music Cognition",
  ],
  authors: [{ name: "Harikrishnan Mahesh" }],
  openGraph: {
    title: "Harikrishnan Mahesh | Research, Engineering & Music",
    description:
      "Research at the intersection of speech signal processing, machine learning, auditory neuroscience and music.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#111318",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${dmSans.variable} ${dmSerif.variable} ${ibmPlexMono.variable}`}>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
