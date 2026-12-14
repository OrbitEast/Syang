import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SYANG — Discover more. Shop better.",
  description:
    "Explore mobiles, wearables, fashion, accessories, audio and home essentials on SYANG, a curated marketplace by OrbitEast.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}