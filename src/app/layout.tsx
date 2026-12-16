import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

const allo = localFont({
  variable: "--font-allo",
  display: "swap",
  src: [
    { path: "./fonts/allo-latin-400-normal.woff2", weight: "400" },
    { path: "./fonts/allo-latin-600-normal.woff2", weight: "600" },
    { path: "./fonts/allo-latin-700-normal.woff2", weight: "700" },
    { path: "./fonts/allo-latin-800-normal.woff2", weight: "800" },
  ],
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
      <body>{children}</body>
    </html>
  );
}
