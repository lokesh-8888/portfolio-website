import type { Metadata } from "next";
import { Barlow, Barlow_Condensed } from "next/font/google";
import "./globals.css";

const body = Barlow({ variable: "--font-body", subsets: ["latin"], weight: ["400", "500", "600"] });
const sign = Barlow_Condensed({ variable: "--font-sign", subsets: ["latin"], weight: ["600", "700"] });

const title = "Pinapaka Lokesh | Backend and AI engineer";
const description =
  "Projects, internship work and brain tumor MRI research by Pinapaka Lokesh, drawn as a transit map.";
const url = "https://lokesh8599-portfolio.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(url),
  title,
  description,
  openGraph: { title, description, url, type: "website" },
};

// Apply the saved or system theme before first paint.
const themeScript = `(function(){var t;try{t=localStorage.getItem('theme')}catch(e){}
document.documentElement.dataset.theme=t||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light')})()`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${body.variable} ${sign.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
