import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { SoundFeedback } from "@/components/sound/sound-feedback";
import "./globals.css";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Informer",
  description:
    "Informes ADI-R, ADOS-2, CUMANES y CARAS-R para profesionales clínicos",
  icons: {
    icon: "/icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${inter.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col font-sans">
        {children}
        <SoundFeedback />
      </body>
    </html>
  );
}
