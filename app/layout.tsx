import type { Metadata } from "next";
import { Figtree, Unbounded } from "next/font/google";
import "./globals.css";

const body = Figtree({ variable: "--font-body", subsets: ["latin"] });
const display = Unbounded({ variable: "--font-display", subsets: ["latin"] });

const title = "Pinapaka Lokesh | Backend and AI engineer";
const description =
  "Projects, internship work and brain tumor MRI research by Pinapaka Lokesh, told through an interactive 3D particle scene.";
const url = "https://lokesh8599-portfolio.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(url),
  title,
  description,
  openGraph: { title, description, url, type: "website" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${body.variable} ${display.variable}`}>
      <body>{children}</body>
    </html>
  );
}
