import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SYANG — A more considered way to shop",
  description:
    "Discover considered essentials from trusted brands and approved sellers. A curated marketplace by SYANG.",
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