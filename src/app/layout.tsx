import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { MetaPixel } from "@/components/MetaPixel";
import { RedditPixel } from "@/components/RedditPixel";
import { XPixel } from "@/components/XPixel";
import "./globals.css";

const allo = localFont({
  variable: "--font-allo",
  display: "swap",
  // Allo variable (allo-font 1.2.5): optical size, weight 400–800 and roundness 0–50,
  // subset to Latin. Roundness per text style is set in globals.css.
  src: "./fonts/allo-variable-latin.woff2",
  weight: "400 800",
});

const title = "Indoxnito — You pick the topics. Not the algorithm.";
const description =
  "Indoxnito is an interest-based community. You choose what you see, with no doomscroll and no real name. Help shape it and find your people.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, siteName: "Indoxnito", type: "website" },
};

export const viewport: Viewport = {
  themeColor: "#0e0e0e",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={allo.variable}>
      <body>
        {children}
        <RedditPixel />
        <MetaPixel />
        <XPixel />
      </body>
    </html>
  );
}
