import type { Metadata, Viewport } from "next";
import { Instrument_Serif, Manrope, IBM_Plex_Mono } from "next/font/google";
import { MotionProvider } from "@/components/motion/MotionProvider";
import "./globals.css";

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-manrope",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-ibm-plex-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "SASMIRA — The Science of Transformation | Est. 1950",
  description:
    "The Synthetic & Art Silk Mills' Research Association (SASMIRA). Advancing the textile and education industries through scientific research, technological innovation and human ingenuity since 1950.",
};

export const viewport: Viewport = {
  themeColor: "#101C24",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${instrumentSerif.variable} ${manrope.variable} ${ibmPlexMono.variable}`}
    >
      <body className="bg-[var(--hero-deep-shadow)] text-[var(--hero-text-primary)] antialiased selection:bg-[var(--archival-ivory)] selection:text-[var(--carbon-black)]">
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}

