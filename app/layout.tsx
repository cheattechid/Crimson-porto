import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Arden Voss — Fullstack Developer",
  description: "Premium developer portfolio for Arden Voss, specializing in Flutter, Next.js, backend engineering, and scalable digital products.",
  keywords: ["Arden Voss", "Fullstack Developer", "Flutter Developer", "Next.js Developer", "Backend Engineer"],
  openGraph: {
    title: "Arden Voss — Fullstack Developer",
    description: "Premium digital products built with product thinking and scalable engineering.",
    type: "website",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#070707",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
