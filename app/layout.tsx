import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Instrument_Serif, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Muhammed Nihal KP — AI & Data Science Developer",
  description:
    "Portfolio of Muhammed Nihal KP, B.Tech Artificial Intelligence & Data Science student at MES College of Engineering, Kuttippuram, building computer vision pipelines, intelligent systems, and full-stack software products.",
  keywords: [
    "Muhammed Nihal KP",
    "AI & Data Science Developer",
    "B.Tech Artificial Intelligence & Data Science",
    "MES College of Engineering Kuttippuram",
    "Machine Learning",
    "Computer Vision",
    "Next.js",
    "Python",
    "Portfolio",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-[#E5E8CE] text-[#263329] font-sans antialiased selection:bg-[#789575] selection:text-white">
        {children}
      </body>
    </html>
  );
}
