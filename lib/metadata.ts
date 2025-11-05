import type { Metadata } from "next";

export const baseMetadata: Metadata = {
  metadataBase: new URL("https://codrix.example.com"),
  icons: { icon: "/favicon.svg" },
  openGraph: {
    siteName: "Codrix Solutions",
    images: [{ url: "/favicon.svg", width: 512, height: 512 }],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    images: ["/favicon.svg"],
  },
};
