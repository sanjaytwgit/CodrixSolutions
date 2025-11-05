import type { Metadata } from "next";
import "./globals.css";
import { Footer, Navbar, ScrollProgress } from "@/components";
import { baseMetadata } from "@/lib/metadata";

export const metadata: Metadata = {
  ...baseMetadata,
  title: "Codrix Solutions",
  description: "Building beautiful, performant web experiences.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <ScrollProgress />
        <Navbar />
        <div className="h-16" />
        {children}
        <Footer />
      </body>
    </html>
  );
}
